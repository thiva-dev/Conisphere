import csv
from django.contrib.auth import authenticate, get_user_model
from django.db.models import Q
from django.http import HttpResponse
from django.utils import timezone
from datetime import date, timedelta
from rest_framework import status
from rest_framework.permissions import AllowAny, IsAdminUser
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken
from .chatbot import generate_ai_chat_reply
from .emails import send_enquiry_emails_async
from .models import Batch, Enquiry,GoogleReview, GoogleReviewSummary,JobListing,OfferBanner
from .serializers import BatchPublicSerializer, EnquiryAdminSerializer,EnquiryCreateSerializer,GoogleReviewSerializer,JobListingSerializer,OfferBannerSerializer,BatchSerializer 
from django.conf import settings
from .reviews_sync import sync_google_reviews_if_needed

User = get_user_model()


# Default Batches Auto-Seeder (1st time DB empty-aa irundha automatic-aa create pannidum)
def _ordinal_day(day):
    if 11 <= (day % 100) <= 13:
        return f"{day:02d}th"
    return f"{day:02d}{ {1: 'st', 2: 'nd', 3: 'rd'}.get(day % 10, 'th') }"


def _format_batch_date_range(start_d, end_d):
    start_str = f"{_ordinal_day(start_d.day)} {start_d.strftime('%b %Y')}"
    end_str = f"{_ordinal_day(end_d.day)} {end_d.strftime('%b %Y')}"
    return f"{start_str} – {end_str}"


def _ensure_default_batches():
    if Batch.objects.exists():
        return
    # 4 Auto-Rolling Monday->Friday NEBOSH IGC Batches + Weekend Sunday + HSW E-Learning
    mon_starts = [
        date(2026, 12, 21),
        date(2026, 12, 28),
        date(2027, 1, 4),
        date(2027, 1, 11),
    ]
    default_batches = []
    for idx, s_date in enumerate(mon_starts, start=1):
        e_date = s_date + timedelta(days=32)  # Monday -> Friday (1 Month)
        default_batches.append(
            Batch(
                course_name='NEBOSH IGC',
                mode='Online',
                batch_type='Weekdays',
                schedule_days='Weekdays (Mon–Fri)',
                start_date=s_date,
                end_date=e_date,
                date_range=_format_batch_date_range(s_date, e_date),
                timing='Live Online',
                total_seats=20,
                pre_booked_seats=0,
                auto_roll=True,
                display_order=idx,
            )
        )

    # 5th: Weekend Sunday Only (Manual Control)
    default_batches.append(
        Batch(
            course_name='NEBOSH IGC',
            mode='Online',
            batch_type='Weekend',
            schedule_days='Weekend (Sunday)',
            start_date=date(2026, 12, 27),
            end_date=date(2027, 2, 28),
            date_range='27th Dec 2026 – 28th Feb 2027',
            timing='Live Online',
            total_seats=20,
            pre_booked_seats=0,
            auto_roll=False,
            display_order=5,
        )
    )

    # 6th: NEBOSH HSW E-Learning (Weekdays removed -> E-Learning)
    default_batches.append(
        Batch(
            course_name='NEBOSH HSW',
            mode='Online',
            batch_type='E-Learning',
            schedule_days='E-Learning',
            date_range='Every Month',
            timing='Self-Paced E-Learning',
            total_seats=20,
            pre_booked_seats=0,
            is_flexible=True,
            auto_roll=False,
            display_order=6,
        )
    )

    # 7th & 8th: IOSH Managing Safely (Online & E-Learning)
    default_batches.extend([
        Batch(
            course_name='IOSH Managing Safely',
            mode='Online',
            batch_type='Online',
            schedule_days='Flexible Learning, Expert Guidance',
            date_range='Every Month',
            timing='Live Online',
            total_seats=20,
            pre_booked_seats=0,
            is_flexible=True,
            auto_roll=False,
            display_order=7,
        ),
        Batch(
            course_name='IOSH Managing Safely',
            mode='Online',
            batch_type='E-Learning',
            schedule_days='24/7 Access • Certificate Provided',
            date_range='24/7 Access',
            timing='Self-Paced E-Learning',
            total_seats=20,
            pre_booked_seats=0,
            is_flexible=True,
            auto_roll=False,
            display_order=8,
        ),
    ])
    Batch.objects.bulk_create(default_batches)


def _sync_auto_batches():
    """
    Automatic Rolling Engine:
    - Any auto_roll=True batch whose start_date has passed (today > start_date) closes automatically!
    - Automatically spawns the next Monday (+7 days from last batch) -> Friday (+32 days) to keep 4 upcoming weekday batches!
    """
    _ensure_default_batches()
    today = timezone.localdate()

    # 1. Close batches whose starting date has passed
    Batch.objects.filter(
        auto_roll=True,
        is_active=True,
        start_date__isnull=False,
        start_date__lt=today,
    ).update(is_active=False)

    # 2. If auto_roll batches exist, maintain 4 active rolling Monday batches
    if not Batch.objects.filter(auto_roll=True).exists():
        return

    active_auto_qs = Batch.objects.filter(auto_roll=True, is_active=True)
    active_count = active_auto_qs.count()
    if active_count >= 4:
        return

    latest = Batch.objects.filter(auto_roll=True, start_date__isnull=False).order_by('-start_date').first()
    if not latest:
        return

    next_start = latest.start_date
    next_order = (Batch.objects.order_by('-display_order').first().display_order or 0) + 1

    while active_count < 4:
        next_start = next_start + timedelta(days=7)
        while next_start < today:
            next_start = next_start + timedelta(days=7)
        next_end = next_start + timedelta(days=32)

        Batch.objects.create(
            course_name=latest.course_name,
            mode=latest.mode,
            batch_type='Weekdays',
            schedule_days='Weekdays (Mon–Fri)',
            start_date=next_start,
            end_date=next_end,
            date_range=_format_batch_date_range(next_start, next_end),
            timing=latest.timing,
            total_seats=20,
            pre_booked_seats=0,
            auto_roll=True,
            is_active=True,
            display_order=next_order,
        )
        next_order += 1
        active_count += 1


# =========================================================
# 1. PUBLIC API: Upcoming Online Batches (Auto-Roll Synced!)
# =========================================================
class PublicBatchListView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        _sync_auto_batches()
        batches = Batch.objects.filter(is_active=True)
        serializer = BatchPublicSerializer(batches, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

# =========================================================
# 2. PUBLIC API: Student Registration / Lead Submission
# =========================================================
class EnquiryCreateView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = EnquiryCreateSerializer(data=request.data)
        if serializer.is_valid():
            enquiry = serializer.save()
            send_enquiry_emails_async(enquiry)
            return Response(
                {
                    'message': 'Registration successful! Our advisor will contact you within 24 hours.',
                    'data': EnquiryAdminSerializer(enquiry).data,
                },
                status=status.HTTP_201_CREATED,
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# =========================================================
# 3. ADMIN-ONLY LOGIN API
# =========================================================
class AdminLoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        identifier = (request.data.get('username') or request.data.get('email') or '').strip()
        password = request.data.get('password') or ''

        if not identifier or not password:
            return Response(
                {'detail': 'Username/Email and password are required.'},
                status=status.HTTP_400_BAD_REQUEST,
            )

        username_to_check = identifier
        if '@' in identifier:
            matched_user = User.objects.filter(email__iexact=identifier).first()
            if matched_user:
                username_to_check = matched_user.get_username()

        user = authenticate(request, username=username_to_check, password=password)

        if user is None:
            return Response({'detail': 'Invalid username/email or password.'}, status=status.HTTP_401_UNAUTHORIZED)

        if not user.is_active or not user.is_staff:
            return Response({'detail': 'Access denied. Admin privileges required.'}, status=status.HTTP_403_FORBIDDEN)

        refresh = RefreshToken.for_user(user)
        return Response(
            {
                'access': str(refresh.access_token),
                'refresh': str(refresh),
                'user': {
                    'id': user.id,
                    'username': user.get_username(),
                    'email': user.email,
                    'is_superuser': user.is_superuser,
                },
            },
            status=status.HTTP_200_OK,
        )


def _get_filtered_enquiries(request):
    queryset = Enquiry.objects.select_related('batch').all()

    search = request.query_params.get('search', '').strip()
    lead_status = request.query_params.get('status', '').strip()
    course = request.query_params.get('course', '').strip()
    source = request.query_params.get('source', '').strip()

    if search:
        queryset = queryset.filter(
            Q(full_name__icontains=search)
            | Q(email__icontains=search)
            | Q(whatsapp_number__icontains=search)
            | Q(city__icontains=search)
            | Q(preferred_course__icontains=search)
        )
    if lead_status:
        queryset = queryset.filter(status=lead_status)
    if course:
        queryset = queryset.filter(preferred_course__icontains=course)
    if source:
        queryset = queryset.filter(source=source)

    return queryset


# =========================================================
# 4. ADMIN LEADS LIST + KPI STATS + BATCHES LIST
# =========================================================
class AdminEnquiryListView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        _ensure_default_batches()
        queryset = _get_filtered_enquiries(request)
        serializer = EnquiryAdminSerializer(queryset, many=True)
        batches = BatchPublicSerializer(Batch.objects.filter(is_active=True), many=True).data

        all_leads = Enquiry.objects.all()
        stats = {
            'total': all_leads.count(),
            'new': all_leads.filter(status='new').count(),
            'contacted': all_leads.filter(status='contacted').count(),
            'interested': all_leads.filter(status='interested').count(),
            'enrolled': all_leads.filter(status='enrolled').count(),
            'closed': all_leads.filter(status='closed').count(),
        }

        return Response({'stats': stats, 'enquiries': serializer.data, 'batches': batches}, status=status.HTTP_200_OK)


# =========================================================
# 5. ADMIN LEAD STATUS / BATCH / NOTES UPDATE & DELETE API
# =========================================================
class AdminEnquiryDetailView(APIView):
    permission_classes = [IsAdminUser]

    def patch(self, request, pk):
        try:
            enquiry = Enquiry.objects.get(pk=pk)
        except Enquiry.DoesNotExist:
            return Response({'detail': 'Enquiry not found.'}, status=status.HTTP_404_NOT_FOUND)

        serializer = EnquiryAdminSerializer(enquiry, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, pk):
        try:
            enquiry = Enquiry.objects.get(pk=pk)
        except Enquiry.DoesNotExist:
            return Response({'detail': 'Enquiry not found.'}, status=status.HTTP_404_NOT_FOUND)

        enquiry.delete()
        return Response({'detail': 'Enquiry deleted successfully.'}, status=status.HTTP_200_OK)


# =========================================================
# 6. ADMIN EXCEL / CSV EXPORT API
# =========================================================
class AdminEnquiryExportCSVView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        queryset = _get_filtered_enquiries(request)

        today_str = timezone.localdate().strftime('%Y-%m-%d')
        response = HttpResponse(content_type='text/csv; charset=utf-8')
        response['Content-Disposition'] = f'attachment; filename="cognisphere_enquiries_{today_str}.csv"'
        response.write('\ufeff')

        writer = csv.writer(response)
        writer.writerow([
            'ID', 'Full Name', 'Email', 'WhatsApp Number', 'Preferred Course',
            'Batch', 'City', 'Source', 'Status', 'Notes', 'Registered At',
        ])

        for item in queryset:
            local_dt = timezone.localtime(item.created_at).strftime('%d-%m-%Y %I:%M %p')
            batch_name = f"{item.batch.course_name} ({item.batch.date_range})" if item.batch else '-'
            writer.writerow([
                item.id, item.full_name, item.email, item.whatsapp_number,
                item.preferred_course, batch_name, item.city, item.source,
                item.get_status_display(), item.notes, local_dt,
            ])

        return response

    # =========================================================
# 6. PUBLIC AI CHATBOT API (Gemini + Live DB + Smart Fallback)
# =========================================================
class ChatbotView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        message = (request.data.get('message') or '').strip()
        history = request.data.get('history') or []
        turn_count = int(request.data.get('turn_count') or 1)

        if not message:
            return Response({'detail': 'Please enter a message.'}, status=status.HTTP_400_BAD_REQUEST)

        result = generate_ai_chat_reply(message, history=history, turn_count=turn_count)
        return Response(result, status=status.HTTP_200_OK)

    # =========================================================
# 7. HSE JOBS PORTAL APIs (Public View + Admin CRUD)
# =========================================================
class JobListPublicView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        jobs = JobListing.objects.filter(is_active=True)
        serializer = JobListingSerializer(jobs, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)


class AdminJobListCreateView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        jobs = JobListing.objects.all()
        serializer = JobListingSerializer(jobs, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    def post(self, request):
        serializer = JobListingSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class AdminJobDetailView(APIView):
    permission_classes = [IsAdminUser]

    def patch(self, request, pk):
        try:
            job = JobListing.objects.get(pk=pk)
        except JobListing.DoesNotExist:
            return Response({'detail': 'Job not found.'}, status=status.HTTP_404_NOT_FOUND)

        serializer = JobListingSerializer(job, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, pk):
        try:
            job = JobListing.objects.get(pk=pk)
        except JobListing.DoesNotExist:
            return Response({'detail': 'Job not found.'}, status=status.HTTP_404_NOT_FOUND)
        job.delete()
        return Response({'detail': 'Job deleted successfully.'}, status=status.HTTP_200_OK)

# =========================================================
# 8. GOOGLE REVIEWS API (7-Day Cached Auto-Sync + Positive 15)
# =========================================================
class GoogleReviewsPublicView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        sync_google_reviews_if_needed(force=False)
        summary, _ = GoogleReviewSummary.objects.get_or_create(id=1)
        reviews = GoogleReview.objects.filter(is_active=True, rating__gte=4)[:15]
        serializer = GoogleReviewSerializer(reviews, many=True)
        return Response(
            {
                'summary': {
                    'rating': summary.average_rating,
                    'total_reviews': summary.total_reviews,
                    'google_url': settings.GOOGLE_REVIEWS_URL,
                },
                'reviews': serializer.data,
            },
            status=status.HTTP_200_OK,
        )
    
# =========================================================
# 9. OFFER BANNER & LIVE COUNTDOWN APIs (Public + Admin)
# =========================================================
class PublicOfferBannerView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        now = timezone.now()
        offer = (
            OfferBanner.objects.filter(
                is_active=True,
                start_at__lte=now,
                end_at__gt=now,
            )
            .exclude(banner_image='')
            .first()
        )
        if not offer:
            return Response({'active': False, 'offer': None}, status=status.HTTP_200_OK)

        return Response({'active': True, 'offer': OfferBannerSerializer(offer).data}, status=status.HTTP_200_OK)


class AdminOfferBannerView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        offer = OfferBanner.objects.first()
        if not offer:
            return Response({'offer': None}, status=status.HTTP_200_OK)
        return Response({'offer': OfferBannerSerializer(offer).data}, status=status.HTTP_200_OK)

    def post(self, request):
        existing = OfferBanner.objects.first()
        serializer = OfferBannerSerializer(existing, data=request.data) if existing else OfferBannerSerializer(data=request.data)
        if serializer.is_valid():
            offer = serializer.save()
            return Response({'offer': OfferBannerSerializer(offer).data}, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request):
        OfferBanner.objects.all().delete()
        return Response({'detail': 'Offer banner removed successfully.'}, status=status.HTTP_200_OK)

class HealthCheckView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        return Response({'status': 'ok'}, status=status.HTTP_200_OK)

# =========================================================
# 10. ADMIN MANAGE BATCHES APIs (Manual + Auto-Roll Control)
# =========================================================
class AdminBatchListCreateView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        _sync_auto_batches()
        batches = Batch.objects.all()
        return Response(BatchSerializer(batches, many=True).data, status=status.HTTP_200_OK)

    def post(self, request):
        data = request.data.copy()
        if data.get('start_date') and data.get('end_date') and not data.get('date_range'):
            s = date.fromisoformat(data['start_date'])
            e = date.fromisoformat(data['end_date'])
            data['date_range'] = _format_batch_date_range(s, e)
        serializer = BatchSerializer(data=data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class AdminBatchDetailView(APIView):
    permission_classes = [IsAdminUser]

    def patch(self, request, pk):
        try:
            batch = Batch.objects.get(pk=pk)
        except Batch.DoesNotExist:
            return Response({'detail': 'Batch not found.'}, status=status.HTTP_404_NOT_FOUND)

        data = request.data.copy()
        if data.get('start_date') and data.get('end_date') and not data.get('date_range'):
            s = date.fromisoformat(data['start_date'])
            e = date.fromisoformat(data['end_date'])
            data['date_range'] = _format_batch_date_range(s, e)

        serializer = BatchSerializer(batch, data=data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, pk):
        try:
            batch = Batch.objects.get(pk=pk)
        except Batch.DoesNotExist:
            return Response({'detail': 'Batch not found.'}, status=status.HTTP_404_NOT_FOUND)
        batch.delete()
        return Response({'detail': 'Batch deleted successfully.'}, status=status.HTTP_200_OK)
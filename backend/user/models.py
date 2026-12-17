from django.db import models
from django.utils import timezone


class Batch(models.Model):
    BATCH_TYPE_CHOICES = [
        ('Weekdays', 'Weekdays'),
        ('Weekend', 'Weekend'),
        ('Online', 'Online'),
        ('E-Learning', 'E-Learning'),
    ]

    course_name = models.CharField(max_length=150)          # e.g., NEBOSH IGC, NEBOSH HSW
    mode = models.CharField(max_length=50, default='Online')
    batch_type = models.CharField(max_length=20, choices=BATCH_TYPE_CHOICES, default='Weekdays')
    schedule_days = models.CharField(max_length=100)        # e.g., Weekdays (Mon–Fri) / Weekend (Sunday) / E-Learning
    date_range = models.CharField(max_length=120)           # e.g., 21st Dec 2026 – 22nd Jan 2027 / Every Month
    timing = models.CharField(max_length=100, default='Live Online (IST / GST)')

    # Auto-Rolling & Manual Schedule Dates
    start_date = models.DateField(null=True, blank=True)
    end_date = models.DateField(null=True, blank=True)
    auto_roll = models.BooleanField(default=False)          # True = Auto-closes when start_date passes & spawns next Monday batch!

    total_seats = models.PositiveIntegerField(default=20)
    pre_booked_seats = models.PositiveIntegerField(default=0)
    is_flexible = models.BooleanField(default=False)        # True for "Easy to Book" (NEBOSH HSW E-Learning)
    is_active = models.BooleanField(default=True)
    display_order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['display_order', 'start_date', 'id']
        verbose_name = 'Upcoming Batch'
        verbose_name_plural = 'Upcoming Batches'

    @property
    def enquired_count(self):
        return self.enquiries.count()

    @property
    def enrolled_count(self):
        return self.enquiries.filter(status='enrolled').count()

    @property
    def seats_left(self):
        remaining = self.total_seats - self.pre_booked_seats - self.enrolled_count
        return max(0, remaining)

    def __str__(self):
        return f"{self.course_name} | {self.batch_type} ({self.date_range})"


class Enquiry(models.Model):
    STATUS_CHOICES = [
        ('new', 'New'),
        ('contacted', 'Contacted'),
        ('interested', 'Interested'),
        ('enrolled', 'Enrolled'),
        ('closed', 'Closed'),
    ]

    full_name = models.CharField(max_length=150, blank=True, default='Mobile Visitor')
    email = models.EmailField(db_index=True, blank=True, default='')
    whatsapp_number = models.CharField(max_length=20, db_index=True)
    preferred_course = models.CharField(max_length=150, blank=True, default='')
    city = models.CharField(max_length=100, blank=True, default='')

    batch = models.ForeignKey(
        Batch,
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name='enquiries',
    )

    source = models.CharField(max_length=60, default='home_page')
    notes = models.TextField(blank=True, default='')

    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='new')
    created_at = models.DateTimeField(auto_now_add=True, db_index=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name = 'Student Enquiry'
        verbose_name_plural = 'Student Enquiries'

    def __str__(self):
        return f"{self.full_name} ({self.preferred_course or self.source})"


class JobListing(models.Model):
    title = models.CharField(max_length=150)
    company_name = models.CharField(max_length=150)
    company_logo = models.TextField(blank=True, default='')
    category = models.CharField(max_length=100, default='Safety Officer')
    salary = models.CharField(max_length=120, default='Based on Experience')
    experience = models.CharField(max_length=80, default='0 – 2 Years')
    nationality = models.CharField(max_length=180, default='Any Nationality')
    job_type = models.CharField(max_length=60, default='Full-time')
    vacancy = models.CharField(max_length=60, default='1 Vacancy')
    location = models.CharField(max_length=200)
    posted_label = models.CharField(max_length=60, blank=True, default='')
    apply_url = models.URLField(max_length=500, blank=True, default='')
    nebosh_required = models.BooleanField(default=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(default=timezone.now)

    class Meta:
        ordering = ['-created_at', '-id']
        verbose_name = 'HSE Job Listing'
        verbose_name_plural = 'HSE Job Listings'

    def __str__(self):
        return f"{self.title} - {self.company_name} ({self.location})"


class GoogleReviewSummary(models.Model):
    average_rating = models.FloatField(default=4.9)
    total_reviews = models.PositiveIntegerField(default=500)
    last_synced_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        verbose_name = 'Google Review Summary'
        verbose_name_plural = 'Google Review Summary'

    def __str__(self):
        return f"Google Rating: {self.average_rating} ({self.total_reviews} reviews)"


class GoogleReview(models.Model):
    review_id = models.CharField(max_length=150, unique=True)
    reviewer_name = models.CharField(max_length=150)
    profile_pic = models.TextField(blank=True, default='')
    rating = models.PositiveSmallIntegerField(default=5)
    review_text = models.TextField(blank=True, default='')
    relative_time = models.CharField(max_length=80, blank=True, default='Google Review')
    review_link = models.TextField(blank=True, default='')
    is_active = models.BooleanField(default=True)
    synced_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-rating', '-synced_at', 'id']
        verbose_name = 'Google Review'
        verbose_name_plural = 'Google Reviews'

    def __str__(self):
        return f"{self.reviewer_name} ({self.rating}★)"


class OfferBanner(models.Model):
    title = models.CharField(max_length=150, blank=True, default='Limited-Time Offer')
    banner_image = models.TextField(blank=True, default='')
    start_at = models.DateTimeField()
    end_at = models.DateTimeField()
    is_active = models.BooleanField(default=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-updated_at']
        verbose_name = 'Offer Banner'
        verbose_name_plural = 'Offer Banners'

    @property
    def is_currently_live(self):
        now = timezone.now()
        return bool(
            self.is_active
            and self.banner_image
            and self.start_at <= now < self.end_at
        )

    def __str__(self):
        return f"{self.title} ({self.start_at} -> {self.end_at})"
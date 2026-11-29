from datetime import timedelta
import requests
from django.conf import settings
from django.utils import timezone
from .models import GoogleReview, GoogleReviewSummary


def sync_google_reviews_if_needed(force=False):
    api_key = getattr(settings, 'SERPAPI_KEY', '').strip()
    if not api_key:
        return False

    summary, _ = GoogleReviewSummary.objects.get_or_create(id=1)

    # 7 days-ku oru thadava mattum SerpAPI call pannum (Saves free quota!)
    if not force and summary.last_synced_at:
        if timezone.now() - summary.last_synced_at < timedelta(days=7):
            return False

    try:
        resp = requests.get(
            'https://serpapi.com/search.json',
            params={
                'engine': 'google_maps_reviews',
                'data_id': settings.GOOGLE_MAPS_DATA_ID,
                'sort_by': 'ratingHigh',
                'hl': 'en',
                'api_key': api_key,
            },
            timeout=12,
        )
        if resp.status_code != 200:
            print(f"SerpAPI non-200 ({resp.status_code}): {resp.text}")
            return False

        data = resp.json()
        place_info = data.get('place_info') or {}
        if place_info.get('rating'):
            summary.average_rating = float(place_info['rating'])
        if place_info.get('reviews'):
            summary.total_reviews = int(place_info['reviews'])

        raw_reviews = data.get('reviews') or []
        # Positive 4* / 5* reviews with actual written text mattum top 9 edupom
        positive_reviews = [
            r for r in raw_reviews
            if int(r.get('rating', 0)) >= 4 and str(r.get('snippet') or '').strip()
        ][:9]

        if positive_reviews:
            # Old synced/seeded list-ah fresh top 9 positive reviews-oda replace pannum
            GoogleReview.objects.all().delete()
            for idx, r in enumerate(positive_reviews):
                user_obj = r.get('user') or {}
                GoogleReview.objects.create(
                    review_id=str(r.get('review_id') or f"serp_{idx}_{user_obj.get('name', 'user')[:20]}"),
                    reviewer_name=str(user_obj.get('name') or 'Verified Learner')[:150],
                    profile_pic=str(user_obj.get('thumbnail') or ''),
                    rating=int(r.get('rating', 5)),
                    review_text=str(r.get('snippet') or '').strip(),
                    relative_time=str(r.get('date') or 'Verified Google Review')[:80],
                    review_link=str(r.get('link') or settings.GOOGLE_REVIEWS_URL),
                    is_active=True,
                )

        summary.last_synced_at = timezone.now()
        summary.save()
        print(f"SUCCESS: Synced {len(positive_reviews)} positive Google reviews!")
        return True
    except Exception as exc:
        print(f"Google Review sync skipped safely: {exc}")
        return False
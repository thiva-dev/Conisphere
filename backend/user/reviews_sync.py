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

    # 7 days-ku oru thadava mattum SerpAPI call pannum
    if not force and summary.last_synced_at:
        if timezone.now() - summary.last_synced_at < timedelta(days=7):
            return False

    try:
        positive_reviews = []
        seen_ids = set()
        next_page_token = None

        # Max 3 pages fetch pannum; 15 positive written reviews kedaichavudane stop aagidum!
        for _ in range(3):
            params = {
                'engine': 'google_maps_reviews',
                'data_id': settings.GOOGLE_MAPS_DATA_ID,
                'sort_by': 'newestFirst',  # New reviews every 7 days!
                'hl': 'en',
                'api_key': api_key,
            }
            if next_page_token:
                params['next_page_token'] = next_page_token

            resp = requests.get('https://serpapi.com/search.json', params=params, timeout=15)
            if resp.status_code != 200:
                print(f"SerpAPI non-200 ({resp.status_code}): {resp.text}")
                break

            data = resp.json()
            place_info = data.get('place_info') or {}
            if place_info.get('rating'):
                summary.average_rating = float(place_info['rating'])
            if place_info.get('reviews'):
                summary.total_reviews = int(place_info['reviews'])

            raw_reviews = data.get('reviews') or []
            for r in raw_reviews:
                rid = str(r.get('review_id') or '')
                rating_val = int(r.get('rating', 0))
                snippet = str(r.get('snippet') or '').strip()
                if rating_val >= 4 and snippet and rid not in seen_ids:
                    if rid:
                        seen_ids.add(rid)
                    positive_reviews.append(r)
                    if len(positive_reviews) >= 15:
                        break

            if len(positive_reviews) >= 15:
                break

            next_page_token = (data.get('serpapi_pagination') or {}).get('next_page_token')
            if not next_page_token:
                break

        if positive_reviews:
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
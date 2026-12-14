from django.urls import path
from .views import (
    AdminEnquiryDetailView,
    AdminEnquiryExportCSVView,
    AdminEnquiryListView,
    AdminLoginView,
    EnquiryCreateView,
    PublicBatchListView,
    ChatbotView,
    JobListPublicView,
    AdminJobDetailView,
    AdminJobListCreateView,
    GoogleReviewsPublicView,
    PublicOfferBannerView,
    AdminOfferBannerView,
    HealthCheckView,
    AdminBatchDetailView,
    AdminBatchListCreateView,
)

urlpatterns = [
    path('health/', HealthCheckView.as_view(), name='health-check'),

    path('batches/', PublicBatchListView.as_view(), name='public-batch-list'),
    path('enquiries/', EnquiryCreateView.as_view(), name='enquiry-create'),

    path('admin/login/', AdminLoginView.as_view(), name='admin-login'),
    path('admin/enquiries/', AdminEnquiryListView.as_view(), name='admin-enquiry-list'),
    path('admin/enquiries/export/', AdminEnquiryExportCSVView.as_view(), name='admin-enquiry-export'),
    path('admin/enquiries/<int:pk>/', AdminEnquiryDetailView.as_view(), name='admin-enquiry-detail'),
    path('chat/', ChatbotView.as_view(), name='ai-chat'),
    path('jobs/', JobListPublicView.as_view(), name='job-list'),
    path('admin/jobs/', AdminJobListCreateView.as_view(), name='admin-job-list'),
    path('admin/jobs/<int:pk>/', AdminJobDetailView.as_view(), name='admin-job-detail'),
    path('reviews/', GoogleReviewsPublicView.as_view(), name='google-reviews'),
    path('offer/', PublicOfferBannerView.as_view(), name='public-offer'),
    path('admin/offer/', AdminOfferBannerView.as_view(), name='admin-offer'),

    path('admin/batches/', AdminBatchListCreateView.as_view(), name='admin-batch-list'),
    path('admin/batches/<int:pk>/', AdminBatchDetailView.as_view(), name='admin-batch-detail'),
]

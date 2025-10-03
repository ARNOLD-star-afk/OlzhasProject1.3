from django.urls import path
from . import views

app_name = 'core'

urlpatterns = [
    path('', views.home, name='home'),
    path('jobs/', views.jobs_list, name='jobs_list'),
    path('jobs/<int:job_id>/', views.job_detail, name='job_detail'),
    path('ai-assistant/', views.ai_assistant, name='ai_assistant'),
    path('dashboard/', views.dashboard, name='dashboard'),
    path('about/', views.about, name='about'),
    path('contact/', views.contact, name='contact'),
    path('auth/login/', views.login_view, name='login'),
    path('auth/register/', views.register_view, name='register'),
    path('auth/logout/', views.logout_view, name='logout'),
    path('profile/', views.profile, name='profile'),
    path('applications/', views.applications, name='applications'),
    path('saved-jobs/', views.saved_jobs, name='saved_jobs'),
    path('settings/', views.settings, name='settings'),
]
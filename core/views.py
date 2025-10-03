from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.decorators import login_required
from django.contrib.auth.models import User
from django.contrib import messages
from django.http import JsonResponse
from django.db.models import Q
from .models import Job, UserProfile, SavedJob
import json

def home(request):
    recent_jobs = Job.objects.filter(is_active=True)[:6]
    return render(request, 'core/home.html', {'recent_jobs': recent_jobs})

def jobs_list(request):
    jobs = Job.objects.filter(is_active=True)
    
    # Filtering
    keywords = request.GET.get('keywords')
    location = request.GET.get('location')
    job_type = request.GET.get('type')
    company = request.GET.get('company')
    
    if keywords:
        jobs = jobs.filter(Q(title__icontains=keywords) | Q(description__icontains=keywords))
    if location:
        jobs = jobs.filter(location__icontains=location)
    if job_type:
        jobs = jobs.filter(job_type=job_type)
    if company:
        jobs = jobs.filter(company__icontains=company)
    
    context = {
        'jobs': jobs,
        'job_types': Job.JOB_TYPES,
        'filters': {
            'keywords': keywords or '',
            'location': location or '',
            'job_type': job_type or '',
            'company': company or '',
        }
    }
    return render(request, 'jobs/list.html', context)

def job_detail(request, job_id):
    job = get_object_or_404(Job, id=job_id, is_active=True)
    is_saved = False
    if request.user.is_authenticated:
        is_saved = SavedJob.objects.filter(user=request.user, job=job).exists()
    
    return render(request, 'jobs/detail.html', {'job': job, 'is_saved': is_saved})

def ai_assistant(request):
    return render(request, 'core/ai_assistant.html')

@login_required
def dashboard(request):
    profile, created = UserProfile.objects.get_or_create(user=request.user)
    saved_jobs = SavedJob.objects.filter(user=request.user)[:5]
    recommended_jobs = Job.objects.filter(is_active=True)[:3]
    
    context = {
        'profile': profile,
        'saved_jobs': saved_jobs,
        'recommended_jobs': recommended_jobs,
    }
    return render(request, 'dashboard/dashboard.html', context)

def about(request):
    return render(request, 'core/about.html')

def contact(request):
    if request.method == 'POST':
        name = request.POST.get('name')
        email = request.POST.get('email')
        subject = request.POST.get('subject')
        message = request.POST.get('message')
        
        # Here you would typically send an email or save to database
        messages.success(request, 'Thank you for your message! We\'ll get back to you soon.')
        return redirect('core:contact')
    
    return render(request, 'core/contact.html')

def login_view(request):
    if request.method == 'POST':
        username = request.POST.get('username')
        password = request.POST.get('password')
        
        user = authenticate(request, username=username, password=password)
        if user:
            login(request, user)
            return redirect('core:dashboard')
        else:
            messages.error(request, 'Invalid credentials')
    
    return render(request, 'auth/login.html')

def register_view(request):
    if request.method == 'POST':
        username = request.POST.get('username')
        email = request.POST.get('email')
        first_name = request.POST.get('first_name')
        last_name = request.POST.get('last_name')
        password = request.POST.get('password')
        phone = request.POST.get('phone', '')
        skills = request.POST.get('skills', '')
        experience = request.POST.get('experience', '')
        
        if User.objects.filter(username=username).exists():
            messages.error(request, 'Username already exists')
        elif User.objects.filter(email=email).exists():
            messages.error(request, 'Email already exists')
        else:
            user = User.objects.create_user(
                username=username,
                email=email,
                first_name=first_name,
                last_name=last_name,
                password=password
            )
            
            profile = UserProfile.objects.create(
                user=user,
                phone=phone,
                skills=skills,
                experience=experience
            )
            profile.save_to_json()
            
            messages.success(request, 'Account created successfully! Please log in.')
            return redirect('core:login')
    
    return render(request, 'auth/register.html')

def logout_view(request):
    logout(request)
    return redirect('core:home')

@login_required
def profile(request):
    profile, created = UserProfile.objects.get_or_create(user=request.user)
    
    if request.method == 'POST':
        request.user.first_name = request.POST.get('first_name', '')
        request.user.last_name = request.POST.get('last_name', '')
        request.user.email = request.POST.get('email', '')
        request.user.save()
        
        profile.phone = request.POST.get('phone', '')
        profile.skills = request.POST.get('skills', '')
        profile.experience = request.POST.get('experience', '')
        profile.save()
        profile.save_to_json()
        
        messages.success(request, 'Profile updated successfully!')
        return redirect('core:profile')
    
    return render(request, 'core/profile.html', {'profile': profile})

@login_required
def applications(request):
    # Mock data for now - replace with actual application tracking
    applications_data = [
        {
            'id': 1,
            'job_title': 'Senior React Developer',
            'company': 'TechCorp Solutions',
            'applied_date': '2024-01-15',
            'status': 'interview'
        },
        {
            'id': 2,
            'job_title': 'Product Manager',
            'company': 'Innovation Labs',
            'applied_date': '2024-01-14',
            'status': 'reviewing'
        }
    ]
    return render(request, 'core/applications.html', {'applications': applications_data})

@login_required
def saved_jobs(request):
    saved_jobs = SavedJob.objects.filter(user=request.user)
    return render(request, 'core/saved_jobs.html', {'saved_jobs': saved_jobs})

@login_required
def settings(request):
    profile, created = UserProfile.objects.get_or_create(user=request.user)
    
    if request.method == 'POST':
        # Handle settings updates here
        messages.success(request, 'Settings updated successfully!')
        return redirect('core:settings')
    
    return render(request, 'core/settings.html', {'profile': profile})
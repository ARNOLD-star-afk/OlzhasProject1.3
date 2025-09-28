from django.db import models
from django.contrib.auth.models import User
import uuid
import json

class UserProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    group_id = models.UUIDField(default=uuid.uuid4, editable=False)
    phone = models.CharField(max_length=20, blank=True)
    skills = models.TextField(blank=True)
    experience = models.TextField(blank=True)
    preferences = models.JSONField(default=dict)
    avatar = models.ImageField(upload_to='avatars/', blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def get_skills_list(self):
        return self.skills.split(',') if self.skills else []

    def save_to_json(self):
        import os
        from django.conf import settings
        
        data_dir = os.path.join(settings.BASE_DIR, 'data', 'users')
        os.makedirs(data_dir, exist_ok=True)
        
        user_data = {
            'id': str(self.user.id),
            'group_id': str(self.group_id),
            'email': self.user.email,
            'first_name': self.user.first_name,
            'last_name': self.user.last_name,
            'phone': self.phone,
            'skills': self.get_skills_list(),
            'experience': self.experience,
            'preferences': self.preferences,
            'created_at': self.created_at.isoformat(),
            'updated_at': self.updated_at.isoformat(),
        }
        
        file_path = os.path.join(data_dir, f'{self.user.id}.json')
        with open(file_path, 'w') as f:
            json.dump(user_data, f, indent=2)

class Job(models.Model):
    JOB_TYPES = [
        ('full-time', 'Full-time'),
        ('part-time', 'Part-time'),
        ('contract', 'Contract'),
        ('remote', 'Remote'),
    ]
    
    title = models.CharField(max_length=200)
    company = models.CharField(max_length=200)
    location = models.CharField(max_length=200)
    job_type = models.CharField(max_length=20, choices=JOB_TYPES)
    salary_min = models.IntegerField(null=True, blank=True)
    salary_max = models.IntegerField(null=True, blank=True)
    currency = models.CharField(max_length=3, default='USD')
    description = models.TextField()
    requirements = models.TextField()
    benefits = models.TextField(blank=True)
    source = models.CharField(max_length=100)
    url = models.URLField()
    is_active = models.BooleanField(default=True)
    posted_date = models.DateTimeField(auto_now_add=True)
    expiry_date = models.DateTimeField(null=True, blank=True)

    def get_requirements_list(self):
        return [req.strip() for req in self.requirements.split(',') if req.strip()]

    def get_benefits_list(self):
        return [benefit.strip() for benefit in self.benefits.split(',') if benefit.strip()]

class SavedJob(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    job = models.ForeignKey(Job, on_delete=models.CASCADE)
    saved_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('user', 'job')
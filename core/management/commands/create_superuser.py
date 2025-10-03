from django.core.management.base import BaseCommand
from django.contrib.auth.models import User
from core.models import UserProfile

class Command(BaseCommand):
    help = 'Create a superuser for testing'

    def handle(self, *args, **options):
        # Check if superuser already exists
        if User.objects.filter(is_superuser=True).exists():
            self.stdout.write(
                self.style.WARNING('Superuser already exists!')
            )
            return

        # Create superuser
        user = User.objects.create_superuser(
            username='admin',
            email='admin@jobhub.com',
            password='admin123',
            first_name='Admin',
            last_name='User'
        )

        # Create user profile
        profile = UserProfile.objects.create(
            user=user,
            phone='+1234567890',
            skills='Python, Django, React, JavaScript, TypeScript',
            experience='10+ years in software development and system administration',
            preferences={
                'jobTypes': ['full-time', 'remote'],
                'locations': ['Remote', 'New York'],
                'salaryRange': {'min': 100000, 'max': 200000},
                'remoteWork': True,
                'industries': ['Technology', 'Software']
            }
        )

        # Save to JSON file
        profile.save_to_json()

        self.stdout.write(
            self.style.SUCCESS('Superuser created successfully!')
        )
        self.stdout.write(f'Username: admin')
        self.stdout.write(f'Email: admin@jobhub.com')
        self.stdout.write(f'Password: admin123')
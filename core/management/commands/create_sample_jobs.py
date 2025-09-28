from django.core.management.base import BaseCommand
from core.models import Job
from datetime import datetime, timedelta

class Command(BaseCommand):
    help = 'Create sample job postings'

    def handle(self, *args, **options):
        jobs_data = [
            {
                'title': 'Senior React Developer',
                'company': 'TechCorp Solutions',
                'location': 'New York, NY',
                'job_type': 'full-time',
                'salary_min': 90000,
                'salary_max': 130000,
                'description': 'We are looking for an experienced React developer to join our dynamic team. You will be responsible for developing user interface components and implementing them following well-known React.js workflows.',
                'requirements': '5+ years React experience, TypeScript proficiency, Node.js knowledge, Git version control',
                'benefits': 'Health insurance, Remote work options, 401k matching, Professional development budget',
                'source': 'linkedin',
                'url': 'https://example.com/job/1',
            },
            {
                'title': 'Product Manager',
                'company': 'Innovation Labs',
                'location': 'San Francisco, CA',
                'job_type': 'full-time',
                'salary_min': 110000,
                'salary_max': 150000,
                'description': 'Lead product development and strategy for our cutting-edge applications. Work closely with engineering, design, and business teams to deliver exceptional user experiences.',
                'requirements': '3+ years product management, Agile methodology, Data analysis skills, User research experience',
                'benefits': 'Equity options, Flexible hours, Learning budget, Comprehensive health coverage',
                'source': 'indeed',
                'url': 'https://example.com/job/2',
            },
            {
                'title': 'UX/UI Designer',
                'company': 'Creative Studio',
                'location': 'Remote',
                'job_type': 'remote',
                'salary_min': 70000,
                'salary_max': 95000,
                'description': 'Design beautiful and intuitive user experiences for web and mobile applications. Collaborate with product and engineering teams to create user-centered designs.',
                'requirements': 'Portfolio required, Figma proficiency, User research experience, Prototyping skills',
                'benefits': 'Remote work, Design tools budget, Conference attendance, Flexible schedule',
                'source': 'company-website',
                'url': 'https://example.com/job/3',
            },
            {
                'title': 'Data Scientist',
                'company': 'Analytics Pro',
                'location': 'Boston, MA',
                'job_type': 'full-time',
                'salary_min': 95000,
                'salary_max': 140000,
                'description': 'Analyze complex datasets to drive business insights and build predictive models. Work with machine learning algorithms and statistical analysis.',
                'requirements': 'Python/R proficiency, Machine learning experience, SQL knowledge, Statistics background',
                'benefits': 'Health insurance, Stock options, Research budget, Continuing education',
                'source': 'linkedin',
                'url': 'https://example.com/job/4',
            },
            {
                'title': 'DevOps Engineer',
                'company': 'CloudTech Inc',
                'location': 'Seattle, WA',
                'job_type': 'full-time',
                'salary_min': 85000,
                'salary_max': 120000,
                'description': 'Manage cloud infrastructure and deployment pipelines. Ensure system reliability, scalability, and security across our platform.',
                'requirements': 'AWS/Azure experience, Docker/Kubernetes, CI/CD pipelines, Infrastructure as Code',
                'benefits': 'Remote work hybrid, Health coverage, Certification reimbursement, Bonus structure',
                'source': 'indeed',
                'url': 'https://example.com/job/5',
            },
            {
                'title': 'Marketing Specialist',
                'company': 'Growth Marketing Co',
                'location': 'Austin, TX',
                'job_type': 'part-time',
                'salary_min': 45000,
                'salary_max': 65000,
                'description': 'Develop and execute marketing campaigns across digital channels. Analyze campaign performance and optimize for better results.',
                'requirements': 'Digital marketing experience, Google Analytics, Social media management, Content creation',
                'benefits': 'Flexible hours, Professional development, Health stipend, Creative freedom',
                'source': 'company-website',
                'url': 'https://example.com/job/6',
            },
        ]

        for job_data in jobs_data:
            job, created = Job.objects.get_or_create(
                title=job_data['title'],
                company=job_data['company'],
                defaults=job_data
            )
            if created:
                self.stdout.write(
                    self.style.SUCCESS(f'Created job: {job.title} at {job.company}')
                )
            else:
                self.stdout.write(
                    self.style.WARNING(f'Job already exists: {job.title} at {job.company}')
                )

        self.stdout.write(
            self.style.SUCCESS('Sample jobs creation completed!')
        )
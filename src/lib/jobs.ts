import fs from 'fs';
import path from 'path';
import { Job, JobFilter } from '@/types';
import { v4 as uuidv4 } from 'uuid';

const JOBS_DIR = path.join(process.cwd(), 'data', 'jobs');
const JOBS_FILE = path.join(JOBS_DIR, 'jobs.json');

// Ensure jobs directory exists
if (!fs.existsSync(JOBS_DIR)) {
  fs.mkdirSync(JOBS_DIR, { recursive: true });
}

export class JobService {
  static async getAllJobs(): Promise<Job[]> {
    try {
      if (!fs.existsSync(JOBS_FILE)) {
        return [];
      }
      const jobsData = fs.readFileSync(JOBS_FILE, 'utf-8');
      return JSON.parse(jobsData);
    } catch (error) {
      console.error('Error reading jobs file:', error);
      return [];
    }
  }

  static async getJobById(jobId: string): Promise<Job | null> {
    try {
      const jobs = await this.getAllJobs();
      return jobs.find(job => job.id === jobId) || null;
    } catch (error) {
      console.error('Error getting job by ID:', error);
      return null;
    }
  }

  static async searchJobs(filters: JobFilter): Promise<Job[]> {
    try {
      const jobs = await this.getAllJobs();
      
      return jobs.filter(job => {
        if (filters.keywords && !job.title.toLowerCase().includes(filters.keywords.toLowerCase()) && 
            !job.description.toLowerCase().includes(filters.keywords.toLowerCase())) {
          return false;
        }
        
        if (filters.location && !job.location.toLowerCase().includes(filters.location.toLowerCase())) {
          return false;
        }
        
        if (filters.jobType && job.type !== filters.jobType) {
          return false;
        }
        
        if (filters.company && !job.company.toLowerCase().includes(filters.company.toLowerCase())) {
          return false;
        }
        
        if (filters.salaryMin && job.salary && job.salary.min < filters.salaryMin) {
          return false;
        }
        
        if (filters.salaryMax && job.salary && job.salary.max > filters.salaryMax) {
          return false;
        }
        
        return job.isActive;
      });
    } catch (error) {
      console.error('Error searching jobs:', error);
      return [];
    }
  }

  static async createJob(jobData: Omit<Job, 'id'>): Promise<Job> {
    try {
      const jobs = await this.getAllJobs();
      const newJob: Job = {
        ...jobData,
        id: uuidv4(),
      };
      
      jobs.push(newJob);
      fs.writeFileSync(JOBS_FILE, JSON.stringify(jobs, null, 2));
      
      return newJob;
    } catch (error) {
      throw new Error('Failed to create job');
    }
  }

  static async initializeSampleJobs(): Promise<void> {
    const existingJobs = await this.getAllJobs();
    if (existingJobs.length > 0) return;

    const sampleJobs: Omit<Job, 'id'>[] = [
      {
        title: 'Senior React Developer',
        company: 'TechCorp Solutions',
        location: 'New York, NY',
        type: 'full-time',
        salary: { min: 90000, max: 130000, currency: 'USD' },
        description: 'We are looking for an experienced React developer to join our dynamic team.',
        requirements: ['5+ years React experience', 'TypeScript proficiency', 'Node.js knowledge'],
        benefits: ['Health insurance', 'Remote work options', '401k matching'],
        postedDate: new Date().toISOString(),
        expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        source: 'company-website',
        url: 'https://example.com/job/1',
        isActive: true,
      },
      {
        title: 'Product Manager',
        company: 'Innovation Labs',
        location: 'San Francisco, CA',
        type: 'full-time',
        salary: { min: 110000, max: 150000, currency: 'USD' },
        description: 'Lead product development and strategy for our cutting-edge applications.',
        requirements: ['3+ years product management', 'Agile methodology', 'Data analysis skills'],
        benefits: ['Equity options', 'Flexible hours', 'Learning budget'],
        postedDate: new Date().toISOString(),
        expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        source: 'linkedin',
        url: 'https://example.com/job/2',
        isActive: true,
      },
      {
        title: 'UX/UI Designer',
        company: 'Creative Studio',
        location: 'Remote',
        type: 'remote',
        salary: { min: 70000, max: 95000, currency: 'USD' },
        description: 'Design beautiful and intuitive user experiences for web and mobile applications.',
        requirements: ['Portfolio required', 'Figma proficiency', 'User research experience'],
        benefits: ['Remote work', 'Design tools budget', 'Conference attendance'],
        postedDate: new Date().toISOString(),
        expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        source: 'indeed',
        url: 'https://example.com/job/3',
        isActive: true,
      }
    ];

    for (const jobData of sampleJobs) {
      await this.createJob(jobData);
    }
  }
}
export interface User {
  id: string;
  groupId: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  avatar?: string;
  userType: 'job_seeker' | 'employer';
  skills: string[];
  experience: string;
  preferences: UserPreferences;
  resume?: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserWithPassword extends User {
  password: string;
}

export interface JobSeeker extends User {
  userType: 'job_seeker';
  portfolio?: string;
  education: Education[];
  workHistory: WorkExperience[];
}

export interface Employer extends User {
  userType: 'employer';
  companyName: string;
  companySize: string;
  industry: string;
  website?: string;
  description: string;
  jobsPosted: string[];
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
}

export interface WorkExperience {
  title: string;
  company: string;
  duration: string;
  description: string;
}

export interface UserPreferences {
  jobTypes: string[];
  locations: string[];
  salaryRange: {
    min: number;
    max: number;
  };
  remoteWork: boolean;
  industries: string[];
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'full-time' | 'part-time' | 'contract' | 'remote';
  salary?: {
    min: number;
    max: number;
    currency: string;
  };
  description: string;
  requirements: string[];
  benefits: string[];
  postedDate: string;
  expiryDate: string;
  source: string;
  url: string;
  isActive: boolean;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
}

export interface ChatMessage {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: string;
}

export interface JobFilter {
  keywords?: string;
  location?: string;
  jobType?: string;
  salaryMin?: number;
  salaryMax?: number;
  datePosted?: string;
  company?: string;
}
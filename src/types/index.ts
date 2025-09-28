export interface User {
  id: string;
  groupId: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
  avatar?: string;
  skills: string[];
  experience: string;
  preferences: UserPreferences;
  resume?: string;
  createdAt: string;
  updatedAt: string;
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
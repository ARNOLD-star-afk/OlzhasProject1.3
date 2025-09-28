# JobHub AI - Smart Job Search Platform

A comprehensive job search platform powered by AI technology, featuring real-time job posting collection, intelligent matching, and personalized career guidance.

## Features

### 🔍 Job Posting Collection
- **Multi-source Integration**: Automatically collects job postings from verified sources (LinkedIn, Indeed, etc.)
- **Smart Filtering**: Advanced filtering by date, location, job title, salary, and other criteria
- **Real-time Updates**: Job postings updated every 2-3 hours for the latest opportunities
- **Verified Employers**: All job postings from legitimate, verified companies

### 🤖 AI Career Assistant
- **Intelligent Chatbot**: Interactive AI assistant for career guidance
- **Skill Analysis**: AI analyzes user skills and experience for personalized recommendations
- **Resume Optimization**: Get AI-powered suggestions to improve your resume
- **Interview Preparation**: Practice questions and get tips for successful interviews
- **Career Path Guidance**: Personalized advice on skill development and career progression

### 👤 User Management
- **Secure Authentication**: JWT-based authentication system
- **Individual User Data**: Each account stored in separate JSON files with unique IDs
- **Profile Management**: Comprehensive user profiles with skills, experience, and preferences
- **Dashboard Analytics**: Personal dashboard with job application tracking and insights

### 🎨 Modern Design
- **Responsive Design**: Beautiful, mobile-first design that works on all devices
- **Smooth Animations**: Framer Motion animations for enhanced user experience
- **Interactive Components**: Hover effects, transitions, and micro-interactions
- **Contact Widget**: Floating contact widget with WhatsApp and email integration

## Technology Stack

### Frontend
- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Animation library for smooth transitions
- **Lucide React**: Beautiful icon library

### Backend
- **Next.js API Routes**: Serverless API endpoints
- **JSON File Storage**: User data stored in individual JSON files
- **JWT Authentication**: Secure token-based authentication
- **bcryptjs**: Password hashing and security

### Key Libraries
- **React Hook Form**: Form handling and validation
- **React Hot Toast**: Notification system
- **React Select**: Advanced dropdown components
- **Axios**: HTTP client for API requests

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   │   ├── auth/          # Authentication endpoints
│   │   └── jobs/          # Job-related endpoints
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # User dashboard
│   ├── jobs/              # Job listing and details
│   ├── ai-assistant/      # AI chatbot interface
│   ├── about/             # About page
│   └── contact/           # Contact page
├── components/            # Reusable components
│   ├── ui/                # UI components
│   ├── layout/            # Layout components
│   └── forms/             # Form components
├── lib/                   # Utility libraries
│   ├── auth.ts            # Authentication service
│   └── jobs.ts            # Job management service
├── types/                 # TypeScript type definitions
└── utils/                 # Utility functions

data/
├── users/                 # Individual user JSON files
└── jobs/                  # Job postings data
```

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd jobhub-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.local.example .env.local
   ```
   Update the environment variables in `.env.local`

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Features Overview

### Authentication System
- Secure user registration and login
- Password hashing with bcryptjs
- JWT token-based authentication
- Individual user data storage in JSON files
- Unique user and group ID generation

### Job Search & Filtering
- Advanced search with multiple criteria
- Real-time filtering and sorting
- Job type categorization (full-time, part-time, contract, remote)
- Salary range filtering
- Location-based search
- Company-specific filtering

### AI Assistant Features
- Interactive chat interface
- Career guidance and advice
- Resume improvement suggestions
- Interview preparation tips
- Skill development recommendations
- Personalized job matching

### User Dashboard
- Personal statistics and analytics
- Recommended job listings
- Application tracking
- Profile completion progress
- Quick action buttons
- Market insights

### Contact & Support
- Contact form with multiple subjects
- Live chat widget integration
- WhatsApp and email contact options
- FAQ section
- Business hours and location info

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Jobs
- `GET /api/jobs` - Get all jobs with filtering
- `GET /api/jobs/[id]` - Get specific job details
- `POST /api/jobs` - Create new job posting

## Data Storage

### User Data Structure
Each user account is stored in a separate JSON file with the following structure:
```json
{
  "id": "unique-user-id",
  "groupId": "unique-group-id",
  "email": "user@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "skills": ["React", "Node.js"],
  "experience": "5 years in web development",
  "preferences": {
    "jobTypes": ["full-time", "remote"],
    "locations": ["New York", "Remote"],
    "salaryRange": { "min": 80000, "max": 120000 },
    "remoteWork": true,
    "industries": ["Technology"]
  },
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

### Job Data Structure
```json
{
  "id": "unique-job-id",
  "title": "Senior React Developer",
  "company": "TechCorp Solutions",
  "location": "New York, NY",
  "type": "full-time",
  "salary": { "min": 90000, "max": 130000, "currency": "USD" },
  "description": "Job description...",
  "requirements": ["5+ years React experience"],
  "benefits": ["Health insurance", "Remote work"],
  "postedDate": "2024-01-01T00:00:00.000Z",
  "source": "linkedin",
  "isActive": true
}
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support, email support@jobhub-ai.com or join our community chat.

---

Built with ❤️ by the JobHub AI team
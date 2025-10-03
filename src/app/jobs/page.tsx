'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Search, MapPin, Filter, Briefcase } from 'lucide-react'
import { Job, JobFilter } from '@/types'
import JobCard from '@/components/ui/JobCard'

export default function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>([])
  const [filteredJobs, setFilteredJobs] = useState<Job[]>([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState<JobFilter>({})

  useEffect(() => {
    const mockJobs: Job[] = [
      {
        id: '1',
        title: 'Senior React Developer',
        company: 'TechCorp Solutions',
        location: 'New York, NY',
        type: 'full-time',
        salary: { min: 90000, max: 130000, currency: 'USD' },
        description: 'We are looking for an experienced React developer to join our dynamic team.',
        requirements: ['5+ years React experience', 'TypeScript proficiency', 'Node.js knowledge'],
        benefits: ['Health insurance', 'Remote work options', '401k matching'],
        postedDate: '2024-01-15T10:00:00Z',
        expiryDate: '2024-02-15T23:59:59Z',
        source: 'linkedin',
        url: 'https://example.com/apply',
        isActive: true
      },
      {
        id: '2',
        title: 'Product Manager',
        company: 'Innovation Labs',
        location: 'San Francisco, CA',
        type: 'full-time',
        salary: { min: 110000, max: 150000, currency: 'USD' },
        description: 'Lead product development and strategy for our cutting-edge applications.',
        requirements: ['3+ years product management', 'Agile methodology', 'Data analysis skills'],
        benefits: ['Equity options', 'Flexible hours', 'Learning budget'],
        postedDate: '2024-01-14T10:00:00Z',
        expiryDate: '2024-02-14T23:59:59Z',
        source: 'indeed',
        url: 'https://example.com/apply',
        isActive: true
      },
      {
        id: '3',
        title: 'UX/UI Designer',
        company: 'Creative Studio',
        location: 'Remote',
        type: 'remote',
        salary: { min: 70000, max: 95000, currency: 'USD' },
        description: 'Design beautiful and intuitive user experiences for web and mobile applications.',
        requirements: ['Portfolio required', 'Figma proficiency', 'User research experience'],
        benefits: ['Remote work', 'Design tools budget', 'Conference attendance'],
        postedDate: '2024-01-13T10:00:00Z',
        expiryDate: '2024-02-13T23:59:59Z',
        source: 'company-website',
        url: 'https://example.com/apply',
        isActive: true
      }
    ]

    setTimeout(() => {
      setJobs(mockJobs)
      setFilteredJobs(mockJobs)
      setLoading(false)
    }, 500)
  }, [])

  useEffect(() => {
    let filtered = [...jobs]

    if (filters.keywords) {
      filtered = filtered.filter(job =>
        job.title.toLowerCase().includes(filters.keywords!.toLowerCase()) ||
        job.description.toLowerCase().includes(filters.keywords!.toLowerCase())
      )
    }

    if (filters.location) {
      filtered = filtered.filter(job =>
        job.location.toLowerCase().includes(filters.location!.toLowerCase())
      )
    }

    if (filters.jobType) {
      filtered = filtered.filter(job => job.type === filters.jobType)
    }

    setFilteredJobs(filtered)
  }, [jobs, filters])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900 pt-20">
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-100 mb-4">Find Your Perfect Job</h1>
          <p className="text-gray-400 text-lg">
            Discover {filteredJobs.length} job opportunities from top companies
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card mb-8 max-w-4xl mx-auto"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Job title or keywords"
                value={filters.keywords || ''}
                onChange={(e) => setFilters({ ...filters, keywords: e.target.value })}
                className="input-field pl-10"
              />
            </div>

            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Location"
                value={filters.location || ''}
                onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                className="input-field pl-10"
              />
            </div>

            <div className="relative">
              <Briefcase className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-400 w-5 h-5" />
              <select
                value={filters.jobType || ''}
                onChange={(e) => setFilters({ ...filters, jobType: e.target.value })}
                className="input-field pl-10 appearance-none"
              >
                <option value="">All Types</option>
                <option value="full-time">Full-time</option>
                <option value="part-time">Part-time</option>
                <option value="contract">Contract</option>
                <option value="remote">Remote</option>
              </select>
            </div>

            <button className="btn-primary flex items-center justify-center space-x-2">
              <Filter className="w-5 h-5" />
              <span>Search</span>
            </button>
          </div>
        </motion.div>

        {/* Job Listings */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-gray-100">
            {filteredJobs.length} Jobs Found
          </h2>
          <select className="btn-secondary">
            <option>Sort by: Relevance</option>
            <option>Sort by: Date</option>
            <option>Sort by: Salary</option>
          </select>
        </div>

        <div className="space-y-6">
          {filteredJobs.map((job, index) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <JobCard job={job} />
            </motion.div>
          ))}
        </div>

        {filteredJobs.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <Briefcase className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-300 mb-2">No jobs found</h3>
            <p className="text-gray-500">Try adjusting your search criteria</p>
          </motion.div>
        )}
      </div>
    </div>
  )
}
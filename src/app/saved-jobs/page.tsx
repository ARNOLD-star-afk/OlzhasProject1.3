'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Bookmark, Search, Filter, Trash2, ExternalLink } from 'lucide-react'
import Link from 'next/link'
import JobCard from '@/components/ui/JobCard'
import { Job } from '@/types'

export default function SavedJobsPage() {
  const [savedJobs, setSavedJobs] = useState<Job[]>([])
  const [filteredJobs, setFilteredJobs] = useState<Job[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const mockSavedJobs: Job[] = [
      {
        id: '1',
        title: 'Senior React Developer',
        company: 'TechCorp Solutions',
        location: 'New York, NY',
        type: 'full-time',
        salary: { min: 90000, max: 130000, currency: 'USD' },
        description: 'We are looking for an experienced React developer...',
        requirements: ['5+ years React experience', 'TypeScript proficiency'],
        benefits: ['Health insurance', 'Remote work options'],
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
        description: 'Lead product development and strategy...',
        requirements: ['3+ years product management', 'Agile methodology'],
        benefits: ['Equity options', 'Flexible hours'],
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
        description: 'Design beautiful and intuitive user experiences...',
        requirements: ['Portfolio required', 'Figma proficiency'],
        benefits: ['Remote work', 'Design tools budget'],
        postedDate: '2024-01-13T10:00:00Z',
        expiryDate: '2024-02-13T23:59:59Z',
        source: 'company-website',
        url: 'https://example.com/apply',
        isActive: true
      }
    ]

    setTimeout(() => {
      setSavedJobs(mockSavedJobs)
      setFilteredJobs(mockSavedJobs)
      setLoading(false)
    }, 500)
  }, [])

  useEffect(() => {
    let filtered = savedJobs

    if (searchTerm) {
      filtered = filtered.filter(job =>
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (filterType) {
      filtered = filtered.filter(job => job.type === filterType)
    }

    setFilteredJobs(filtered)
  }, [searchTerm, filterType, savedJobs])

  const removeSavedJob = (jobId: string) => {
    setSavedJobs(prev => prev.filter(job => job.id !== jobId))
  }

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
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-100 mb-2">Saved Jobs</h1>
              <p className="text-gray-400">
                {savedJobs.length} job{savedJobs.length !== 1 ? 's' : ''} saved
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <Bookmark className="w-8 h-8 text-purple-400" />
            </div>
          </div>

          {/* Search and Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card mb-8"
          >
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search saved jobs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input-field pl-10"
                />
              </div>
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="input-field pl-10 pr-8 appearance-none"
                >
                  <option value="">All Types</option>
                  <option value="full-time">Full-time</option>
                  <option value="part-time">Part-time</option>
                  <option value="contract">Contract</option>
                  <option value="remote">Remote</option>
                </select>
              </div>
            </div>
          </motion.div>

          {/* Jobs List */}
          {filteredJobs.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-12"
            >
              <Bookmark className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-gray-300 mb-2">
                {searchTerm || filterType ? 'No jobs match your filters' : 'No saved jobs yet'}
              </h2>
              <p className="text-gray-500 mb-6">
                {searchTerm || filterType 
                  ? 'Try adjusting your search or filters'
                  : 'Start saving jobs you\'re interested in to see them here'
                }
              </p>
              {!searchTerm && !filterType && (
                <Link href="/jobs" className="btn-primary">
                  Browse Jobs
                </Link>
              )}
            </motion.div>
          ) : (
            <div className="space-y-6">
              {filteredJobs.map((job, index) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="relative group"
                >
                  <div className="card">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <JobCard job={job} />
                      </div>
                      <div className="flex flex-col space-y-2 ml-4">
                        <button
                          onClick={() => removeSavedJob(job.id)}
                          className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-900/20 rounded-lg transition-colors"
                          title="Remove from saved jobs"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                        <Link
                          href={`/jobs/${job.id}`}
                          className="p-2 text-gray-400 hover:text-purple-400 hover:bg-purple-900/20 rounded-lg transition-colors"
                          title="View details"
                        >
                          <ExternalLink className="w-5 h-5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Quick Actions */}
          {savedJobs.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-12 text-center"
            >
              <div className="card inline-block">
                <h3 className="text-lg font-semibold text-gray-100 mb-4">Quick Actions</h3>
                <div className="flex space-x-4">
                  <Link href="/jobs" className="btn-secondary">
                    Find More Jobs
                  </Link>
                  <button className="btn-primary">
                    Apply to All
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}
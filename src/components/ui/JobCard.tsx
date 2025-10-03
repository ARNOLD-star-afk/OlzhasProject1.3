'use client'

import { motion } from 'framer-motion'
import { MapPin, Clock, DollarSign, Building, Bookmark, ExternalLink } from 'lucide-react'
import Link from 'next/link'
import { Job } from '@/types'

interface JobCardProps {
  job: Job
}

const JobCard = ({ job }: JobCardProps) => {
  const formatSalary = (salary: Job['salary']) => {
    if (!salary) return 'Salary not specified'
    return `$${salary.min.toLocaleString()} - $${salary.max.toLocaleString()} ${salary.currency}`
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffTime = Math.abs(now.getTime() - date.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays === 1) return '1 day ago'
    if (diffDays < 7) return `${diffDays} days ago`
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`
    return `${Math.ceil(diffDays / 30)} months ago`
  }

  const getJobTypeColor = (type: string) => {
    switch (type) {
      case 'full-time': return 'bg-green-600 text-white'
      case 'part-time': return 'bg-blue-600 text-white'
      case 'contract': return 'bg-orange-600 text-white'
      case 'remote': return 'bg-purple-600 text-white'
      default: return 'bg-gray-600 text-white'
    }
  }

  return (
    <motion.div
      whileHover={{ y: -2 }}
      className="card group cursor-pointer relative overflow-hidden"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between">
        <div className="flex-1">
          <div className="flex items-start justify-between mb-3">
            <div>
              <Link href={`/jobs/${job.id}`}>
                <h3 className="text-xl font-semibold text-gray-100 group-hover:text-purple-400 transition-colors duration-200">
                  {job.title}
                </h3>
              </Link>
              <div className="flex items-center space-x-2 mt-1">
                <Building className="w-4 h-4 text-gray-400" />
                <span className="text-gray-300 font-medium">{job.company}</span>
              </div>
            </div>
            <button className="p-2 hover:bg-gray-700 rounded-lg transition-colors duration-200">
              <Bookmark className="w-5 h-5 text-gray-400 hover:text-purple-400" />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-4 mb-4">
            <div className="flex items-center space-x-1 text-gray-400">
              <MapPin className="w-4 h-4 text-purple-400" />
              <span className="text-sm">{job.location}</span>
            </div>
            <div className="flex items-center space-x-1 text-gray-400">
              <Clock className="w-4 h-4 text-orange-400" />
              <span className="text-sm">{formatDate(job.postedDate)}</span>
            </div>
            <div className="flex items-center space-x-1 text-gray-400">
              <DollarSign className="w-4 h-4 text-green-400" />
              <span className="text-sm">{formatSalary(job.salary)}</span>
            </div>
          </div>

          <p className="text-gray-300 text-sm mb-4 line-clamp-2">
            {job.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-4">
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getJobTypeColor(job.type)}`}>
              {job.type.charAt(0).toUpperCase() + job.type.slice(1)}
            </span>
            {job.requirements.slice(0, 3).map((req, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-gray-700 text-gray-200 rounded-full text-xs border border-gray-600"
              >
                {req}
              </span>
            ))}
            {job.requirements.length > 3 && (
              <span className="px-3 py-1 bg-gray-700 text-gray-200 rounded-full text-xs border border-gray-600">
                +{job.requirements.length - 3} more
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-col space-y-2 md:ml-6">
          <Link href={`/jobs/${job.id}`}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary w-full md:w-auto"
            >
              View Details
            </motion.button>
          </Link>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.open(job.url, '_blank')}
            className="btn-secondary w-full md:w-auto flex items-center justify-center space-x-2"
          >
            <span>Apply Now</span>
            <ExternalLink className="w-4 h-4" />
          </motion.button>
        </div>
      </div>

      {/* Hover Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 to-orange-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200 -z-10 rounded-xl"></div>
    </motion.div>
  )
}

export default JobCard
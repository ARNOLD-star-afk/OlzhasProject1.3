'use client'

import { motion } from 'framer-motion'
import { MapPin, Clock, DollarSign, Briefcase } from 'lucide-react'
import Link from 'next/link'
import { Job } from '@/types'

interface JobCardProps {
  job: Job
}

export default function JobCard({ job }: JobCardProps) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      className="card"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <Link href={`/jobs/${job.id}`}>
            <h3 className="text-xl font-semibold text-gray-100 hover:text-purple-400 transition-colors mb-2">
              {job.title}
            </h3>
          </Link>
          <p className="text-gray-300 font-medium mb-3">{job.company}</p>
        </div>
        <div className="text-right">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
            job.type === 'full-time' ? 'bg-green-900/30 text-green-400' :
            job.type === 'part-time' ? 'bg-blue-900/30 text-blue-400' :
            job.type === 'contract' ? 'bg-orange-900/30 text-orange-400' :
            'bg-purple-900/30 text-purple-400'
          }`}>
            {job.type}
          </span>
        </div>
      </div>

      <div className="flex items-center space-x-6 text-sm text-gray-400 mb-4">
        <span className="flex items-center">
          <MapPin className="w-4 h-4 mr-1 text-purple-400" />
          {job.location}
        </span>
        {job.salary && (
          <span className="flex items-center">
            <DollarSign className="w-4 h-4 mr-1 text-green-400" />
            ${job.salary.min.toLocaleString()} - ${job.salary.max.toLocaleString()}
          </span>
        )}
        <span className="flex items-center">
          <Clock className="w-4 h-4 mr-1 text-blue-400" />
          {new Date(job.postedDate).toLocaleDateString()}
        </span>
      </div>

      <p className="text-gray-400 text-sm mb-4 line-clamp-2">{job.description}</p>

      <div className="flex items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {job.requirements.slice(0, 3).map((req, index) => (
            <span key={index} className="px-2 py-1 bg-gray-700/50 text-gray-300 text-xs rounded">
              {req}
            </span>
          ))}
        </div>
        <Link href={`/jobs/${job.id}`} className="btn-primary text-sm">
          View Details
        </Link>
      </div>
    </motion.div>
  )
}
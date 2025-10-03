'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, MapPin, Clock, DollarSign, Building, Bookmark, ExternalLink, Share2 } from 'lucide-react'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import { Job } from '@/types'

export default function JobDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const [job, setJob] = useState<Job | null>(null)
  const [loading, setLoading] = useState(true)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const mockJob: Job = {
      id: params.id as string,
      title: 'Senior React Developer',
      company: 'TechCorp Solutions',
      location: 'New York, NY',
      type: 'full-time',
      salary: { min: 90000, max: 130000, currency: 'USD' },
      description: 'We are looking for an experienced React developer to join our dynamic team. You will be responsible for developing user interface components and implementing them following well-known React.js workflows.',
      requirements: ['5+ years React experience', 'TypeScript proficiency', 'Node.js knowledge', 'Git version control'],
      benefits: ['Health insurance', 'Remote work options', '401k matching', 'Professional development budget'],
      postedDate: '2024-01-15T10:00:00Z',
      expiryDate: '2024-02-15T23:59:59Z',
      source: 'linkedin',
      url: 'https://example.com/apply',
      isActive: true
    }
    
    setTimeout(() => {
      setJob(mockJob)
      setLoading(false)
    }, 500)
  }, [params.id])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
      </div>
    )
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-100 mb-4">Job Not Found</h1>
          <Link href="/jobs" className="btn-primary">Back to Jobs</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900 pt-20">
      <div className="container mx-auto px-4 py-8">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => router.back()}
          className="flex items-center space-x-2 text-gray-400 hover:text-purple-400 mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Jobs</span>
        </motion.button>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="card"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-gray-100 mb-2">{job.title}</h1>
                  <div className="flex items-center space-x-4 text-gray-400 mb-4">
                    <div className="flex items-center space-x-1">
                      <Building className="w-5 h-5 text-purple-400" />
                      <span className="text-lg font-medium text-gray-300">{job.company}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-4 h-4 text-orange-400" />
                      <span>{job.location}</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <span className="px-3 py-1 bg-purple-600 text-white rounded-full text-sm font-medium">
                      {job.type.charAt(0).toUpperCase() + job.type.slice(1)}
                    </span>
                    {job.salary && (
                      <span className="px-3 py-1 bg-green-600 text-white rounded-full text-sm font-medium">
                        ${job.salary.min.toLocaleString()} - ${job.salary.max.toLocaleString()}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setSaved(!saved)}
                    className={`p-3 rounded-lg transition-colors ${saved ? 'bg-purple-600 text-white' : 'bg-gray-700 text-gray-400 hover:text-purple-400'}`}
                  >
                    <Bookmark className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-xl font-semibold text-gray-100 mb-4">Job Description</h2>
                <p className="text-gray-300 leading-relaxed">{job.description}</p>
              </div>

              <div className="mb-8">
                <h2 className="text-xl font-semibold text-gray-100 mb-4">Requirements</h2>
                <ul className="space-y-2">
                  {job.requirements.map((req, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-300">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-gray-100 mb-4">Benefits</h2>
                <div className="grid md:grid-cols-2 gap-3">
                  {job.benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-gray-300">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="card"
            >
              <h3 className="text-lg font-semibold text-gray-100 mb-4">Apply Now</h3>
              <div className="space-y-3">
                <button
                  onClick={() => window.open(job.url, '_blank')}
                  className="w-full btn-primary flex items-center justify-center space-x-2"
                >
                  <span>Apply on Company Site</span>
                  <ExternalLink className="w-4 h-4" />
                </button>
                <button className="w-full btn-secondary">Quick Apply</button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="card"
            >
              <h3 className="text-lg font-semibold text-gray-100 mb-4">Job Information</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Posted</span>
                  <span className="text-gray-300">
                    {new Date(job.postedDate).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Source</span>
                  <span className="text-gray-300 capitalize">{job.source}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
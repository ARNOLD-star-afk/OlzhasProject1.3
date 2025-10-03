'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FileText, Calendar, Clock, CheckCircle, XCircle, AlertCircle, ExternalLink } from 'lucide-react'
import Link from 'next/link'

interface Application {
  id: string
  jobTitle: string
  company: string
  appliedDate: string
  status: 'pending' | 'reviewing' | 'interview' | 'rejected' | 'accepted'
  jobId: string
  notes?: string
}

export default function ApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<string>('all')

  useEffect(() => {
    const mockApplications: Application[] = [
      {
        id: '1',
        jobTitle: 'Senior React Developer',
        company: 'TechCorp Solutions',
        appliedDate: '2024-01-15T10:00:00Z',
        status: 'interview',
        jobId: '1',
        notes: 'Technical interview scheduled for next week'
      },
      {
        id: '2',
        jobTitle: 'Product Manager',
        company: 'Innovation Labs',
        appliedDate: '2024-01-14T10:00:00Z',
        status: 'reviewing',
        jobId: '2'
      },
      {
        id: '3',
        jobTitle: 'UX/UI Designer',
        company: 'Creative Studio',
        appliedDate: '2024-01-13T10:00:00Z',
        status: 'pending',
        jobId: '3'
      },
      {
        id: '4',
        jobTitle: 'Full Stack Developer',
        company: 'StartupXYZ',
        appliedDate: '2024-01-12T10:00:00Z',
        status: 'rejected',
        jobId: '4',
        notes: 'Position filled internally'
      },
      {
        id: '5',
        jobTitle: 'Frontend Engineer',
        company: 'BigTech Corp',
        appliedDate: '2024-01-10T10:00:00Z',
        status: 'accepted',
        jobId: '5',
        notes: 'Offer received! Starting next month'
      }
    ]

    setTimeout(() => {
      setApplications(mockApplications)
      setLoading(false)
    }, 500)
  }, [])

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-500" />
      case 'reviewing':
        return <AlertCircle className="w-5 h-5 text-blue-500" />
      case 'interview':
        return <Calendar className="w-5 h-5 text-purple-500" />
      case 'rejected':
        return <XCircle className="w-5 h-5 text-red-500" />
      case 'accepted':
        return <CheckCircle className="w-5 h-5 text-green-500" />
      default:
        return <Clock className="w-5 h-5 text-gray-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-600 text-white'
      case 'reviewing':
        return 'bg-blue-600 text-white'
      case 'interview':
        return 'bg-purple-600 text-white'
      case 'rejected':
        return 'bg-red-600 text-white'
      case 'accepted':
        return 'bg-green-600 text-white'
      default:
        return 'bg-gray-600 text-white'
    }
  }

  const filteredApplications = filter === 'all' 
    ? applications 
    : applications.filter(app => app.status === filter)

  const statusCounts = {
    all: applications.length,
    pending: applications.filter(app => app.status === 'pending').length,
    reviewing: applications.filter(app => app.status === 'reviewing').length,
    interview: applications.filter(app => app.status === 'interview').length,
    rejected: applications.filter(app => app.status === 'rejected').length,
    accepted: applications.filter(app => app.status === 'accepted').length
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
              <h1 className="text-3xl font-bold text-gray-100 mb-2">My Applications</h1>
              <p className="text-gray-400">
                Track your job applications and their status
              </p>
            </div>
            <FileText className="w-8 h-8 text-purple-400" />
          </div>

          {/* Status Filter Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card mb-8"
          >
            <div className="flex flex-wrap gap-2">
              {[
                { key: 'all', label: 'All Applications' },
                { key: 'pending', label: 'Pending' },
                { key: 'reviewing', label: 'Under Review' },
                { key: 'interview', label: 'Interview' },
                { key: 'accepted', label: 'Accepted' },
                { key: 'rejected', label: 'Rejected' }
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setFilter(tab.key)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    filter === tab.key
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  {tab.label} ({statusCounts[tab.key as keyof typeof statusCounts]})
                </button>
              ))}
            </div>
          </motion.div>

          {/* Applications List */}
          {filteredApplications.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-12"
            >
              <FileText className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-gray-300 mb-2">
                No applications found
              </h2>
              <p className="text-gray-500 mb-6">
                {filter === 'all' 
                  ? 'You haven\'t applied to any jobs yet'
                  : `No applications with status: ${filter}`
                }
              </p>
              <Link href="/jobs" className="btn-primary">
                Browse Jobs
              </Link>
            </motion.div>
          ) : (
            <div className="space-y-4">
              {filteredApplications.map((application, index) => (
                <motion.div
                  key={application.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="card hover:border-purple-500/30 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 mt-1">
                          {getStatusIcon(application.status)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h3 className="text-lg font-semibold text-gray-100 mb-1">
                                {application.jobTitle}
                              </h3>
                              <p className="text-gray-300 font-medium">
                                {application.company}
                              </p>
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(application.status)}`}>
                                {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
                              </span>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-4 text-sm text-gray-400 mb-3">
                            <span>Applied: {new Date(application.appliedDate).toLocaleDateString()}</span>
                            <span>•</span>
                            <span>{Math.floor((Date.now() - new Date(application.appliedDate).getTime()) / (1000 * 60 * 60 * 24))} days ago</span>
                          </div>

                          {application.notes && (
                            <div className="bg-gray-700/50 rounded-lg p-3 mb-3">
                              <p className="text-gray-300 text-sm">{application.notes}</p>
                            </div>
                          )}

                          <div className="flex items-center space-x-3">
                            <Link
                              href={`/jobs/${application.jobId}`}
                              className="text-purple-400 hover:text-purple-300 text-sm font-medium flex items-center space-x-1"
                            >
                              <span>View Job</span>
                              <ExternalLink className="w-3 h-3" />
                            </Link>
                            <button className="text-gray-400 hover:text-gray-300 text-sm font-medium">
                              Add Note
                            </button>
                            <button className="text-gray-400 hover:text-gray-300 text-sm font-medium">
                              Update Status
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Summary Stats */}
          {applications.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-12 grid md:grid-cols-3 gap-6"
            >
              <div className="card text-center">
                <h3 className="text-2xl font-bold text-gray-100 mb-2">
                  {applications.length}
                </h3>
                <p className="text-gray-400">Total Applications</p>
              </div>
              <div className="card text-center">
                <h3 className="text-2xl font-bold text-green-400 mb-2">
                  {statusCounts.accepted}
                </h3>
                <p className="text-gray-400">Offers Received</p>
              </div>
              <div className="card text-center">
                <h3 className="text-2xl font-bold text-purple-400 mb-2">
                  {statusCounts.interview}
                </h3>
                <p className="text-gray-400">Interviews Scheduled</p>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}
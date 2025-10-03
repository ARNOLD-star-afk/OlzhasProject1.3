'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { User, Briefcase, Heart, TrendingUp, Settings, Bell, Search, MapPin, FileText, Bookmark } from 'lucide-react'
import Link from 'next/link'
import { Job, User as UserType } from '@/types'

export default function DashboardPage() {
  const [user, setUser] = useState<UserType | null>(null)
  const [recommendedJobs, setRecommendedJobs] = useState<Job[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const mockUser: UserType = {
      id: '1',
      groupId: 'group-1',
      email: 'john.doe@example.com',
      password: '',
      firstName: 'John',
      lastName: 'Doe',
      skills: ['React', 'TypeScript', 'Node.js'],
      experience: '5+ years in full-stack development',
      preferences: {
        jobTypes: ['full-time', 'remote'],
        locations: ['New York', 'Remote'],
        salaryRange: { min: 80000, max: 120000 },
        remoteWork: true,
        industries: ['Technology']
      },
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-15T00:00:00Z'
    }

    const mockJobs: Job[] = [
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
      }
    ]

    setTimeout(() => {
      setUser(mockUser)
      setRecommendedJobs(mockJobs)
      setLoading(false)
    }, 500)
  }, [])

  const stats = [
    {
      icon: <FileText className="w-6 h-6" />,
      title: 'Job Applications',
      value: '12',
      change: '+3 this week',
      color: 'text-blue-400 bg-blue-900/20',
      link: '/applications'
    },
    {
      icon: <Bookmark className="w-6 h-6" />,
      title: 'Saved Jobs',
      value: '8',
      change: '+2 this week',
      color: 'text-purple-400 bg-purple-900/20',
      link: '/saved-jobs'
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: 'Profile Views',
      value: '24',
      change: '+8 this week',
      color: 'text-green-400 bg-green-900/20',
      link: '/profile'
    },
    {
      icon: <Bell className="w-6 h-6" />,
      title: 'New Matches',
      value: '5',
      change: 'Today',
      color: 'text-orange-400 bg-orange-900/20',
      link: '/jobs'
    }
  ]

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
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-100 mb-2">
                Welcome back, {user?.firstName}!
              </h1>
              <p className="text-gray-400">Here's what's happening with your job search</p>
            </div>
            <div className="mt-4 md:mt-0 flex space-x-3">
              <Link href="/settings" className="btn-secondary flex items-center space-x-2">
                <Settings className="w-4 h-4" />
                <span>Settings</span>
              </Link>
              <Link href="/profile" className="btn-primary flex items-center space-x-2">
                <User className="w-4 h-4" />
                <span>Edit Profile</span>
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link href={stat.link} className="block">
                <div className="card hover:border-purple-500/30 transition-colors cursor-pointer">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-400 mb-1">{stat.title}</p>
                      <p className="text-2xl font-bold text-gray-100">{stat.value}</p>
                      <p className="text-xs text-gray-500">{stat.change}</p>
                    </div>
                    <div className={`p-3 rounded-lg ${stat.color}`}>
                      {stat.icon}
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Recommended Jobs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-semibold text-gray-100">Recommended for You</h2>
                <Link href="/jobs" className="text-purple-400 hover:text-purple-300 font-medium">
                  View All
                </Link>
              </div>
              <div className="space-y-4">
                {recommendedJobs.map((job, index) => (
                  <motion.div
                    key={job.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="card"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <Link href={`/jobs/${job.id}`}>
                          <h3 className="text-lg font-semibold text-gray-100 hover:text-purple-400 transition-colors mb-2">
                            {job.title}
                          </h3>
                        </Link>
                        <p className="text-gray-300 font-medium mb-3">{job.company}</p>
                        <div className="flex items-center space-x-4 text-sm text-gray-400 mb-3">
                          <span className="flex items-center">
                            <MapPin className="w-4 h-4 mr-1 text-purple-400" />
                            {job.location}
                          </span>
                          {job.salary && (
                            <span className="flex items-center">
                              <span className="text-green-400">$</span>
                              ${job.salary.min.toLocaleString()}k+
                            </span>
                          )}
                        </div>
                        <p className="text-gray-400 text-sm mb-4">{job.description}</p>
                        <Link href={`/jobs/${job.id}`} className="btn-primary text-sm">
                          View Details
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Recent Activity */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="card"
            >
              <h3 className="text-xl font-semibold text-gray-100 mb-4">Recent Activity</h3>
              <div className="space-y-4">
                {[
                  { action: 'Applied to', company: 'TechCorp Solutions', role: 'Senior React Developer', time: '2 hours ago', color: 'bg-blue-500' },
                  { action: 'Saved', company: 'Innovation Labs', role: 'Product Manager', time: '1 day ago', color: 'bg-green-500' },
                  { action: 'Viewed', company: 'Creative Studio', role: 'UX/UI Designer', time: '2 days ago', color: 'bg-purple-500' }
                ].map((activity, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-gray-700/50 rounded-lg">
                    <div className={`w-2 h-2 ${activity.color} rounded-full`}></div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-200">
                        <span className="font-medium">{activity.action}</span> {activity.role} at {activity.company}
                      </p>
                      <p className="text-xs text-gray-400">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Profile Completion */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="card"
            >
              <h3 className="text-lg font-semibold text-gray-100 mb-4">Profile Completion</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Progress</span>
                  <span className="font-medium text-gray-200">75%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-gradient-to-r from-purple-500 to-orange-500 h-2 rounded-full" style={{ width: '75%' }}></div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-gray-300">Basic info completed</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-gray-300">Skills added</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <span className="text-gray-300">Add profile photo</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
              className="card"
            >
              <h3 className="text-lg font-semibold text-gray-100 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Link href="/jobs" className="w-full btn-primary text-left flex items-center space-x-2">
                  <Search className="w-4 h-4" />
                  <span>Search Jobs</span>
                </Link>
                <Link href="/profile" className="w-full btn-secondary text-left flex items-center space-x-2">
                  <User className="w-4 h-4" />
                  <span>Update Profile</span>
                </Link>
                <Link href="/ai-assistant" className="w-full btn-secondary text-left flex items-center space-x-2">
                  <Bell className="w-4 h-4" />
                  <span>AI Assistant</span>
                </Link>
              </div>
            </motion.div>

            {/* Market Insights */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className="card"
            >
              <h3 className="text-lg font-semibold text-gray-100 mb-4">Market Insights</h3>
              <div className="space-y-3">
                <div className="p-3 bg-blue-900/30 border border-blue-500/30 rounded-lg">
                  <p className="text-sm font-medium text-blue-300">Tech Jobs</p>
                  <p className="text-xs text-blue-400">+15% this month</p>
                </div>
                <div className="p-3 bg-green-900/30 border border-green-500/30 rounded-lg">
                  <p className="text-sm font-medium text-green-300">Remote Work</p>
                  <p className="text-xs text-green-400">High demand</p>
                </div>
                <div className="p-3 bg-purple-900/30 border border-purple-500/30 rounded-lg">
                  <p className="text-sm font-medium text-purple-300">Your Skills</p>
                  <p className="text-xs text-purple-400">Above average match</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
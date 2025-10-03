'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { User, Mail, Phone, MapPin, Briefcase, Edit, Save, X, Plus } from 'lucide-react'
import { User as UserType } from '@/types'

export default function ProfilePage() {
  const [user, setUser] = useState<UserType | null>(null)
  const [editing, setEditing] = useState(false)
  const [formData, setFormData] = useState<Partial<UserType>>({})

  useEffect(() => {
    const mockUser: UserType = {
      id: '1',
      groupId: 'group-1',
      email: 'john.doe@example.com',
      password: '',
      firstName: 'John',
      lastName: 'Doe',
      phone: '+1 (555) 123-4567',
      skills: ['React', 'TypeScript', 'Node.js', 'Python', 'AWS'],
      experience: '5+ years in full-stack development with expertise in modern web technologies',
      preferences: {
        jobTypes: ['full-time', 'remote'],
        locations: ['New York', 'Remote'],
        salaryRange: { min: 80000, max: 120000 },
        remoteWork: true,
        industries: ['Technology', 'Fintech']
      },
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-15T00:00:00Z'
    }
    setUser(mockUser)
    setFormData(mockUser)
  }, [])

  const handleSave = () => {
    if (user && formData) {
      setUser({ ...user, ...formData })
      setEditing(false)
    }
  }

  const handleCancel = () => {
    setFormData(user || {})
    setEditing(false)
  }

  const addSkill = (skill: string) => {
    if (skill && formData.skills && !formData.skills.includes(skill)) {
      setFormData({
        ...formData,
        skills: [...formData.skills, skill]
      })
    }
  }

  const removeSkill = (skillToRemove: string) => {
    if (formData.skills) {
      setFormData({
        ...formData,
        skills: formData.skills.filter(skill => skill !== skillToRemove)
      })
    }
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900 pt-20">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold text-gray-100">My Profile</h1>
            {!editing ? (
              <button
                onClick={() => setEditing(true)}
                className="btn-primary flex items-center space-x-2"
              >
                <Edit className="w-4 h-4" />
                <span>Edit Profile</span>
              </button>
            ) : (
              <div className="flex space-x-2">
                <button
                  onClick={handleSave}
                  className="btn-primary flex items-center space-x-2"
                >
                  <Save className="w-4 h-4" />
                  <span>Save</span>
                </button>
                <button
                  onClick={handleCancel}
                  className="btn-secondary flex items-center space-x-2"
                >
                  <X className="w-4 h-4" />
                  <span>Cancel</span>
                </button>
              </div>
            )}
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {/* Basic Information */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="card"
              >
                <h2 className="text-xl font-semibold text-gray-100 mb-6">Basic Information</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">First Name</label>
                    {editing ? (
                      <input
                        type="text"
                        value={formData.firstName || ''}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        className="input-field"
                      />
                    ) : (
                      <p className="text-gray-100">{user.firstName}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Last Name</label>
                    {editing ? (
                      <input
                        type="text"
                        value={formData.lastName || ''}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        className="input-field"
                      />
                    ) : (
                      <p className="text-gray-100">{user.lastName}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                    {editing ? (
                      <input
                        type="email"
                        value={formData.email || ''}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="input-field"
                      />
                    ) : (
                      <p className="text-gray-100">{user.email}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Phone</label>
                    {editing ? (
                      <input
                        type="tel"
                        value={formData.phone || ''}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="input-field"
                      />
                    ) : (
                      <p className="text-gray-100">{user.phone}</p>
                    )}
                  </div>
                </div>
              </motion.div>

              {/* Experience */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="card"
              >
                <h2 className="text-xl font-semibold text-gray-100 mb-6">Experience</h2>
                {editing ? (
                  <textarea
                    value={formData.experience || ''}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    rows={4}
                    className="input-field resize-none"
                    placeholder="Describe your professional experience..."
                  />
                ) : (
                  <p className="text-gray-300 leading-relaxed">{user.experience}</p>
                )}
              </motion.div>

              {/* Skills */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="card"
              >
                <h2 className="text-xl font-semibold text-gray-100 mb-6">Skills</h2>
                {editing ? (
                  <div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {formData.skills?.map((skill, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-purple-600 text-white rounded-full text-sm flex items-center space-x-2"
                        >
                          <span>{skill}</span>
                          <button
                            onClick={() => removeSkill(skill)}
                            className="hover:text-red-300"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                    <div className="flex space-x-2">
                      <input
                        type="text"
                        placeholder="Add a skill..."
                        className="input-field flex-1"
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            addSkill(e.currentTarget.value)
                            e.currentTarget.value = ''
                          }
                        }}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {user.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-purple-600 text-white rounded-full text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Profile Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="card"
              >
                <h3 className="text-lg font-semibold text-gray-100 mb-4">Profile Stats</h3>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Profile Views</span>
                    <span className="text-gray-100 font-medium">24</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Applications</span>
                    <span className="text-gray-100 font-medium">12</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Saved Jobs</span>
                    <span className="text-gray-100 font-medium">8</span>
                  </div>
                </div>
              </motion.div>

              {/* Job Preferences */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="card"
              >
                <h3 className="text-lg font-semibold text-gray-100 mb-4">Job Preferences</h3>
                <div className="space-y-4">
                  <div>
                    <span className="text-gray-400 text-sm">Job Types</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {user.preferences.jobTypes.map((type, index) => (
                        <span key={index} className="px-2 py-1 bg-gray-700 text-gray-300 rounded text-xs">
                          {type}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-400 text-sm">Salary Range</span>
                    <p className="text-gray-100">
                      ${user.preferences.salaryRange.min.toLocaleString()} - ${user.preferences.salaryRange.max.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-400 text-sm">Remote Work</span>
                    <p className="text-gray-100">{user.preferences.remoteWork ? 'Yes' : 'No'}</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
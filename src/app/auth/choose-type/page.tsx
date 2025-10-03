'use client'

import { motion } from 'framer-motion'
import { User, Briefcase, ArrowRight, CheckCircle } from 'lucide-react'
import Link from 'next/link'

export default function ChooseTypePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-orange-900 flex items-center justify-center py-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl w-full"
      >
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">Join JobHub AI</h1>
          <p className="text-gray-300 text-lg">Choose your account type to get started</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Job Seeker Card */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20"
          >
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Job Seeker</h2>
              <p className="text-gray-300">Find your dream job with AI-powered matching</p>
            </div>

            <div className="space-y-3 mb-8">
              {[
                'AI-powered job recommendations',
                'Resume optimization tools',
                'Interview preparation assistance',
                'Career guidance and tips',
                'Application tracking'
              ].map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span className="text-gray-200">{feature}</span>
                </div>
              ))}
            </div>

            <Link 
              href="/auth/register?type=job_seeker"
              className="w-full btn-primary flex items-center justify-center space-x-2"
            >
              <span>Create Job Seeker Account</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* Employer Card */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20"
          >
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Briefcase className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Employer</h2>
              <p className="text-gray-300">Find and hire the best talent efficiently</p>
            </div>

            <div className="space-y-3 mb-8">
              {[
                'Post unlimited job listings',
                'AI-powered candidate matching',
                'Advanced filtering tools',
                'Applicant tracking system',
                'Company profile management'
              ].map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span className="text-gray-200">{feature}</span>
                </div>
              ))}
            </div>

            <Link 
              href="/auth/register?type=employer"
              className="w-full btn-primary flex items-center justify-center space-x-2"
            >
              <span>Create Employer Account</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>

        <div className="text-center mt-8">
          <p className="text-gray-300">
            Already have an account?{' '}
            <Link href="/auth/login" className="text-purple-400 hover:text-purple-300 font-medium">
              Sign in here
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  )
}
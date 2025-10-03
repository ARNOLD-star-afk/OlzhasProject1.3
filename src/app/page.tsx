'use client'

import { motion } from 'framer-motion'
import { Search, Bot, Briefcase, TrendingUp, Users, Zap, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import SearchBar from '@/components/ui/SearchBar'
import FeatureCard from '@/components/ui/FeatureCard'
import StatsSection from '@/components/ui/StatsSection'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-900 via-purple-900 to-orange-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.h1 
              className="text-5xl md:text-6xl font-bold mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="block mb-4">Find Your Dream Job with</span>
              <span className="block bg-gradient-to-r from-purple-400 to-orange-400 bg-clip-text text-transparent animate-pulse-slow">AI-Powered Search</span>
            </motion.h1>
            <motion.p 
              className="text-xl mb-12 text-gray-300 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Discover thousands of job opportunities from verified sources. 
              Get personalized recommendations and AI-powered career guidance.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <SearchBar />
            </motion.div>
          </motion.div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-white opacity-10 rounded-full animate-float"></div>
        <div className="absolute bottom-20 right-10 w-16 h-16 bg-yellow-300 opacity-20 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 right-20 w-12 h-12 bg-blue-300 opacity-15 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gray-800">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl font-bold mb-8 text-gray-100">Why Choose JobHub AI?</h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
              Our platform combines cutting-edge AI technology with comprehensive job data 
              to provide you with the best job search experience.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-12">
            <FeatureCard
              icon={<Search className="w-8 h-8" />}
              title="Smart Job Matching"
              description="AI analyzes your skills and preferences to find the perfect job matches from verified sources"
              delay={0.1}
            />
            <FeatureCard
              icon={<Bot className="w-8 h-8" />}
              title="AI Career Assistant"
              description="Get personalized advice on resume improvement, skill development, and interview preparation"
              delay={0.2}
            />
            <FeatureCard
              icon={<Zap className="w-8 h-8" />}
              title="Real-time Updates"
              description="Access the latest job postings updated every 2-3 hours from LinkedIn, Indeed, and other top job sites"
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <StatsSection />

      {/* How It Works Section */}
      <section className="py-24 bg-gray-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl font-bold mb-8 text-gray-100">How It Works</h2>
            <p className="text-gray-300 text-lg">Simple steps to find your perfect job</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                step: '1',
                title: 'Create Your Profile',
                description: 'Tell us about your skills, experience, and job preferences',
                icon: <Users className="w-8 h-8" />
              },
              {
                step: '2',
                title: 'AI Matches Jobs',
                description: 'Our AI analyzes thousands of jobs and finds the best matches for you',
                icon: <Bot className="w-8 h-8" />
              },
              {
                step: '3',
                title: 'Apply & Get Hired',
                description: 'Apply to jobs with confidence using our AI-powered recommendations',
                icon: <TrendingUp className="w-8 h-8" />
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="text-center"
              >
                <div className="w-20 h-20 bg-gradient-to-r from-purple-600 to-orange-600 text-white rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold shadow-lg">
                  {item.step}
                </div>
                <div className="text-purple-400 mb-6 flex justify-center">
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold mb-4 text-gray-100">{item.title}</h3>
                <p className="text-gray-300 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 via-orange-500 to-purple-600 text-white relative overflow-hidden">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold mb-6">Ready to Find Your Next Opportunity?</h2>
            <p className="text-xl mb-8 text-gray-200">
              Join thousands of job seekers who found their dream jobs through our platform
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/choose-type" className="px-6 py-3 bg-white text-purple-600 hover:bg-gray-100 rounded-lg font-medium shadow-lg transition-all duration-200 inline-flex items-center">
                Get Started Free
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
              <Link href="/jobs" className="px-6 py-3 border-2 border-white text-white hover:bg-white hover:text-purple-600 rounded-lg font-medium transition-all duration-200">
                Browse Jobs
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
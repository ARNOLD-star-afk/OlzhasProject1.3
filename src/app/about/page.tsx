'use client'

import { motion } from 'framer-motion'
import { Users, Target, Award, Zap, Globe, Shield, Heart, TrendingUp } from 'lucide-react'

export default function AboutPage() {
  const features = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'AI-Powered Matching',
      description: 'Our advanced AI algorithms analyze your skills, experience, and preferences to find the perfect job matches.'
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: 'Global Job Network',
      description: 'Access job opportunities from verified sources including LinkedIn, Indeed, and other top job platforms worldwide.'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Verified Employers',
      description: 'All job postings are from verified companies, ensuring legitimate and quality opportunities.'
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Career Growth',
      description: 'Get personalized career advice, skill recommendations, and interview preparation to advance your career.'
    }
  ]

  const stats = [
    { number: '50,000+', label: 'Active Users' },
    { number: '25,000+', label: 'Job Postings' },
    { number: '5,000+', label: 'Partner Companies' },
    { number: '95%', label: 'Success Rate' }
  ]

  const team = [
    {
      name: 'Sarah Johnson',
      role: 'CEO & Founder',
      description: 'Former tech executive with 15+ years in talent acquisition and AI technology.',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face'
    },
    {
      name: 'Michael Chen',
      role: 'CTO',
      description: 'AI researcher and engineer specializing in machine learning and natural language processing.',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Head of Product',
      description: 'Product strategist focused on creating user-centric experiences in career technology.',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="gradient-bg text-white py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              About JobHub AI
            </h1>
            <p className="text-xl text-gray-200 mb-8">
              We're revolutionizing job search with AI technology, connecting talented individuals 
              with their dream careers through intelligent matching and personalized guidance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold text-gray-800 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 mb-6">
                At JobHub AI, we believe that finding the right job shouldn't be a matter of luck. 
                Our mission is to democratize access to career opportunities by leveraging artificial 
                intelligence to create meaningful connections between job seekers and employers.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                We're committed to making job search more efficient, personalized, and successful 
                for everyone, regardless of their background or experience level.
              </p>
              <div className="flex items-center space-x-6">
                <div className="text-center">
                  <Target className="w-12 h-12 text-primary-600 mx-auto mb-2" />
                  <p className="font-semibold text-gray-800">Precision</p>
                </div>
                <div className="text-center">
                  <Heart className="w-12 h-12 text-red-500 mx-auto mb-2" />
                  <p className="font-semibold text-gray-800">Passion</p>
                </div>
                <div className="text-center">
                  <Award className="w-12 h-12 text-yellow-500 mx-auto mb-2" />
                  <p className="font-semibold text-gray-800">Excellence</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="bg-gradient-to-r from-primary-100 to-purple-100 rounded-2xl p-8">
                <div className="grid grid-cols-2 gap-6">
                  {stats.map((stat, index) => (
                    <div key={index} className="text-center">
                      <div className="text-3xl font-bold text-primary-600 mb-2">
                        {stat.number}
                      </div>
                      <div className="text-gray-600">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-800 mb-4">What Makes Us Different</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our platform combines cutting-edge technology with human insight to deliver 
              an unparalleled job search experience.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="card text-center group hover:shadow-lg transition-all duration-200"
              >
                <div className="text-primary-600 mb-4 group-hover:scale-110 transition-transform duration-200">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Meet Our Team</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our diverse team of experts is passionate about transforming the way people find jobs 
              and build their careers.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className="card text-center group hover:shadow-lg transition-all duration-200"
              >
                <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-4 group-hover:scale-105 transition-transform duration-200">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-1">
                  {member.name}
                </h3>
                <p className="text-primary-600 font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-gray-600 text-sm">
                  {member.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Career?</h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Join thousands of professionals who have found their dream jobs through our platform. 
              Your next opportunity is just a click away.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary bg-white text-primary-600 hover:bg-gray-100">
                Get Started Today
              </button>
              <button className="btn-secondary border-white text-white hover:bg-white hover:text-primary-600">
                Learn More
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
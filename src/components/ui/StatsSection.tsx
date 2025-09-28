'use client'

import { motion } from 'framer-motion'
import { Users, Briefcase, Building, TrendingUp } from 'lucide-react'

const StatsSection = () => {
  const stats = [
    {
      icon: <Users className="w-8 h-8" />,
      number: '50,000+',
      label: 'Active Job Seekers',
      color: 'text-blue-600'
    },
    {
      icon: <Briefcase className="w-8 h-8" />,
      number: '25,000+',
      label: 'Job Postings',
      color: 'text-green-600'
    },
    {
      icon: <Building className="w-8 h-8" />,
      number: '5,000+',
      label: 'Partner Companies',
      color: 'text-purple-600'
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      number: '95%',
      label: 'Success Rate',
      color: 'text-orange-600'
    }
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4 text-gray-800">Trusted by Thousands</h2>
          <p className="text-gray-600 text-lg">Join our growing community of successful job seekers</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="text-center bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-200"
            >
              <div className={`${stat.color} mb-4 flex justify-center`}>
                {stat.icon}
              </div>
              <div className="text-3xl font-bold text-gray-800 mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600 text-sm">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default StatsSection
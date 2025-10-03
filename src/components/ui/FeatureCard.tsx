'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface FeatureCardProps {
  icon: ReactNode
  title: string
  description: string
  delay?: number
}

const FeatureCard = ({ icon, title, description, delay = 0 }: FeatureCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="bg-gray-800/50 backdrop-blur-xl rounded-2xl shadow-lg border border-gray-700/50 p-8 transition-all duration-300 hover:shadow-xl hover:border-purple-500/30 group cursor-pointer"
    >
      <div className="text-purple-400 mb-8 group-hover:text-orange-400 transition-all duration-300 flex justify-center transform group-hover:scale-110">
        <div className="text-5xl">
          {icon}
        </div>
      </div>
      <h3 className="text-2xl font-semibold mb-6 text-gray-100 text-center group-hover:text-purple-400 transition-colors duration-300">
        {title}
      </h3>
      <p className="text-gray-300 leading-relaxed text-center text-lg">
        {description}
      </p>
      
      {/* Hover Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-900/10 to-orange-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl -z-10"></div>
    </motion.div>
  )
}

export default FeatureCard
'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, MapPin, Briefcase } from 'lucide-react'
import { useRouter } from 'next/navigation'

const SearchBar = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [location, setLocation] = useState('')
  const [jobType, setJobType] = useState('')
  const router = useRouter()

  const jobTypes = [
    { value: '', label: 'All Types' },
    { value: 'full-time', label: 'Full-time' },
    { value: 'part-time', label: 'Part-time' },
    { value: 'contract', label: 'Contract' },
    { value: 'remote', label: 'Remote' },
  ]

  const handleSearch = () => {
    const params = new URLSearchParams()
    if (searchTerm) params.set('keywords', searchTerm)
    if (location) params.set('location', location)
    if (jobType) params.set('type', jobType)
    
    router.push(`/jobs?${params.toString()}`)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="bg-gray-800/80 backdrop-blur-xl border border-gray-700 rounded-2xl shadow-2xl p-8 max-w-4xl mx-auto"
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Job Title/Keywords */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-purple-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Job title or keywords"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={handleKeyPress}
            className="w-full pl-12 pr-4 py-4 border border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 bg-gray-700 text-gray-100 placeholder-gray-400 text-lg"
          />
        </div>

        {/* Location */}
        <div className="relative">
          <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-purple-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            onKeyPress={handleKeyPress}
            className="w-full pl-12 pr-4 py-4 border border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 bg-gray-700 text-gray-100 placeholder-gray-400 text-lg"
          />
        </div>

        {/* Job Type */}
        <div className="relative">
          <Briefcase className="absolute left-4 top-1/2 transform -translate-y-1/2 text-purple-400 w-5 h-5 z-10" />
          <select
            value={jobType}
            onChange={(e) => setJobType(e.target.value)}
            className="w-full pl-12 pr-4 py-4 border border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 appearance-none bg-gray-700 text-gray-100 text-lg cursor-pointer"
          >
            {jobTypes.map((type) => (
              <option key={type.value} value={type.value} className="bg-gray-700 text-gray-100 py-2">
                {type.label}
              </option>
            ))}
          </select>
        </div>

        {/* Search Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSearch}
          className="px-6 py-4 bg-gradient-to-r from-purple-600 to-orange-600 hover:from-purple-700 hover:to-orange-700 text-white rounded-xl transition-all duration-200 font-medium shadow-lg flex items-center justify-center space-x-2 text-lg"
        >
          <Search className="w-5 h-5" />
          <span>Search Jobs</span>
        </motion.button>
      </div>

      {/* Quick Filters */}
      <div className="mt-8 flex flex-wrap gap-3 justify-center">
        <span className="text-sm text-gray-400 font-medium">Popular searches:</span>
        {['Remote Work', 'Full-time', 'React Developer', 'Product Manager', 'Data Scientist'].map((tag) => (
          <motion.button
            key={tag}
            whileHover={{ scale: 1.05 }}
            onClick={() => {
              setSearchTerm(tag)
              handleSearch()
            }}
            className="px-4 py-2 bg-gray-700 hover:bg-purple-600 text-gray-300 hover:text-white rounded-full text-sm transition-colors duration-200 border border-gray-600 hover:border-purple-500"
          >
            {tag}
          </motion.button>
        ))}
      </div>
    </motion.div>
  )
}

export default SearchBar
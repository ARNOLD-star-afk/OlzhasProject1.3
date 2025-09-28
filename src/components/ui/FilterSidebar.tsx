'use client'

import { motion } from 'framer-motion'
import { DollarSign, MapPin, Building, Calendar } from 'lucide-react'
import { JobFilter } from '@/types'

interface FilterSidebarProps {
  filters: JobFilter
  onFilterChange: (filters: JobFilter) => void
}

const FilterSidebar = ({ filters, onFilterChange }: FilterSidebarProps) => {
  const jobTypes = [
    { value: 'full-time', label: 'Full-time' },
    { value: 'part-time', label: 'Part-time' },
    { value: 'contract', label: 'Contract' },
    { value: 'remote', label: 'Remote' },
  ]

  const datePostedOptions = [
    { value: 'today', label: 'Today' },
    { value: 'week', label: 'Past Week' },
    { value: 'month', label: 'Past Month' },
    { value: 'all', label: 'All Time' },
  ]

  const salaryRanges = [
    { min: 0, max: 50000, label: 'Under $50K' },
    { min: 50000, max: 75000, label: '$50K - $75K' },
    { min: 75000, max: 100000, label: '$75K - $100K' },
    { min: 100000, max: 150000, label: '$100K - $150K' },
    { min: 150000, max: 999999, label: '$150K+' },
  ]

  const handleJobTypeChange = (type: string) => {
    onFilterChange({
      ...filters,
      jobType: filters.jobType === type ? '' : type
    })
  }

  const handleSalaryRangeChange = (min: number, max: number) => {
    onFilterChange({
      ...filters,
      salaryMin: min,
      salaryMax: max
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="bg-white rounded-xl shadow-sm p-6 sticky top-24"
    >
      <h3 className="text-lg font-semibold text-gray-800 mb-6">Filters</h3>

      {/* Job Type */}
      <div className="mb-6">
        <h4 className="font-medium text-gray-700 mb-3 flex items-center">
          <Building className="w-4 h-4 mr-2" />
          Job Type
        </h4>
        <div className="space-y-2">
          {jobTypes.map((type) => (
            <label key={type.value} className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={filters.jobType === type.value}
                onChange={() => handleJobTypeChange(type.value)}
                className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
              />
              <span className="ml-2 text-sm text-gray-600">{type.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Salary Range */}
      <div className="mb-6">
        <h4 className="font-medium text-gray-700 mb-3 flex items-center">
          <DollarSign className="w-4 h-4 mr-2" />
          Salary Range
        </h4>
        <div className="space-y-2">
          {salaryRanges.map((range, index) => (
            <label key={index} className="flex items-center cursor-pointer">
              <input
                type="radio"
                name="salary"
                checked={filters.salaryMin === range.min && filters.salaryMax === range.max}
                onChange={() => handleSalaryRangeChange(range.min, range.max)}
                className="border-gray-300 text-primary-600 focus:ring-primary-500"
              />
              <span className="ml-2 text-sm text-gray-600">{range.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Date Posted */}
      <div className="mb-6">
        <h4 className="font-medium text-gray-700 mb-3 flex items-center">
          <Calendar className="w-4 h-4 mr-2" />
          Date Posted
        </h4>
        <div className="space-y-2">
          {datePostedOptions.map((option) => (
            <label key={option.value} className="flex items-center cursor-pointer">
              <input
                type="radio"
                name="datePosted"
                checked={filters.datePosted === option.value}
                onChange={() => onFilterChange({ ...filters, datePosted: option.value })}
                className="border-gray-300 text-primary-600 focus:ring-primary-500"
              />
              <span className="ml-2 text-sm text-gray-600">{option.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Company */}
      <div className="mb-6">
        <h4 className="font-medium text-gray-700 mb-3 flex items-center">
          <Building className="w-4 h-4 mr-2" />
          Company
        </h4>
        <input
          type="text"
          placeholder="Company name"
          value={filters.company || ''}
          onChange={(e) => onFilterChange({ ...filters, company: e.target.value })}
          className="input-field text-sm"
        />
      </div>

      {/* Clear Filters */}
      <button
        onClick={() => onFilterChange({})}
        className="w-full btn-secondary text-sm"
      >
        Clear All Filters
      </button>
    </motion.div>
  )
}

export default FilterSidebar
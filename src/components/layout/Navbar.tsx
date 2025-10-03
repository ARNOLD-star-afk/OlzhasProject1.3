'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Search, Bot, Briefcase, User, Home, LogIn, UserPlus, Settings, FileText, Bookmark, ChevronDown } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/useAuth'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [showProfileMenu, setShowProfileMenu] = useState(false)
  const router = useRouter()
  const { user, isAuthenticated, logout } = useAuth()

  const navItems = [
    { href: '/', label: 'Home', icon: <Home className="w-4 h-4" /> },
    { href: '/jobs', label: 'Jobs', icon: <Briefcase className="w-4 h-4" /> },
    { href: '/ai-assistant', label: 'AI Assistant', icon: <Bot className="w-4 h-4" /> },
    { href: '/about', label: 'About', icon: <Search className="w-4 h-4" /> },
    { href: '/contact', label: 'Contact', icon: <User className="w-4 h-4" /> },
  ]



  const getProfileMenuItems = () => {
    const baseItems = [
      { href: '/dashboard', label: 'Dashboard', icon: <Home className="w-4 h-4" /> },
      { href: '/profile', label: 'Profile', icon: <User className="w-4 h-4" /> },
      { href: '/settings', label: 'Settings', icon: <Settings className="w-4 h-4" /> },
    ]

    if (user?.userType === 'job_seeker') {
      return [
        ...baseItems.slice(0, 2),
        { href: '/applications', label: 'Applications', icon: <FileText className="w-4 h-4" /> },
        { href: '/saved-jobs', label: 'Saved Jobs', icon: <Bookmark className="w-4 h-4" /> },
        baseItems[2]
      ]
    } else if (user?.userType === 'employer') {
      return [
        ...baseItems.slice(0, 2),
        { href: '/create-job', label: 'Post Job', icon: <Briefcase className="w-4 h-4" /> },
        { href: '/my-jobs', label: 'My Jobs', icon: <FileText className="w-4 h-4" /> },
        baseItems[2]
      ]
    }

    return baseItems
  }

  const handleLogout = () => {
    logout()
    setShowProfileMenu(false)
    router.push('/')
  }

  return (
    <>
      <nav className="bg-gray-900/95 backdrop-blur-xl border-b border-purple-500/20 shadow-2xl fixed top-0 left-0 right-0 z-50">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-center h-18">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3">
              <motion.div 
                className="w-12 h-12 bg-gradient-to-r from-purple-500 to-orange-500 rounded-xl flex items-center justify-center shadow-lg"
                whileHover={{ scale: 1.05, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
              >
                <Search className="w-7 h-7 text-white" />
              </motion.div>
              <div className="flex flex-col">
                <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-orange-400 bg-clip-text text-transparent">
                  JobHub AI
                </span>
                <span className="text-xs text-gray-400 -mt-1">Smart Career Platform</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center space-x-2 text-gray-300 hover:text-purple-400 transition-all duration-200 relative group font-medium py-2 px-3 rounded-lg hover:bg-gray-800/50"
                >
                  {item.icon}
                  <span>{item.label}</span>
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-orange-500 transition-all duration-200 group-hover:w-full"></div>
                </Link>
              ))}
            </div>

            {/* Auth Section */}
            <div className="hidden lg:flex items-center space-x-4">
              {isAuthenticated ? (
                <div className="relative">
                  <button
                    onClick={() => setShowProfileMenu(!showProfileMenu)}
                    className="flex items-center space-x-3 p-2 rounded-xl hover:bg-gray-800/50 transition-all duration-200 group"
                  >
                    <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-orange-500 rounded-full flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                      <User className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex flex-col items-start">
                      <span className="text-gray-200 text-sm font-medium">{user?.firstName} {user?.lastName}</span>
                      <span className="text-gray-400 text-xs">{user?.userType === 'employer' ? 'Employer' : 'Job Seeker'}</span>
                    </div>
                    <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${showProfileMenu ? 'rotate-180' : ''}`} />
                  </button>

                  {/* Profile Dropdown */}
                  <AnimatePresence>
                    {showProfileMenu && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute right-0 mt-2 w-64 bg-gray-800/95 backdrop-blur-xl border border-gray-700/50 rounded-xl shadow-2xl py-2"
                      >
                        <div className="px-4 py-3 border-b border-gray-700/50">
                          <p className="text-gray-200 font-medium">{user?.firstName} {user?.lastName}</p>
                          <p className="text-gray-400 text-sm">{user?.email}</p>
                        </div>
                        {getProfileMenuItems().map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setShowProfileMenu(false)}
                            className="flex items-center space-x-3 px-4 py-3 text-gray-300 hover:text-purple-400 hover:bg-gray-700/50 transition-colors"
                          >
                            {item.icon}
                            <span>{item.label}</span>
                          </Link>
                        ))}
                        <div className="border-t border-gray-700/50 mt-2 pt-2">
                          <button
                            onClick={handleLogout}
                            className="w-full flex items-center space-x-3 px-4 py-3 text-red-400 hover:text-red-300 hover:bg-red-900/20 transition-colors"
                          >
                            <LogIn className="w-4 h-4" />
                            <span>Logout</span>
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <div className="flex items-center space-x-4">
                  <Link href="/auth/login" className="px-5 py-2.5 bg-gray-800 hover:bg-gray-700 text-gray-200 border border-gray-600 hover:border-purple-500 rounded-xl transition-all duration-200 font-medium flex items-center space-x-2">
                    <LogIn className="w-4 h-4" />
                    <span>Sign In</span>
                  </Link>
                  <Link href="/auth/choose-type" className="px-5 py-2.5 bg-gradient-to-r from-purple-600 to-orange-600 hover:from-purple-700 hover:to-orange-700 text-white rounded-xl transition-all duration-200 font-medium shadow-lg flex items-center space-x-2">
                    <UserPlus className="w-4 h-4" />
                    <span>Sign Up</span>
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-3 rounded-xl hover:bg-gray-800 text-gray-300 hover:text-white transition-colors duration-200"
              whileTap={{ scale: 0.95 }}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.button>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            />

            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 h-full w-80 bg-gray-900 border-r border-purple-500/20 shadow-xl z-50 lg:hidden overflow-y-auto"
            >
              <div className="p-6">
                <div className="flex items-center space-x-3 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-orange-500 rounded-xl flex items-center justify-center">
                    <Search className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-orange-400 bg-clip-text text-transparent">
                      JobHub AI
                    </span>
                    <span className="text-xs text-gray-400 -mt-1">Smart Career Platform</span>
                  </div>
                </div>

                <nav className="space-y-2">
                  {navItems.map((item, index) => (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className="flex items-center space-x-3 p-3 rounded-xl hover:bg-gray-800 transition-colors duration-200 group"
                      >
                        <div className="text-gray-400 group-hover:text-purple-400 transition-colors duration-200">
                          {item.icon}
                        </div>
                        <span className="text-gray-300 group-hover:text-purple-400 transition-colors duration-200">
                          {item.label}
                        </span>
                      </Link>
                    </motion.div>
                  ))}
                </nav>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="mt-8 space-y-3"
                >
                  {isAuthenticated ? (
                    <>
                      {getProfileMenuItems().map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setIsOpen(false)}
                          className="w-full flex items-center space-x-3 p-3 bg-gray-800 hover:bg-gray-700 text-gray-200 border border-gray-600 hover:border-purple-500 rounded-xl transition-all duration-200 font-medium"
                        >
                          {item.icon}
                          <span>{item.label}</span>
                        </Link>
                      ))}
                      <button
                        onClick={() => {
                          handleLogout()
                          setIsOpen(false)
                        }}
                        className="w-full p-3 bg-red-600 hover:bg-red-700 text-white rounded-xl transition-all duration-200 font-medium shadow-lg"
                      >
                        Logout
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        href="/auth/login"
                        onClick={() => setIsOpen(false)}
                        className="w-full flex items-center justify-center space-x-2 p-3 bg-gray-800 hover:bg-gray-700 text-gray-200 border border-gray-600 hover:border-purple-500 rounded-xl transition-all duration-200 font-medium"
                      >
                        <LogIn className="w-4 h-4" />
                        <span>Sign In</span>
                      </Link>
                      <Link
                        href="/auth/choose-type"
                        onClick={() => setIsOpen(false)}
                        className="w-full flex items-center justify-center space-x-2 p-3 bg-gradient-to-r from-purple-600 to-orange-600 hover:from-purple-700 hover:to-orange-700 text-white rounded-xl transition-all duration-200 font-medium shadow-lg"
                      >
                        <UserPlus className="w-4 h-4" />
                        <span>Sign Up</span>
                      </Link>
                    </>
                  )}
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar
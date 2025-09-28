'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, Mail, Phone, X } from 'lucide-react'

const ContactWidget = () => {
  const [isOpen, setIsOpen] = useState(false)

  const contactOptions = [
    {
      icon: <Mail className="w-5 h-5" />,
      label: 'Email',
      action: () => window.open('mailto:support@jobhub-ai.com'),
      bg: 'bg-blue-500 hover:bg-blue-600',
      delay: 0.1
    },
    {
      icon: <Phone className="w-5 h-5" />,
      label: 'WhatsApp',
      action: () => window.open('https://wa.me/1234567890'),
      bg: 'bg-green-500 hover:bg-green-600',
      delay: 0.2
    }
  ]

  return (
    <div className="contact-widget">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            className="absolute bottom-20 right-0 space-y-3"
          >
            {contactOptions.map((option, index) => (
              <motion.button
                key={option.label}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: option.delay }}
                onClick={option.action}
                className={`contact-circle ${option.bg} group relative`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                {option.icon}
                
                {/* Tooltip */}
                <div className="absolute right-16 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white px-3 py-1 rounded-lg text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
                  {option.label}
                  <div className="absolute top-1/2 -right-1 transform -translate-y-1/2 w-2 h-2 bg-gray-800 rotate-45"></div>
                </div>
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Contact Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className={`contact-circle ${isOpen ? 'bg-red-500 hover:bg-red-600' : 'bg-primary-600 hover:bg-primary-700'} relative`}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={{ rotate: isOpen ? 180 : 0 }}
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
        
        {/* Pulse Ring */}
        {!isOpen && (
          <div className="absolute inset-0 rounded-full bg-primary-600 animate-pulse-ring"></div>
        )}
        
        {/* Tooltip */}
        <div className="absolute right-16 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white px-3 py-1 rounded-lg text-sm opacity-0 hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
          {isOpen ? 'Close' : 'Contact Us'}
          <div className="absolute top-1/2 -right-1 transform -translate-y-1/2 w-2 h-2 bg-gray-800 rotate-45"></div>
        </div>
      </motion.button>
    </div>
  )
}

export default ContactWidget
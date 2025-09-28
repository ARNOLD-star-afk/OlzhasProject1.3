'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Bot, User, Sparkles, MessageCircle, FileText, Target } from 'lucide-react'
import { ChatMessage } from '@/types'

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      type: 'ai',
      content: 'Hello! I\'m your AI career assistant. I can help you find the perfect job matches, improve your resume, and prepare for interviews. What would you like to work on today?',
      timestamp: new Date().toISOString()
    }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date().toISOString()
    }

    setMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: generateAIResponse(inputMessage),
        timestamp: new Date().toISOString()
      }
      setMessages(prev => [...prev, aiResponse])
      setIsTyping(false)
    }, 1500)
  }

  const generateAIResponse = (userInput: string): string => {
    const input = userInput.toLowerCase()
    
    if (input.includes('resume') || input.includes('cv')) {
      return 'I can help you improve your resume! Here are some key tips:\n\n• Use action verbs to describe your achievements\n• Quantify your results with numbers and percentages\n• Tailor your resume to each job application\n• Keep it concise (1-2 pages)\n• Include relevant keywords from the job description\n\nWould you like me to review a specific section of your resume?'
    }
    
    if (input.includes('interview')) {
      return 'Great! Interview preparation is crucial. Here\'s how I can help:\n\n• Practice common interview questions\n• Develop your STAR method responses\n• Research the company and role\n• Prepare thoughtful questions to ask\n• Work on your body language and confidence\n\nWhat type of interview are you preparing for?'
    }
    
    if (input.includes('job') || input.includes('career')) {
      return 'I\'d love to help you find the perfect job! To give you the best recommendations, could you tell me:\n\n• What type of role are you looking for?\n• What are your key skills and experience?\n• What\'s your preferred location or remote work preference?\n• What salary range are you targeting?\n\nBased on this information, I can suggest relevant job opportunities and career paths.'
    }
    
    if (input.includes('skills')) {
      return 'Skill development is essential for career growth! Here are some in-demand skills by field:\n\n**Tech:** React, Python, Cloud Computing, AI/ML\n**Marketing:** Digital Marketing, Analytics, SEO, Content Strategy\n**Business:** Project Management, Data Analysis, Leadership\n**Design:** UI/UX, Figma, User Research\n\nWhat field are you interested in? I can suggest specific learning resources and certification paths.'
    }
    
    return 'That\'s an interesting question! I\'m here to help with:\n\n• Job search and career guidance\n• Resume and cover letter optimization\n• Interview preparation and practice\n• Skill development recommendations\n• Salary negotiation tips\n\nHow can I assist you with your career goals today?'
  }

  const quickActions = [
    {
      icon: <FileText className="w-5 h-5" />,
      title: 'Resume Review',
      description: 'Get feedback on your resume',
      action: () => setInputMessage('Can you help me improve my resume?')
    },
    {
      icon: <MessageCircle className="w-5 h-5" />,
      title: 'Interview Prep',
      description: 'Practice interview questions',
      action: () => setInputMessage('I need help preparing for an interview')
    },
    {
      icon: <Target className="w-5 h-5" />,
      title: 'Job Matching',
      description: 'Find relevant job opportunities',
      action: () => setInputMessage('Help me find jobs that match my skills')
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          {/* Header */}
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="w-16 h-16 bg-gradient-to-r from-primary-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4"
            >
              <Sparkles className="w-8 h-8 text-white" />
            </motion.div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">AI Career Assistant</h1>
            <p className="text-gray-600 text-lg">Your personal guide to career success</p>
          </div>

          {/* Quick Actions */}
          {messages.length === 1 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="grid md:grid-cols-3 gap-4 mb-8"
            >
              {quickActions.map((action, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={action.action}
                  className="card text-left p-4 hover:shadow-lg transition-all duration-200"
                >
                  <div className="text-primary-600 mb-3">
                    {action.icon}
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-1">{action.title}</h3>
                  <p className="text-sm text-gray-600">{action.description}</p>
                </motion.button>
              ))}
            </motion.div>
          )}

          {/* Chat Container */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            {/* Messages */}
            <div className="h-96 overflow-y-auto p-6 space-y-4">
              <AnimatePresence>
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`flex items-start space-x-3 max-w-xs lg:max-w-md ${message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${message.type === 'user' ? 'bg-primary-600' : 'bg-gradient-to-r from-primary-600 to-purple-600'}`}>
                        {message.type === 'user' ? (
                          <User className="w-4 h-4 text-white" />
                        ) : (
                          <Bot className="w-4 h-4 text-white" />
                        )}
                      </div>
                      <div className={`rounded-2xl px-4 py-3 ${message.type === 'user' ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-800'}`}>
                        <p className="text-sm whitespace-pre-line">{message.content}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Typing Indicator */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start"
                >
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary-600 to-purple-600 flex items-center justify-center">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                    <div className="bg-gray-100 rounded-2xl px-4 py-3">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="border-t border-gray-200 p-4">
              <div className="flex space-x-4">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask me anything about your career..."
                  className="flex-1 input-field"
                  disabled={isTyping}
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim() || isTyping}
                  className="btn-primary px-6 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-5 h-5" />
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
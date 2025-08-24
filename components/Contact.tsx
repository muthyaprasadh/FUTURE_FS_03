'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react'

const contactInfo = [
  {
    icon: Mail,
    title: 'Email Us',
    info: 'hello@nike-redesign.ai',
    description: 'Get in touch with our AI team'
  },
  {
    icon: Phone,
    title: 'Call Us',
    info: '+1 (555) 123-4567',
    description: 'Speak with our experts'
  },
  {
    icon: MapPin,
    title: 'Visit Us',
    info: 'Nike World Headquarters',
    description: 'Beaverton, Oregon, USA'
  }
]

export default function Contact() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  return (
    <section className="section-padding bg-nike-gray-50">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-nike-gray-900 mb-6 font-display">
            Get in <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-xl text-nike-gray-600 max-w-3xl mx-auto">
            Ready to experience the future of Nike? Our AI-powered team is here to help you 
            discover the perfect athletic gear and answer any questions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white rounded-3xl p-8 shadow-xl"
          >
            <h3 className="text-2xl font-bold text-nike-gray-900 mb-6 font-display">
              Send us a Message
            </h3>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-nike-gray-700 mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border-2 border-nike-gray-200 rounded-xl focus:border-nike-red focus:outline-none transition-colors"
                    placeholder="Enter your first name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-nike-gray-700 mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border-2 border-nike-gray-200 rounded-xl focus:border-nike-red focus:outline-none transition-colors"
                    placeholder="Enter your last name"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-nike-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 border-2 border-nike-gray-200 rounded-xl focus:border-nike-red focus:outline-none transition-colors"
                  placeholder="Enter your email"
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-nike-gray-700 mb-2">
                  Subject
                </label>
                <select className="w-full px-4 py-3 border-2 border-nike-gray-200 rounded-xl focus:border-nike-red focus:outline-none transition-colors">
                  <option>Select a subject</option>
                  <option>Product Inquiry</option>
                  <option>AI Design Questions</option>
                  <option>Technical Support</option>
                  <option>Partnership</option>
                  <option>Other</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-nike-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 border-2 border-nike-gray-200 rounded-xl focus:border-nike-red focus:outline-none transition-colors resize-none"
                  placeholder="Tell us how we can help you..."
                />
              </div>
              
              <button
                type="submit"
                className="w-full btn-accent text-lg py-4 flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                Send Message
              </button>
            </form>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            {/* Contact Cards */}
            {contactInfo.map((contact, index) => (
              <motion.div
                key={contact.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-nike-red to-nike-orange rounded-xl flex items-center justify-center flex-shrink-0">
                    <contact.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-nike-gray-900 mb-2 font-display">
                      {contact.title}
                    </h4>
                    <p className="text-nike-red font-semibold mb-1">
                      {contact.info}
                    </p>
                    <p className="text-nike-gray-600 text-sm">
                      {contact.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* AI Chat Feature */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 1 }}
              className="bg-gradient-to-r from-nike-purple to-nike-pink rounded-2xl p-6 text-white"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="text-lg font-bold font-display">
                    AI Chat Assistant
                  </h4>
                  <p className="text-white/80 text-sm">
                    Available 24/7
                  </p>
                </div>
              </div>
              <p className="text-white/90 mb-4">
                Get instant answers to your questions with our AI-powered chat assistant. 
                No waiting, no queues - just intelligent support.
              </p>
              <button className="btn-secondary bg-white/20 border-white/30 text-white hover:bg-white hover:text-nike-purple">
                Start Chat
              </button>
            </motion.div>

            {/* Office Hours */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 1.1 }}
              className="bg-nike-gray-900 rounded-2xl p-6 text-white"
            >
              <h4 className="text-lg font-bold mb-4 font-display">
                Office Hours
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-nike-gray-300">Monday - Friday</span>
                  <span className="text-white">9:00 AM - 6:00 PM PST</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-nike-gray-300">Saturday</span>
                  <span className="text-white">10:00 AM - 4:00 PM PST</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-nike-gray-300">Sunday</span>
                  <span className="text-white">Closed</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

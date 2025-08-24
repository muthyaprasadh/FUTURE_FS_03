'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin,
  ArrowUp,
  Heart
} from 'lucide-react'

const footerLinks = {
  products: [
    'Running Shoes',
    'Training Shoes',
    'Lifestyle Shoes',
    'Basketball Shoes',
    'Soccer Cleats',
    'Golf Shoes'
  ],
  support: [
    'Help Center',
    'Size Guide',
    'Returns & Exchanges',
    'Shipping Info',
    'Contact Us',
    'Live Chat'
  ],
  company: [
    'About Nike',
    'Careers',
    'Press',
    'Investors',
    'Sustainability',
    'Diversity & Inclusion'
  ],
  legal: [
    'Privacy Policy',
    'Terms of Service',
    'Cookie Policy',
    'Accessibility',
    'California Privacy',
    'Do Not Sell My Info'
  ]
}

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Youtube, href: '#', label: 'YouTube' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' }
]

export default function Footer() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-nike-black text-white">
      {/* Main Footer Content */}
      <div className="container-custom py-20">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Top Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-16">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-nike-red to-nike-orange rounded-2xl mb-6">
                  <span className="text-2xl font-black">✓</span>
                </div>
                <h3 className="text-2xl font-bold mb-4 font-display">
                  Nike Redesign
                </h3>
                <p className="text-nike-gray-400 mb-6 leading-relaxed">
                  Experience the future of athletic wear with our AI-powered redesign. 
                  Modern UI/UX meets cutting-edge design innovation.
                </p>
                
                {/* AI Status Indicator */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-3 h-3 bg-nike-green rounded-full animate-pulse"></div>
                  <span className="text-sm text-nike-gray-400">
                    AI System: Active & Learning
                  </span>
                </div>

                {/* Social Links */}
                <div className="flex gap-4">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={inView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
                      className="w-10 h-10 bg-nike-gray-800 rounded-full flex items-center justify-center hover:bg-nike-red transition-colors"
                      aria-label={social.label}
                    >
                      <social.icon className="w-5 h-5" />
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Products */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <h4 className="text-lg font-semibold mb-6 font-display">Products</h4>
              <ul className="space-y-3">
                {footerLinks.products.map((link, index) => (
                  <motion.li
                    key={link}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.3, delay: 0.5 + index * 0.05 }}
                  >
                    <a href="#" className="text-nike-gray-400 hover:text-nike-red transition-colors">
                      {link}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Support */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <h4 className="text-lg font-semibold mb-6 font-display">Support</h4>
              <ul className="space-y-3">
                {footerLinks.support.map((link, index) => (
                  <motion.li
                    key={link}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.3, delay: 0.6 + index * 0.05 }}
                  >
                    <a href="#" className="text-nike-gray-400 hover:text-nike-red transition-colors">
                      {link}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Company */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <h4 className="text-lg font-semibold mb-6 font-display">Company</h4>
              <ul className="space-y-3">
                {footerLinks.company.map((link, index) => (
                  <motion.li
                    key={link}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.3, delay: 0.7 + index * 0.05 }}
                  >
                    <a href="#" className="text-nike-gray-400 hover:text-nike-red transition-colors">
                      {link}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Newsletter Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="bg-gradient-to-r from-nike-gray-900 to-nike-gray-800 rounded-3xl p-8 mb-16"
          >
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-4 font-display">
                Stay Updated with AI Innovation
              </h3>
              <p className="text-nike-gray-400 mb-6 max-w-2xl mx-auto">
                Get the latest updates on our AI-powered features, new product launches, 
                and exclusive offers delivered to your inbox.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-1 px-6 py-4 bg-white rounded-full text-nike-gray-900 placeholder-nike-gray-500 focus:outline-none focus:ring-2 focus:ring-nike-red"
                />
                <button className="btn-accent px-8 py-4 whitespace-nowrap">
                  Subscribe
                </button>
              </div>
            </div>
          </motion.div>

          {/* Bottom Section */}
          <div className="border-t border-nike-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 1 }}
                className="flex items-center gap-4 text-nike-gray-400"
              >
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>hello@nike-redesign.ai</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>+1 (555) 123-4567</span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 1.1 }}
                className="flex items-center gap-6"
              >
                <a href="#" className="text-nike-gray-400 hover:text-nike-red transition-colors">
                  Privacy Policy
                </a>
                <a href="#" className="text-nike-gray-400 hover:text-nike-red transition-colors">
                  Terms of Service
                </a>
                <a href="#" className="text-nike-gray-400 hover:text-nike-red transition-colors">
                  Cookie Policy
                </a>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="mt-8 pt-8 border-t border-nike-gray-800 text-center"
            >
              <p className="text-nike-gray-400">
                © 2024 Nike Redesign. Made with <Heart className="inline-block w-4 h-4 text-nike-red" /> and AI. 
                All rights reserved.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll to Top Button */}
      <motion.button
        onClick={scrollToTop}
        initial={{ opacity: 0, scale: 0 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.5, delay: 1.5 }}
        className="fixed bottom-8 right-8 w-12 h-12 bg-nike-red text-white rounded-full flex items-center justify-center shadow-lg hover:bg-nike-orange transition-colors z-50"
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-6 h-6" />
      </motion.button>
    </footer>
  )
}

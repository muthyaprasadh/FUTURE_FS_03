'use client'

import { motion } from 'framer-motion'
import { ChevronDown, Play, ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-nike-black via-nike-gray-900 to-nike-black">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-20 w-72 h-72 bg-nike-red rounded-full mix-blend-multiply filter blur-xl opacity-20"
          animate={{
            scale: [1, 2, 2, 1, 1],
            rotate: [0, 90, 180, 270, 360],
          }}
          transition={{
            duration: 20,
            ease: "easeInOut",
            repeat: Infinity,
            repeatType: "reverse"
          }}
        />
        <motion.div
          className="absolute top-40 right-20 w-96 h-96 bg-nike-blue rounded-full mix-blend-multiply filter blur-xl opacity-20"
          animate={{
            scale: [2, 1, 1, 2, 2],
            rotate: [360, 270, 180, 90, 0],
          }}
          transition={{
            duration: 25,
            ease: "easeInOut",
            repeat: Infinity,
            repeatType: "reverse"
          }}
        />
        <motion.div
          className="absolute bottom-20 left-1/2 w-80 h-80 bg-nike-orange rounded-full mix-blend-multiply filter blur-xl opacity-20"
          animate={{
            scale: [1, 1.5, 1.5, 1, 1],
            rotate: [0, 180, 360, 180, 0],
          }}
          transition={{
            duration: 30,
            ease: "easeInOut",
            repeat: Infinity,
            repeatType: "reverse"
          }}
        />
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          {/* AI-generated logo concept */}
          <motion.div
            className="mb-8"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          >
            <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-nike-red to-nike-orange rounded-full mb-6">
              <span className="text-3xl font-black">✓</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-black mb-6 font-display"
          >
            <span className="gradient-text">NIKE</span>
            <br />
            <span className="text-4xl sm:text-5xl lg:text-6xl font-light">
              Redesigned with AI
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-xl sm:text-2xl text-nike-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Experience the future of athletic wear with our AI-powered redesign. 
            Modern UI/UX meets cutting-edge design innovation.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <button className="btn-accent text-lg px-10 py-5">
              Explore Collection
              <ArrowRight className="ml-2 inline-block w-5 h-5" />
            </button>
            <button className="btn-secondary text-lg px-10 py-5">
              <Play className="mr-2 inline-block w-5 h-5" />
              Watch Story
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-2xl mx-auto"
          >
            <div className="text-center">
              <div className="text-3xl font-bold text-nike-red mb-2">50M+</div>
              <div className="text-nike-gray-400">Active Users</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-nike-orange mb-2">200+</div>
              <div className="text-nike-gray-400">Countries</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-nike-yellow mb-2">99.9%</div>
              <div className="text-nike-gray-400">Satisfaction</div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="w-8 h-8 text-nike-gray-400" />
        </motion.div>
      </motion.div>
    </section>
  )
}

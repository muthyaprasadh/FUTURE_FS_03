'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Brain, Rocket, Users, Award } from 'lucide-react'

const stats = [
  {
    icon: Brain,
    number: '10M+',
    label: 'AI Calculations',
    description: 'Per second for optimal design'
  },
  {
    icon: Rocket,
    number: '500+',
    label: 'Design Variations',
    description: 'Generated in real-time'
  },
  {
    icon: Users,
    number: '2M+',
    label: 'Happy Customers',
    description: 'Worldwide satisfaction'
  },
  {
    icon: Award,
    number: '50+',
    label: 'Design Awards',
    description: 'Industry recognition'
  }
]

export default function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  return (
    <section className="section-padding bg-gradient-to-br from-nike-gray-900 to-nike-black text-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Content */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-8 font-display">
              The Future of <span className="gradient-text">Design</span> is Here
            </h2>
            
            <p className="text-xl text-nike-gray-300 mb-8 leading-relaxed">
              Our AI-powered redesign represents a paradigm shift in how we approach web design. 
              By combining cutting-edge artificial intelligence with Nike's iconic brand heritage, 
              we've created a website that's not just visually stunning, but intelligently adaptive.
            </p>
            
            <p className="text-lg text-nike-gray-400 mb-12 leading-relaxed">
              Every element, from color schemes to layout patterns, is dynamically generated 
              using advanced machine learning algorithms. This ensures that each visitor 
              experiences a uniquely personalized interface that evolves with their preferences.
            </p>

            {/* Key Features List */}
            <div className="space-y-4 mb-12">
              {[
                'Real-time AI-powered design generation',
                'Personalized user experience adaptation',
                'Advanced performance optimization',
                'Seamless mobile-first responsiveness'
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-2 h-2 bg-nike-red rounded-full"></div>
                  <span className="text-nike-gray-300">{feature}</span>
                </motion.div>
              ))}
            </div>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="btn-accent text-lg px-10 py-5"
            >
              Learn More About Our AI
            </motion.button>
          </motion.div>

          {/* Right Column - Visual Elements */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Main AI Brain Visualization */}
            <div className="relative">
              <motion.div
                className="w-80 h-80 bg-gradient-to-br from-nike-purple via-nike-blue to-nike-green rounded-full mx-auto"
                animate={{
                  scale: [1, 1.05, 1],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  duration: 8,
                  ease: "easeInOut",
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              />
              
              {/* Floating Elements */}
              <motion.div
                className="absolute top-10 left-10 w-16 h-16 bg-nike-red rounded-full"
                animate={{
                  y: [0, -20, 0],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: 6,
                  ease: "easeInOut",
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              />
              
              <motion.div
                className="absolute top-20 right-20 w-12 h-12 bg-nike-yellow rounded-full"
                animate={{
                  y: [0, 15, 0],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 4,
                  ease: "easeInOut",
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              />
              
              <motion.div
                className="absolute bottom-20 left-20 w-20 h-20 bg-nike-orange rounded-full"
                animate={{
                  x: [0, 15, 0],
                  rotate: [0, -180, -360],
                }}
                transition={{
                  duration: 7,
                  ease: "easeInOut",
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              />
            </div>

            {/* AI Process Flow */}
            <div className="mt-12 text-center">
              <div className="flex items-center justify-center gap-4 mb-4">
                <div className="w-3 h-3 bg-nike-red rounded-full"></div>
                <div className="w-3 h-3 bg-nike-orange rounded-full"></div>
                <div className="w-3 h-3 bg-nike-yellow rounded-full"></div>
                <div className="w-3 h-3 bg-nike-green rounded-full"></div>
                <div className="w-3 h-3 bg-nike-blue rounded-full"></div>
              </div>
              <p className="text-nike-gray-400 text-sm">
                AI Processing Pipeline
              </p>
            </div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-nike-red to-nike-orange rounded-2xl mb-4">
                <stat.icon className="w-8 h-8 text-white" />
              </div>
              <div className="text-3xl font-bold text-nike-white mb-2">
                {stat.number}
              </div>
              <div className="text-nike-gray-300 font-semibold mb-2">
                {stat.label}
              </div>
              <div className="text-sm text-nike-gray-400">
                {stat.description}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Sparkles, Zap, Shield, Globe, Smartphone, Palette } from 'lucide-react'

const features = [
  {
    icon: Sparkles,
    title: 'AI-Generated Design',
    description: 'Cutting-edge AI algorithms create unique, personalized design elements that adapt to your style preferences.',
    color: 'from-nike-purple to-nike-pink'
  },
  {
    icon: Zap,
    title: 'Lightning Fast Performance',
    description: 'Optimized with Next.js 14 and modern web technologies for instant loading and smooth interactions.',
    color: 'from-nike-yellow to-nike-orange'
  },
  {
    icon: Shield,
    title: 'Secure & Reliable',
    description: 'Enterprise-grade security with MongoDB Atlas ensuring your data is always protected and accessible.',
    color: 'from-nike-green to-nike-blue'
  },
  {
    icon: Globe,
    title: 'Global Accessibility',
    description: 'Multi-language support and region-specific content delivery for a truly global experience.',
    color: 'from-nike-blue to-nike-purple'
  },
  {
    icon: Smartphone,
    title: 'Mobile-First Design',
    description: 'Responsive design that looks and works perfectly on all devices, from mobile to desktop.',
    color: 'from-nike-orange to-nike-red'
  },
  {
    icon: Palette,
    title: 'Dynamic Branding',
    description: 'AI-powered color schemes and branding elements that evolve based on user interaction and trends.',
    color: 'from-nike-red to-nike-pink'
  }
]

export default function Features() {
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
            Powered by <span className="gradient-text">AI Innovation</span>
          </h2>
          <p className="text-xl text-nike-gray-600 max-w-3xl mx-auto">
            Our redesign leverages the latest artificial intelligence to create a website that's not just beautiful, 
            but intelligent, adaptive, and future-ready.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group"
            >
              <div className="card h-full p-8 text-center hover:border-2 hover:border-nike-red transition-all duration-300">
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-nike-gray-900 mb-4 font-display">
                  {feature.title}
                </h3>
                <p className="text-nike-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* AI Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 bg-gradient-to-r from-nike-black to-nike-gray-900 rounded-3xl p-12 text-white text-center"
        >
          <h3 className="text-3xl font-bold mb-8 font-display">
            AI-Powered Performance Metrics
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-8">
            <div>
              <div className="text-4xl font-bold text-nike-red mb-2">95%</div>
              <div className="text-nike-gray-300">Faster Loading</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-nike-orange mb-2">3.2x</div>
              <div className="text-nike-gray-300">Better UX Score</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-nike-yellow mb-2">99.9%</div>
              <div className="text-nike-gray-300">Uptime</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-nike-green mb-2">2.5x</div>
              <div className="text-nike-gray-300">Conversion Rate</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

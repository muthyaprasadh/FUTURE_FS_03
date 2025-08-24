'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Star, ShoppingCart, Heart, Eye } from 'lucide-react'

const products = [
  {
    id: 1,
    name: 'Nike Air Max 270',
    category: 'Running',
    price: 150,
    rating: 4.8,
    reviews: 1247,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
    colors: ['#000000', '#FF6B35', '#3A86FF'],
    isNew: true,
    isPopular: true
  },
  {
    id: 2,
    name: 'Nike ZoomX Vaporfly',
    category: 'Racing',
    price: 250,
    rating: 4.9,
    reviews: 892,
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop',
    colors: ['#FFFFFF', '#FFD23F', '#8338EC'],
    isNew: false,
    isPopular: true
  },
  {
    id: 3,
    name: 'Nike React Infinity',
    category: 'Training',
    price: 130,
    rating: 4.7,
    reviews: 2156,
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&h=400&fit=crop',
    colors: ['#2EC4B6', '#FF006E', '#000000'],
    isNew: true,
    isPopular: false
  },
  {
    id: 4,
    name: 'Nike Air Jordan 1',
    category: 'Lifestyle',
    price: 170,
    rating: 4.9,
    reviews: 3421,
    image: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=400&h=400&fit=crop',
    colors: ['#FF6B35', '#000000', '#FFFFFF'],
    isNew: false,
    isPopular: true
  }
]

export default function Products() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-nike-gray-900 mb-6 font-display">
            Featured <span className="gradient-text">Products</span>
          </h2>
          <p className="text-xl text-nike-gray-600 max-w-3xl mx-auto">
            Discover our AI-curated collection of premium Nike footwear, designed for performance and style.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group"
            >
              <div className="card h-full overflow-hidden">
                {/* Product Image */}
                <div className="relative overflow-hidden rounded-t-2xl">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  
                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    {product.isNew && (
                      <span className="bg-nike-green text-white px-3 py-1 rounded-full text-sm font-semibold">
                        NEW
                      </span>
                    )}
                    {product.isPopular && (
                      <span className="bg-nike-red text-white px-3 py-1 rounded-full text-sm font-semibold">
                        POPULAR
                      </span>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-nike-gray-100 transition-colors">
                      <Heart className="w-5 h-5 text-nike-gray-600" />
                    </button>
                    <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-nike-gray-100 transition-colors">
                      <Eye className="w-5 h-5 text-nike-gray-600" />
                    </button>
                  </div>

                  {/* Color Options */}
                  <div className="absolute bottom-4 left-4 flex gap-2">
                    {product.colors.map((color, colorIndex) => (
                      <div
                        key={colorIndex}
                        className="w-6 h-6 rounded-full border-2 border-white shadow-lg cursor-pointer hover:scale-110 transition-transform"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <div className="mb-3">
                    <span className="text-sm text-nike-gray-500 uppercase tracking-wide">
                      {product.category}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-nike-gray-900 mb-3 font-display">
                    {product.name}
                  </h3>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(product.rating)
                                ? 'text-nike-yellow fill-current'
                                : 'text-nike-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-nike-gray-600">
                        ({product.reviews})
                      </span>
                    </div>
                    <span className="text-2xl font-bold text-nike-gray-900">
                      ${product.price}
                    </span>
                  </div>

                  <button className="w-full btn-primary flex items-center justify-center gap-2">
                    <ShoppingCart className="w-5 h-5" />
                    Add to Cart
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16"
        >
          <button className="btn-secondary text-lg px-12 py-5">
            View All Products
          </button>
        </motion.div>
      </div>
    </section>
  )
}

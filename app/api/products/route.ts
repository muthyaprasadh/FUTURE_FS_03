import { NextRequest, NextResponse } from 'next/server'
import clientPromise from '@/lib/mongodb'

export async function GET(request: NextRequest) {
  try {
    const client = await clientPromise
    const db = client.db('nike-redesign')
    
    // Get products from database
    const products = await db.collection('products').find({}).toArray()
    
    // AI-powered product recommendations (simulated)
    const aiRecommendations = products.map(product => ({
      ...product,
      aiScore: Math.random() * 100, // Simulated AI scoring
      personalizedTags: generatePersonalizedTags(product),
      trendingScore: calculateTrendingScore(product)
    }))
    
    // Sort by AI score
    aiRecommendations.sort((a, b) => b.aiScore - a.aiScore)
    
    return NextResponse.json({
      success: true,
      data: aiRecommendations,
      aiInsights: {
        totalProducts: aiRecommendations.length,
        averageScore: aiRecommendations.reduce((acc, p) => acc + p.aiScore, 0) / aiRecommendations.length,
        topCategory: getTopCategory(aiRecommendations),
        trendingProducts: aiRecommendations.slice(0, 5)
      }
    })
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch products' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const client = await clientPromise
    const db = client.db('nike-redesign')
    
    // Add AI-generated metadata
    const productWithAI = {
      ...body,
      aiGenerated: true,
      createdAt: new Date(),
      aiTags: generateAITags(body),
      performanceMetrics: generatePerformanceMetrics(body)
    }
    
    const result = await db.collection('products').insertOne(productWithAI)
    
    return NextResponse.json({
      success: true,
      data: { id: result.insertedId, ...productWithAI }
    })
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create product' },
      { status: 500 }
    )
  }
}

// AI Helper Functions
function generatePersonalizedTags(product: any) {
  const tags = ['trending', 'popular', 'new', 'featured']
  const randomTags = tags.sort(() => 0.5 - Math.random()).slice(0, 2)
  return randomTags
}

function calculateTrendingScore(product: any) {
  // Simulated trending score based on various factors
  return Math.floor(Math.random() * 100) + 50
}

function getTopCategory(products: any[]) {
  const categories = products.map(p => p.category)
  const categoryCount = categories.reduce((acc, cat) => {
    acc[cat] = (acc[cat] || 0) + 1
    return acc
  }, {} as Record<string, number>)
  
  return Object.entries(categoryCount)
    .sort(([,a], [,b]) => b - a)[0]?.[0] || 'Unknown'
}

function generateAITags(product: any) {
  const baseTags = ['athletic', 'performance', 'comfortable', 'stylish']
  const categoryTags = {
    'Running': ['lightweight', 'cushioned', 'responsive'],
    'Training': ['durable', 'flexible', 'supportive'],
    'Lifestyle': ['fashionable', 'versatile', 'trendy'],
    'Basketball': ['high-top', 'ankle-support', 'grip']
  }
  
  const relevantTags = categoryTags[product.category] || []
  return [...baseTags, ...relevantTags].slice(0, 6)
}

function generatePerformanceMetrics(product: any) {
  return {
    comfort: Math.floor(Math.random() * 20) + 80,
    durability: Math.floor(Math.random() * 20) + 80,
    style: Math.floor(Math.random() * 20) + 80,
    performance: Math.floor(Math.random() * 20) + 80
  }
}

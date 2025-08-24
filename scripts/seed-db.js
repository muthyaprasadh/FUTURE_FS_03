const { MongoClient } = require('mongodb');

// Sample Nike products with AI-generated data
const sampleProducts = [
  {
    name: 'Nike Air Max 270',
    category: 'Running',
    price: 150,
    rating: 4.8,
    reviews: 1247,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
    colors: ['#000000', '#FF6B35', '#3A86FF'],
    isNew: true,
    isPopular: true,
    description: 'The Nike Air Max 270 delivers unrivaled, all-day comfort. The revolutionary Air unit provides more air underfoot for unbelievable, all-day comfort.',
    features: ['Breathable mesh upper', 'Foam midsole', 'Rubber outsole', 'Air Max unit'],
    sizes: ['7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12'],
    stock: 45,
    aiScore: 95.2,
    aiTags: ['trending', 'comfortable', 'lightweight', 'responsive', 'stylish', 'durable'],
    performanceMetrics: {
      comfort: 92,
      durability: 88,
      style: 95,
      performance: 90
    }
  },
  {
    name: 'Nike ZoomX Vaporfly NEXT%',
    category: 'Racing',
    price: 250,
    rating: 4.9,
    reviews: 892,
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop',
    colors: ['#FFFFFF', '#FFD23F', '#8338EC'],
    isNew: false,
    isPopular: true,
    description: 'The Nike ZoomX Vaporfly NEXT% is designed for elite runners who want to break records. Features revolutionary ZoomX foam and carbon fiber plate.',
    features: ['ZoomX foam midsole', 'Carbon fiber plate', 'Vaporweave upper', 'Zoom Air units'],
    sizes: ['7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12'],
    stock: 23,
    aiScore: 98.7,
    aiTags: ['elite', 'performance', 'lightweight', 'responsive', 'racing', 'premium'],
    performanceMetrics: {
      comfort: 89,
      durability: 85,
      style: 88,
      performance: 98
    }
  },
  {
    name: 'Nike React Infinity Run Flyknit',
    category: 'Training',
    price: 130,
    rating: 4.7,
    reviews: 2156,
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&h=400&fit=crop',
    colors: ['#2EC4B6', '#FF006E', '#000000'],
    isNew: true,
    isPopular: false,
    description: 'The Nike React Infinity Run Flyknit provides a smooth, stable ride for your daily training runs. React foam delivers responsive cushioning.',
    features: ['React foam midsole', 'Flyknit upper', 'Wide toe box', 'Stable heel'],
    sizes: ['7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12'],
    stock: 67,
    aiScore: 91.3,
    aiTags: ['training', 'stable', 'cushioned', 'comfortable', 'durable', 'versatile'],
    performanceMetrics: {
      comfort: 94,
      durability: 92,
      style: 87,
      performance: 89
    }
  },
  {
    name: 'Nike Air Jordan 1 Retro High OG',
    category: 'Lifestyle',
    price: 170,
    rating: 4.9,
    reviews: 3421,
    image: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=400&h=400&fit=crop',
    colors: ['#FF6B35', '#000000', '#FFFFFF'],
    isNew: false,
    isPopular: true,
    description: 'The Air Jordan 1 Retro High OG brings back the classic high-top design with premium materials and the iconic Air Jordan branding.',
    features: ['Leather upper', 'Air-Sole unit', 'Rubber outsole', 'Classic design'],
    sizes: ['7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12'],
    stock: 34,
    aiScore: 96.8,
    aiTags: ['classic', 'iconic', 'stylish', 'versatile', 'premium', 'collectible'],
    performanceMetrics: {
      comfort: 88,
      durability: 90,
      style: 98,
      performance: 85
    }
  },
  {
    name: 'Nike Metcon 7',
    category: 'Training',
    price: 130,
    rating: 4.6,
    reviews: 1893,
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop',
    colors: ['#8338EC', '#FF8C42', '#2EC4B6'],
    isNew: true,
    isPopular: false,
    description: 'The Nike Metcon 7 is built for CrossFit and high-intensity training. Features a breathable upper and stable platform for lifting.',
    features: ['Breathable mesh upper', 'Stable heel', 'Flexible forefoot', 'Durable outsole'],
    sizes: ['7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12'],
    stock: 56,
    aiScore: 89.5,
    aiTags: ['crossfit', 'training', 'stable', 'durable', 'breathable', 'versatile'],
    performanceMetrics: {
      comfort: 86,
      durability: 94,
      style: 82,
      performance: 91
    }
  }
];

async function seedDatabase() {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/nike-redesign';
  
  try {
    console.log('🔌 Connecting to MongoDB...');
    const client = new MongoClient(uri);
    await client.connect();
    
    console.log('✅ Connected to MongoDB');
    const db = client.db('nike-redesign');
    
    // Clear existing products
    console.log('🧹 Clearing existing products...');
    await db.collection('products').deleteMany({});
    
    // Insert sample products
    console.log('📦 Inserting sample products...');
    const result = await db.collection('products').insertMany(sampleProducts);
    
    console.log(`✅ Successfully inserted ${result.insertedCount} products`);
    
    // Create indexes for better performance
    console.log('🔍 Creating database indexes...');
    await db.collection('products').createIndex({ category: 1 });
    await db.collection('products').createIndex({ aiScore: -1 });
    await db.collection('products').createIndex({ isPopular: 1 });
    await db.collection('products').createIndex({ isNew: 1 });
    
    console.log('✅ Database indexes created');
    
    // Display sample data
    console.log('\n📊 Sample Products Added:');
    sampleProducts.forEach((product, index) => {
      console.log(`${index + 1}. ${product.name} - $${product.price} (AI Score: ${product.aiScore})`);
    });
    
    console.log('\n🎉 Database seeding completed successfully!');
    console.log('🚀 You can now run the development server with: npm run dev');
    
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  } finally {
    await client.close();
    console.log('🔌 MongoDB connection closed');
  }
}

// Run the seeding function
if (require.main === module) {
  seedDatabase();
}

module.exports = { seedDatabase, sampleProducts };

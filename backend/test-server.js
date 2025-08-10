// Simple test script to verify backend setup
require('dotenv').config();

console.log('🧪 Testing Backend Setup...\n');

// Test 1: Check environment variables
console.log('1. Environment Variables:');
console.log(`   NODE_ENV: ${process.env.NODE_ENV || 'not set'}`);
console.log(`   PORT: ${process.env.PORT || 'not set'}`);
console.log(`   MONGODB_URI: ${process.env.MONGODB_URI ? '✅ Set' : '❌ Not set'}`);
console.log(`   JWT_SECRET: ${process.env.JWT_SECRET ? '✅ Set' : '❌ Not set'}`);
console.log(`   OPENAI_API_KEY: ${process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'your-openai-api-key-here' ? '✅ Set' : '⚠️  Not set (will use fallback)'}`);

// Test 2: Check file imports
console.log('\n2. File Imports:');
try {
  const User = require('./models/User');
  console.log('   ✅ User model loaded');
} catch (error) {
  console.log('   ❌ User model failed:', error.message);
}

try {
  const Task = require('./models/Task');
  console.log('   ✅ Task model loaded');
} catch (error) {
  console.log('   ❌ Task model failed:', error.message);
}

try {
  const typeDefs = require('./graphql/typeDefs');
  console.log('   ✅ GraphQL typeDefs loaded');
} catch (error) {
  console.log('   ❌ GraphQL typeDefs failed:', error.message);
}

try {
  const resolvers = require('./graphql/resolvers');
  console.log('   ✅ GraphQL resolvers loaded');
} catch (error) {
  console.log('   ❌ GraphQL resolvers failed:', error.message);
}

try {
  const authMiddleware = require('./middleware/auth');
  console.log('   ✅ Auth middleware loaded');
} catch (error) {
  console.log('   ❌ Auth middleware failed:', error.message);
}

try {
  const aiService = require('./services/aiService');
  console.log('   ✅ AI service loaded');
} catch (error) {
  console.log('   ❌ AI service failed:', error.message);
}

// Test 3: Check dependencies
console.log('\n3. Key Dependencies:');
try {
  require('express');
  console.log('   ✅ Express');
} catch (error) {
  console.log('   ❌ Express missing');
}

try {
  require('@apollo/server');
  console.log('   ✅ Apollo Server');
} catch (error) {
  console.log('   ❌ Apollo Server missing');
}

try {
  require('mongoose');
  console.log('   ✅ Mongoose');
} catch (error) {
  console.log('   ❌ Mongoose missing');
}

try {
  require('openai');
  console.log('   ✅ OpenAI');
} catch (error) {
  console.log('   ❌ OpenAI missing');
}

console.log('\n🎉 Backend setup test completed!');
console.log('\n📝 Next steps:');
console.log('   1. Make sure MongoDB is running locally');
console.log('   2. Get an OpenAI API key and update .env file');
console.log('   3. Run: npm run dev');
console.log('   4. Visit: http://localhost:4000/graphql');
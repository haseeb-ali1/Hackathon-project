#!/usr/bin/env node

import { execSync } from 'child_process';
import fs from 'fs';

console.log('🚀 Nexus Scribe Backend - Quick Start\n');

// Check if .env exists
if (!fs.existsSync('.env')) {
  console.log('📝 Creating .env file...');
  try {
    execSync('copy env.example .env', { stdio: 'inherit' });
    console.log('✅ .env file created');
  } catch (error) {
    console.log('⚠️  Could not copy .env file automatically');
    console.log('   Please copy env.example to .env manually');
  }
}

console.log('\n🔍 Checking MongoDB status...');

// Check if MongoDB is running
try {
  execSync('mongosh --eval "db.runCommand({ping: 1})" --quiet', { stdio: 'pipe' });
  console.log('✅ MongoDB is running');
  console.log('\n🎉 Ready to start the server!');
  console.log('Run: npm run dev');
} catch (error) {
  console.log('❌ MongoDB is not running');
  console.log('\n📋 To fix this:');
  console.log('1. Install MongoDB: https://www.mongodb.com/try/download/community');
  console.log('2. Or use MongoDB Atlas (cloud): https://www.mongodb.com/atlas');
  console.log('3. See MONGODB_SETUP.md for detailed instructions');
  console.log('\n💡 Quick MongoDB Atlas setup:');
  console.log('   - Go to https://www.mongodb.com/atlas');
  console.log('   - Create free account and cluster');
  console.log('   - Get connection string');
  console.log('   - Update MONGODB_URI in .env file');
}

console.log('\n📚 Available commands:');
console.log('   npm run dev          - Start development server');
console.log('   npm start            - Start production server');
console.log('   npm run start-mongodb - Try to start MongoDB automatically');
console.log('   npm run setup        - Run full setup script');

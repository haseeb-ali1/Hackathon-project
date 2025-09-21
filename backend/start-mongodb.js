#!/usr/bin/env node

import { execSync, spawn } from 'child_process';
import fs from 'fs';
import path from 'path';

console.log('🔍 Checking MongoDB status...\n');

// Function to check if MongoDB is running
function checkMongoDB() {
  try {
    execSync('mongosh --eval "db.runCommand({ping: 1})" --quiet', { stdio: 'pipe' });
    return true;
  } catch (error) {
    return false;
  }
}

// Function to start MongoDB service (Windows)
function startMongoDBService() {
  try {
    console.log('🚀 Starting MongoDB service...');
    execSync('net start MongoDB', { stdio: 'inherit' });
    console.log('✅ MongoDB service started successfully');
    return true;
  } catch (error) {
    console.log('❌ Failed to start MongoDB service:', error.message);
    return false;
  }
}

// Function to start MongoDB manually (if service is not available)
function startMongoDBManual() {
  try {
    console.log('🚀 Starting MongoDB manually...');
    const mongodPath = 'mongod'; // This should be in PATH
    const dbPath = path.join(process.cwd(), 'data', 'db');
    
    // Create data directory if it doesn't exist
    if (!fs.existsSync(dbPath)) {
      fs.mkdirSync(dbPath, { recursive: true });
      console.log('📁 Created data directory:', dbPath);
    }
    
    const mongod = spawn(mongodPath, ['--dbpath', dbPath], {
      stdio: 'inherit',
      detached: true
    });
    
    mongod.unref();
    console.log('✅ MongoDB started manually');
    return true;
  } catch (error) {
    console.log('❌ Failed to start MongoDB manually:', error.message);
    return false;
  }
}

// Main execution
if (checkMongoDB()) {
  console.log('✅ MongoDB is already running');
  process.exit(0);
}

console.log('❌ MongoDB is not running');

// Try to start MongoDB service first
if (startMongoDBService()) {
  // Wait a moment and check again
  setTimeout(() => {
    if (checkMongoDB()) {
      console.log('✅ MongoDB is now running');
    } else {
      console.log('⚠️  MongoDB service started but connection failed');
    }
  }, 3000);
} else {
  console.log('\n🔄 Trying to start MongoDB manually...');
  if (startMongoDBManual()) {
    setTimeout(() => {
      if (checkMongoDB()) {
        console.log('✅ MongoDB is now running');
      } else {
        console.log('⚠️  MongoDB started but connection failed');
      }
    }, 3000);
  } else {
    console.log('\n❌ Could not start MongoDB automatically');
    console.log('\n📋 Manual setup instructions:');
    console.log('1. Install MongoDB Community Server from: https://www.mongodb.com/try/download/community');
    console.log('2. Start MongoDB service: net start MongoDB');
    console.log('3. Or start manually: mongod --dbpath ./data/db');
    console.log('4. Or use MongoDB Atlas (cloud): https://www.mongodb.com/atlas');
    console.log('\n💡 For MongoDB Atlas, update MONGODB_URI in .env file');
  }
}

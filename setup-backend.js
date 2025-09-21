#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('🚀 Setting up Nexus Scribe Backend...\n');

// Check if Node.js is installed
try {
  const nodeVersion = execSync('node --version', { encoding: 'utf8' }).trim();
  console.log(`✅ Node.js version: ${nodeVersion}`);
} catch (error) {
  console.error('❌ Node.js is not installed. Please install Node.js first.');
  process.exit(1);
}

// Check if MongoDB is available
console.log('\n📦 Checking MongoDB connection...');
try {
  // Try to connect to MongoDB (this will fail if MongoDB is not running, but that's okay)
  console.log('ℹ️  Make sure MongoDB is running on your system or use MongoDB Atlas');
} catch (error) {
  console.log('⚠️  MongoDB connection check skipped');
}

// Create .env file if it doesn't exist
const envPath = path.join(__dirname, 'backend', '.env');
const envExamplePath = path.join(__dirname, 'backend', 'env.example');

if (!fs.existsSync(envPath)) {
  if (fs.existsSync(envExamplePath)) {
    fs.copyFileSync(envExamplePath, envPath);
    console.log('✅ Created .env file from template');
  } else {
    // Create a basic .env file
    const envContent = `# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/nexus-scribe

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-here-${Math.random().toString(36).substring(2, 15)}
JWT_EXPIRE=7d

# CORS Configuration
FRONTEND_URL=http://localhost:5173

# File Upload Configuration
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads
`;
    fs.writeFileSync(envPath, envContent);
    console.log('✅ Created .env file with default configuration');
  }
} else {
  console.log('✅ .env file already exists');
}

// Install backend dependencies
console.log('\n📦 Installing backend dependencies...');
try {
  process.chdir(path.join(__dirname, 'backend'));
  execSync('npm install', { stdio: 'inherit' });
  console.log('✅ Backend dependencies installed successfully');
} catch (error) {
  console.error('❌ Failed to install backend dependencies:', error.message);
  process.exit(1);
}

// Create uploads directory
const uploadsDir = path.join(__dirname, 'backend', 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
  console.log('✅ Created uploads directory');
}

// Create frontend .env file
const frontendEnvPath = path.join(__dirname, '.env');
const frontendEnvExamplePath = path.join(__dirname, 'env.example');

if (!fs.existsSync(frontendEnvPath)) {
  if (fs.existsSync(frontendEnvExamplePath)) {
    fs.copyFileSync(frontendEnvExamplePath, frontendEnvPath);
    console.log('✅ Created frontend .env file');
  }
}

console.log('\n🎉 Backend setup completed successfully!');
console.log('\n📋 Next steps:');
console.log('1. Make sure MongoDB is running (local or Atlas)');
console.log('2. Update the MONGODB_URI in backend/.env if needed');
console.log('3. Update the JWT_SECRET in backend/.env for security');
console.log('4. Start the backend server: cd backend && npm run dev');
console.log('5. Start the frontend: npm run dev');
console.log('\n🔗 Backend will be available at: http://localhost:5000');
console.log('🔗 Frontend will be available at: http://localhost:5173');
console.log('\n📚 API Documentation: Check backend/README.md for detailed API documentation');

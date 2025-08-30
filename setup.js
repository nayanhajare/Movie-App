#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🎬 Movie Explorer Setup');
console.log('======================\n');

// Check if .env file exists
const envPath = path.join(__dirname, '.env');
const envExamplePath = path.join(__dirname, 'env.example');

if (!fs.existsSync(envPath)) {
  if (fs.existsSync(envExamplePath)) {
    fs.copyFileSync(envExamplePath, envPath);
    console.log('✅ Created .env file from env.example');
    console.log('⚠️  Please update .env with your TMDB API key\n');
  } else {
    console.log('❌ env.example file not found');
  }
} else {
  console.log('✅ .env file already exists');
}

console.log('📋 Setup Instructions:');
console.log('1. Get your TMDB API key from: https://www.themoviedb.org/settings/api');
console.log('2. Update the .env file with your API key');
console.log('3. Run: npm install');
console.log('4. Run: npm run dev');
console.log('\n🚀 Happy coding!');

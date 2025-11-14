#!/usr/bin/env node

/**
 * Quick launcher script for PrestaLaunch
 * This helps verify the setup is working
 */

const fs = require('fs');
const path = require('path');

console.log('🚀 PrestaLaunch - Setup Verification');
console.log('=====================================\n');

// Check Node version
const nodeVersion = process.version;
console.log(`✓ Node.js version: ${nodeVersion}`);

// Check if npm is installed
const npmVersion = require('child_process').execSync('npm --version').toString().trim();
console.log(`✓ npm version: ${npmVersion}`);

// Check if Docker is available
const { execSync } = require('child_process');
try {
  const dockerVersion = execSync('docker --version').toString().trim();
  console.log(`✓ Docker: ${dockerVersion}`);
} catch (e) {
  console.warn('⚠ Docker not found - Please install Docker Desktop');
}

// Check required files
const requiredFiles = [
  'package.json',
  'public/electron.js',
  'src/renderer/App.js',
  'src/services/SiteManager.js',
  'src/services/DockerService.js',
];

console.log('\n📁 Checking project structure:');
requiredFiles.forEach(file => {
  const fullPath = path.join(__dirname, '..', file);
  if (fs.existsSync(fullPath)) {
    console.log(`  ✓ ${file}`);
  } else {
    console.log(`  ✗ ${file} NOT FOUND`);
  }
});

console.log('\n✅ Setup complete! You can now run:');
console.log('   npm run dev       - Start in development mode');
console.log('   npm start         - Start production build');
console.log('   npm run dist      - Build installer\n');

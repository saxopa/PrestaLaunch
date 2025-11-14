#!/bin/bash

# Quick test script for PrestaLaunch
# This script helps verify that all components are working

echo "🧪 PrestaLaunch - Test Script"
echo "============================="
echo ""

# Check Node.js
echo "1️⃣  Checking Node.js..."
node --version
npm --version
echo "✓ Node.js ready"
echo ""

# Check Docker
echo "2️⃣  Checking Docker..."
docker --version
docker ps -q > /dev/null 2>&1
if [ $? -eq 0 ]; then
    echo "✓ Docker is running"
else
    echo "⚠️  Docker is not running. Please start Docker Desktop."
    exit 1
fi
echo ""

# Check if node_modules exists
echo "3️⃣  Checking dependencies..."
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
else
    echo "✓ Dependencies installed"
fi
echo ""

# Check file structure
echo "4️⃣  Checking project structure..."
files=(
    "package.json"
    "public/electron.js"
    "src/renderer/App.js"
    "src/services/SiteManager.js"
    "src/services/DockerService.js"
)

all_exist=true
for file in "${files[@]}"; do
    if [ ! -f "$file" ]; then
        echo "✗ Missing: $file"
        all_exist=false
    fi
done

if [ "$all_exist" = true ]; then
    echo "✓ All files present"
else
    echo "⚠️  Some files are missing"
    exit 1
fi
echo ""

# Ready to test
echo "✅ All checks passed!"
echo ""
echo "Ready to test! Choose one:"
echo ""
echo "  Development mode (with hot-reload):"
echo "  $ npm run dev"
echo ""
echo "  Production mode:"
echo "  $ npm start"
echo ""
echo "  Build installer:"
echo "  $ npm run dist"
echo ""

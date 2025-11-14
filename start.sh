#!/bin/bash

# PrestaLaunch Quick Start Guide
# This script provides quick commands to get started

set -e

echo "🚀 PrestaLaunch - Quick Start Guide"
echo "===================================="
echo ""

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

print_header() {
    echo -e "${BLUE}$1${NC}"
    echo "---"
}

print_success() {
    echo -e "${GREEN}✓ $1${NC}"
}

print_info() {
    echo -e "${YELLOW}ℹ $1${NC}"
}

# Check prerequisites
print_header "1. Checking Prerequisites"

# Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed"
    echo "   Download from: https://nodejs.org"
    exit 1
fi
print_success "Node.js: $(node --version)"

# npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed"
    exit 1
fi
print_success "npm: $(npm --version)"

# Docker
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed"
    echo "   Download from: https://www.docker.com/products/docker-desktop"
    exit 1
fi
print_success "Docker: $(docker --version)"

# Docker daemon
if ! docker ps &> /dev/null; then
    echo "❌ Docker daemon is not running"
    echo "   Please start Docker Desktop"
    exit 1
fi
print_success "Docker daemon is running"

echo ""

# Install dependencies
print_header "2. Installing Dependencies"

if [ ! -d "node_modules" ]; then
    print_info "Running npm install..."
    npm install
    print_success "Dependencies installed"
else
    print_success "Dependencies already installed"
fi

echo ""

# Show available commands
print_header "3. Available Commands"

echo ""
echo "Development (with hot-reload):"
echo "  ${BLUE}npm run dev${NC}"
echo "  Starts both the Electron app and React dev server"
echo ""

echo "Production:"
echo "  ${BLUE}npm start${NC}"
echo "  Runs the compiled application"
echo ""

echo "Build installer:"
echo "  ${BLUE}npm run dist${NC}"
echo "  Creates an installer for your OS"
echo ""

echo "React only (development):"
echo "  ${BLUE}npm run dev:renderer${NC}"
echo "  Starts the React development server on port 3000"
echo ""

echo "Build React:"
echo "  ${BLUE}npm run build:renderer${NC}"
echo "  Builds the React app for production"
echo ""

echo "Run tests:"
echo "  ${BLUE}npm test${NC}"
echo "  Runs the test suite"
echo ""

# Show file structure
print_header "4. Project Structure"

echo ""
echo "Frontend (React/Electron UI):"
echo "  src/renderer/      - React components"
echo "  public/            - Static files"
echo ""

echo "Backend (Node.js services):"
echo "  src/services/      - Docker & Site management"
echo "  public/electron.js - Main Electron process"
echo ""

echo "Configuration:"
echo "  package.json       - Project metadata & dependencies"
echo "  tsconfig.json      - TypeScript configuration"
echo "  .env.example       - Environment variables template"
echo ""

echo "Documentation:"
echo "  README.md          - Full documentation"
echo "  CONTRIBUTING.md    - Contribution guidelines"
echo "  PROJECT_STATUS.md  - Current status & roadmap"
echo ""

# Tips
print_header "5. Development Tips"

echo ""
echo "📝 Code Style:"
echo "  - Follow existing conventions"
echo "  - Use meaningful variable names"
echo "  - Add comments for complex logic"
echo ""

echo "🔍 Debugging:"
echo "  - DevTools open automatically in dev mode"
echo "  - Use console.log() for debugging"
echo "  - Check browser console (React) and terminal (Electron)"
echo ""

echo "🔄 Hot Reload:"
echo "  - React changes reload automatically"
echo "  - Electron changes require manual restart"
echo ""

echo "📚 Documentation:"
echo "  - Read README.md for features"
echo "  - Check CONTRIBUTING.md for guidelines"
echo "  - See PROJECT_STATUS.md for roadmap"
echo ""

print_header "6. Next Steps"

echo ""
echo "Ready to start? Run:"
echo -e "  ${BLUE}npm run dev${NC}"
echo ""
echo "Your app will open at: http://localhost:3000"
echo ""
print_success "Setup complete!"
echo ""

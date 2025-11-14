#!/bin/bash

# PrestaLaunch Build Script
# This script handles building the application for distribution

set -e

echo "🏗️ PrestaLaunch - Build Script"
echo "=============================="
echo ""

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

# Functions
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

print_error() {
    echo -e "${RED}✗ $1${NC}"
}

# Check if running on macOS, Windows, or Linux
OS_TYPE=$(uname -s)
case "$OS_TYPE" in
    Darwin)
        OS_NAME="macOS"
        ;;
    Linux)
        OS_NAME="Linux"
        ;;
    MINGW*|MSYS*)
        OS_NAME="Windows"
        ;;
    *)
        OS_NAME="Unknown"
        ;;
esac

echo "Operating System: $OS_NAME"
echo ""

# Parse arguments
BUILD_TYPE="dist"  # Default to creating installer
SKIP_CLEAN=false
SKIP_TEST=false

for arg in "$@"; do
    case $arg in
        --dir)
            BUILD_TYPE="pack"
            shift
            ;;
        --skip-clean)
            SKIP_CLEAN=true
            shift
            ;;
        --skip-test)
            SKIP_TEST=true
            shift
            ;;
        *)
            echo "Unknown argument: $arg"
            echo "Usage: $0 [--dir] [--skip-clean] [--skip-test]"
            exit 1
            ;;
    esac
done

print_header "1. Environment Check"

# Check Node.js
if ! command -v node &> /dev/null; then
    print_error "Node.js not found"
    exit 1
fi
NODE_VERSION=$(node --version)
print_success "Node.js $NODE_VERSION"

# Check npm
if ! command -v npm &> /dev/null; then
    print_error "npm not found"
    exit 1
fi
NPM_VERSION=$(npm --version)
print_success "npm $NPM_VERSION"

echo ""

# Check if dependencies are installed
print_header "2. Dependency Check"

if [ ! -d "node_modules" ]; then
    print_info "Installing dependencies..."
    npm install
    print_success "Dependencies installed"
else
    print_success "Dependencies already installed"
fi

echo ""

# Clean previous builds
print_header "3. Cleaning Previous Builds"

if [ "$SKIP_CLEAN" = false ]; then
    print_info "Removing previous builds..."
    rm -rf build/ dist/ out/
    print_success "Clean complete"
else
    print_info "Skipping cleanup"
fi

echo ""

# Build React
print_header "4. Building React App"

print_info "Running: npm run build:renderer"
npm run build:renderer
print_success "React build complete"

echo ""

# Create installer or portable version
print_header "5. Creating Electron Package"

if [ "$BUILD_TYPE" = "pack" ]; then
    print_info "Creating portable package (--dir)..."
    npm run pack
    print_success "Portable package created in out/"
else
    print_info "Creating installer for $OS_NAME..."
    npm run dist
    print_success "Installer created in dist/"
fi

echo ""

# Final summary
print_header "Build Complete!"

echo ""
echo "📦 Build artifacts:"
echo ""

if [ "$BUILD_TYPE" = "pack" ]; then
    echo "  Location: out/"
    echo "  Type: Portable app"
else
    echo "  Location: dist/"
    case "$OS_NAME" in
        macOS)
            echo "  Files: .dmg, .zip"
            echo "  For distribution: *.dmg"
            echo "  For backup: *.zip"
            ;;
        Linux)
            echo "  Files: .AppImage, .deb"
            echo "  For distribution: *.AppImage or *.deb"
            ;;
        Windows)
            echo "  Files: NSIS installer (.exe), portable (.exe)"
            ;;
    esac
fi

echo ""
echo "🚀 Next steps:"
echo "  1. Test the app:"
case "$OS_NAME" in
    macOS)
        echo "     open out/PrestaLaunch.app"
        ;;
    Linux)
        echo "     ./out/PrestaLaunch-*.AppImage"
        ;;
    Windows)
        echo "     out\\PrestaLaunch.exe"
        ;;
esac
echo "  2. If working, distribute the installer"
echo "  3. Remember to bump version in package.json"
echo ""

print_success "Build script complete!"
echo ""

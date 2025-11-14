.PHONY: help install dev dev-renderer build start dist test clean setup lint format watch

# Colors for terminal output
BLUE := \033[0;34m
GREEN := \033[0;32m
YELLOW := \033[1;33m
NC := \033[0m # No Color

help: ## Show this help message
	@echo "$(BLUE)PrestaLaunch - Available Commands$(NC)"
	@echo "====================================="
	@echo ""
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "$(GREEN)make %-20s$(NC) %s\n", $$1, $$2}'
	@echo ""

install: ## Install dependencies
	@echo "$(BLUE)Installing dependencies...$(NC)"
	npm install
	@echo "$(GREEN)✓ Dependencies installed$(NC)"

dev: ## Start development mode (React + Electron)
	@echo "$(BLUE)Starting development environment...$(NC)"
	npm run dev

dev-renderer: ## Start React development server only
	@echo "$(BLUE)Starting React dev server...$(NC)"
	npm run dev:renderer

build: ## Build for production
	@echo "$(BLUE)Building for production...$(NC)"
	npm run build
	@echo "$(GREEN)✓ Build complete$(NC)"

start: ## Run production build
	@echo "$(BLUE)Starting production app...$(NC)"
	npm start

dist: ## Create installer/distribution package
	@echo "$(BLUE)Building installer...$(NC)"
	npm run dist
	@echo "$(GREEN)✓ Installer created in dist/$(NC)"

test: ## Run tests
	@echo "$(BLUE)Running tests...$(NC)"
	npm test

lint: ## Check code quality with ESLint
	@echo "$(BLUE)Checking code quality...$(NC)"
	npx eslint src/

format: ## Format code with Prettier
	@echo "$(BLUE)Formatting code...$(NC)"
	npx prettier --write src/

clean: ## Clean build artifacts and cache
	@echo "$(BLUE)Cleaning build artifacts...$(NC)"
	rm -rf build/ dist/ out/
	rm -rf .cache/
	@echo "$(GREEN)✓ Clean complete$(NC)"

clean-modules: ## Remove node_modules (for complete reset)
	@echo "$(YELLOW)⚠ Removing node_modules...$(NC)"
	rm -rf node_modules package-lock.json
	npm install
	@echo "$(GREEN)✓ node_modules reinstalled$(NC)"

setup: ## Setup project (install & check)
	@echo "$(BLUE)Setting up PrestaLaunch...$(NC)"
	node scripts/setup.js

watch: ## Watch for file changes and rebuild
	@echo "$(BLUE)Watching for changes...$(NC)"
	npm run build -- --watch

verify: setup build ## Verify the setup is complete and working
	@echo "$(GREEN)✓ Setup verified!$(NC)"

docker-ps: ## Show Docker containers
	@docker ps -a --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"

docker-logs: ## Show Docker logs (usage: make docker-logs CONTAINER=name)
	@docker logs -f $(CONTAINER)

docker-clean: ## Clean unused Docker resources
	@echo "$(YELLOW)⚠ Cleaning Docker resources...$(NC)"
	docker system prune -a --volumes
	@echo "$(GREEN)✓ Docker cleanup complete$(NC)"

deps: ## List installed dependencies
	@npm list --depth=0

update-deps: ## Update dependencies
	@echo "$(BLUE)Updating dependencies...$(NC)"
	npm update
	@echo "$(GREEN)✓ Dependencies updated$(NC)"

audit: ## Check for security vulnerabilities
	@npm audit

fix-audit: ## Fix security vulnerabilities automatically
	@npm audit fix

git-setup: ## Setup git hooks (if needed)
	@echo "$(BLUE)Setting up git...$(NC)"
	git config core.hooksPath .githooks || true
	@echo "$(GREEN)✓ Git configured$(NC)"

status: ## Show project status
	@echo "$(BLUE)Project Status$(NC)"
	@echo "=============="
	@echo ""
	@echo "Node: $$(node --version)"
	@echo "npm: $$(npm --version)"
	@echo "Docker: $$(docker --version 2>/dev/null || echo 'Not installed')"
	@echo ""
	@echo "Installed modules:"
	@npm list --depth=0 2>/dev/null | head -5
	@echo ""
	@if [ -d "build" ]; then echo "Build: ✓ exists"; else echo "Build: ✗ not found"; fi
	@if [ -d "node_modules" ]; then echo "node_modules: ✓ exists"; else echo "node_modules: ✗ not found"; fi
	@echo ""

.DEFAULT_GOAL := help

# Hidden target for running arbitrary npm scripts
%:
	@npm run $@ 2>/dev/null || echo "$(YELLOW)Unknown target: $@$(NC)"

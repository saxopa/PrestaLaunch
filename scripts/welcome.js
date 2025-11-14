#!/usr/bin/env node

/**
 * PrestaLaunch Welcome Message
 * Displayed when the app starts
 */

const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  blue: '\x1b[34m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  cyan: '\x1b[36m',
};

const welcome = `
${colors.bright}${colors.blue}╔════════════════════════════════════════════════════════════════╗${colors.reset}
${colors.bright}${colors.blue}║${colors.reset}                                                                              ${colors.bright}${colors.blue}║${colors.reset}
${colors.bright}${colors.blue}║${colors.reset}  ${colors.bright}${colors.cyan}🚀 Welcome to PrestaLaunch${colors.reset}                                   ${colors.bright}${colors.blue}║${colors.reset}
${colors.bright}${colors.blue}║${colors.reset}  ${colors.green}Local PrestaShop Development Manager${colors.reset}                      ${colors.bright}${colors.blue}║${colors.reset}
${colors.bright}${colors.blue}║${colors.reset}                                                                              ${colors.bright}${colors.blue}║${colors.reset}
${colors.bright}${colors.blue}╚════════════════════════════════════════════════════════════════╝${colors.reset}

${colors.bright}Quick Start:${colors.reset}
  ${colors.cyan}npm run dev${colors.reset}        - Start with hot reload
  ${colors.cyan}npm start${colors.reset}         - Run production build
  ${colors.cyan}npm run dist${colors.reset}       - Create installer
  ${colors.cyan}make help${colors.reset}         - See all commands

${colors.bright}Features:${colors.reset}
  ${colors.green}✓${colors.reset} Create PrestaShop sites locally
  ${colors.green}✓${colors.reset} Multiple PHP and MySQL versions
  ${colors.green}✓${colors.reset} One-click site management
  ${colors.green}✓${colors.reset} phpMyAdmin access included
  ${colors.green}✓${colors.reset} Auto hosts configuration

${colors.bright}Documentation:${colors.reset}
  ${colors.cyan}README.md${colors.reset}            - Full documentation
  ${colors.cyan}API.md${colors.reset}              - API reference
  ${colors.cyan}GETTING_STARTED.md${colors.reset}  - Setup guide
  ${colors.cyan}CONTRIBUTING.md${colors.reset}     - How to contribute

${colors.bright}Requirements:${colors.reset}
  ${colors.yellow}→${colors.reset} Docker Desktop must be running
  ${colors.yellow}→${colors.reset} Node.js 16+ and npm 8+
  ${colors.yellow}→${colors.reset} Port 8080+ available

${colors.bright}Need help?${colors.reset}
  Check GETTING_STARTED.md or open an issue

${colors.cyan}Happy coding! 🎉${colors.reset}
`;

console.log(welcome);

// Check if Docker is running
try {
  require('child_process').execSync('docker ps', { stdio: 'ignore' });
  console.log(`${colors.green}✓ Docker is running${colors.reset}\n`);
} catch (e) {
  console.log(`${colors.yellow}⚠ Docker doesn't appear to be running${colors.reset}`);
  console.log(
    `${colors.yellow}  Please start Docker Desktop before creating sites\n${colors.reset}`
  );
}

console.log(
  `${colors.cyan}Tip:${colors.reset} Open DevTools with Cmd+Option+I (macOS) or Ctrl+Shift+I (Windows/Linux)\n`
);

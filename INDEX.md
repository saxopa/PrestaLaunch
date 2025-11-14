# 📑 PrestaLaunch - File Index

Complete file structure and description of all project files.

## 📁 Project Structure

```
PrestaLaunch/
├── 📄 Documentation Files
│   ├── README.md                    - Main documentation
│   ├── GETTING_STARTED.md           - Quick start guide
│   ├── API.md                       - IPC API documentation
│   ├── CONTRIBUTING.md              - Contribution guidelines
│   ├── PROJECT_STATUS.md            - Project status & roadmap
│   ├── CHANGELOG.md                 - Version history
│   ├── DOCKER_REFERENCE.md          - Docker commands guide
│   ├── INSTALLATION_COMPLETE.md     - Setup completion summary
│   └── INDEX.md                     - This file
│
├── ⚙️ Configuration Files
│   ├── package.json                 - Dependencies & scripts
│   ├── package-lock.json            - Locked dependencies
│   ├── electron-builder.json        - Electron build config
│   ├── electron-webpack.js          - Webpack config
│   ├── tsconfig.json                - TypeScript config
│   ├── tsconfig.node.json           - TypeScript node config
│   ├── .prettierrc                  - Code formatter config
│   ├── .eslintrc.json               - Linter config
│   ├── .env.example                 - Environment variables template
│   ├── .gitignore                   - Git ignore rules
│   └── Makefile                     - Build commands
│
├── 🔨 Build & Development Scripts
│   ├── build.sh                     - Build script
│   ├── start.sh                     - Start guide
│   ├── test.sh                      - Test script
│   └── scripts/
│       ├── setup.js                 - Setup verification
│       └── welcome.js               - Welcome message
│
├── 💻 Frontend (React)
│   └── src/renderer/
│       ├── index.js                 - React entry point
│       ├── index.html               - HTML template
│       ├── index.css                - Global styles
│       ├── App.js                   - Root component
│       ├── App.css                  - App styles
│       │
│       ├── atoms/
│       │   └── sites.js             - Recoil state management
│       │
│       ├── pages/
│       │   ├── Dashboard.js         - Sites list page
│       │   ├── Dashboard.css        - Dashboard styles
│       │   ├── CreateSite.js        - Site creation form
│       │   └── CreateSite.css       - Form styles
│       │
│       └── components/
│           ├── Navigation.js        - Header navigation
│           ├── Navigation.css       - Nav styles
│           ├── SiteCard.js          - Site display card
│           ├── SiteCard.css         - Card styles
│           ├── DockerCheck.js       - Docker verification
│           └── DockerCheck.css      - Docker check styles
│
├── 🖥️ Backend (Electron + Node.js)
│   ├── public/
│   │   ├── electron.js              - Main Electron process
│   │   └── index.html               - Public HTML
│   │
│   ├── src/main/
│   │   ├── index.js                 - Legacy main (unused)
│   │   └── preload.js               - Secure IPC bridge
│   │
│   └── src/services/
│       ├── DockerService.js         - Docker management
│       ├── SiteManager.js           - Site management
│       └── DockerComposeGenerator.js - Docker Compose generation
│
├── 📦 Docker & Templates
│   ├── templates/
│   │   ├── docker-compose.example.yml - Example compose file
│   │   └── docker-compose.yml       - (generated per site)
│   │
│   └── sites/
│       ├── .gitkeep                 - Keep directory
│       ├── sites-config.json        - Sites configuration (auto)
│       └── {uuid}/                  - Site directories (auto)
│           ├── docker-compose.yml   - Compose file (auto)
│           ├── db-data/             - MySQL volume (auto)
│           └── prestashop-data/     - PrestaShop volume (auto)
│
├── 🔧 IDE & Editor Configuration
│   └── .vscode/
│       ├── extensions.json          - Recommended extensions
│       └── settings.json            - VS Code settings
│
├── 📚 Dependencies
│   └── node_modules/                - Installed packages (auto)

```

## 🔍 File Descriptions

### Documentation

| File | Purpose |
|------|---------|
| README.md | Complete feature overview and usage guide |
| GETTING_STARTED.md | Step-by-step setup instructions |
| API.md | IPC channels and API documentation |
| CONTRIBUTING.md | Guidelines for contributors |
| PROJECT_STATUS.md | Current status and roadmap |
| CHANGELOG.md | Version history and changes |
| DOCKER_REFERENCE.md | Common Docker commands |
| INSTALLATION_COMPLETE.md | Setup completion summary |

### Key Frontend Files

| File | Purpose |
|------|---------|
| src/renderer/App.js | Root React component with routing |
| src/renderer/pages/Dashboard.js | Site management page |
| src/renderer/pages/CreateSite.js | Site creation form |
| src/renderer/components/SiteCard.js | Individual site display |
| src/renderer/atoms/sites.js | Global state (Recoil) |

### Key Backend Files

| File | Purpose |
|------|---------|
| public/electron.js | Main Electron process & IPC handlers |
| src/services/DockerService.js | Docker container management |
| src/services/SiteManager.js | Site lifecycle management |
| src/services/DockerComposeGenerator.js | Generate docker-compose configs |
| src/main/preload.js | Secure IPC bridge |

### Configuration Files

| File | Purpose |
|------|---------|
| package.json | Project metadata and dependencies |
| electron-builder.json | Build & distribution config |
| tsconfig.json | TypeScript settings |
| .prettierrc | Code formatting rules |
| .eslintrc.json | Code quality rules |
| Makefile | Common commands shortcuts |

## 📊 File Statistics

- **JavaScript files**: 14
- **HTML files**: 2
- **CSS files**: 8
- **Documentation files**: 8
- **Configuration files**: 7
- **Shell scripts**: 4
- **Total lines of code**: ~3000+

## 🔄 Build & Distribution

### Build Process

```
npm run dev
├── React dev server (:3000)
└── Electron main process
    └── Renders React app

npm run build
├── React build
└── Creates build/ directory

npm run dist
├── React build
├── Electron build
└── Creates installers in dist/
    ├── macOS (.dmg, .zip)
    ├── Windows (.exe, NSIS)
    └── Linux (.AppImage, .deb)
```

## 🔐 Security Files

- `.env.example` - Environment template (no secrets)
- `.gitignore` - Prevents committing sensitive files
- `src/main/preload.js` - Secure IPC implementation

## 📦 Dependencies

### Runtime
- electron ^27.0.0
- react ^18.2.0
- react-router-dom ^6.20.0
- recoil ^0.7.7
- dockerode ^4.0.0
- yaml ^2.3.4
- uuid ^9.0.1
- fs-extra ^11.2.0
- react-icons ^5.0.1

### Development
- typescript ^4.9.5
- react-scripts 5.0.1
- electron-builder ^24.6.4
- nodemon ^3.0.2
- concurrently ^8.2.2
- wait-on ^7.0.1

## 🚀 Quick Commands

```bash
# Development
npm run dev              # Start everything
npm run dev:renderer    # React only

# Build & Distribution
npm run build           # Build React
npm run dist            # Create installer
npm start              # Run production

# Utilities
make help              # See all commands
bash scripts/setup.js  # Verify setup
bash start.sh          # Start guide
bash build.sh          # Build guide

# Code Quality
npm test               # Run tests
npx eslint src/        # Check code
npx prettier src/ -w   # Format code
```

## 📂 Auto-Generated Directories

These directories are created automatically and should not be committed:

- `node_modules/` - Dependencies
- `build/` - React build output
- `dist/` - Electron build output
- `out/` - Electron portable output
- `.cache/` - Build cache
- `sites/` - Created sites (except .gitkeep)

## 🔗 File Dependencies

```
App.js
├── Dashboard.js (routes /)
│   └── SiteCard.js
├── CreateSite.js (routes /create)
├── Navigation.js
├── DockerCheck.js
└── atoms/sites.js (Recoil state)

electron.js
├── services/SiteManager.js
├── services/DockerService.js
└── services/DockerComposeGenerator.js

preload.js
└── Exposes API to electron.js
```

## 💡 Tips

- **Edit styles**: Look for `.css` files alongside `.js` files
- **Add new page**: Create in `src/renderer/pages/`
- **Add new component**: Create in `src/renderer/components/`
- **Add new service**: Create in `src/services/`
- **Configure build**: Edit `electron-builder.json`
- **Configure dev**: Edit `package.json` scripts
- **Quick commands**: Use `make` instead of `npm run`

## 🎯 Next Steps

1. Read [GETTING_STARTED.md](./GETTING_STARTED.md)
2. Run `npm run dev`
3. Create your first site
4. Explore the code
5. Contribute improvements

---

**Last updated**: 14 november 2025
**Version**: 0.1.0

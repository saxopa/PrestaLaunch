const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

// Détection du mode développement sans dépendre de electron-is-dev (module ESM)
const isDev =
  process.env.NODE_ENV === 'development' ||
  process.defaultApp ||
  /[\\/]electron[\\/]/.test(process.execPath);

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 1000,
    minHeight: 600,
    webPreferences: {
      preload: path.join(__dirname, '../src/main/preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
      enableRemoteModule: false,
    },
  });

  const startUrl = isDev
    ? 'http://localhost:3000'
    : `file://${path.join(__dirname, 'build/index.html')}`;

  mainWindow.loadURL(startUrl);

  if (isDev) {
    mainWindow.webContents.openDevTools();
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.on('ready', createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (mainWindow === null) {
    createWindow();
  }
});

// Import services
const SiteManager = require(path.join(__dirname, '../src/services/SiteManager.js')).SiteManager;
const DockerService = require(path.join(
  __dirname,
  '../src/services/DockerService.js'
)).DockerService;

const siteManager = new SiteManager();
const dockerService = new DockerService();

// IPC Handlers for Site Management
ipcMain.handle('create-site', async (event, config) => {
  try {
    const siteData = await siteManager.createSite(config);
    return { success: true, data: siteData };
  } catch (error) {
    console.error('Error creating site:', error);
    return { success: false, error: error.message };
  }
});

ipcMain.handle('get-sites', async () => {
  try {
    const sites = await siteManager.getSites();
    return { success: true, data: sites };
  } catch (error) {
    console.error('Error getting sites:', error);
    return { success: false, error: error.message };
  }
});

ipcMain.handle('start-site', async (event, siteId) => {
  try {
    await dockerService.startContainers(siteId);
    return { success: true };
  } catch (error) {
    console.error('Error starting site:', error);
    return { success: false, error: error.message };
  }
});

ipcMain.handle('stop-site', async (event, siteId) => {
  try {
    await dockerService.stopContainers(siteId);
    return { success: true };
  } catch (error) {
    console.error('Error stopping site:', error);
    return { success: false, error: error.message };
  }
});

ipcMain.handle('delete-site', async (event, siteId) => {
  try {
    await dockerService.removeContainers(siteId);
    await siteManager.deleteSite(siteId);
    return { success: true };
  } catch (error) {
    console.error('Error deleting site:', error);
    return { success: false, error: error.message };
  }
});

ipcMain.handle('get-site-logs', async (event, siteId) => {
  try {
    const logs = await dockerService.getContainerLogs(siteId);
    return { success: true, data: logs };
  } catch (error) {
    console.error('Error getting logs:', error);
    return { success: false, error: error.message };
  }
});

ipcMain.handle('check-docker', async () => {
  try {
    const isRunning = await dockerService.isDockerRunning();
    return { success: true, running: isRunning };
  } catch (error) {
    console.error('Error checking Docker:', error);
    return { success: false, error: error.message };
  }
});

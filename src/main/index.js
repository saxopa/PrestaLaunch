const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const SiteManager = require('../services/SiteManager').SiteManager;
const DockerService = require('../services/DockerService').DockerService;

let mainWindow;

const siteManager = new SiteManager();
const dockerService = new DockerService();

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 1000,
    minHeight: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
      enableRemoteModule: false,
    },
  });

  const isDev = require('electron-is-dev');
  const startUrl = isDev
    ? 'http://localhost:3000'
    : `file://${path.join(__dirname, '../../build/index.html')}`;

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

// IPC Handlers for Site Management
ipcMain.handle('create-site', async (event, config) => {
  try {
    const siteData = await siteManager.createSite(config);
    return { success: true, data: siteData };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle('get-sites', async () => {
  try {
    const sites = await siteManager.getSites();
    return { success: true, data: sites };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle('start-site', async (event, siteId) => {
  try {
    await dockerService.startContainers(siteId);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle('stop-site', async (event, siteId) => {
  try {
    await dockerService.stopContainers(siteId);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle('delete-site', async (event, siteId) => {
  try {
    await dockerService.removeContainers(siteId);
    await siteManager.deleteSite(siteId);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle('get-site-logs', async (event, siteId) => {
  try {
    const logs = await dockerService.getContainerLogs(siteId);
    return { success: true, data: logs };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle('check-docker', async () => {
  try {
    const isRunning = await dockerService.isDockerRunning();
    return { success: true, running: isRunning };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  createSite: (config) => ipcRenderer.invoke('create-site', config),
  getSites: () => ipcRenderer.invoke('get-sites'),
  startSite: (siteId) => ipcRenderer.invoke('start-site', siteId),
  stopSite: (siteId) => ipcRenderer.invoke('stop-site', siteId),
  deleteSite: (siteId) => ipcRenderer.invoke('delete-site', siteId),
  getSiteLogs: (siteId) => ipcRenderer.invoke('get-site-logs', siteId),
  checkDocker: () => ipcRenderer.invoke('check-docker'),
});

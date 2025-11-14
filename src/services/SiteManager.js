const fs = require('fs-extra');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const { exec } = require('child_process');
const { promisify } = require('util');
const { DockerComposeGenerator } = require('./DockerComposeGenerator.js');
const { DockerService } = require('./DockerService.js');

const execAsync = promisify(exec);

class SiteManager {
  constructor() {
    this.sitesDir = path.join(__dirname, '../../sites');
    this.configFile = path.join(this.sitesDir, 'sites-config.json');
    this.dockerService = new DockerService();
    this.generator = new DockerComposeGenerator();
    this.ensureSitesDir();
  }

  /**
   * Crée le répertoire des sites s'il n'existe pas
   */
  ensureSitesDir() {
    if (!fs.existsSync(this.sitesDir)) {
      fs.mkdirSync(this.sitesDir, { recursive: true });
    }
    if (!fs.existsSync(this.configFile)) {
      fs.writeFileSync(this.configFile, JSON.stringify({ sites: {} }, null, 2));
    }
  }

  /**
   * Charge la configuration de tous les sites
   */
  loadConfig() {
    try {
      const config = fs.readFileSync(this.configFile, 'utf8');
      return JSON.parse(config);
    } catch (error) {
      return { sites: {} };
    }
  }

  /**
   * Sauvegarde la configuration
   */
  saveConfig(config) {
    fs.writeFileSync(this.configFile, JSON.stringify(config, null, 2));
  }

  /**
   * Crée un nouveau site PrestaShop
   */
  async createSite(config) {
    try {
      const siteId = uuidv4();
      const sitePath = path.join(this.sitesDir, siteId);
      
      // Créer le répertoire du site
      fs.mkdirSync(sitePath, { recursive: true });
      
      // Générer le docker-compose.yml
      const dockerComposeContent = this.generator.generate({
        ...config,
        siteId,
        sitePath,
      });
      
      const composePath = path.join(sitePath, 'docker-compose.yml');
      fs.writeFileSync(composePath, dockerComposeContent);
      
      // Créer le répertoire pour les données de la base de données
      fs.mkdirSync(path.join(sitePath, 'db-data'), { recursive: true });
      fs.mkdirSync(path.join(sitePath, 'prestashop-data'), { recursive: true });
      
      // Créer et lancer les conteneurs
      await this.startSiteContainers(sitePath);
      
      // Créer un réseau Docker isolé
      await this.dockerService.createNetwork(`${siteId}-network`);
      
      // Sauvegarder la configuration du site
      const siteConfig = {
        id: siteId,
        name: config.siteName,
        prestashopVersion: config.prestashopVersion,
        phpVersion: config.phpVersion,
        mysqlVersion: config.mysqlVersion,
        domain: config.domain,
        port: config.port || 8080,
        status: 'running',
        createdAt: new Date().toISOString(),
        path: sitePath,
      };
      
      const allConfig = this.loadConfig();
      allConfig.sites[siteId] = siteConfig;
      this.saveConfig(allConfig);
      
      // Modifier le fichier hosts
      await this.addHostsEntry(config.domain, '127.0.0.1');
      
      return siteConfig;
    } catch (error) {
      throw new Error(`Failed to create site: ${error.message}`);
    }
  }

  /**
   * Démarre les conteneurs d'un site
   */
  async startSiteContainers(sitePath) {
    try {
      await execAsync(`cd "${sitePath}" && docker-compose up -d`);
    } catch (error) {
      throw new Error(`Failed to start containers: ${error.message}`);
    }
  }

  /**
   * Récupère tous les sites
   */
  async getSites() {
    try {
      const config = this.loadConfig();
      const sites = Object.values(config.sites || {});
      
      // Mettre à jour le statut de chaque site
      for (const site of sites) {
        const status = await this.dockerService.getContainerStatus(`${site.id}-prestashop`);
        site.status = status === 'running' ? 'running' : 'stopped';
      }
      
      return sites;
    } catch (error) {
      throw new Error(`Failed to get sites: ${error.message}`);
    }
  }

  /**
   * Supprime un site
   */
  async deleteSite(siteId) {
    try {
      const config = this.loadConfig();
      const site = config.sites[siteId];
      
      if (!site) {
        throw new Error('Site not found');
      }
      
      // Supprimer du fichier hosts
      await this.removeHostsEntry(site.domain);
      
      // Supprimer les conteneurs
      await this.dockerService.removeContainers(siteId);
      
      // Supprimer le réseau
      try {
        await this.dockerService.removeNetwork(`${siteId}-network`);
      } catch (e) {
        // Network might not exist
      }
      
      // Supprimer le répertoire du site
      fs.removeSync(site.path);
      
      // Supprimer de la configuration
      delete config.sites[siteId];
      this.saveConfig(config);
      
      return { success: true };
    } catch (error) {
      throw new Error(`Failed to delete site: ${error.message}`);
    }
  }

  /**
   * Ajoute une entrée au fichier hosts
   */
  async addHostsEntry(domain, ip) {
    try {
      const hostsPath = process.platform === 'win32'
        ? 'C:\\Windows\\System32\\drivers\\etc\\hosts'
        : '/etc/hosts';
      
      let content = fs.readFileSync(hostsPath, 'utf8');
      
      // Vérifier si l'entrée existe déjà
      if (!content.includes(`${ip} ${domain}`)) {
        content += `\n${ip} ${domain}\n`;
        
        // Sur macOS/Linux, nécessite sudo
        if (process.platform !== 'win32') {
          await execAsync(`echo "${ip} ${domain}" | sudo tee -a ${hostsPath}`);
        } else {
          fs.writeFileSync(hostsPath, content);
        }
      }
    } catch (error) {
      console.warn(`Warning: Could not modify hosts file: ${error.message}`);
    }
  }

  /**
   * Supprime une entrée du fichier hosts
   */
  async removeHostsEntry(domain) {
    try {
      const hostsPath = process.platform === 'win32'
        ? 'C:\\Windows\\System32\\drivers\\etc\\hosts'
        : '/etc/hosts';
      
      let content = fs.readFileSync(hostsPath, 'utf8');
      
      // Supprimer la ligne contenant le domaine
      const lines = content.split('\n');
      const filtered = lines.filter(line => !line.includes(domain));
      const newContent = filtered.join('\n');
      
      if (process.platform !== 'win32') {
        await execAsync(`sudo sed -i '' '/${domain}/d' ${hostsPath}`);
      } else {
        fs.writeFileSync(hostsPath, newContent);
      }
    } catch (error) {
      console.warn(`Warning: Could not remove hosts entry: ${error.message}`);
    }
  }
}

module.exports = { SiteManager };

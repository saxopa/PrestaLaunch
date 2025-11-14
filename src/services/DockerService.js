const Docker = require('dockerode');
const { exec } = require('child_process');
const { promisify } = require('util');

const execAsync = promisify(exec);

class DockerService {
  constructor() {
    this.docker = new Docker();
  }

  /**
   * Vérifie que Docker est en cours d'exécution
   */
  async isDockerRunning() {
    try {
      await this.docker.ping();
      return true;
    } catch (error) {
      return false;
    }
  }

  /**
   * Obtient l'état du conteneur
   */
  async getContainerStatus(containerName) {
    try {
      const container = this.docker.getContainer(containerName);
      const inspect = await container.inspect();
      return inspect.State.Status;
    } catch (error) {
      return 'not-found';
    }
  }

  /**
   * Démarre les conteneurs d'un site
   */
  async startContainers(siteId) {
    try {
      const containerNames = [`${siteId}-prestashop`, `${siteId}-mysql`, `${siteId}-phpmyadmin`];
      
      for (const name of containerNames) {
        try {
          const container = this.docker.getContainer(name);
          const inspect = await container.inspect();
          
          if (!inspect.State.Running) {
            await container.start();
          }
        } catch (error) {
          // Container doesn't exist, skip
        }
      }
      
      return { success: true };
    } catch (error) {
      throw new Error(`Failed to start containers: ${error.message}`);
    }
  }

  /**
   * Arrête les conteneurs d'un site
   */
  async stopContainers(siteId) {
    try {
      const containerNames = [`${siteId}-prestashop`, `${siteId}-mysql`, `${siteId}-phpmyadmin`];
      
      for (const name of containerNames) {
        try {
          const container = this.docker.getContainer(name);
          await container.stop();
        } catch (error) {
          // Container doesn't exist, skip
        }
      }
      
      return { success: true };
    } catch (error) {
      throw new Error(`Failed to stop containers: ${error.message}`);
    }
  }

  /**
   * Supprime les conteneurs d'un site
   */
  async removeContainers(siteId) {
    try {
      // D'abord, arrêter les conteneurs
      await this.stopContainers(siteId);
      
      const containerNames = [`${siteId}-prestashop`, `${siteId}-mysql`, `${siteId}-phpmyadmin`];
      
      for (const name of containerNames) {
        try {
          const container = this.docker.getContainer(name);
          await container.remove();
        } catch (error) {
          // Container doesn't exist, skip
        }
      }
      
      return { success: true };
    } catch (error) {
      throw new Error(`Failed to remove containers: ${error.message}`);
    }
  }

  /**
   * Récupère les logs d'un conteneur
   */
  async getContainerLogs(siteId, containerType = 'prestashop') {
    try {
      const containerName = `${siteId}-${containerType}`;
      const container = this.docker.getContainer(containerName);
      
      const logs = await container.logs({
        stdout: true,
        stderr: true,
        follow: false,
        timestamps: true,
      });
      
      return logs.toString();
    } catch (error) {
      throw new Error(`Failed to get logs: ${error.message}`);
    }
  }

  /**
   * Exécute une commande dans un conteneur
   */
  async execInContainer(siteId, containerType, cmd) {
    try {
      const containerName = `${siteId}-${containerType}`;
      const container = this.docker.getContainer(containerName);
      
      const exec = await container.exec({
        Cmd: ['/bin/bash', '-c', cmd],
        AttachStdout: true,
        AttachStderr: true,
      });
      
      const stream = await exec.start({ Detach: false });
      
      return new Promise((resolve, reject) => {
        let output = '';
        stream.on('data', (chunk) => {
          output += chunk.toString();
        });
        stream.on('end', () => {
          resolve(output);
        });
        stream.on('error', reject);
      });
    } catch (error) {
      throw new Error(`Failed to execute command: ${error.message}`);
    }
  }

  /**
   * Récupère les images Docker disponibles
   */
  async getAvailableImages() {
    try {
      const images = await this.docker.listImages();
      return images;
    } catch (error) {
      throw new Error(`Failed to list images: ${error.message}`);
    }
  }

  /**
   * Crée un réseau Docker isolé pour un site
   */
  async createNetwork(networkName) {
    try {
      const network = await this.docker.createNetwork({
        Name: networkName,
        Driver: 'bridge',
      });
      return network;
    } catch (error) {
      throw new Error(`Failed to create network: ${error.message}`);
    }
  }

  /**
   * Supprime un réseau Docker
   */
  async removeNetwork(networkName) {
    try {
      const network = this.docker.getNetwork(networkName);
      await network.remove();
      return { success: true };
    } catch (error) {
      throw new Error(`Failed to remove network: ${error.message}`);
    }
  }
}

module.exports = { DockerService };

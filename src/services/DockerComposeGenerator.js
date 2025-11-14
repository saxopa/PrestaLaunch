const yaml = require('yaml');

class DockerComposeGenerator {
  generate(config) {
    const {
      siteId,
      siteName,
      prestashopVersion = '8.0',
      phpVersion = '8.1',
      mysqlVersion = '8.0',
      domain = 'prestashop.local',
      port = 8080,
      sitePath,
    } = config;

    const phpImage = this.getPhpImage(phpVersion);
    const mysqlImage = this.getMysqlImage(mysqlVersion);

    const composeObject = {
      version: '3.8',
      services: {
        prestashop: {
          image: `prestashop/prestashop:${prestashopVersion}-apache`,
          container_name: `${siteId}-prestashop`,
          depends_on: ['mysql'],
          ports: [`${port}:80`],
          environment: {
            DB_SERVER: 'mysql',
            DB_NAME: 'prestashop',
            DB_USER: 'prestashop',
            DB_PASSWD: 'prestashop123',
            DB_PORT: '3306',
            PS_DOMAIN: domain,
            PS_FOLDER_ADMIN: 'admin',
            PS_FOLDER_INSTALL: 'install',
            ADMIN_MAIL: 'admin@prestashop.local',
            ADMIN_PASSWD: 'PrestaShop@123',
            PS_LANGUAGE: 'en',
            PS_COUNTRY: 'US',
            PS_DEV_MODE: '1',
            DOCKER_USER: 'www-data',
            DOCKER_USERIDSTART: '33',
            DOCKER_USERGROUPSTART: '33',
          },
          volumes: [
            `${sitePath}/prestashop-data:/var/www/html`,
          ],
          networks: [`${siteId}-network`],
          healthcheck: {
            test: ['CMD', 'curl', '-f', 'http://localhost/'],
            interval: '30s',
            timeout: '10s',
            retries: 3,
            start_period: '40s',
          },
        },
        mysql: {
          image: `mysql:${mysqlVersion}`,
          container_name: `${siteId}-mysql`,
          environment: {
            MYSQL_ROOT_PASSWORD: 'root123',
            MYSQL_DATABASE: 'prestashop',
            MYSQL_USER: 'prestashop',
            MYSQL_PASSWORD: 'prestashop123',
          },
          volumes: [
            `${sitePath}/db-data:/var/lib/mysql`,
          ],
          networks: [`${siteId}-network`],
          healthcheck: {
            test: ['CMD', 'mysqladmin', 'ping', '-h', 'localhost'],
            interval: '10s',
            timeout: '5s',
            retries: 5,
          },
        },
        phpmyadmin: {
          image: 'phpmyadmin:latest',
          container_name: `${siteId}-phpmyadmin`,
          depends_on: ['mysql'],
          environment: {
            PMA_HOST: 'mysql',
            PMA_USER: 'prestashop',
            PMA_PASSWORD: 'prestashop123',
            PMA_ROOT_PASSWORD: 'root123',
            PMA_PORT: '3306',
          },
          ports: [`${parseInt(port) + 1000}:80`],
          networks: [`${siteId}-network`],
        },
      },
      networks: {
        [`${siteId}-network`]: {
          driver: 'bridge',
        },
      },
      volumes: {
        db_data: {},
        prestashop_data: {},
      },
    };

    return yaml.stringify(composeObject);
  }

  /**
   * Récupère l'image PHP appropriée
   */
  getPhpImage(version) {
    const mapping = {
      '7.4': 'php:7.4-apache',
      '8.0': 'php:8.0-apache',
      '8.1': 'php:8.1-apache',
      '8.2': 'php:8.2-apache',
    };
    return mapping[version] || 'php:8.1-apache';
  }

  /**
   * Récupère l'image MySQL appropriée
   */
  getMysqlImage(version) {
    const mapping = {
      '5.7': 'mysql:5.7',
      '8.0': 'mysql:8.0',
      'mariadb-10.5': 'mariadb:10.5',
      'mariadb-10.6': 'mariadb:10.6',
    };
    return mapping[version] || 'mysql:8.0';
  }
}

module.exports = { DockerComposeGenerator };

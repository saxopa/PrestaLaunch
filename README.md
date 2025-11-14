# PrestaLaunch 🚀

**PrestaLaunch** est une application desktop (Electron + React) qui automatise le déploiement local de sites PrestaShop via Docker. C'est similaire à LocalWP mais spécifiquement conçu pour PrestaShop.

## Caractéristiques ✨

### Fonctionnalités principales
- ✅ **Création rapide de sites** : Créez un site PrestaShop en quelques clics
- ✅ **Gestion multi-sites** : Gérez plusieurs instances PrestaShop simultanément
- ✅ **Configuration flexible** : Choisissez les versions de PrestaShop, PHP, MySQL
- ✅ **Contrôle du domaine** : Configurez des domaines locaux personnalisés
- ✅ **Gestion des conteneurs** : Démarrez, arrêtez, redémarrez ou supprimez les sites
- ✅ **PhpMyAdmin intégré** : Accès direct à la base de données pour chaque site
- ✅ **Modification du hosts** : Gestion automatique du fichier hosts

## Prérequis 📋

- **Node.js** 16+ ([Télécharger](https://nodejs.org))
- **npm** 8+ (inclus avec Node.js)
- **Docker Desktop** ([Télécharger](https://www.docker.com/products/docker-desktop))
  - macOS : Intel ou Apple Silicon
  - Windows : Windows 10/11 Pro/Enterprise
  - Linux : Ubuntu 18.04+

## Installation

```bash
npm install
```

## Développement

### Lancer l'application en mode développement

```bash
npm run dev
```

Cela démarre le processus Electron main et le serveur de développement React simultanément.

### Scripts disponibles

- `npm run dev` - Lancer en mode développement
- `npm run dev:main` - Compiler le processus main uniquement
- `npm run dev:renderer` - Démarrer le serveur React uniquement
- `npm run build` - Compiler pour la production
- `npm run start` - Lancer l'application compilée
- `npm run pack` - Créer un paquet (sans installer)
- `npm run dist` - Créer un installer

## Architecture

```
prestashop-local-manager/
├── src/
│   ├── main/                # Processus Electron principal
│   │   ├── index.js        # Point d'entrée
│   │   └── preload.js      # Pont sécurisé IPC
│   ├── renderer/           # Interface React
│   │   ├── App.js
│   │   ├── pages/
│   │   ├── components/
│   │   └── atoms/          # État global Recoil
│   └── services/           # Logique métier
│       ├── SiteManager.js  # Gestion des sites
│       ├── DockerService.js # Interaction Docker
│       └── DockerComposeGenerator.js
├── templates/              # Modèles docker-compose
└── sites/                  # Données des sites créés
```

## Utilisation

1. **Créer un site**
   - Cliquez sur "Créer un site"
   - Remplissez le formulaire avec les détails de votre site
   - Cliquez sur "Créer le site"

2. **Gérer les sites**
   - Consultez tous vos sites sur le dashboard
   - Cliquez sur une carte pour voir les détails
   - Démarrez/arrêtez les sites selon vos besoins
   - Accédez directement au site ou à phpMyAdmin

3. **Supprimer un site**
   - Cliquez sur "Supprimer" pour supprimer complètement le site

## Technologies utilisées

- **Frontend** : React 18, React Router, Recoil, React Icons
- **Backend** : Node.js, Express (optionnel)
- **Electron** : 27+
- **Containerisation** : Docker, Docker Compose
- **Utilitaires** : Dockerode, YAML, UUID, Axios

## Questions fréquentes

### Comment modifier le fichier hosts?

L'application essaiera de modifier le fichier hosts automatiquement. Sur macOS/Linux, vous serez peut-être invité à fournir votre mot de passe sudo.

### Où sont stockées mes données?

Tous les fichiers sont stockés dans le dossier `sites/` du répertoire de l'application. La configuration est sauvegardée dans `sites-config.json`.

### Comment puis-je accéder à la base de données?

Cliquez sur "phpMyAdmin" depuis la fiche de site pour accéder à l'interface de gestion MySQL.

## Licence

MIT

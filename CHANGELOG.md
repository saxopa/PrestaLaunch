# Changelog

Tous les changements notables de ce projet seront documentés dans ce fichier.

## [0.1.0] - 2025-11-13

### ✨ Fonctionnalités

#### Backend
- Implémentation complète de DockerService pour la gestion des conteneurs
- Service SiteManager pour la création et gestion des sites PrestaShop
- Générateur DockerComposeGenerator pour les configurations Docker Compose
- API IPC pour la communication Electron-React
- Gestion automatique du fichier hosts (macOS/Linux/Windows)
- Soutien multi-plateforme (Windows, macOS, Linux)

#### Frontend
- Dashboard pour lister et gérer les sites
- Formulaire de création de sites avec configuration flexible
- Support de versions multiples :
  - PrestaShop : 1.7, 8.0
  - PHP : 7.4, 8.0, 8.1, 8.2
  - MySQL/MariaDB : 5.7, 8.0, 10.5, 10.6
- Composants réutilisables (SiteCard, Navigation, etc.)
- État global avec Recoil
- Routage avec React Router
- Indicateurs de statut (actif/arrêté)

#### Infrastructure
- Docker Compose pour PrestaShop, MySQL, et phpMyAdmin
- Réseaux Docker isolés par site
- Volumes persistants pour les données
- Health checks pour tous les services
- Support des ports dynamiques

#### Documentation
- README complet avec guide d'utilisation
- API.md avec documentation IPC
- CONTRIBUTING.md pour les contributeurs
- PROJECT_STATUS.md avec roadmap
- GETTING_STARTED.md pour bien démarrer
- Fichiers de configuration VS Code

### 🔧 Technique

- Electron 27+
- React 18
- Node.js 16+
- Docker & Docker Compose
- Dockerode pour l'API Docker
- Recoil pour l'état global
- React Router pour le routage
- YAML pour la génération des configurations
- UUID pour les identifiants uniques

### 📦 Dépendances

```json
{
  "electron": "^27.0.0",
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6.20.0",
  "recoil": "^0.7.7",
  "react-icons": "^5.0.1",
  "dockerode": "^4.0.0",
  "yaml": "^2.3.4",
  "uuid": "^9.0.1",
  "fs-extra": "^11.2.0"
}
```

### 🚀 Prêt pour

- Développement local
- Testing MVP
- Retours utilisateurs
- Déploiement initial

### ❌ Non implémenté (pour v0.2.0)

- Logs en temps réel
- Sauvegardes/Exports
- Import de bases de données
- Interface de gestion des extensions
- Support SSL
- Tests automatisés complets
- Monitoring avancé
- Marketplace d'extensions

### 🐛 Bugs connus

Aucun actuellement identifié.

### 🔒 Sécurité

- Context Isolation activée
- Node Integration désactivée
- Preload script pour l'IPC
- Pas d'accès direct à file system
- Permissions minimales

## Notes

Cette est la première version publique. Le projet est stable et prêt pour le développement actif.

---

## Convention de versioning

Ce projet suit [Semantic Versioning](https://semver.org/):

- **MAJOR** : Changements incompatibles
- **MINOR** : Nouvelles fonctionnalités compatibles
- **PATCH** : Corrections de bugs

Format: `MAJOR.MINOR.PATCH[-prerelease]`

## Comment contribuer

Consultez [CONTRIBUTING.md](./CONTRIBUTING.md) pour les directives.

---

**Dernière mise à jour** : 13 novembre 2025

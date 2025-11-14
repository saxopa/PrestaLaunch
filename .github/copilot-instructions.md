# PrestaShop Local Manager - Configuration du Workspace

## Avancement du Setup

### ✅ Étapes complétées

1. **Structure du projet créée**
   - Répertoires principaux : `src/main`, `src/renderer`, `src/services`, `templates`, `sites`
   - Fichiers de configuration : `package.json`, `tsconfig.json`, `.eslintrc.json`, `electron-builder.json`

2. **Backend (Electron Main Process)**
   - `src/main/index.js` : Point d'entrée principal avec gestion IPC
   - `src/main/preload.js` : Bridge sécurisé pour communication frontend-backend
   - `src/services/DockerService.js` : Gestion des conteneurs Docker
   - `src/services/SiteManager.js` : Gestion des sites PrestaShop
   - `src/services/DockerComposeGenerator.js` : Génération des fichiers docker-compose.yml

3. **Frontend (React)**
   - `src/renderer/App.js` : Composant principal avec routage
   - `src/renderer/pages/Dashboard.js` : Liste et gestion des sites
   - `src/renderer/pages/CreateSite.js` : Formulaire de création de site
   - `src/renderer/components/Navigation.js` : Barre de navigation
   - `src/renderer/components/SiteCard.js` : Carte individuelle de site
   - `src/renderer/components/DockerCheck.js` : Vérification Docker au lancement
   - `src/renderer/atoms/sites.js` : État global Recoil
   - Feuilles de style CSS pour tous les composants

4. **Documentation**
   - `README.md` : Documentation complète de l'application
   - `.gitignore` : Configuration Git
   - `electron-webpack.js` : Configuration Electron Webpack

## Prochaines étapes

- [ ] Installer les dépendances : `npm install`
- [ ] Tester le lancement en développement : `npm run dev`
- [ ] Valider la création d'un premier site
- [ ] Implémenter les fonctionnalités bonus (logs en temps réel, sauvegardes, etc.)

## Architecture générale

L'application utilise une architecture classique Electron :
- **Process Principal** : Gère les fenêtres, l'IPC, Docker
- **Process Renderer** : Interface React avec Recoil pour l'état global
- **IPC Bridge** : Communication sécurisée entre main et renderer

### Services clés

1. **DockerService** : Wraps l'API Dockerode pour créer, démarrer, arrêter, supprimer des conteneurs
2. **SiteManager** : Gère la persistance des données, création de répertoires, modification du hosts
3. **DockerComposeGenerator** : Génère des fichiers docker-compose.yml adaptés aux configurations

## Détails techniques importants

- Les sites sont stockés dans `sites/{siteId}/` avec une structure cohérente
- Configuration centrale en `sites/sites-config.json`
- Chaque site a son propre réseau Docker isolé
- PhpMyAdmin accessible à `localhost:{port+1000}`
- Modification automatique du fichier hosts (avec permission sudo sur macOS/Linux)

## Dépendances principales

- **electron** : Framework desktop
- **react** : UI framework
- **recoil** : État global
- **dockerode** : Client Docker Node.js
- **yaml** : Parsing/génération YAML
- **react-router-dom** : Routage SPA
- **react-icons** : Iconographie

## Notes de développement

- L'application suppose que Docker Desktop est installé et en cours d'exécution
- Les images Docker utilisées : `prestashop/prestashop`, `mysql`, `phpmyadmin`
- Support multi-platform (Windows, macOS, Linux)

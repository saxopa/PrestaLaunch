# Contributing to PrestaLaunch

Merci de votre intérêt pour PrestaLaunch ! Ce document fournit des directives pour les contributeurs.

## Prérequis

- Node.js 16+
- npm 8+
- Docker Desktop (pour le développement)
- Git

## Configuration de l'environnement de développement

1. Clonez le repository
```bash
git clone https://github.com/yourusername/prestashop-local-manager.git
cd prestashop-local-manager
```

2. Installez les dépendances
```bash
npm install
```

3. Démarrez le développement
```bash
npm run dev
```

L'application s'ouvrira automatiquement. Les modifications seront rechargées à chaud.

## Structure du projet

```
src/
├── main/              # Processus Electron principal
│   ├── index.js      # Point d'entrée (legacy)
│   └── preload.js    # Pont sécurisé IPC
├── renderer/         # Interface React (frontend)
│   ├── App.js
│   ├── index.js
│   ├── index.css
│   ├── atoms/        # État global Recoil
│   ├── components/   # Composants réutilisables
│   └── pages/        # Pages (Dashboard, CreateSite)
└── services/         # Logique métier (backend)
    ├── SiteManager.js
    ├── DockerService.js
    └── DockerComposeGenerator.js

public/
├── electron.js       # Point d'entrée Electron
└── index.html        # HTML principal

sites/               # Dossier de stockage des sites créés
templates/           # Modèles docker-compose
```

## Conventions de code

- **Style** : Follow JavaScript/React best practices
- **Nommage** : 
  - Fichiers composants React : PascalCase (Dashboard.js)
  - Fichiers services : PascalCase (SiteManager.js)
  - Fichiers utilitaires : camelCase (utils.js)
- **Commentaires** : Documentez les logiques complexes
- **Imports** : Utilisez des chemins absolus avec `src/` quand possible

## Processus de développement

1. Créez une branche pour votre feature
```bash
git checkout -b feature/ma-feature
```

2. Faites vos modifications et testez
3. Commitez avec des messages clairs
```bash
git commit -m "feat: ajouter une nouvelle fonctionnalité"
```

4. Poussez votre branche
```bash
git push origin feature/ma-feature
```

5. Ouvrez une Pull Request

## Génération et compilation

### Build pour développement
```bash
npm run build:renderer
```

### Build pour production
```bash
npm run build
npm run dist
```

## Débogage

### Activer les DevTools
Les DevTools s'ouvrent automatiquement en développement. Pour les désactiver, modifiez `public/electron.js`.

### Logs
```javascript
console.log('Message');
console.error('Erreur');
console.warn('Avertissement');
```

## Tests

Actuellement, aucun test n'est configuré. Les contributions incluant des tests sont les bienvenues.

## Signaler des bugs

Créez une issue avec :
- Description claire du bug
- Étapes pour reproduire
- Comportement attendu vs réel
- Screenshots/vidéos si applicable
- Informations système (OS, version Docker, etc.)

## Demandes de fonctionnalités

Créez une issue avec :
- Description claire de la fonctionnalité
- Cas d'utilisation
- Bénéfices pour les utilisateurs
- Considérations techniques

## Directives pour les Pull Requests

- Une feature = une PR
- Décrivez les changements clairement
- Referencez les issues liées (#123)
- Testez avant de soumettre
- Gardez la PR petite et focalisée

## Ressources utiles

- [Electron Documentation](https://www.electronjs.org/docs)
- [React Documentation](https://react.dev)
- [Docker Documentation](https://docs.docker.com)
- [Recoil Documentation](https://recoiljs.org)

## Questions ?

Ouvrez une discussion ou une issue sur GitHub.

Merci de contribuer ! 🎉

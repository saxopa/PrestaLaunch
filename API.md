# PrestaLaunch API Documentation

## Electron IPC API

Cette documentation décrit les canaux IPC disponibles pour communiquer entre le processus Electron principal et le frontend React.

### Configuration générale

L'API est exposée via `window.electronAPI` grâce au preload script (`src/main/preload.js`).

```javascript
// Dans React, utilisez :
const result = await window.electronAPI.functionName(args);
```

## Canaux disponibles

### 1. `createSite(config)`

**Description** : Crée un nouveau site PrestaShop

**Paramètres** :
```javascript
{
  siteName: string,          // Nom du site (ex: "Mon magasin")
  prestashopVersion: string, // 1.7 ou 8.0
  phpVersion: string,        // 7.4, 8.0, 8.1, 8.2
  mysqlVersion: string,      // 5.7, 8.0, mariadb-10.5, mariadb-10.6
  domain: string,            // Domaine local (ex: "monsite.local")
  port?: number              // Port personnalisé (optionnel, défaut 8080)
}
```

**Retour** :
```javascript
{
  success: boolean,
  data: {
    id: string,              // UUID unique
    name: string,
    prestashopVersion: string,
    phpVersion: string,
    mysqlVersion: string,
    domain: string,
    port: number,
    status: string,          // "running" ou "stopped"
    createdAt: string,       // ISO date
    path: string             // Chemin du répertoire du site
  },
  error?: string             // Message d'erreur si success === false
}
```

**Exemple** :
```javascript
const result = await window.electronAPI.createSite({
  siteName: "Ma boutique",
  prestashopVersion: "8.0",
  phpVersion: "8.1",
  mysqlVersion: "8.0",
  domain: "maboutique.local"
});

if (result.success) {
  console.log("Site créé :", result.data);
} else {
  console.error("Erreur :", result.error);
}
```

---

### 2. `getSites()`

**Description** : Récupère la liste de tous les sites créés

**Paramètres** : Aucun

**Retour** :
```javascript
{
  success: boolean,
  data: [
    {
      id: string,
      name: string,
      prestashopVersion: string,
      phpVersion: string,
      mysqlVersion: string,
      domain: string,
      port: number,
      status: string,        // "running" ou "stopped"
      createdAt: string,
      path: string
    },
    // ... autres sites
  ],
  error?: string
}
```

**Exemple** :
```javascript
const result = await window.electronAPI.getSites();
if (result.success) {
  result.data.forEach(site => {
    console.log(`${site.name} (${site.status})`);
  });
}
```

---

### 3. `startSite(siteId)`

**Description** : Démarre les conteneurs Docker d'un site

**Paramètres** :
- `siteId` (string) : L'UUID unique du site

**Retour** :
```javascript
{
  success: boolean,
  error?: string
}
```

**Exemple** :
```javascript
const result = await window.electronAPI.startSite("uuid-1234");
if (result.success) {
  console.log("Site démarré");
}
```

---

### 4. `stopSite(siteId)`

**Description** : Arrête les conteneurs Docker d'un site

**Paramètres** :
- `siteId` (string) : L'UUID unique du site

**Retour** :
```javascript
{
  success: boolean,
  error?: string
}
```

---

### 5. `deleteSite(siteId)`

**Description** : Supprime complètement un site et ses données

**Paramètres** :
- `siteId` (string) : L'UUID unique du site

**Retour** :
```javascript
{
  success: boolean,
  error?: string
}
```

**⚠️ Attention** : Cette action est irréversible et supprime tous les fichiers du site.

---

### 6. `getSiteLogs(siteId, containerType?)`

**Description** : Récupère les logs d'un conteneur

**Paramètres** :
- `siteId` (string) : L'UUID du site
- `containerType` (string, optionnel) : "prestashop", "mysql", ou "phpmyadmin" (défaut: "prestashop")

**Retour** :
```javascript
{
  success: boolean,
  data: string,              // Contenu des logs
  error?: string
}
```

---

### 7. `checkDocker()`

**Description** : Vérifie que Docker est installé et en cours d'exécution

**Paramètres** : Aucun

**Retour** :
```javascript
{
  success: boolean,
  running: boolean,          // true si Docker est disponible
  error?: string
}
```

---

## Structure de stockage

Les sites sont stockés dans le répertoire `sites/` :

```
sites/
├── sites-config.json       # Configuration de tous les sites
├── {uuid-1}/
│   ├── docker-compose.yml  # Configuration Docker Compose
│   ├── db-data/            # Volume MySQL (données persistantes)
│   └── prestashop-data/    # Volume PrestaShop (données persistantes)
├── {uuid-2}/
│   └── ...
```

### Fichier sites-config.json

```json
{
  "sites": {
    "uuid-1": {
      "id": "uuid-1",
      "name": "Mon site",
      "prestashopVersion": "8.0",
      "phpVersion": "8.1",
      "mysqlVersion": "8.0",
      "domain": "monsite.local",
      "port": 8080,
      "status": "running",
      "createdAt": "2025-11-13T22:30:00Z",
      "path": "/path/to/sites/uuid-1"
    }
  }
}
```

## Utilisation dans React

### Exemple complet (CreateSite.js)

```javascript
import { useRecoilState } from 'recoil';
import { sitesAtom } from '../atoms/sites';

function CreateSite() {
  const [sites, setSites] = useRecoilState(sitesAtom);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleCreate = async (formData) => {
    setLoading(true);
    setError(null);

    try {
      const result = await window.electronAPI.createSite(formData);
      
      if (result.success) {
        // Mettre à jour l'état global
        setSites([...sites, result.data]);
        // Réinitialiser le formulaire
        // Rediriger vers le dashboard
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    // ... component JSX
  );
}
```

## Gestion des erreurs

Toujours vérifier la propriété `success` du résultat :

```javascript
const result = await window.electronAPI.createSite(config);

if (!result.success) {
  console.error('Erreur:', result.error);
  // Afficher un message à l'utilisateur
} else {
  // Traiter le succès
}
```

## Localhost accès

Une fois qu'un site est créé et démarré :

- **Site PrestaShop** : `http://{domain}:{port}`
  - Exemple : `http://monsite.local:8080`
  - Admin : `http://monsite.local:8080/admin/`

- **phpMyAdmin** : `http://localhost:{port+1000}`
  - Exemple : `http://localhost:9080`
  - Utilisateur : `prestashop`
  - Mot de passe : `prestashop123`

---

**Version API** : 1.0
**Dernière mise à jour** : 13 novembre 2025

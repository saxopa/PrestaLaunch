# Docker Quick Reference

Guide rapide pour les commandes Docker utiles lors du développement de PrestaLaunch.

## Commandes d'inspection

### Lister les conteneurs
```bash
# Tous les conteneurs (actifs et arrêtés)
docker ps -a

# Contients actifs uniquement
docker ps

# Format personnalisé
docker ps --format "table {{.Names}}\t{{.Status}}"
```

### Lister les images
```bash
# Toutes les images
docker images

# Images de PrestaShop
docker images prestashop
```

### Lister les réseaux
```bash
# Tous les réseaux Docker
docker network ls

# Réseaux de PrestaLaunch
docker network ls | grep -i prestalaunch
```

### Lister les volumes
```bash
# Tous les volumes
docker volume ls

# Volumes de PrestaLaunch
docker volume ls | grep -i prestalaunch
```

## Commandes utiles

### Voir les logs
```bash
# Logs en temps réel
docker logs -f {container-id-ou-name}

# Dernières 50 lignes
docker logs --tail 50 {container-name}

# Avec timestamps
docker logs -f --timestamps {container-name}

# Exemple PrestaLaunch
docker logs -f {site-uuid}-prestashop
docker logs -f {site-uuid}-mysql
```

### Inspecter un conteneur
```bash
# Informations détaillées
docker inspect {container-name}

# Format JSON
docker inspect --format='{{json .NetworkSettings}}' {container-name}

# Adresse IP
docker inspect -f '{{range.NetworkSettings.Networks}}{{.IPAddress}}{{end}}' {container-name}
```

### Exécuter des commandes
```bash
# Exécuter une commande
docker exec {container-name} {command}

# Exemple: accéder à MySQL
docker exec -it {site-uuid}-mysql mysql -u prestashop -pprestashop123 prestashop

# Accéder au bash du conteneur
docker exec -it {container-name} /bin/bash
```

### Nettoyer les ressources

```bash
# Arrêter tous les conteneurs
docker stop $(docker ps -q)

# Supprimer tous les conteneurs arrêtés
docker container prune

# Supprimer les images non utilisées
docker image prune

# Supprimer les volumes non utilisés
docker volume prune

# Nettoyage complet (⚠️ irreversible)
docker system prune -a --volumes
```

## Commandes liées à PrestaLaunch

### Vérifier un site spécifique
```bash
# Supposons le site UUID: "abc123..."

# Statut des conteneurs
docker ps | grep abc123

# Logs PrestaShop
docker logs -f abc123-prestashop

# Logs MySQL
docker logs -f abc123-mysql

# Vérifier le réseau
docker network inspect abc123-network
```

### Arrêter et démarrer manuellement

```bash
# Arrêter tous les conteneurs d'un site
docker stop abc123-prestashop abc123-mysql abc123-phpmyadmin

# Redémarrer
docker restart abc123-prestashop abc123-mysql abc123-phpmyadmin

# Démarrer
docker start abc123-prestashop abc123-mysql abc123-phpmyadmin
```

### Accéder aux bases de données

```bash
# Directement avec MySQL CLI
docker exec -it {site-uuid}-mysql mysql \
  -u prestashop \
  -pprestashop123 \
  -D prestashop

# Exemple de requête
docker exec {site-uuid}-mysql mysql \
  -u prestashop \
  -pprestashop123 \
  -D prestashop \
  -e "SHOW TABLES;"
```

### Vérifier la connectivité

```bash
# Ping entre conteneurs
docker exec {site-uuid}-prestashop ping {site-uuid}-mysql

# Vérifier la connectivité MySQL
docker exec {site-uuid}-prestashop mysql \
  -h {site-uuid}-mysql \
  -u prestashop \
  -pprestashop123 \
  -e "SELECT 1"
```

## Ports utilisés

Par défaut, PrestaLaunch utilise :

```
Site UUID: "abc123..."

PrestaShop:  localhost:8080     (configuré à la création)
phpMyAdmin:  localhost:9080     (port + 1000)
MySQL:       {site-uuid}-mysql:3306 (interne)
```

## Ressources

- [Docker Documentation](https://docs.docker.com)
- [Docker Compose Reference](https://docs.docker.com/compose/compose-file/)
- [Docker CLI Reference](https://docs.docker.com/engine/reference/commandline/cli/)

## Dépannage

### Conteneur ne démarre pas
```bash
# Vérifier les logs
docker logs {container-name}

# Vérifier les resources
docker stats
```

### Problèmes de réseau
```bash
# Vérifier le réseau
docker network inspect {network-name}

# Vérifier la connectivité
docker exec {container1} ping {container2}
```

### Libérer le port
```bash
# Trouver le processus
lsof -i :{port}

# Tuer le processus
kill -9 {PID}
```

### Réinitialiser complètement
```bash
# ⚠️ ATTENTION: Cela supprime TOUS les conteneurs, images et volumes

docker stop $(docker ps -aq)
docker rm $(docker ps -aq)
docker rmi $(docker images -q)
docker volume prune -f
docker system prune -a --volumes
```

---

**Utile pour les développeurs PrestaLaunch**

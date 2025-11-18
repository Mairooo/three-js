# Travaux Pratiques Three.js

Ce dépôt contient l'ensemble des travaux pratiques (TP1 à TP4) réalisés dans le cadre du cours Three.js. Chaque TP est une continuité du précédent.

## Structure du projet

Le projet utilise un système de **branches Git** pour organiser les différents TPs :

- `main` : Branche principale avec la dernière version stable
- `tp1` : Premier TP - Fondamentaux
- `tp2` : Deuxième TP - Suite du TP1
- `tp3` : Troisième TP - Suite du TP2
- `tp4` : Quatrième TP - Projet final

## Navigation entre les TPs

### Consulter un TP spécifique

```bash
# Pour accéder au TP1
git checkout tp1

# Pour accéder au TP2
git checkout tp2

# Pour accéder au TP3
git checkout tp3

# Pour accéder au TP4
git checkout tp4

# Pour revenir à la branche principale
git checkout main
```

### Lister toutes les branches disponibles

```bash
git branch -a
```

## Installation et démarrage

**Prérequis**

- Node.js (version 14 ou supérieure)
- npm ou yarn

### Installation des dépendances

```bash
npm install
```

### Lancement du projet en mode développement

```bash
npm run dev
```

Le projet sera accessible à l'adresse : `http://localhost:5173` (ou le port indiqué dans le terminal)

### Build pour la production

```bash
npm run build
```

## Contenu de chaque TP

### TP1 : Premiers pas avec ThreeJS
- Configuration de base Three.js
- Scène, caméra, et renderer
- Géométries et matériaux de base
- Animation simple

![Screenshot TP1](screenshots/tp1.png)

### TP2 - (À venir)
- Description à compléter

![Screenshot TP2](screenshots/tp2.png)

### TP3 - (À venir)
- Description à compléter

![Screenshot TP3](screenshots/tp3.png)

### TP4 - (À venir)
- Description à compléter

![Screenshot TP4](screenshots/tp4.png)

## Technologies utilisées

- **Three.js** : Bibliothèque 3D JavaScript
- **Vite** : Build tool et serveur de développement
- **JavaScript/ES6+** : Langage de programmation

## Ressources

- [Documentation Three.js](https://threejs.org/docs/)
- [Exemples Three.js](https://threejs.org/examples/)
- [Three.js Journey](https://threejs-journey.com/)

---

Note : Chaque branche TP contient le code complet et fonctionnel de ce TP, incluant tous les développements des TPs précédents.

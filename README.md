# Photobox - TD7 - Jassem Tamourgh RA-IL-2

Petit projet du TD7 sur `fetch`, les promesses et Handlebars.

## Installation

```bash
npm install
```

## Build

```bash
npm run build
```

Le fichier compile dans `dist/index.js`.

## Lancement

Ouvrir `index.html` avec un serveur HTTP (XAMPP, Live Server...).

Par defaut, la photo `105` est chargee. Il est aussi possible de mettre un identifiant dans le hash :

```text
index.html#106
```

## Remarque

L'API Photobox de Webetu demande souvent une authentification hors reseau IUT. Il faut utiliser le VPN et/ou une session Webetu active. Les appels `fetch` utilisent `credentials: "include"` comme indique dans le sujet.

## Fonctionnalites realisees

### Exercice 1 : recuperation des donnees d'une image

- Chargement d'une photo depuis l'API via son identifiant
- Affichage dans la console du titre, du type et de l'url de la photo
- Recuperation de l'identifiant depuis l'URL (`window.location.hash`)

### Exercice 2 : affichage d'une image dans la page

- Affichage de l'image avec son titre, sa description et ses dimensions
- Affichage de la categorie de la photo
- Affichage des commentaires associes

### Exercice 3 : galerie de photos

- Chargement de la liste de photos depuis l'API
- Affichage des vignettes en grille 3 colonnes
- Navigation entre les pages avec les boutons `prev`/`next`
- Acces direct a la premiere/derniere page avec les boutons `first`/`last`

### Exercice 4 : affichage d'une photo depuis la galerie

- Cliquer sur une vignette permet l'affichage de la photo complete avec categorie et commentaires

## Technologies utilisees

- TypeScript
- ESBuild
- Handlebars
- Fetch API / Promesses

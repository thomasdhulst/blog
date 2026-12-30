# Blog de Thomas D'Hulst

Retours d'expérience sur Flutter et les outils d'IA, reliés par une carte du ciel des notions. « Thomas D'Hulst » est un nom provisoire.

Site statique [Astro](https://docs.astro.build), publié sur https://thomasdhulst.github.io/blog/.

## Démarrer

Node 22.23.4 ou plus.

```bash
npm install
npm run dev
```

Le site est servi sur http://localhost:4321/blog/. `npm run build` génère `dist/`, `npm run preview` le sert.

## Ajouter un article

Créer un fichier Markdown dans `src/content/articles/`, avec ses images dans `img/<nom-du-fichier>/` :

```yaml
---
title: "Titre"
description: "Résumé en une phrase."
date: 2026-12-30
tag: IA
notions: [revue, test]   # au moins une, dessine la carte du ciel
essayer: "..."           # facultatif : à essayer après lecture
canonical: "https://..." # facultatif : original si l'article vient d'ailleurs
---
```

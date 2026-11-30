# Numérique raisonné

Blog francophone conçu avec Astro pour [numerique-raisonne.fr](https://numerique-raisonne.fr).

## Développement local

Utilise Node.js 24 et npm.

```sh
npm install
npm run dev
```

`npm run build` génère le site statique dans `dist/`. Après le build, `npm run preview` sert ce dossier localement.

## Écrire un article

Ajoute un fichier Markdown dans `src/content/articles/`. Choisis un nom de fichier en minuscules avec des tirets pour former l’adresse de l’article. Le statut par défaut est brouillon. Passe `draft` à `false` pour inclure l’article dans le site et le flux RSS.

```yaml
---
title: "Titre de l’article"
description: "Résumé en une phrase."
publishedAt: 2026-11-30
draft: true
---
```

## Hébergement

Relie le dépôt GitHub `Slandais/numerique-raisonne` au projet Vercel et sélectionne le preset Astro. Vérifie le déploiement de prévisualisation avant de publier sur `numerique-raisonne.fr`. [Guide de déploiement Astro sur Vercel](https://docs.astro.build/en/guides/deploy/vercel/)

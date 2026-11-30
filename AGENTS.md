# Numérique raisonné

Crée et maintiens un blog en français avec Astro, publié sur `https://numerique-raisonne.fr` et hébergé sur Vercel. Le projet Vercel doit être relié au dépôt GitHub [`Slandais/numerique-raisonne`](https://github.com/Slandais/numerique-raisonne).

## Vocation du blog

Numérique raisonné est un carnet personnel. Son auteur y garde une trace de ses idées et de ce qu’il apprend, et peut partager facilement des articles, des notes, des tutoriels et des astuces. Le blog sert autant à retrouver une information soi-même qu’à la transmettre à quelqu’un d’autre, sans objectif d’audience.

Les sujets envisagés incluent la réparation et le reconditionnement d’ordinateurs, l’installation et la résolution de problèmes sous Linux, le développement informatique, l’écoconception, les transitions environnementale et numérique, et l’intelligence artificielle.

Cette section sert de contexte éditorial pour les prochaines interventions. Reprends cette présentation sur le site uniquement sur demande.

## Refonte du dépôt

La refonte remplace intégralement les fichiers de l’ancien projet sur la branche de production par ceux du nouveau blog. Conserve ce fichier `AGENTS.md` à la racine. Applique le remplacement dans un commit standard sur la branche cible pour permettre un retour en arrière. Vérifie le dépôt distant et la branche suivie par Vercel avant toute publication.

## Architecture du blog

- Pars sur la génération statique d’Astro. Ajoute du rendu à la demande si une fonctionnalité le nécessite.
- Utilise des collections de contenu Astro pour rédiger et versionner les articles en Markdown. Prévois au minimum un titre, une description, une date de publication et un statut de brouillon. Filtre les brouillons lors du build de production.
- Prévois une page d’accueil, une liste des articles et une page par article. Utilise des URL lisibles et stables.
- Configure `https://numerique-raisonne.fr` comme URL du site dans Astro pour les liens canoniques, le sitemap et le flux RSS.

## Écoconception, performance et accessibilité

- Fais de la compatibilité avec le plus grand nombre de terminaux une priorité d’écoconception pour prolonger leur durée d’usage. Prends en compte les appareils, systèmes d’exploitation et navigateurs anciens, les petits écrans, les processeurs modestes, la mémoire vive limitée et les connexions lentes ou instables.
- Limite le poids des pages et le nombre de requêtes. Dimensionne et compresse les images selon leur usage. Réserve le JavaScript côté navigateur, les dépendances et les services tiers aux fonctionnalités qui en ont besoin.
- Utilise du HTML sémantique, une hiérarchie cohérente des titres et une mise en page lisible sur mobile et avec le zoom. Assure une navigation complète au clavier, un focus visible et des contrastes suffisants. Donne aux images informatives une alternative textuelle adaptée.
- Privilégie les fonctionnalités natives du Web et les composants existants du projet. Assure la lecture des articles et l’accès à la navigation principale même lorsque JavaScript est désactivé. Prévois un format de secours largement pris en charge, comme PNG ou JPEG, pour les images informatives proposées dans un format récent.
- Quand une modification touche le rendu ou le chargement, vérifie les parcours concernés au clavier, sur un petit écran et dans des conditions représentatives des terminaux modestes. Selon la modification, teste un navigateur ancien ou simule une connexion lente et un processeur peu puissant. Compare le poids transféré et le nombre de requêtes avant et après lorsqu’une ressource ou son chargement change.

## Vérification et mise en ligne

- Exécute le build de production et les vérifications disponibles dans le projet. Vérifie l’accueil, la liste des articles, les liens internes, l’exclusion des brouillons et les URL canoniques.
- Vérifie le déploiement de prévisualisation sur Vercel avant la mise en production. Vérifie ensuite que le domaine de production sert le nouveau blog en HTTPS.
- Appuie-toi sur la [documentation officielle d’Astro pour Vercel](https://docs.astro.build/en/guides/deploy/vercel/) pour la configuration du déploiement.

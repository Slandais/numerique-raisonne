# Numérique raisonné

Crée et maintiens un blog en français avec Astro, publié sur `https://numerique-raisonne.fr` et hébergé sur Vercel. Le projet Vercel doit être relié au dépôt GitHub [`Slandais/numerique-raisonne`](https://github.com/Slandais/numerique-raisonne).

## Refonte du dépôt

La refonte remplace intégralement les fichiers de l’ancien projet sur la branche de production par ceux du nouveau blog. Conserve ce fichier `AGENTS.md` à la racine. Applique le remplacement dans un commit standard sur la branche cible pour permettre un retour en arrière. Vérifie le dépôt distant et la branche suivie par Vercel avant toute publication.

## Architecture du blog

- Pars sur la génération statique d’Astro. Ajoute du rendu à la demande si une fonctionnalité le nécessite.
- Utilise des collections de contenu Astro pour rédiger et versionner les articles en Markdown. Prévois au minimum un titre, une description, une date de publication et un statut de brouillon. Filtre les brouillons lors du build de production.
- Prévois une page d’accueil, une liste des articles et une page par article. Utilise des URL lisibles et stables.
- Configure `https://numerique-raisonne.fr` comme URL du site dans Astro pour les liens canoniques, le sitemap et le flux RSS.
- Utilise du HTML sémantique, des styles adaptés aux mobiles et une navigation accessible au clavier. Limite le JavaScript envoyé au navigateur.

## Vérification et mise en ligne

- Exécute le build de production et les vérifications disponibles dans le projet. Vérifie l’accueil, la liste des articles, les liens internes, l’exclusion des brouillons et les URL canoniques.
- Vérifie le déploiement de prévisualisation sur Vercel avant la mise en production. Vérifie ensuite que le domaine de production sert le nouveau blog en HTTPS.
- Appuie-toi sur la [documentation officielle d’Astro pour Vercel](https://docs.astro.build/en/guides/deploy/vercel/) pour la configuration du déploiement.

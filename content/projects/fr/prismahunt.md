---
title: "PrismaHunt"
order: 2
summary: "Un framework pour les tests d’intrusion et le bug bounty, avec des intégrations en Go et une interface web en TypeScript."
category: "Outils de recherche"
intro: "PrismaHunt est un framework pour les tests d’intrusion et le bug bounty. Son interface web regroupe des outils habituellement utilisés séparément, leurs fichiers de résultats et les rapports de recherche."
role: "Créateur et seul développeur"
tags: ["GO", "TYPESCRIPT", "PENTEST", "BUG BOUNTY"]
coverImage: "/projects/prismahunt-og.jpg"
coverAlt: "Le lynx de PrismaHunt en bleu, cyan et violet"
ogImage: "/projects/prismahunt-og.jpg"
seoTitle: "PrismaHunt — Framework de pentest et de bug bounty | Romain Stride"
seoDescription: "Découvrez comment PrismaHunt organise les fichiers, adapte l’aperçu à leur taille et réunit des intégrations en Go dans une interface web en TypeScript."
updated: "2026-12-31"
featured: true
published: true
---

## Une interface pour plusieurs outils

Les options et les formats de sortie varient d’un outil à l’autre. PrismaHunt gère les intégrations en **Go**. L’application web en **Next.js et TypeScript** adapte les commandes à l’outil choisi. La navigation, les fichiers et les rapports restent au même endroit.

Pour lire un rapport, la vue centrée limite la longueur des lignes. Pour parcourir un tableau à plusieurs colonnes, on peut passer en pleine largeur et réduire le menu latéral à ses icônes. Les préférences de langue et d’affichage restent les mêmes d’un outil à l’autre.

## Retrouver le bon fichier

Deux fichiers exportés à une semaine d’intervalle peuvent porter des noms presque identiques. L’explorateur affiche la **taille et la date de modification** de chacun. On peut ouvrir un aperçu à côté de la liste, comparer les contenus, puis télécharger l’original.

L’espace de travail permet aussi d’importer des documents et de les classer par dossier. Un rapport s’exporte en un seul **fichier Markdown**, qu’un collègue peut lire dans un éditeur de texte sans ouvrir PrismaHunt.

## Quand l’aperçu ne montre qu’un extrait

Dans un court document JSON, la coloration syntaxique distingue les noms des champs de leurs valeurs. Les numéros de ligne permettent d’indiquer à un collègue où trouver une entrée précise. Plus le fichier est volumineux, plus cette mise en forme demande de calculs au navigateur.

Pour les gros fichiers, la visionneuse passe au **texte brut**. Si l’aperçu ne montre que la fin du fichier, elle masque aussi les numéros de ligne. Une référence à la « ligne 1 » désignerait deux endroits différents selon qu’on lit l’extrait ou le fichier complet.

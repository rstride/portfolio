---
id: "THM-AOC26-SQ02"
title: "TryHackMe Advent of Cyber 2026 SQ2 : Box Office"
excerpt: "Lecture forensique du défi vidéo Box Office : structure du conteneur, exécutable embarqué et raisonnement derrière une énigme en terminal."
date: "2027-01-01"
updated: "2027-01-01"
tags: ["WRITEUP", "TRYHACKME", "ADVENT-OF-CYBER-2026", "SIDE-QUEST", "FORENSICS", "MEDIUM"]
category: "WRITEUP"
platform: "TRYHACKME"
difficulty: "MEDIUM"
icon: "Code"
author: "0x7CC"
published: true
---

## Le fichier et les limites de preuve

La deuxième [Side Quest de Cypher Creek](https://tryhackme.com/adventofcyber26/sidequest), **Box Office**, fournit une vidéo comme pièce centrale. Le brouillon de l'auteur décrit une analyse qui dépasse les pistes visibles et audibles pour examiner l'organisation du fichier. La vidéo d'origine, les sorties des outils et une trace de l'état final du jeu n'ont pas été fournis. Les offsets, le comportement du programme et la réponse rapportée ne sont donc pas vérifiés ici ; la valeur de la réponse n'est pas reproduite.

## Pourquoi examiner le conteneur

MP4 est constitué de boîtes structurées qui contiennent métadonnées et données multimédias. Un lecteur peut afficher une vidéo normale tout en ignorant certains octets du fichier. L'inventaire des boîtes apporte un autre point de vue : comparer leurs tailles et positions déclarées à la longueur totale, puis expliquer les zones ignorées par la lecture. La [présentation du format ISO Base Media par MPEG](https://mpeg.chiariglione.org/standards/mpeg-4/iso-base-media-file-format.html) décrit cette structure en boîtes.

Le brouillon signale une zone inhabituellement grande, sans rôle dans la lecture, proche de la fin de la vidéo. Elle contiendrait du texte et des données binaires qui permettent une autre interprétation du fichier. Le raisonnement central consiste à distinguer **lecture vidéo valide** et **inventaire complet du fichier**. La lecture seule ne prouve pas que le fichier ne contient que des pistes audio et image.

## Une autre lecture des octets

Le brouillon décrit ensuite un en-tête d'exécutable lié au même fichier. Un en-tête ELF indique au chargeur Linux comment interpréter le fichier, notamment la table des segments et le point d'entrée. La [référence du format ELF](https://man7.org/linux/man-pages/man5/elf.5.html) aide à vérifier si cette interprétation est structurellement plausible. Elle ne prouve pas, à elle seule, ce que fait l'exécutable de ce défi.

Le programme décrit présente une énigme dans le terminal. Le solveur du brouillon raisonne sur les poussées de caisses significatives et regroupe les déplacements ordinaires du joueur en zones accessibles. Cette optimisation réduit les chemins équivalents avant l'exploration de l'état suivant. Le code final dépend de l'état du plateau ; il doit être contrôlé à l'aide d'une trace reproductible, pas déduit de la seule affirmation du solveur.

## Éléments à conserver pour un writeup reproductible

- Consigner l'empreinte et la provenance du fichier pour travailler sur les mêmes octets.
- Garder l'inventaire du conteneur et expliquer quelles données échappent à la lecture normale.
- Valider la structure de toute autre interprétation du fichier avant d'en analyser le comportement.
- Décrire le modèle d'état, les transitions autorisées et le test de victoire, avec une trace de l'état final.
- Distinguer observations, interprétations de l'auteur et résultats vérifiés indépendamment.

Les sources ci-dessus documentent les formats de fichiers en général. Les observations propres au défi viennent du brouillon fourni, sans analyse indépendante de la vidéo.

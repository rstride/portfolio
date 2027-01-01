---
id: "THM-AOC26-SQ06"
title: "TryHackMe Advent of Cyber 2026 SQ6 : The Matryoshka"
excerpt: "Revue des frontières de confiance entre services imbriqués, de la découverte trompeuse au traitement dangereux des entrées et à la gestion des conteneurs."
date: "2027-01-01"
updated: "2027-01-01"
tags: ["WRITEUP", "TRYHACKME", "ADVENT-OF-CYBER-2026", "SIDE-QUEST", "LINUX", "HARD", "CONTAINERS"]
category: "WRITEUP"
platform: "TRYHACKME"
target_os: "LINUX"
difficulty: "HARD"
icon: "ShieldAlert"
author: "0x7CC"
published: true
---

## Environnement rapporté

**The Matryoshka** est la sixième [Side Quest de Cypher Creek](https://tryhackme.com/adventofcyber26/sidequest). Le thème des poupées russes se traduit dans le brouillon de l'auteur par des services et des conteneurs imbriqués. Chaque couche exposerait une donnée ou un accès utile à la suivante. Le brouillon décrit également un service de données indépendant de la chaîne principale et de nombreuses réponses réseau trompeuses.

Aucun transcript de scan, code des services, configuration de conteneur ou relevé de session n'accompagnait le brouillon. Les identités des services, transitions de droits et réponses sont des **résultats rapportés**, sans reproduction indépendante. Les flags, identifiants, endpoints, charges utiles et commandes d'exploitation sont omis.

## La découverte ouvre une question

Un port qui répond ou une bannière plausible prouvent seulement qu'une réponse a été obtenue. Ils n'identifient pas l'application et ne prouvent pas une vulnérabilité. Le brouillon indique que beaucoup de réponses sont des leurres. Regrouper les réponses similaires peut guider l'enquête, mais une réponse unique reste une piste. Une bonne documentation conserverait la requête, la réponse et l'observation suivante qui relie le service à la frontière de confiance étudiée.

## Quand une donnée devient une autorité

Le brouillon signale un portail qui traite une entrée utilisateur comme du code de gabarit. La donnée franchit ainsi la frontière vers les **instructions exécutées sur le serveur**. Le [guide OWASP contre l'injection dans les gabarits](https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Template_Injection_Prevention_Cheat_Sheet.html) recommande de conserver les gabarits dans le code applicatif et d'y passer les valeurs utilisateur comme données.

Une autre couche accepterait des enregistrements, utiliserait un champ pour choisir un chemin de destination, puis analyserait un fichier YAML produit dans le flux. Ce sont deux décisions distinctes : l'enregistrement ne doit pas choisir un chemin hors de sa zone et un document non fiable ne doit pas créer des objets applicatifs arbitraires. La [documentation PyYAML](https://pyyaml.org/wiki/PyYAMLDocumentation.html) met en garde contre la construction d'objets à partir d'entrées non fiables.

Les frontières suivantes concernent une connexion restreinte, un service de déploiement interne et la gestion des conteneurs. Un shell restreint seul isole peu si les programmes autorisés peuvent en lancer d'autres. Un service interne demande lui aussi une authentification et des tâches strictement définies. Surtout, l'accès au socket de gestion d'un moteur de conteneurs peut donner un contrôle étendu de l'hôte ; [Docker considère cet accès](https://docs.docker.com/engine/install/linux-postinstall) comme un privilège équivalent à root. Les droits root dans le conteneur et sur l'hôte doivent être évalués séparément.

## Revue et retest

- Confirmer les vrais services par des preuves applicatives plutôt que par leurs seules bannières.
- Fixer les gabarits, confiner les écritures et analyser le YAML non fiable avec un chargeur sûr et un schéma limité.
- Remplacer les seules restrictions du shell par une autorisation effective des commandes et des comptes peu privilégiés.
- Authentifier les déploiements, refuser les commandes arbitraires et éviter les montages du système de fichiers hôte.
- Tenir le socket de gestion des conteneurs hors des charges moins fiables ; isoler et authentifier aussi les services de données.
- Retester chaque frontière séparément, en consignant l'identité et les droits réellement obtenus à chaque couche.

Les références décrivent des mécanismes généraux. Elles ne prouvent pas que la chaîne complète du brouillon a été reproduite dans ce lab.

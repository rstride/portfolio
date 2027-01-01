---
id: "THM-AOC26-SQ07"
title: "TryHackMe Advent of Cyber 2026 SQ7 : Peak 404 - Summit Not Found"
excerpt: "Analyse d'un défi progressif à deux parcours, centrée sur l'identité, la validation des données, les courses et la preuve de chaque changement de droits."
date: "2027-01-01"
updated: "2027-01-01"
tags: ["WRITEUP", "TRYHACKME", "ADVENT-OF-CYBER-2026", "SIDE-QUEST", "HARD", "WEB", "RACE-CONDITIONS"]
category: "WRITEUP"
platform: "TRYHACKME"
difficulty: "HARD"
icon: "ShieldAlert"
author: "0x7CC"
published: true
---

## Un défi progressif à deux parcours

**Peak 404 - Summit Not Found** est la septième [Side Quest de Cypher Creek](https://tryhackme.com/adventofcyber26/sidequest). Le brouillon de l'auteur décrit deux parcours qui échangent des informations et ouvrent de nouveaux services après certains checkpoints. Dans un tel environnement, un scan représente l'état à un instant donné : une étape ultérieure peut modifier les services accessibles. Un writeup doit donc indiquer **quand** chaque observation a été faite, au lieu de présenter tous les services comme ouverts dès le départ.

Le brouillon ne comporte ni capture réseau d'origine, ni réponse serveur, ni code source, ni relevé mémoire ou transcript de session. Les faiblesses et le résultat final sont des **éléments rapportés**, sans reproduction indépendante. Cette analyse omet permis, flags, identifiants, charges utiles et procédures d'exploitation.

## Frontières entre identité et données

Les notes signalent un contrôle d'intégrité construit avec un hachage du secret suivi des données, au lieu d'un mécanisme standard d'authentification des messages. Un contrôle maison peut échouer lorsque l'utilisateur contrôle les champs sérialisés. La question défensive est de vérifier que chaque champ utile à l'autorisation est authentifié par une construction éprouvée, puis analysé sans ambiguïté.

Le brouillon décrit aussi une gestion incohérente d'Unicode entre l'inscription et la connexion. Si ces étapes traitent différemment des graphies équivalentes, l'espace des comptes peut entrer en collision avec une identité privilégiée. La normalisation doit être définie une seule fois et appliquée avant les contrôles d'unicité et l'authentification, avec des tests sur les formes équivalentes ou visuellement proches.

Sur un autre parcours, les notes décrivent des données de points de passage qui modifient une requête en base. Le [guide OWASP contre l'injection SQL](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet) recommande de séparer la requête de ses valeurs au moyen de paramètres liés. Un autre service présenterait une erreur de conversion d'entier qui exposerait de la mémoire. Cette affirmation demande une entrée contrôlée et une réponse capturée montrant des données hors limites ; les noms du protocole ne suffisent pas.

## Frontières d'état et de durée de vie

Les étapes avancées du brouillon reposent sur des contrôles d'identité de processus éphémères et sur des chemins de fichiers dont la cible peut changer. Dans les deux cas, le contrôle doit encore être valide au moment de l'opération protégée. La [CWE-367](https://cwe.mitre.org/data/definitions/367.html) décrit cette famille de courses entre vérification et usage. Des handles stables et des opérations atomiques valent mieux qu'un PID ou un chemin examiné plus tôt.

L'étape finale comprendrait un accès à un objet après sa libération. La [CWE-416](https://cwe.mitre.org/data/definitions/416.html) explique pourquoi cet usage peut produire des valeurs inattendues ou une corruption mémoire. Le brouillon fourni ne comporte ni trace de plantage ni preuve mémoire établissant ce défaut précis ou son rôle dans le résultat final.

## Vérifications côté défense

- Consigner le changement d'état qui ouvre chaque service et vérifier les contrôles d'accès voulus.
- Remplacer les contrôles d'intégrité maison par des constructions standard et tester la normalisation des identités de bout en bout.
- Paramétrer les requêtes en base et valider les longueurs binaires avant tout calcul ou toute allocation.
- Lier les décisions sur les processus et fichiers à des objets stables plutôt qu'à des identifiants ou chemins périmés.
- Tester la durée de vie des objets mémoire et exiger des preuves reproductibles pour tout impact attribué à un use-after-free.

Les sources citées expliquent les familles de faiblesses. La séquence propre au défi reste un récit non vérifié issu des notes fournies.

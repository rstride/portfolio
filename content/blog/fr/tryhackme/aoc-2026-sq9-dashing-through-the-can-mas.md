---
id: "THM-AOC26-SQ09"
title: "TryHackMe Advent of Cyber 2026 SQ9 : Dashing Through the CAN-mas"
excerpt: "Revue d'un état web sérialisé, d'une affirmation non vérifiée sur l'analyse des requêtes et des contrôles d'accès d'une passerelle automobile simulée."
date: "2027-01-01"
updated: "2027-01-01"
tags: ["WRITEUP", "TRYHACKME", "ADVENT-OF-CYBER-2026", "SIDE-QUEST", "WEB", "AUTOMOTIVE", "INSANE"]
category: "WRITEUP"
platform: "TRYHACKME"
difficulty: "INSANE"
icon: "ShieldAlert"
author: "0x7CC"
published: true
---

## Frontières rapportées

**Dashing Through the CAN-mas** est la neuvième [Side Quest de Cypher Creek](https://tryhackme.com/adventofcyber26/sidequest). Le brouillon fourni décrit trois couches : un tableau de bord PHP qui conserve un état sérialisé côté navigateur, un registre avec une divergence de filtrage et une passerelle de diagnostic automobile simulée. Il rapporte des changements d'accès entre plusieurs hôtes et un réseau CAN, mais ne fournit ni code applicatif original, ni capture HTTP, ni journal des services ou trace du bus. Ses résultats ne sont **pas vérifiés indépendamment** ici.

Les flags, secrets de compte, adresses réseau, identifiants de diagnostic, charges utiles et instructions d'exploitation sont omis.

## Une signature ne rend pas les objets sûrs

Selon le brouillon, le tableau de bord reconstruit des objets PHP à partir d'un cookie après vérification d'une signature dont le secret effectif pourrait être faible. Si une signature valide peut être produite, la reconstruction des objets peut déclencher bien davantage que le chargement de préférences. Le [manuel PHP de `unserialize`](https://www.php.net/manual/en/function.unserialize.php) déconseille d'y passer des entrées utilisateur non fiables et recommande un format limité aux données. Une meilleure conception conserve l'état d'autorisation côté serveur et ne transmet au navigateur que des identifiants opaques ou des valeurs strictement validées.

Les notes décrivent aussi un auxiliaire privilégié et des identifiants réutilisés dans un conteneur. Ces affirmations demandent la configuration du service et une transition de droits observée. Le compte du service web, root dans un conteneur et les droits sur un autre hôte constituent des frontières distinctes ; aucun accès ne découle automatiquement du précédent.

## L'affirmation sur l'analyse du registre demande des preuves

Une première version du brouillon affirmait qu'un corps JSON arrivait dans Flask par `request.values`. C'est incorrect : [Flask documente `request.values`](https://flask.palletsprojects.com/en/stable/api/) comme la réunion des champs de requête et de formulaire, sans JSON. L'auteur a ensuite fourni un gestionnaire *illustratif* qui lit le JSON séparément et décrit un filtre qui n'examine que les entrées d'URL ou de formulaire. Cela constituerait une divergence de traitement plausible, mais le véritable gestionnaire et la trace originale des requêtes et réponses manquent. Le contournement précis reste non vérifié.

Indépendamment du filtre, toute valeur insérée dans la syntaxe SQL doit être paramétrée. Le [guide OWASP contre l'injection SQL](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet) recommande de lier les données à la requête plutôt que de les y concaténer.

## Une somme de contrôle ne vaut pas autorisation

La dernière couche est une passerelle de diagnostic simulée. D'après le brouillon, son contrôle d'accès utilise une somme de contrôle prévisible dérivée d'une valeur publique. Une somme de contrôle peut détecter une modification accidentelle ; elle ne prouve pas que le demandeur détient un secret indépendant. Les opérations de diagnostic qui exposent la mémoire exigent une vraie autorisation, des droits limités et des traces d'audit. Le comportement précis de la passerelle demande encore une trace du bus et la preuve de son implémentation.

## Suivi défensif

- Éviter la désérialisation d'objets PHP contrôlés par le navigateur ; employer des formats de données et une autorisation serveur robuste.
- Séparer les auxiliaires privilégiés et leurs identifiants du processus web, sans réutilisation entre zones de confiance.
- Faire analyser la même représentation des requêtes par les filtres et les gestionnaires ; vérifier avec des entrées bénignes et refusées enregistrées.
- Paramétrer toute requête en base même si un WAF est présent.
- Authentifier les opérations de diagnostic par un mécanisme cryptographique et limiter la lecture mémoire aux opérations de maintenance autorisées.

Cette analyse limite le récit fourni aux mécanismes que l'on peut présenter sans transformer des résultats non vérifiés en faits établis.

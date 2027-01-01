---
id: "THM-AOC26-SQ05"
title: "TryHackMe Advent of Cyber 2026 SQ5 : Silent Night"
excerpt: "Analyse forensique d'une image mémoire et d'une capture réseau, reliant un chargement de module suspect à des secrets exposés et à une session TLS faible."
date: "2027-01-01"
updated: "2027-01-01"
tags: ["WRITEUP", "TRYHACKME", "ADVENT-OF-CYBER-2026", "SIDE-QUEST", "WINDOWS", "FORENSICS", "HARD"]
category: "WRITEUP"
platform: "TRYHACKME"
target_os: "WINDOWS"
difficulty: "HARD"
icon: "ShieldAlert"
author: "0x7CC"
published: true
---

## Deux pièces, un récit rapporté

**Silent Night** est la cinquième [Side Quest de Cypher Creek](https://tryhackme.com/adventofcyber26/sidequest). Le brouillon de l'auteur rapproche une image mémoire Windows et une capture réseau. Il signale un module applicatif inattendu, un jeton reconstitué à partir du processus et une session TLS enregistrée dont la protection dépendrait d'une clé serveur faible.

Aucune des deux pièces d'origine n'accompagnait le brouillon. Les détails du processus, la faiblesse cryptographique, le trafic déchiffré et la réponse finale sont des **résultats rapportés**, sans reproduction indépendante ici. Cet article omet le flag, le jeton, la clé récupérée, les valeurs des paquets et la procédure de déchiffrement.

## Relier les observations mémoire et réseau

Le brouillon commence par un processus lancé depuis un emplacement contrôlé par l'utilisateur. Cet emplacement est une piste, pas une preuve de malveillance. L'observation plus forte est un module chargé depuis le répertoire de l'application avec le même nom de base qu'une bibliothèque système. Il faut comparer les chemins complets, signatures, empreintes et méthodes de chargement prévues par l'application. La [documentation Microsoft sur l'ordre de recherche des DLL](https://learn.microsoft.com/windows/win32/dlls/dynamic-link-library-search-order) explique comment une application peut charger un module depuis un emplacement inattendu si elle n'impose pas de chemin de confiance.

D'après le brouillon, l'analyse du module et de l'environnement du processus révèle un jeton propre à la session. La leçon défensive est que l'environnement d'un processus et ses dumps peuvent exposer des données considérées comme secrètes par l'application. Le contenu d'un dump dépend des options de collecte : chaque chaîne rapportée doit être reliée à la pièce analysée et à sa méthode d'extraction. Les [recommandations Microsoft sur les mots de passe](https://learn.microsoft.com/en-us/windows/desktop/SecBP/handling-passwords) déconseillent de laisser des secrets dans les dumps de diagnostic.

La capture réseau contiendrait une connexion à un service de dépôt. Le brouillon indique que le serveur utilisait un transport de clé RSA et une clé mal générée. Le transport RSA statique ne garantit pas la confidentialité persistante : la compromission de la clé à long terme peut révéler des sessions déjà enregistrées. La [RFC 9325](https://www.rfc-editor.org/rfc/rfc9325.html) recommande des configurations TLS avec cette propriété. Les notes affirment que les facteurs RSA sont anormalement proches, mais ne fournissent ni certificat ni preuve reproductible ; ce défaut précis n'est pas confirmé ici.

## Pourquoi la dernière couche compte

Le brouillon rapporte que la réponse applicative déchiffrée contient une autre valeur chiffrée, protégée par le jeton extrait de la mémoire. C'est un schéma forensique utile : des pièces distinctes peuvent répondre à différentes parties d'une même question. Il faut établir le lien des deux côtés, depuis la dérivation du jeton en mémoire jusqu'à son emploi réel dans la réponse capturée. Un texte clair plausible ne suffit pas à prouver toute la chaîne.

## Suivi défensif

- Charger les bibliothèques depuis des emplacements de confiance et examiner les répertoires modifiables présents dans l'ordre de recherche.
- Restreindre l'accès aux images mémoire et éviter les secrets de longue durée dans l'environnement des processus.
- Remplacer les clés faibles et le transport RSA ancien par un TLS moderne offrant la confidentialité persistante.
- Renouveler toute clé ou tout jeton dont l'exposition est confirmée et évaluer les sessions enregistrées pendant sa durée de vie.
- Conserver les empreintes des pièces, les heures de collecte, les trames utiles et les versions des outils pour rendre les conclusions reproductibles.

Les références citées étayent les mécanismes généraux et les mesures défensives. Les constats propres au défi demandent encore les pièces mémoire et réseau d'origine pour être vérifiés.

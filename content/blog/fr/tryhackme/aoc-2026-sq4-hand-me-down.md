---
id: "THM-AOC26-SQ04"
title: "TryHackMe Advent of Cyber 2026 SQ4 : Hand-Me-Down"
excerpt: "Revue de sécurité Windows d'un agent de supervision : dumps sensibles, réglages de support modifiables et héritage de handles privilégiés."
date: "2027-01-01"
updated: "2027-01-01"
tags: ["WRITEUP", "TRYHACKME", "ADVENT-OF-CYBER-2026", "SIDE-QUEST", "WINDOWS", "MEDIUM"]
category: "WRITEUP"
platform: "TRYHACKME"
target_os: "WINDOWS"
difficulty: "MEDIUM"
icon: "ShieldAlert"
author: "0x7CC"
published: true
---

## Scénario rapporté

**Hand-Me-Down** est le quatrième défi de la [série Cypher Creek de TryHackMe](https://tryhackme.com/adventofcyber26/sidequest). Le brouillon de l'auteur décrit un jump box Windows avec un service de supervision et une application dans la zone de notification. Le problème central est une succession de décisions de confiance : des données de diagnostic sont lisibles par un utilisateur peu privilégié, un réglage de support peut être influencé depuis sa session, puis le service transmettrait un accès sensible à son processus enfant.

Aucun dump, binaire du service, relevé de droits ou transcript de session n'accompagnait le brouillon. La récupération de la licence et l'accès final à SYSTEM sont des **résultats rapportés**, sans vérification indépendante ici. Cet article omet la valeur de licence, les flags, le nom du fichier déclencheur et la procédure d'exploitation.

## Les données de diagnostic sont sensibles

Un dump de processus peut contenir de la mémoire et des informations d'environnement qui dépassent les besoins d'un rapport de bug. D'après le brouillon, le dump exposait une licence et un module du service chargé en mémoire. Le contenu exact dépend du type de dump et des paramètres de collecte ; un minidump ne contient pas forcément toutes les zones mémoire. La [documentation Microsoft sur les dumps utilisateur](https://learn.microsoft.com/en-us/windows-hardware/drivers/debugger/user-mode-dump-files) décrit ces variations. Ses [recommandations sur les mots de passe](https://learn.microsoft.com/en-us/windows/desktop/SecBP/handling-passwords) déconseillent aussi de laisser des secrets dans les dumps.

La première frontière défensive est l'accès au dump. Limiter sa création, sa lecture, son export et sa conservation. Considérer les dumps existants comme sensibles jusqu'à leur examen, puis renouveler toute licence ou tout identifiant dont l'exposition est confirmée.

## Un emplacement modifiable ne doit pas activer un mode privilégié

Selon le brouillon, un emplacement modifiable par l'utilisateur contrôle un mode de diagnostic d'un service exécuté avec des droits élevés. Tester simplement l'existence d'un fichier ne constitue pas un contrôle d'autorisation si un utilisateur ordinaire peut le créer. Le mode de support doit être activé par un contrôle administrateur authentifié ; ses effets doivent rester limités et traçables. L'application de la session utilisateur doit rester isolée des ressources privilégiées du service.

## Contrôler chaque handle hérité

Le brouillon indique que le service lance un processus moins privilégié en lui transmettant un handle de processus doté de droits étendus. Sous Windows, un handle désigne un objet avec des droits précis ; son héritage peut donner accès à un objet qu'un nouvel appel d'ouverture ne permettrait pas d'atteindre. La [documentation Microsoft sur l'héritage des handles](https://learn.microsoft.com/en-us/windows/win32/sysinfo/handle-inheritance) décrit ce mécanisme. Microsoft recommande de [désactiver l'héritage par défaut](https://learn.microsoft.com/en-us/windows/win32/procthread/creating-processes) et, si nécessaire, de limiter explicitement les handles transmis.

Les notes proposent un chemin de ce handle vers SYSTEM, mais ne fournissent ni table de handles, ni preuve des droits accordés, ni processus enfant observé. Il faut vérifier ce résultat précis avant de le présenter comme démontré.

## Vérifications côté défense

- Confirmer qu'un utilisateur ordinaire ne peut ni lire les dumps du service ni modifier les contrôles du mode support.
- Retirer si possible les secrets de l'environnement du processus et examiner la conservation des dumps et les journaux d'accès.
- Lancer l'application utilisateur sans héritage de handles, ou avec une liste explicite minimale.
- Examiner le jeton effectif et les handles hérités du processus enfant depuis un compte de test peu privilégié.
- Vérifier que la désactivation du mode support ne laisse pas de ressource privilégiée accessible dans la session utilisateur.

Les comportements propres au défi proviennent du brouillon fourni. Les références Microsoft étayent les mécanismes Windows généraux et les mesures défensives.

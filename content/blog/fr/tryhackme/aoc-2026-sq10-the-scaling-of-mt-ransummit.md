---
id: "THM-AOC26-SQ10"
title: "TryHackMe Advent of Cyber 2026 SQ10 : The Scaling of Mt. Ransummit"
excerpt: "Carte défensive du réseau segmenté du final, du service web exposé aux frontières d'identité internes puis au coffre du sommet."
date: "2027-01-01"
updated: "2027-01-01"
tags: ["WRITEUP", "TRYHACKME", "ADVENT-OF-CYBER-2026", "SIDE-QUEST", "ACTIVE-DIRECTORY", "INSANE"]
category: "WRITEUP"
platform: "TRYHACKME"
difficulty: "INSANE"
icon: "ShieldAlert"
author: "0x7CC"
published: true
---

## Le final et les limites de preuve

**The Scaling of Mt. Ransummit** est la dixième [Side Quest de Cypher Creek](https://tryhackme.com/adventofcyber26/sidequest). Le brouillon de l'auteur décrit un lab segmenté avec un service web public, des systèmes internes de messagerie et Linux, plusieurs domaines Active Directory, des services de certificats et un coffre final. Il rapporte huit réponses de checkpoint acceptées, tout en indiquant que le récit de la room mentionne davantage de flags. Le nombre de champs du formulaire et chaque changement de droits demandent la vue originale de la room et les preuves du lab avant d'être présentés comme vérifiés indépendamment.

Aucun scan original, sortie de service, configuration de domaine, relevé de certificat ou transcript du coffre n'accompagnait le brouillon. Cette analyse omet flags, identifiants, adresses, commandes propres aux cibles et procédures pour traverser les domaines.

## Frontières entre web et services internes

Le brouillon désigne NemesIIS (CVE-2026-142748) comme faiblesse initiale du service web. Microsoft confirme ce problème d'IIS et d'ASP.NET Framework, avec les [correctifs de décembre 2026 et des conseils d'investigation](https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-Microsoft-defender-guidance/). Pour affirmer que le serveur du lab était vulnérable, il faut encore connaître la version déployée du framework, son état de correctif et la preuve d'une exécution sous le compte du pool applicatif. Une réponse web ou une bannière de version ne suffisent pas.

D'après les notes, un service de messages interne expose des données de provisionnement sensibles et une tâche Linux planifiée fait confiance à un emplacement modifiable. Ces deux cas illustrent la même erreur : un chemin ou une tâche interne est réputé sûr parce qu'il se trouve derrière une autre frontière. Le service doit authentifier ses lecteurs et ne pas placer d'identifiants dans les files ; un timer privilégié doit exécuter un code fixe contrôlé par l'administrateur, pas des fichiers modifiables par un compte moins privilégié.

## Frontières entre annuaire et certificats

Le brouillon passe ensuite par une délégation sur serveur de fichiers, un contrôleur de domaine enfant, un domaine parent et une autre forêt. Ce sont des identités et périmètres distincts. Un ticket ou un compte utilisable sur un service ne prouve pas l'accès à un contrôleur de domaine ou à une autre forêt. La [présentation Microsoft de la délégation restreinte fondée sur la ressource](https://learn.microsoft.com/en-us/windows-server/security/kerberos/kerberos-constrained-delegation-overview) explique le rôle de la configuration de la ressource. La [référence Microsoft des groupes Active Directory](https://learn.microsoft.com/en-us/windows/security/identity-protection/access-control/active-directory-security-groups) classe Backup Operators parmi les groupes très privilégiés en raison de ses droits de sauvegarde et restauration, y compris sur les contrôleurs de domaine.

L'étape de certificats rapportée dépend des droits sur les objets PKI et des conditions d'émission et de confiance des certificats. Le [guide Microsoft sur les modèles de certificats](https://learn.microsoft.com/en-us/windows-server/identity/ad-cs/manage-certificate-templates) recommande de revoir les droits d'inscription, les informations de sujet, les politiques applicatives, l'approbation et le comportement des clés. Le brouillon ne comporte ni ACL des modèles, ni configuration de l'AC, ni trace d'authentification permettant de prouver le résultat annoncé dans le domaine.

## Le coffre à seuil dépend aussi de la garde des parts

Le coffre final demanderait plusieurs parts indépendantes. Un partage à seuil ne protège un secret que si suffisamment de parts restent sous des contrôles indépendants. Si un seul chemin compromis peut rassembler le seuil, les contrôles d'accès environnants ont échoué même si le calcul est correct. Le brouillon ne montre ni les emplacements des parts ni une reconstruction vérifiable ; le résultat final reste rapporté.

## Séquence de revue défensive

- Confirmer le niveau exact de correctif du serveur web et rechercher les signes de compromission sous l'identité du pool applicatif.
- Authentifier les files internes et retirer les identifiants de déploiement des messages.
- Auditer les entrées modifiables des tâches planifiées privilégiées et réduire leurs droits.
- Revoir séparément les secrets des comptes de service, les délégations, l'appartenance aux groupes opérateurs et les frontières entre forêts.
- Examiner les droits sur les objets AD CS, les modèles de certificats, les journaux d'émission et l'usage de PKINIT.
- Conserver les parts du coffre sous des gardiens indépendants et tester qu'aucune zone compromise seule ne peut réunir le seuil.

Les références étayent le comportement général des plateformes et les mesures défensives. Elles ne valident pas indépendamment les huit checkpoints rapportés dans le brouillon.

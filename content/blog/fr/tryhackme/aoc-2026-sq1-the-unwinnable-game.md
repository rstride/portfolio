---
id: "THM-AOC26-SQ01"
title: "TryHackMe Advent of Cyber 2026 SQ1 : The Unwinnable Game"
excerpt: "Analyse des frontières de confiance du portail de Cypher Creek, des secrets exposés dans le navigateur aux tâches de récupération et de maintenance privilégiées."
date: "2027-01-01"
updated: "2027-01-01"
tags: ["WRITEUP", "TRYHACKME", "ADVENT-OF-CYBER-2026", "SIDE-QUEST", "LINUX", "EASY"]
category: "WRITEUP"
platform: "TRYHACKME"
target_os: "LINUX"
difficulty: "EASY"
icon: "Terminal"
author: "0x7CC"
published: true
---

## Scénario et niveau de preuve

[The Unwinnable Game](https://tryhackme.com/room/sq1-the-unwinnable-game-se4d) ouvre la série des Side Quests de Cypher Creek. La room présente un portail de rançon : il faut récupérer les fichiers de la ville et découvrir qui exploite le relais. Le brouillon fourni décrit plusieurs frontières de confiance franchies, depuis le navigateur jusqu'à une tâche de maintenance privilégiée.

Cette analyse repose sur le brouillon transmis par l'auteur. Aucun transcript de session, capture d'écran ou fichier récupéré ne l'accompagnait : les résultats sont donc **rapportés**, et non reproduits indépendamment ici. Les flags et les charges utiles sont omis.

## Les frontières de confiance

La première frontière est le navigateur. D'après le brouillon, le jeu signe un score avec une clé livrée dans le JavaScript côté client. Une signature calculée avec une clé publique ne prouve pas que le score provient d'une partie valide. Le serveur doit établir la victoire à partir d'un état qu'il contrôle ; le score transmis par le client reste une déclaration. Le guide OWASP sur les [fuites d'information dans les pages](https://wstg.owasp.org/v42/4-Web_Application_Security_Testing/01-Information_Gathering/05-Review_Webpage_Content_for_Information_Leakage/) traite des valeurs sensibles intégrées au code frontal.

La deuxième frontière est la fonction de récupération. Selon le brouillon, un nom fourni par l'utilisateur arrive dans une opération qui lance une commande système. Si ce nom modifie la structure de la commande, les droits de l'application deviennent accessibles à l'auteur de l'entrée. Les droits du compte de service délimitent alors l'impact immédiat. OWASP recommande d'[éviter les commandes système directes](https://cheatsheetseries.owasp.org/cheatsheets/OS_Command_Injection_Defense_Cheat_Sheet.html) lorsqu'une bibliothèque suffit, et de séparer les données validées des arguments si un processus reste nécessaire.

La troisième frontière concerne les identités. Le brouillon décrit un mot de passe calculé à partir d'informations stables sur l'hôte. Une telle valeur cesse d'être secrète dès que sa dérivation est connue. Les identifiants doivent être générés indépendamment, puis renouvelés après exposition. Le compte du service, le compte opérateur et root correspondent à des droits distincts ; l'accès à l'un ne prouve pas l'accès aux autres.

Enfin, une tâche de maintenance exécuterait des fichiers depuis un répertoire modifiable par un compte moins privilégié. Vérifier le propriétaire ne suffit pas si ce compte peut contrôler le contenu. Un processus privilégié ne doit pas recevoir ses instructions exécutables de ce répertoire.

## Points à vérifier côté défense

- Valider les résultats du jeu sur le serveur et garder les clés hors des ressources livrées au navigateur.
- Remplacer la récupération par une opération applicative limitée ; valider les identifiants de fichiers autorisés et réduire les droits du service.
- Utiliser des secrets indépendants et renouveler les identifiants exposés.
- Retirer l'exécution privilégiée des répertoires modifiables, ou confier le code exécuté à un administrateur et ne traiter que des données.
- Retester chaque frontière séparément : résultat de jeu invalide, nom de fichier incorrect, ancien mot de passe et fichier de maintenance non fiable.

## Sources et limites

Le titre et le scénario viennent de la [room TryHackMe](https://tryhackme.com/room/sq1-the-unwinnable-game-se4d). Les mécanismes sont rapportés par le brouillon fourni ; les liens OWASP étayent les principes généraux, pas une reproduction indépendante de cette session.

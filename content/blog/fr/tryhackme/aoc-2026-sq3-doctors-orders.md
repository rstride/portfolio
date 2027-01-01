---
id: "THM-AOC26-SQ03"
title: "TryHackMe Advent of Cyber 2026 SQ3 : Doctors Orders"
excerpt: "Analyse défensive du scénario de la clinique, entre informations de compte exposées, métadonnées d'imagerie médicale et sauvegarde privilégiée."
date: "2027-01-01"
updated: "2027-01-01"
tags: ["WRITEUP", "TRYHACKME", "ADVENT-OF-CYBER-2026", "SIDE-QUEST", "LINUX", "MEDIUM", "DICOM"]
category: "WRITEUP"
platform: "TRYHACKME"
target_os: "LINUX"
difficulty: "MEDIUM"
icon: "ShieldAlert"
author: "0x7CC"
published: true
---

## Périmètre et preuves

La troisième [Side Quest de Cypher Creek](https://tryhackme.com/adventofcyber26/sidequest), **Doctors Orders**, concerne une clinique dont le fonctionnement a changé de manière suspecte. Le brouillon fourni relie trois faiblesses : des informations de compte exposées sur des services communautaires, un traitement dangereux de métadonnées médicales et une sauvegarde privilégiée qui consomme des fichiers contrôlés par un compte moins privilégié.

Le brouillon cite un autre walkthrough pour ses réponses, mais ne comporte ni scan original, ni requête capturée, ni fichier du lab, ni transcript de session. Les accès et flags annoncés ne sont donc **pas vérifiés indépendamment** ici. Cette analyse omet les identités, mots de passe, réponses et instructions d'exploitation.

## Frontières entre identité et application

Les publications publiques peuvent révéler des habitudes de connexion et un contexte opérationnel. Elles ne prouvent cependant pas qu'un mot de passe particulier ou un message privé a été obtenu. Dans une évaluation réelle, les preuves doivent établir le périmètre autorisé, le compte effectivement accédé et le minimum d'informations utile pour étayer le constat. Les identifiants réutilisés doivent être remplacés, les sessions concernées révoquées et les journaux de connexion examinés.

Le service de la clinique accepterait des objets DICOM et utiliserait un titre lors de l'association. Selon le brouillon, une métadonnée se retrouverait ensuite dans une opération qui lance une commande système. Dans ce cas, une information descriptive d'image médicale franchit la frontière vers le **contrôle d'exécution**. C'est l'erreur de confiance à corriger ; le contenu précis d'une entrée malveillante n'est pas nécessaire pour la comprendre. Le [guide OWASP contre l'injection de commandes](https://cheatsheetseries.owasp.org/cheatsheets/OS_Command_Injection_Defense_Cheat_Sheet.html) recommande d'éviter le shell si une bibliothèque applicative suffit et de réduire les droits des processus indispensables.

## Frontière de la sauvegarde privilégiée

Le brouillon décrit aussi une sauvegarde planifiée avec des droits élevés, qui lit les noms d'un répertoire modifiable par le compte du service d'imagerie. Si l'outil appelé peut interpréter ces noms comme des options, la tâche peut donner un sens privilégié à des noms issus d'une source moins fiable. L'examen doit porter sur les **arguments effectifs** transmis à l'outil, les droits du répertoire d'entrée et l'identité qui exécute la tâche. Être propriétaire du script ne protège pas des entrées contrôlées dans le répertoire lu.

## Vérifications côté défense

- Examiner ce que les profils publics révèlent sur les mots de passe, leur récupération et la configuration des services internes.
- Utiliser des secrets propres à chaque compte et renouveler les identifiants potentiellement réutilisés ou exposés.
- Traiter chaque champ DICOM comme une donnée non fiable ; éviter le shell et isoler le compte du service.
- Exécuter les sauvegardes avec les seuls droits nécessaires et fournir à l'archiveur une liste explicite de fichiers validés.
- Retester avec des métadonnées incorrectes et des noms de fichiers inhabituels sans effet dommageable, puis contrôler les journaux et les changements de fichiers.

Ce billet présente les mécanismes rapportés et les critères de revue. Il ne prouve pas que l'auteur a reproduit la chaîne d'attaque complète du brouillon.

---
id: "THM-AOC26-SQ08"
title: "TryHackMe Advent of Cyber 2026 SQ8 : The Stream"
excerpt: "Analyse des frontières de confiance cloud entre triage d'issues par IA, identités fédérées de CI, historiques de déploiement et conservation des snapshots."
date: "2027-01-01"
updated: "2027-01-01"
tags: ["WRITEUP", "TRYHACKME", "ADVENT-OF-CYBER-2026", "SIDE-QUEST", "CLOUD", "AI-SECURITY", "HARD"]
category: "WRITEUP"
platform: "TRYHACKME"
difficulty: "HARD"
icon: "ShieldAlert"
author: "0x7CC"
published: true
---

## Chaîne rapportée et preuves

**The Stream** est la huitième [Side Quest de Cypher Creek](https://tryhackme.com/adventofcyber26/sidequest). Le brouillon de l'auteur décrit un assistant IA qui traite des issues publiques, un workflow CI doté d'une identité cloud fédérée, des ressources de déploiement et d'automatisation Azure, un rôle AWS et un snapshot de stockage. Le fil conducteur est une entrée ou une identité moins fiable qui reçoit trop d'autorité.

Aucun transcript d'issue, fichier de workflow, ensemble de claims du jeton, politique de confiance, journal cloud ou snapshot n'accompagnait le brouillon. Les cinq résultats annoncés sont **rapportés**, sans vérification indépendante. Cet article omet flags, jetons, identifiants, noms de ressources et instructions d'accès au cloud.

## Une issue reste une donnée pour l'agent

Selon le brouillon, un agent IA lit les issues tout en ayant un accès plus large aux dépôts et la possibilité d'y écrire. Le texte fourni par un contributeur doit rester une donnée de travail ; il ne doit pas autoriser la lecture de fichiers privés ou la modification de l'état d'un workflow. Un filtre de sortie fondé sur la forme des secrets ne remplace pas un contrôle d'autorisation avant la lecture ou l'écriture. Le [guide OWASP sur l'injection de prompt](https://genai.owasp.org/llm2026/llm012026-prompt-injection/) présente les issues et autres contenus moins fiables comme des sources potentielles d'instructions pour les agents dotés d'outils.

La mesure pratique consiste à séparer le triage de la lecture des dépôts privés et des décisions d'approbation. Les changements d'état demandent une autorisation indépendante, et chaque workflow déclenché doit avoir un périmètre d'accès limité.

## L'identité fédérée exige un sujet précis

Un jeton OIDC émis par la CI peut être échangé contre un accès cloud seulement selon une relation de confiance configurée. Il faut examiner l'émetteur, l'audience, le sujet et les permissions exactes des deux côtés. La [documentation Microsoft sur la fédération des identités de charge de travail](https://learn.microsoft.com/en-us/entra/workload-id/workload-identity-federation) décrit la correspondance de ces claims pour Entra. Le [guide IAM d'AWS](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_iam-condition-keys.html) montre comment limiter le sujet d'une charge dans une politique de confiance. Accepter un émetteur et une audience larges sans circonscrire l'identité de la charge peut étendre l'accès au-delà du job prévu.

Les notes signalent aussi des informations sensibles dans l'historique des déploiements et les journaux de débogage. Le [guide Azure sur les paramètres](https://learn.microsoft.com/en-gb/azure/azure-resource-manager/templates/parameters) précise que les paramètres sécurisés ne sont pas conservés dans l'historique, tandis que des valeurs ordinaires ou d'autres sorties peuvent encore révéler des informations. L'exposition d'une valeur précise dans ce lab demanderait l'enregistrement de déploiement et son périmètre d'accès.

## Le snapshot forme une autre frontière

La dernière couche du brouillon concerne un snapshot contenant des données d'un fichier supprimé. La suppression dans le système de fichiers invité ne prouve pas à elle seule que les anciens blocs ont disparu de chaque snapshot. AWS décrit la [conservation des blocs écrits dans les snapshots EBS](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-snapshots.html), sous réserve du comportement de désallocation et de TRIM. Les droits de lecture du snapshot, les clés de chiffrement et la durée de conservation demandent donc une revue distincte.

## Suivi défensif

- Limiter les agents de triage aux dépôts et actions nécessaires ; revoir indépendamment les changements d'état.
- Restreindre les jetons CI aux workflows et environnements voulus, puis valider les claims fédérés et les conditions du rôle cloud.
- Garder les secrets hors des valeurs de déploiement ordinaires, descriptions, sorties et journaux de débogage ; examiner l'exposition historique.
- Vérifier la signature de chaque JWT utilisé pour autoriser une action et appliquer la même politique à tous les chemins d'authentification.
- Restreindre la lecture des snapshots et gérer les clés hors des données qu'elles protègent.

Les références expliquent les mécanismes généraux. Elles ne prouvent pas la séquence cloud annoncée dans le brouillon fourni.

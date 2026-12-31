---
title: "PrismaSec"
order: 1
summary: "Chaque signalement indique les services touchés, la personne chargée de corriger la faille et le résultat du dernier test."
role: "Fondateur, CEO & Lead Engineer"
period: "2025 — aujourd’hui"
tags: ["CTEM", "NEXT.JS", "RUST", "KUBERNETES", "SECURITY ENGINEERING"]
externalUrl: "https://prismasec.fr"
externalLabel: "Voir PrismaSec"
coverImage: "/projects/prismasec-product.webp"
coverAlt: "Vue des services exposés et de leurs contrôles de sécurité dans PrismaSec"
ogImage: "/projects/prismasec-og.png"
seoTitle: "PrismaSec — Suivi des vulnérabilités et vérification des correctifs | Romain Stride"
seoDescription: "PrismaSec aide les équipes à classer les vulnérabilités de leurs domaines, applications et API par priorité et à vérifier les correctifs déployés."
updated: "2026-12-31"
featured: true
published: true
---

## Priorité des correctifs

PrismaSec tient à jour un inventaire des **domaines, applications et API**. Chaque signalement est associé au service concerné. La plateforme classe les failles selon le degré d’exposition du service, la facilité d’exploitation et les conséquences possibles.

L’inventaire et les priorités évoluent avec les services. C’est le principe de la gestion continue de l’exposition aux menaces, ou *Continuous Threat Exposure Management* (CTEM).

## Du signalement à la vérification

Chaque rapport regroupe les éléments de preuve, le nom de la personne responsable et la prochaine étape. Après le déploiement d’un correctif, le résultat du nouveau test apparaît à côté du constat initial. L’équipe peut ainsi repérer les correctifs qui restent à vérifier.

## Périmètre et autorisations

Avant toute évaluation, PrismaSec vérifie que l’organisation contrôle le service concerné. Elle doit ensuite préciser le périmètre et autoriser les tests. Les droits d’accès et les données sont propres à chaque organisation. Les opérations sensibles font l’objet de contrôles supplémentaires.

## Architecture de la plateforme

![Application, moteur de traitement et bases de données de PrismaSec](/projects/prismasec-architecture.svg)

L’application web repose sur **Next.js** et **PostgreSQL** pour la gestion des comptes, des organisations, des abonnements et des API. Un service authentifié relie l’application à un moteur en **Rust** qui harmonise les résultats. **SurrealDB** conserve les données d’exposition.

Les déploiements s’appuient sur **Kubernetes** et **GitOps**. Les contrôles avant mise en production portent sur les migrations de données, les contrats entre services et la restauration en cas d’échec.

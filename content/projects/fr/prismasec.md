---
title: "PrismaSec"
order: 1
summary: "Chaque signalement indique les services touchés, la personne chargée de corriger la faille et le résultat du dernier test."
category: "Gestion des vulnérabilités"
intro: "PrismaSec aide les équipes de sécurité et de développement à décider quelles failles corriger en priorité. Chaque rapport précise qui doit intervenir et si le correctif a passé les tests de vérification."
role: "Fondateur, CEO & Lead Engineer"
period: "2025 — aujourd’hui"
tags: ["CTEM", "NEXT.JS", "RUST", "KUBERNETES", "SECURITY ENGINEERING"]
externalUrl: "https://prismasec.fr"
externalLabel: "Voir PrismaSec"
coverImage: "/projects/prismasec-product.webp"
coverAlt: "Illustration des liens entre les services sur une carte du réseau"
ogImage: "/projects/prismasec-og.png"
seoTitle: "PrismaSec — Suivi des vulnérabilités et vérification des correctifs | Romain Stride"
seoDescription: "Suivi d’un incident de facturation dans PrismaSec, du signalement à la vérification du correctif, puis aperçu de l’application Next.js et du moteur Rust."
updated: "2026-12-31"
featured: true
published: true
---

## Qui a accès à la facture ?

Dans le [rapport fictif WEB–014 de PrismaSec](https://prismasec.fr/fr/resources/exemple-rapport), deux entreprises utilisent le même portail de facturation. L’une peut ouvrir une facture destinée à l’autre et consulter les coordonnées du client ainsi que ses conditions commerciales.

1. Le rapport classe la faille en **priorité haute** et confie la correction à l’équipe de facturation.
2. L’équipe modifie les règles d’accès et ajoute un **test de non-régression** pour vérifier qui peut lire chaque facture.
3. Le **test de vérification** confirme que le destinataire peut toujours ouvrir la facture et que l’autre entreprise n’y a plus accès. Le rapport conserve ces deux résultats avec le constat initial.

Vérifier uniquement le refus d’accès laisserait passer une autre erreur. Le correctif pourrait avoir bloqué les deux entreprises.

## Entre deux audits

Une application interne s’ouvre au public. Une faille qui ne concernait que le personnel peut désormais toucher des clients. PrismaSec tient à jour un inventaire des **domaines, applications et API** pour que les équipes puissent réévaluer les priorités à chaque changement.

La [plateforme de gestion continue de l’exposition aux menaces](https://prismasec.fr/fr/ctem) (CTEM) tient compte de l’exposition du service, de la facilité d’exploitation de la faille et de ses conséquences possibles. Avant toute évaluation, l’organisation prouve qu’elle contrôle les services concernés et approuve le périmètre des tests.

## Le suivi d’un signalement

Dans l’exemple de la facture, l’application doit savoir qui peut consulter le rapport. De son côté, le moteur de traitement doit rattacher le résultat du nouveau test à un problème déjà connu.

| Composant | Fonction |
| --- | --- |
| Next.js et PostgreSQL | Gérer les comptes, les organisations et les droits d’accès de chaque équipe. |
| Moteur Rust | Recevoir les résultats via un service authentifié et les convertir dans un format commun. |
| SurrealDB | Conserver les liens entre un service, les failles signalées et les tests effectués après correction. |

## Mise en production

Une version peut modifier à la fois le schéma de la base de données et les messages échangés entre l’application et le moteur. Les contrôles portent sur les migrations, la compatibilité des deux services et la reprise après un échec du déploiement. L’équipe suit les principes de **GitOps** pour conserver la configuration de Kubernetes dans Git.

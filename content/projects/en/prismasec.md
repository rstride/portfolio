---
title: "PrismaSec"
order: 1
summary: "For each vulnerability, teams can see which services are affected, who’s handling the fix and whether the follow-up test passed."
role: "Founder, CEO & Lead Engineer"
period: "2025 — present"
tags: ["CTEM", "NEXT.JS", "RUST", "KUBERNETES", "SECURITY ENGINEERING"]
externalUrl: "https://prismasec.fr"
externalLabel: "Visit PrismaSec"
coverImage: "/projects/prismasec-product.webp"
coverAlt: "PrismaSec overview of exposed services and their security controls"
ogImage: "/projects/prismasec-og.png"
seoTitle: "PrismaSec — Vulnerability Management and Retesting | Romain Stride"
seoDescription: "PrismaSec helps teams prioritise vulnerabilities across domains, applications and APIs and track each fix through to a follow-up test."
updated: "2026-12-31"
featured: true
published: true
---

## Exposure and priorities

PrismaSec keeps an inventory of **domains, applications and APIs**. Each finding is tied to the service it affects. The platform ranks findings by exposure, ease of exploitation and potential impact.

As services change, the inventory and priorities change with them. This ongoing review is known as *Continuous Threat Exposure Management* (CTEM).

## From report to retest

Each report includes the evidence, the name of the person responsible and the next step. After a patch goes live, the result of the follow-up test appears alongside the original finding. Teams can see which fixes still need verification.

## Scope and permissions

PrismaSec verifies control of a service and requires an explicit testing scope and consent before an assessment can begin. Each organisation has its own permissions and data access rules. Additional controls apply to sensitive operations.

## Platform architecture

![PrismaSec application, processing engine and data stores](/projects/prismasec-architecture.svg)

**Next.js** and **PostgreSQL** support the web application, accounts, organisations, subscriptions and APIs. An authenticated service connects the application to a **Rust** engine that brings results into a consistent format. **SurrealDB** stores the exposure data.

Deployments use **Kubernetes** and **GitOps**. Release checks cover database migrations, service contracts and recovery from a failed deployment.

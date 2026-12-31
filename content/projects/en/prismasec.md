---
title: "PrismaSec"
order: 1
summary: "For each vulnerability, teams can see which services are affected, who’s handling the fix and whether the follow-up test passed."
category: "Vulnerability management"
intro: "PrismaSec helps security and engineering teams decide which vulnerabilities to fix first. Each report shows who owns the next step and whether the fix passed a follow-up test."
role: "Founder, CEO & Lead Engineer"
period: "2025 — present"
tags: ["CTEM", "NEXT.JS", "RUST", "KUBERNETES", "SECURITY ENGINEERING"]
externalUrl: "https://prismasec.fr"
externalLabel: "Visit PrismaSec"
coverImage: "/projects/prismasec-product.webp"
coverAlt: "Illustration of connected services around a central network map"
ogImage: "/projects/prismasec-og.png"
seoTitle: "PrismaSec — Vulnerability Management and Retesting | Romain Stride"
seoDescription: "Follow a billing issue from report to retest in PrismaSec, then see how the Next.js application and Rust engine share the work."
updated: "2026-12-31"
featured: true
published: true
---

## Who can see the invoice?

In PrismaSec’s [fictional report WEB–014](https://prismasec.fr/en/resources/exemple-rapport), two companies use the same billing portal. One can open an invoice addressed to the other. The invoice contains contact details and commercial terms.

1. The report marks the issue as **high priority** and assigns it to the billing team.
2. The team changes the access rules and adds a **regression test** to check who can read each invoice.
3. The **retest** confirms that the intended recipient can still open the invoice and the other company cannot. Both results appear alongside the original finding.

Checking only the denied request would miss a different problem. The patch could have blocked both companies.

## What changes between audits

An internal application goes public. A bug that previously affected only staff could now affect customers too. PrismaSec keeps an inventory of **domains, applications and APIs** so that teams can reassess a finding when its context changes.

The [continuous threat exposure management platform](https://prismasec.fr/en/ctem) (CTEM) weighs public exposure, ease of exploitation and likely impact. Before any assessment, the organisation verifies control of its services and approves the scope of the work.

## How the platform tracks a finding

The billing example depends on two kinds of information. The application needs to know who can read the report. The processing engine needs to connect a new test result to an existing issue.

| Component | Responsibility |
| --- | --- |
| Next.js and PostgreSQL | Manage accounts, organisations and permissions for each team. |
| Rust engine | Receive results through an authenticated service and convert them to a common format. |
| SurrealDB | Store the links between a service, its findings and subsequent tests. |

## Releasing a change

A release can change both the database schema and the messages exchanged by the application and engine. Release checks cover database migrations, compatibility between the two services and recovery after a failed deployment. The team uses **GitOps** to keep the Kubernetes configuration under version control.

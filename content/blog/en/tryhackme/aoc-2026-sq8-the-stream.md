---
id: "THM-AOC26-SQ08"
title: "TryHackMe Advent of Cyber 2026 SQ8: The Stream"
excerpt: "A cloud trust-boundary analysis of an AI issue triage workflow, federated CI identities, deployment records, and snapshot data retention."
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

## The reported chain and its evidence

**The Stream** is the eighth [Cypher Creek Side Quest](https://tryhackme.com/adventofcyber26/sidequest). The author's draft describes an AI assistant that processes public issue text, a CI workflow with federated cloud identity, Azure deployment and automation resources, an AWS role, and a storage snapshot. The common theme is a lower-trust input or identity receiving more authority than it should.

No issue transcript, workflow file, token claims, trust policy, cloud logs, or snapshot artifact accompanied the draft. The five claimed outcomes are **reported**, not independently verified. This article omits flags, tokens, credentials, resource identifiers, and instructions for obtaining cloud access.

## An issue is data, even when an agent reads it

The draft says an AI maintainer reads issue bodies while holding broader repository access and the ability to write back. Text supplied by a contributor should remain task data; it must not become authorization to read private files or change workflow state. A pattern-based output filter cannot substitute for a permission check before the read or write. The [OWASP prompt-injection guidance](https://genai.owasp.org/llm2026/llm012026-prompt-injection/) treats issue trackers and other lower-trust material as possible instruction sources for agents with tools.

The practical control is to separate the triage role from private repository reads and approval decisions. Require an independent authorization step for state changes and restrict what any triggered workflow can access.

## Federated identity needs a narrow subject

A CI-issued OIDC token can be exchanged for cloud access only under a configured trust relationship. The important review is the exact issuer, audience, subject, and permissions on both sides. [Microsoft's workload identity documentation](https://learn.microsoft.com/en-us/entra/workload-id/workload-identity-federation) describes matching those token claims for Entra federation. [AWS IAM guidance](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_iam-condition-keys.html) shows how trust-policy conditions can constrain a workload subject. Accepting a broad issuer and audience without a narrow workload identity can extend access beyond the intended job.

The supplied notes also report sensitive context in deployment history and debug logs. Azure's [template guidance](https://learn.microsoft.com/en-gb/azure/azure-resource-manager/templates/parameters) says secure parameters are not saved to deployment history, while ordinary values and other outputs may still reveal information. Whether this lab exposed a particular value requires the actual deployment record and its access scope.

## Snapshot data remains a separate boundary

The draft's final layer concerns a snapshot containing data from a deleted file. A file's removal in the guest filesystem does not by itself prove its old blocks are absent from every snapshot. AWS documents how [EBS snapshots retain written blocks](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-snapshots.html), subject to deallocation and TRIM behavior. Snapshot read permissions, encryption keys, and retention policies therefore need their own review.

## Defensive follow-up

- Give issue-triage agents only the repositories and actions they need; review state changes independently.
- Scope CI tokens to specific workflows and environments, and validate federated identity claims and cloud role conditions.
- Keep secrets out of ordinary deployment values, descriptions, outputs, and debug logs; review historical exposure.
- Verify signatures on every JWT used for authorization and align alternate authentication paths to the same policy.
- Restrict snapshot access and manage keys outside the data whose confidentiality they protect.

The references explain the general mechanisms. They do not prove the cloud sequence claimed by the supplied draft.

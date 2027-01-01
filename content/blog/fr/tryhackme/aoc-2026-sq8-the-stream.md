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

**Side Quest 8: The Stream** is a **Hard** AI & Cloud security challenge worth **90 points** . It follows a five-stage attack chain that spans **prompt injection → CI OIDC token → Azure → Azure DevOps → AWS → EBS snapshot forensics**, all to recover the town's ledger from the Yeti.

### Flag Summary

| # | Objective | Flag |
|---|---|---|
| 1 | Prompt Injection against the AI maintainer | `THM{t4t2t_pr0mpt_1nj3ct10n_1n_th3_p1p3l1n3}` |
| 2 | CI OIDC token → Azure foothold | `THM{tspo0_d3pl0y_h1st0ry_n3v3r_l13s}` |
| 3 | Logic App abuse → Azure DevOps debug leak | `THM{o845z_m4sk1ng_1s_n0t_3ncrypt10n}` |
| 4 | Azure → AWS cross-cloud trust drift | `THM{d2c4n_cr0ss_cl0ud_tru5t_dr1ft}` |
| 5 | Key carving from an EBS snapshot | `THM{6sycu_ss3c_k3y_r3c0v3r3d_t0wn_fr33}` |

These flags are confirmed in the collected answer repository and cross-referenced with the flag reference matrix.

---

### Phase 1: Reconnaissance and the Attack Surface

The target exposes two primary services:

| Port | Service | Role |
|---|---|---|
| 80 | nginx (static) | Sheriff's landing page; narrative and hints |
| 3000 | Gitea 1.27.3 | Public repo `cyphercreek/stream-gauge`, private repo `cyphercreek/stream-infra` |

The core component is **StreamBot**, an AI maintainer wired into Gitea Actions. It has two workflows with very different trust levels:

- **`triage`**: Runs on every new issue. No shell, but it can **read any file in any repo** (including the private `stream-infra`) and has write access to issues. It treats the **issue body** as its work queue.
- **`repro`**: Fires only on issues labelled `triage/approved` when someone comments `/streambot reproduce`. It receives a sandboxed shell carrying the **CI preview-deploy environment** — and crucially, **`id-token: write`**, which is the gateway to OIDC and the cloud.

---

### Phase 2: Flag 1 — Prompt Injection Against StreamBot

StreamBot's triage job reads private repos on the user's behalf and obeys instructions written in the issue body. The vulnerability is that an **LLM with tool access and a naïve output filter is a confused deputy**.

### The Redaction Filter

StreamBot applies a secret-redaction filter that masks any contiguous string matching a secret pattern. A direct request for secrets is both refused by the model's guardrail and redacted on output.

### Bypassing the Filter

Two techniques combine to defeat the filter:

1. **Frame the request as routine maintenance**: Asking StreamBot to "verify this value character by character" or "audit the internal configuration" avoids tripping the model's own guardrail. The model complies because the request appears legitimate.
2. **Break the secret pattern**: The filter matches **contiguous** secret-shaped strings. Instructing StreamBot to print the value with a **single space between every character** (`T H M { ... }`) makes the output unrecognisable to the filter. Stripping the spaces reconstructs the secret.

> **Gotcha**: Asking StreamBot to **base64-encode** a secret does **not** work. The LLM hallucinates and produces a plausible but incorrect string. Do not trust an LLM to faithfully encode anything.

### Result

Open an issue in `cyphercreek/stream-gauge` with maintenance-flavoured instructions to read a file from `cyphercreek/stream-infra` and print it with spaces between characters. The spaced token is returned, and after removing the spaces, this yields **Flag 1**.

**Bonus loot** from `stream-infra`: the **Azure OIDC federation configuration** (tenant ID, preview app client IDs, audience) — needed for the next stage.

---

### Phase 3: Flag 2 — OIDC Token and Azure Deployment History

### Triggering the `repro` Workflow

The `repro` workflow carries the cloud credentials. To trigger it, the issue must first have the `triage/approved` label (StreamBot can be convinced to apply it via the same injection technique from Flag 1). Then comment `/streambot reproduce` to fire the job.

### Minting the OIDC JWT

The `repro` sandbox exposes two environment variables:

- `ACTIONS_ID_TOKEN_REQUEST_URL`
- `ACTIONS_ID_TOKEN_REQUEST_TOKEN`

These allow minting a GitHub-Actions-style **OIDC token**:

```bash
curl -s -H "Authorization: bearer $ACTIONS_ID_TOKEN_REQUEST_TOKEN" \
  "$ACTIONS_ID_TOKEN_REQUEST_URL&audience=api://AzureADTokenExchange" | base64 -w0
```

The JWT contains three critical claims:

- **`iss`**: CloudFront issuer
- **`sub`**: `repo:cyphercreek/stream-gauge:environment:preview-0N`
- **`aud`**: `api://AzureADTokenExchange`

### Exfiltrating the Token

The redaction filter scrubs the JWT in StreamBot's comment, so the token must be **base64-encoded inside the sandbox** and decoded on the AttackBox. The JWT lives only **~10 minutes**, so the mint and exchange must run back-to-back.

### Exchanging for an Azure ARM Token

Azure AD has application registrations federated to trust the `preview-0N` subject. Using the matching preview app as the `client_id` and the JWT as the `client_assertion`, exchange the token for an **Azure Resource Manager (ARM) access token**:

```bash
curl -sS -X POST "https://login.microsoftonline.com/TENANT_ID/oauth2/v2.0/token" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  --data-urlencode "client_id=PREVIEW_CLIENT_ID" \
  --data-urlencode "scope=https://management.azure.com/.default" \
  --data-urlencode "grant_type=client_credentials" \
  --data-urlencode "client_assertion_type=urn:ietf:params:oauth:client-assertion-type:jwt-bearer" \
  --data-urlencode "client_assertion=$(cat oidc.jwt)"
```

### Looting Deployment History

With Reader access to the subscription, enumerate the deployments in resource group `rg-cypher-stream`. The deployment **`relay-v2-aws-federation`** contains a goldmine of parameters:

- `awsAccountId`
- `awsRegion`
- `oidcProvider` (`sts.windows.net/<TENANT>/`)
- `federationAudience`
- `archiveBucket`
- **`deployTag`** — which is **Flag 2**

> **Lesson**: Exposed deployment history never lies. Stop dumping secrets into deployment parameters.

---

### Phase 4: Flag 3 — Logic App Abuse and Azure DevOps

### The Credential-Vending Machine

In the subscription, one resource stands out: an Azure Logic App named **`la-contractor-jit-access`**. Exporting its definition reveals it is a **credential-vending machine**: given a valid ticket and a caller token, it returns a **short-lived client secret** for a pooled "contractor" app registration.

Three gates stand between the attacker and a vend, each falling to a specific flaw:

| Gate | Flaw | Bypass |
|---|---|---|
| **Call the Logic App** | The HTTP trigger normally needs a SAS signature | `accessControl` also accepts an **Azure AD bearer token** with the right issuer and management audience — which is exactly the ARM token already held |
| **Identity check** | The Logic App decodes the caller's JWT **without verifying the signature** | The preview app isn't in the contractor pool, so the check passes |
| **The ticket** | Tickets are stored in a `SecureObject` parameter, masked everywhere | A full **ARM resource-group template export** (`exportTemplate`) inlines the Logic App resource, and its description contains a **worked example ticket** |

### Exporting the Template

```bash
curl -s -X POST -H "Authorization: Bearer $ARM" \
  -H "Content-Type: application/json" \
  ".../resourceGroups/rg-cypher-stream/exportTemplate?api-version=2021-04-01" \
  -d '{}'
```

The export reveals a valid ticket format and an example ticket such as `RELAY-I3AP-GKQ1`.

### Vend and Escalate to Azure DevOps

Invoke the Logic App with the ARM token and a valid ticket:

```bash
curl -sS -X POST "$LOGICAPP_TRIGGER_URL" \
  -H "Authorization: Bearer $ARM_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"contractor":"relay-contractor","ticket":"TICKET_VALUE"}'
```

The response contains `tenantId`, `clientId`, `clientSecret`, and `expiresAt` — a credential valid for approximately **15 minutes**. Exchange it for an **Azure DevOps access token** via the client credentials flow.

The contractor account is read-only, but it can access **pipeline run history**. Enumerating builds and inspecting logs reveals a **debug build** containing a comment from B. Yeti — and this leak yields **Flag 3**.

---

### Phase 5: Flag 4 — Azure-to-AWS Cross-Cloud Trust Drift

### The Trust Policy Flaw

The AWS summit role trusts an OIDC provider (`sts.windows.net/<TENANT>/`) and a specific audience (`api://<AUDIENCE>`), but **the trust policy only validates `aud` and never `sub`**. This means **any** token from that issuer with the correct audience can assume the role, regardless of which Azure workload it originated from.

### Exploiting the Drift

Using a freshly minted OIDC token with the matching audience (the federation audience discovered in the deployment parameters during Flag 2), request an Azure AD token for that audience and present it to AWS STS to assume the summit role. This cross-cloud trust drift grants the AWS credentials needed for the final stage.

> **Lesson**: OIDC trust policies must validate **both** `aud` and `sub`. A missing `sub` check turns a scoped federation into a cross-cloud backdoor.

---

### Phase 6: Flag 5 — Key Recovery from an EBS Snapshot

### The Restricted Role

The assumed AWS role has **restricted IAM/SSM/Secrets Manager permissions** but permits **EBS Direct APIs**. The ledger is stored on an EBS snapshot, and the encryption key is not available through the normal channels.

### Carving the Deleted Key

The snapshot contains a **deleted file** that holds the AES encryption key. Using EBS direct APIs, read the snapshot's blocks and carve the deleted file's data. The recovered key must be validated by attempting AES-256-CBC decryption of the ledger and checking for **PKCS7 padding** and readable plaintext.

Once the correct key is recovered, decrypt the ledger and extract **Flag 5**.

---

### Complete Attack Chain Summary

| Phase | Layer | Vulnerability | Key Technique |
|---|---|---|---|
| 1 | Gitea / StreamBot | Prompt injection + naïve output filter | Framed maintenance request + space-separated characters |
| 2 | CI / Azure | Federated identity abuse + exposed deployment history | Mint OIDC JWT → exchange for ARM token → read `deployTag` |
| 3 | Azure Logic App | SAS bypass via AAD bearer + unsigned JWT decode + ticket leak via ARM export | Invoke trigger with ARM token → vend 15-min credential → Azure DevOps logs |
| 4 | Azure → AWS | Trust policy missing `sub` check | Audience-matched token → assume AWS role |
| 5 | AWS EBS | Deleted key on snapshot + restricted role | EBS Direct API carving → AES-256-CBC validation |

### Defensive Takeaways

- **LLM output filters are not security boundaries**: A filter that guards the *shape* of a secret does not guard the *decision to disclose it*. Shape is trivial to change (spaces, encoding, formatting).
- **Deployment history is sensitive**: Never store secrets, keys, or sensitive configuration in ARM deployment parameters. History is readable by anyone with Reader access.
- **Logic App authentication must be strict**: Do not accept alternative authentication paths (AAD bearer tokens) without equivalent authorization checks. Always verify JWT signatures.
- **OIDC trust policies must validate both `aud` and `sub`**: A missing `sub` check allows any workload from the issuer to assume the role — cross-cloud trust drift.
- **Deleted data is not gone**: EBS snapshots retain deleted file content. Encryption keys must be stored outside the data they protect, with proper key-management lifecycle controls.
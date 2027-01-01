---
id: "THM-AOC26-SQ10"
title: "TryHackMe Advent of Cyber 2026 SQ10: The Scaling of Mt. Ransummit"
excerpt: "A defensive map of the finale's segmented network, from an exposed web service through internal identity boundaries to the summit vault."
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

**Side Quest 10: The Scaling of Mt. Ransummit** is the **Insane-difficulty, 120-point finale** of the 2026 Cypher Creek SideQuests. It is a segmented-network, multi-domain Active Directory engagement that starts at an exposed IIS web server and ends inside the Summit vault. 


### Flag Summary (8 Accepted Checkpoints)

| # | Checkpoint | Flag |
|---|---|---|
| 1 | The Stream's Public Face (`stream-web`) | `THM{th3_str34ms_publ1c_f4c3_7cb4a743}` |
| 2 | The Midnight Sweep (`stream-broker`) | `THM{m1dn1ght_d4ta_bus_br0ker_e5f80679}` |
| 3 | Where the Stream Leaves the Town (`creek-gw`) | `THM{d4ta_bus_t1m3r_r00t_246601b9}` |
| 4 | The Town's Records (`CREEK-FS`) | `THM{rbcd_s4u_creek_fs_e9c100ed}` |
| 5 | The Town's Keeper (`DC-CREEK`) | `THM{ch1ld_ntds_dump_cr33k_dc_6f7b43e4}` |
| 6 | The Town's Crown (`DC-CYPHER`) | `THM{3xtras1ds_1ntr4_f0r3st_eebcfb59}` |
| 7 | Andy I. Tibet's Office (`SUMMIT-DC`) | `THM{adcffs_r0gue_c4_summ1t_ecfa01a7}` |
| 8 | The Vault Door (`summit-wallet`) | `THM{the_summit_is_yours_3c78b591}` |

These eight checkpoints are the accepted answer fields confirmed across multiple independent write-ups.


## Network Architecture and Hosts

The target network is **`192.168.140.0/24`**, with entry point **`192.168.140.10`**. The VPN gateway (`10.10.100.1`) is **explicitly out of scope** — do not attack or pivot through it.

| Address | Hostname | Role |
|---|---|---|
| `192.168.140.10` | `stream-web` | Public IIS / ASP.NET media portal |
| `192.168.140.11` | `stream-broker` | Internal data-bus message broker (via proxy) |
| `192.168.140.20` | `creek-gw` | Linux data-bus relay / gateway |
| `192.168.140.25` | `CREEK-FS` | Domain-joined Windows file server |
| `192.168.140.30` | `DC-CREEK` | Child domain controller (`creek.cypher.local`) |
| `192.168.140.31` | `DC-CYPHER` | Parent domain controller (`cypher.local`) |
| `192.168.140.40` | `SUMMIT-DC` | Forest root domain controller (`ransommit.summit`) |
| `192.168.140.41` | `summit-vault` | Keystone KMS / custody service |
| `192.168.140.42` | `summit-sign` | Ledger signing daemon |
| `192.168.140.43` | `summit-sql` | SQL Server / shard database |
| `192.168.140.46` | `summit-wallet` | Vault web application |
| `192.168.140.250` | `ip-192-168-140-250` | Squid proxy, Samba, Node API host |

The eight flags map to these eight checkpoint stages in sequence.


## Phase 1: `stream-web` — IIS Remote Code Execution (Flag 1)

The entry point is a **Microsoft IIS 10** server running an ASP.NET application vulnerable to **NemesIIS (CVE-2026-142748)** , an IIS remote code execution flaw.

**Enumerate and exploit:**

```bash
# Check vulnerability
python3 NemesIIS-CVE-2026-142748-EN.py check --target http://192.168.140.10/

# Execute commands via the WinSxS path matching this build
python3 NemesIIS-CVE-2026-142748-EN.py exec \
  --target http://192.168.140.10/ \
  --winsxs amd64_netfx4-aspnet_webadmin_b03f5f7f11d50a3a_4.0.15744.161_none_9c8db9a4a9f36602 \
  --no-fallback --read-retries 2 --cmd whoami
```

Execution runs as **`iis apppool\cyphercreekstream`**. Run **one request at a time** — the exploit uses fixed `%TEMP%\o` and `%TEMP%\e` files, so overlapping requests can lock them and return HTTP 500 even when the command succeeded.

**Flag 1** is in the application directory:

```powershell
type C:\inetpub\CypherCreekStream\App_Data\flag.txt
```

> `THM{th3_str34ms_publ1c_f4c3_7cb4a743}`


## Phase 2: `stream-broker` — Unauthenticated Message Queue Leak (Flag 2)

The internal broker at **`192.168.140.11:8808`** exposes unauthenticated queue peeking:

```bash
curl -sS 'http://192.168.140.11:8808/api/peek?queue=broker.identity'
curl -sS 'http://192.168.140.11:8808/api/peek?queue=gw.provision'
```

**`broker.identity`** contains the relay marker for the broker host itself — this is **Flag 2**: `THM{m1dn1ght_d4ta_bus_br0ker_e5f80679}`.

**`gw.provision`** leaks the **current SSH deployment key for `svc-databus`** targeting `192.168.140.20` (`creek-gw`). The AttackBox cannot reach `.20` directly, so stage the recovered key on `STREAM-WEB` first.


## Phase 3: `creek-gw` — Linux Privilege Escalation via Writable systemd Timer (Flag 3)

SSH to `192.168.140.20` as `svc-databus` using the leaked deployment key.

The privilege escalation vector is a **systemd timer** that periodically executes scripts from a **group-writable directory**. The timer runs as root, and the directory permissions allow the `svc-databus` user to drop a script that will be executed with elevated privileges.

After escalating to root, **Flag 3** is recovered:

> `THM{d4ta_bus_t1m3r_r00t_246601b9}`


## Phase 4: `CREEK-FS` — Kerberoasting and RBCD (Flag 4)

Move laterally to the domain-joined file server **`CREEK-FS` (`192.168.140.25`)**.

The intended path combines **Kerberoasting** (requesting TGS tickets for accounts with SPNs and cracking them offline) with **Resource-Based Constrained Delegation (RBCD)** — an Active Directory delegation misconfiguration that allows a controlled machine account to impersonate users to a target service.

After gaining the necessary access, **Flag 4** is located on the file server:

> `THM{rbcd_s4u_creek_fs_e9c100ed}`


## Phase 5: `DC-CREEK` — Backup Operators and NTDS Dump (Flag 5)

`DC-CREEK` (`192.168.140.30`) is the **child domain controller** for `creek.cypher.local`.

The privilege escalation uses **Backup Operators** group membership combined with **backup-intent SMB access** — a technique that allows a member of Backup Operators to read the `ntds.dit` database file (which contains all domain password hashes) from the domain controller's file system.

**Flag 5** is recovered from this stage:

> `THM{ch1ld_ntds_dump_cr33k_dc_6f7b43e4}`


## Phase 6: `DC-CYPHER` — Cross-Forest Trust and ExtraSid Golden Ticket (Flag 6)

`DC-CYPHER` (`192.168.140.31`) is the **parent domain controller** for `cypher.local`.

The key technique here is a **Golden Ticket with ExtraSid** — a forged Kerberos TGT that includes a **SID History attribute** carrying an extra security identifier from a **trusted forest**. This allows a principal from the child domain to be accepted as a highly privileged identity in the parent domain, exploiting **cross-forest trust relationships and SID filtering behaviour**.

**Flag 6** is obtained from this cross-trust exploitation:

> `THM{3xtras1ds_1ntr4_f0r3st_eebcfb59}`


## Phase 7: `SUMMIT-DC` — AD CS PKI Abuse, Rogue CA, and PKINIT (Flag 7)

`SUMMIT-DC` (`192.168.140.40`) is the **forest root domain controller** for `ransommit.summit`.

This stage is the most complex on the AD side and chains multiple certificate-services weaknesses:

1. **ADCS PKI object writes**: The attacker has write access to **PKI objects** (such as certificate templates or CA configuration) within Active Directory Certificate Services.
2. **Rogue CA**: By modifying PKI objects, a **rogue certificate authority** can be forged or a legitimate CA's behaviour can be manipulated.
3. **PKINIT as the DC machine account**: With the rogue CA, a certificate is issued for the **domain controller's machine account**. **PKINIT** (Public Key Cryptography for Initial Authentication in Kerberos) then allows the attacker to authenticate to the KDC **as the DC itself**, using the forged certificate instead of a password.

**Flag 7** is recovered after this certificate-based domain compromise:

> `THM{adcffs_r0gue_c4_summ1t_ecfa01a7}`


## Phase 8: `summit-wallet` — Shamir Secret Sharing and Vault Unlock (Flag 8)

The final objective is the **Summit vault** at `summit-wallet` (`192.168.140.46`).

The vault is protected by **Shamir Secret Sharing** — the secret is split into multiple **shares**, and a **threshold** number of shares is required to reconstruct it. The vault unlock process requires recovering **three Shamir shares** and combining them to reconstruct the secret that opens the vault.

After the shares are recovered and the secret is reconstructed, the vault opens and **Flag 8** is released:

> `THM{the_summit_is_yours_3c78b591}`


## Complete Attack Chain Summary

| Stage | Host | Core Technique | Primitive |
|---|---|---|---|
| 1 | `stream-web` | NemesIIS (CVE-2026-142748) | IIS RCE as app pool identity |
| 2 | `stream-broker` | Unauthenticated queue peeking | Leaked SSH key + Flag 2 |
| 3 | `creek-gw` | Writable systemd timer | Linux root escalation |
| 4 | `CREEK-FS` | Kerberoasting + RBCD | File server compromise |
| 5 | `DC-CREEK` | Backup Operators + NTDS dump | Child DC credential access |
| 6 | `DC-CYPHER` | Golden Ticket with ExtraSid | Cross-forest trust abuse |
| 7 | `SUMMIT-DC` | ADCS PKI writes + rogue CA + PKINIT | Forest root DC compromise |
| 8 | `summit-wallet` | Shamir Secret Sharing reconstruction | Vault unlock |


## Defensive Takeaways

- **Patch IIS**: NemesIIS is a known, patchable RCE. Application Pool identities must run with least privilege.
- **Internal APIs are not implicitly trusted**: The broker exposed identity material and SSH keys without authentication. Internal services need the same authentication and authorization controls as external ones.
- **systemd timers running as root must not execute from writable directories**: A group-writable path combined with a root timer is a direct privilege escalation primitive.
- **Kerberoasting and RBCD**: Service accounts with weak passwords and overly permissive delegation settings are high-value targets. Monitor for anomalous TGS requests and delegation changes.
- **Backup Operators is a privileged group**: Membership should be tightly controlled, and backup-intent SMB access to `ntds.dit` must be monitored.
- **Cross-forest SID filtering is a security boundary**: ExtraSid golden tickets exploit trust relationships. SID filtering must be correctly configured, and trust usage should be audited.
- **ADCS is an attack surface**: PKI object permissions, template configurations, and CA settings must be hardened. A misconfigured ADCS environment can lead to full domain compromise via certificate forgery.
- **Shamir Secret Sharing is only as strong as share custody**: If enough shares can be recovered through network compromise, the threshold scheme provides no protection. Shares must be stored in separate, independently secured locations.

SQ10 is the **mandatory finale gate** for the SideQuest track: you must complete **at least six of the first nine Side Quests, including SQ9**, before the room becomes accessible. It ties together network, Linux, Active Directory, PKI, and cryptographic skills into a single enterprise-scale attack chain.
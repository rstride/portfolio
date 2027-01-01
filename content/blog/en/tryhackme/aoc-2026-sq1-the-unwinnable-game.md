---
id: "THM-AOC26-SQ01"
title: "TryHackMe Advent of Cyber 2026 SQ1: The Unwinnable Game"
excerpt: "A trust-boundary analysis of the Cypher Creek ransom portal, from browser-held secrets to unsafe recovery and privileged maintenance workflows."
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

## The scenario and evidence

[The Unwinnable Game](https://tryhackme.com/room/sq1-the-unwinnable-game-se4d) opens the Cypher Creek Side Quest series. The room presents a ransom portal and asks players to recover the town's files and identify who operates the relay. The supplied draft describes a sequence of trust failures across the browser, web service, local accounts, and a privileged maintenance process.

This analysis is based on the author's supplied draft. No session transcript, screenshots, or recovered files accompanied it, so the described outcomes are **reported**, not independently reproduced here. Flag values and operational payloads are omitted.

## Where the trust boundaries fail

The first boundary is the browser. The draft says the game signs a score with a key shipped to client-side JavaScript. A signature made with a publicly available key cannot establish that the score came from legitimate gameplay. The server needs to decide whether a win is valid from server-controlled state; a client-supplied score is a claim, not proof. OWASP's [webpage information leakage guidance](https://wstg.owasp.org/v42/4-Web_Application_Security_Testing/01-Information_Gathering/05-Review_Webpage_Content_for_Information_Leakage/) covers the risk of sensitive values embedded in front-end code.

The second boundary is the recovery feature. According to the draft, a user-supplied name reaches a shell-backed recovery operation. If that value changes the command structure, the application's permissions become available to the input's author. The service account's reach should therefore be treated as the immediate impact boundary. OWASP recommends [avoiding direct OS command calls](https://cheatsheetseries.owasp.org/cheatsheets/OS_Command_Injection_Defense_Cheat_Sheet.html) where a library can do the work, and separating validated data from command arguments when a process is unavoidable.

The third boundary concerns identities. The draft describes a predictable account password derived from stable host information. Such a value is not a secret once its derivation is known. Account credentials should be generated independently and rotated after exposure. A service identity, a human or operator account, and root are separate levels of authority; access to one does not by itself prove access to the next.

Finally, a maintenance process reportedly executes files from a directory writable by a less privileged account. Ownership checks do not make those files trustworthy if that account can control their content. The privileged process must not take executable instructions from that directory.

## Defensive review checklist

- Verify game outcomes on the server and keep signing keys outside delivered client assets.
- Replace shell-backed recovery with a narrowly scoped application operation; validate allowed file identifiers and restrict the service account.
- Replace predictable credentials with independently generated secrets and rotate any exposed accounts.
- Remove privileged execution from writable queues, or redesign the job around fixed, administrator-controlled code and non-executable input.
- Retest each boundary separately: invalid game results, malformed recovery names, old credentials, and untrusted maintenance files should all be rejected.

## Sources and limits

The challenge title and scenario are from [TryHackMe's room](https://tryhackme.com/room/sq1-the-unwinnable-game-se4d). The mechanism descriptions come from the supplied draft; the linked OWASP guidance supports the general security principles, not an independent verification of this lab session.

---
title: "PrismaHunt"
order: 2
summary: "I built PrismaHunt on my own, bringing the tools I’d collected for penetration testing and bug bounty research into one framework."
role: "Creator and sole developer"
tags: ["GO", "TYPESCRIPT", "PENTEST", "BUG BOUNTY"]
coverImage: "/projects/prismahunt-og.jpg"
coverAlt: "The PrismaHunt lynx in blue, cyan and violet"
ogImage: "/projects/prismahunt-og.jpg"
seoTitle: "PrismaHunt — Pentesting and Bug Bounty Framework | Romain Stride"
seoDescription: "I designed and built PrismaHunt, a pentesting and bug bounty framework in Go and TypeScript, from the tool integrations to the web interface."
updated: "2026-12-31"
featured: true
published: true
---

## One interface for different tools

Each tool in my collection had its own interface and conventions. I wanted to be able to move between them without switching applications, so I built a shared web interface.

## What I built

I selected the tools and wrote the framework in **Go**. For each integration, I worked on both the code that connects the tool to PrismaHunt and the **TypeScript** interface a researcher sees on screen.

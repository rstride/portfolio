---
title: "PrismaHunt"
order: 2
summary: "A framework for penetration testing and bug bounty research, with tool integrations in Go and a web interface in TypeScript."
category: "Research software"
intro: "PrismaHunt is a framework for penetration testing and bug bounty research. Its web workspace brings together tools that normally have separate interfaces, along with their output files and reports."
role: "Creator and sole developer"
tags: ["GO", "TYPESCRIPT", "PENTEST", "BUG BOUNTY"]
coverImage: "/projects/prismahunt-og.jpg"
coverAlt: "The PrismaHunt lynx in blue, cyan and violet"
ogImage: "/projects/prismahunt-og.jpg"
seoTitle: "PrismaHunt — Pentesting and Bug Bounty Framework | Romain Stride"
seoDescription: "A look inside PrismaHunt’s web interface, from the shared file workspace and large-file previews to the Go integrations and TypeScript frontend."
updated: "2026-12-31"
featured: true
published: true
---

## One interface for different tools

Each tool has its own options and output format. PrismaHunt handles the integrations in **Go**. A **Next.js and TypeScript** application gives each tool a dedicated set of controls while keeping navigation, files and reports in the same place.

A centred column keeps the lines of a report short. For a table with many columns, the reader can switch to full width and collapse the sidebar to icons. Language and layout preferences carry over when switching tools.

## Finding the right export

Two exports made a week apart can have almost identical names. The file browser shows the **size and modification time** of each one. A researcher can open a preview beside the list, compare the contents and download the original.

The workspace also accepts uploaded files and organises them into folders. A report can be saved as a single **Markdown file**, so a colleague can read it in a text editor without opening PrismaHunt.

## When a file is too large to preview in full

In a short JSON document, syntax highlighting separates field names from values. Line numbers make it easy to point a colleague to a particular entry. Formatting thousands of lines this way can slow down the browser.

For large files, the viewer switches to **plain text**. If the preview shows only the end of a file, it also hides the line numbers. Calling the first visible line “1” would send a reader to the wrong place in the downloaded file.

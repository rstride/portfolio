---
id: "THM-AOC26-SQ02"
title: "TryHackMe Advent of Cyber 2026 SQ2: Box Office"
excerpt: "A forensic reading of the Box Office video challenge: container structure, an embedded executable, and the reasoning behind a terminal puzzle."
date: "2027-01-01"
updated: "2027-01-01"
tags: ["WRITEUP", "TRYHACKME", "ADVENT-OF-CYBER-2026", "SIDE-QUEST", "FORENSICS", "MEDIUM"]
category: "WRITEUP"
platform: "TRYHACKME"
difficulty: "MEDIUM"
icon: "Code"
author: "0x7CC"
published: true
---

## The artifact and the evidence limit

The second [Cypher Creek Side Quest](https://tryhackme.com/adventofcyber26/sidequest), **Box Office**, supplies a video as the central artifact. The author's draft describes looking beyond the visible and audible streams to understand how the file is laid out. The original video, tool output, and a recording of the final puzzle state were not provided with the draft. Specific offsets, program behavior, and the reported answer remain unverified here; no answer value is reproduced.

## Why the container matters

MP4 is built from structured boxes that carry metadata and media data. A media player can produce an ordinary video experience while other bytes in the file go unused by playback. This makes the box inventory a useful forensic view: compare declared box sizes and positions with the file length, then account for material that the player ignores. The [MPEG overview of the ISO Base Media File Format](https://mpeg.chiariglione.org/standards/mpeg-4/iso-base-media-file-format.html) explains the box-based structure.

The supplied draft reports an unusually large non-playback region near the end of the video. It describes text and binary material there that change the interpretation of the artifact. The important reasoning step is to distinguish **valid media playback** from **a complete accounting of the file's contents**. Playback alone does not establish that the video contains only audio and image streams.

## A second interpretation of the bytes

The draft then describes an executable header associated with the same file. An ELF header specifies how a Linux loader interprets the file, including its program-header table and entry point. The [ELF format reference](https://man7.org/linux/man-pages/man5/elf.5.html) is useful for checking whether such an interpretation is structurally plausible. It does not by itself prove what this challenge's executable does.

The described program presents a terminal puzzle. The draft's solver works at the level of meaningful crate pushes, grouping ordinary player movement into reachable regions. That is a general search optimization: reduce equivalent movement paths before exploring the next consequential state. The final code is an output of the puzzle state, so it should be checked against a reproducible final board rather than inferred from a solver's claim alone.

## What to preserve in a reproducible writeup

- Record the artifact's hash and origin so the analysis can be repeated on the same bytes.
- Keep the container inventory and explain which bytes are outside normal playback.
- Preserve the structural validation of any alternate file interpretation before analyzing its behavior.
- Document the puzzle's state model, legal transitions, and goal test, together with a final-state trace.
- Separate observations from the author's interpretation and from independently verified results.

The sources above document the general file formats. All challenge-specific observations in this draft come from the supplied notes, not an independent analysis of the video.

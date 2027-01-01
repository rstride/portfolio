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

# TryHackMe Advent of Cyber 2026 Side Quest 2: Box Office — Full Writeup

## Challenge Overview

**Side Quest 2** is named **Box Office**, rated **Medium**, worth **30 points**. Unlike the usual `THM{...}` flag format, this challenge requires submitting a code in the format `ABC-DEFGH` (three letters, hyphen, five letters).

The challenge provides only one file: an approximately 46-second MP4 video (`yeti.mp4` or `challenge.mp4`). The core attack chain is: **MP4 container structure analysis → extract hidden ELF header → reconstruct executable → static reverse engineering → decrypt Sokoban map → solve puzzle → obtain code**.

### Final Answer

```text
BCA-BGHCD
```

This answer has been verified by multiple writeup repositories and walkthroughs.


## Phase 1: Initial Triage and Eliminating Dead Ends

First, perform basic checks on the video file:

```bash
file yeti.mp4
ffprobe -hide_banner yeti.mp4
exiftool -a -u -g1 yeti.mp4
strings -n 6 yeti.mp4 | grep -E '[A-Z]{3}-[A-Z]{5}|flag|THM'
```

The results show this is a normal H.264 video + AAC audio MP4 file, approximately 46 seconds long, with no obvious flag string in the metadata. The hint in the challenge description is "look deep within, it's the game that we play," suggesting the answer lies in the file structure rather than the picture content.


## Phase 2: MP4 Container Structure Analysis

An MP4 file consists of a series of **boxes** (also called atoms), each starting with a 4-byte size and a 4-byte type. Players skip boxes they don't need, so the structure itself is a good place to hide data.

Write a Python script to traverse top-level boxes:

```python
import struct

data = open("yeti.mp4", "rb").read()
pos = 0
while pos < len(data):
    size, box_type = struct.unpack(">I4s", data[pos:pos+8])
    print(f"Offset: {pos:<10} Size: {size:<10} Type: {box_type.decode(errors='replace')}")
    if size == 0:
        break
    pos += size
```

The output is as follows:

| Offset | Size | Type |
|---|---|---|
| 0 | 32 | ftyp |
| 32 | 36417 | moov |
| 36449 | 8 | free |
| 36457 | 9809438 | mdat |
| 9845895 | 7487 | free |

**Key finding**: The last `free` box is located after `mdat` at the very end of the file, with a size of approximately 7.5 KB. Normal encoders do not produce such a large `free` box, and players ignore it, so the video plays normally while the hidden data remains undetected.


## Phase 3: Extracting the Hidden Payload

Extract the content of that anomalous `free` box:

```python
hidden = data[9845895 + 8:]  # skip box header
print(hidden[:500].decode("utf-8", errors="replace"))
```

The extracted content contains two things:

1. **A short poem**: "Strike the head from the reel, sixty-four runes overwrite, and the elf beneath wakes to greet you tonight."
2. **A 128-character hexadecimal string**, starting with `7f454c46`

`7f454c46` is the ELF magic number `\x7fELF`. 128 hexadecimal characters = 64 bytes, which is exactly the size of an ELF64 header.

The poem's instruction is clear: **overwrite the first 64 bytes of the video file with this ELF header**.


## Phase 4: Reconstructing the ELF Executable

Decode the hexadecimal string to bytes and overwrite the first 64 bytes of the MP4:

```python
import re

video = open("yeti.mp4", "rb").read()
match = re.search(rb"([0-9a-f]{128})", video[-7500:])
header = bytes.fromhex(match.group(1).decode())

data = bytearray(video)
data[:64] = header
open("yeti.elf", "wb").write(data)
```

Verify the result:

```bash
file yeti.elf
# ELF 64-bit LSB executable, x86-64, statically linked, no section headers
```

This creates a **polyglot file**: it is both a valid MP4 (with one header) and a valid ELF executable (with another header).

View program headers:

```bash
readelf -h -l yeti.elf
```

A critical discovery: the ELF's single `PT_LOAD` segment maps the entire file, with the entry point located at the end of the file (around `0xd63e16`), and the program header located inside the original `free` box. This means **the video data is just "cargo"**, and the actual code resides in the last few KB of the file.


## Phase 5: Static Reverse Engineering

Since the code is at the end of the file and uses virtual addresses, it needs to be converted to file offsets before disassembly:

```bash
# entry point 0xd63e16, PT_LOAD vaddr 0x400000, offset 0
# file offset = 0xd63e16 - 0x400000 = 0x963e16
dd if=yeti.elf of=tail.bin bs=1 skip=$((0x963e16)) status=progress

objdump -D -b binary -m i386:x86-64 -Mintel \
  --adjust-vma=0xd63e16 tail.bin > code.asm
```

### Confirming Self-Contained Program

Count the `syscall` instructions:

```bash
grep -c syscall code.asm
```

The syscall numbers are only: `ioctl` (0x10, for terminal raw mode), `read` (0), `write` (1), `nanosleep` (0x23), `exit` (0x3c). **No `open`, `socket`, or `execve`** — this is a self-contained terminal game.

### Decrypting the Map

The map and strings are encrypted with XOR. The disassembly reveals the decryption formula:

```python
# Map decryption key
key = (11 * x + 29 * y + 55) & 0xff

# Rolling XOR for strings
# key starts at 0x5a, increments by 0x6d per byte
```

Decrypting the map yields a **Sokoban** puzzle:

- Player: `@`
- Walls: `#` (rendered as background color, not visible glyphs)
- Crates: `a`, `b`, `c`, `d` (corresponding to A, B, C, D)
- Target tiles: `B C D | F G H I J` (three tiles, a wall, five tiles)
- Controls: `wasd` to move, `u/z` to undo, `r` to reset, `q` to quit
- **Win condition**: Push four crates onto lettered tiles, with final positions satisfying `x(A) < x(B) < x(C) < x(D)`


## Phase 6: Solving the Sokoban Puzzle

Since manually pushing crates is prone to deadlocks, write a BFS solver. The key optimization is: **search over "crate push states" rather than individual player movement steps**, because the player's reachable region can be computed from crate positions.

Solver logic overview:

```python
# State = (crate positions, player reachable region normalized to smallest cell)
# Goal: all crates on target tiles, and x(A) < x(B) < x(C) < x(D)

# BFS over push states
while queue:
    state = queue.popleft()
    area = reachable(player, crates)
    for each crate:
        if player can reach push-from cell and destination is free floor:
            push crate -> new_state
            if new_state not seen:
                parent[new_state] = state
                queue.append(new_state)
```

The solver explores approximately **357,182** push states and finds the winning arrangement:

| Crate | Final Position |
|---|---|
| A | (36, 6) |
| B | (38, 6) |
| C | (41, 6) |
| D | (42, 6) |


## Phase 7: Reading the Final Code

The target row initially is:

```text
B C D | F G H I J
```

The wall `|` represents the hyphen. When crates occupy target tiles, **the tile displays the crate's letter instead of its original letter**.

Final arrangement:

- Position 36 (originally B): occupied by **A**
- Position 38 (originally C): occupied by **B**
- Position 41 (originally D): occupied by **C**
- Position 42 (originally F): occupied by **D**

Therefore, the row becomes:

```text
B C A | B G H C D
```

The wall is the hyphen, yielding the final answer:

```text
BCA-BGHCD
```


## Summary of Key Techniques

| Phase | Technique | Key Point |
|---|---|---|
| Container analysis | MP4 box traversal | Anomalous `free` box after `mdat` |
| Payload extraction | Hex decoding | 128 hex chars = 64-byte ELF64 header |
| File reconstruction | Header overwrite | Polyglot file (MP4 + ELF) |
| Static analysis | Virtual address to file offset | Entry point located at end of file |
| Map decryption | XOR formula | `(11*x + 29*y + 55) & 0xff` |
| Puzzle solving | BFS over push states | State space ~357k |
| Answer reading | Tile replacement rule | Crate letter replaces target letter |
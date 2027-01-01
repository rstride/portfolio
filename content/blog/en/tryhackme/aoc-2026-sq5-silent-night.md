---
id: "THM-AOC26-SQ05"
title: "TryHackMe Advent of Cyber 2026 SQ5: Silent Night"
excerpt: "A forensic analysis of a memory image and network capture, linking suspicious module loading to weak session protection and exposed secrets."
date: "2027-01-01"
updated: "2027-01-01"
tags: ["WRITEUP", "TRYHACKME", "ADVENT-OF-CYBER-2026", "SIDE-QUEST", "WINDOWS", "FORENSICS", "HARD"]
category: "WRITEUP"
platform: "TRYHACKME"
target_os: "WINDOWS"
difficulty: "HARD"
icon: "ShieldAlert"
author: "0x7CC"
published: true
---

#**Side Quest 5: Silent Night** is a **Hard** digital forensics challenge worth **120 points**, focusing on Windows memory forensics, DLL sideloading, Ghidra reverse engineering, weak RSA/TLS, and RC4 decryption. The challenge provides two artifacts: a **5.5 GB memory image** (`memory.mem`) and a **17 MB packet capture** (`capture.pcapng`).

### Flag

The complete flag is:

```text
THM{Th3_N1ght_H@s_G0n3_S1l3nt_Th1s_TiMe_Ar0unD}
```

This flag is verified by the collected answer repository and the Medium flag reference. The first half, `THM{Th3_N1ght_H@s_G0n3_`, is the **23-byte depot token** reconstructed from memory, while the second half is recovered by using that token as the RC4 key to decrypt the server's sealed manifest.

### Solve Path Overview

The challenge is split into two evidence layers that must be combined:

| Stage | Tool | Key Finding |
|---|---|---|
| Memory triage | Volatility 3 | Suspicious `DepotView.exe` (PID 8844) |
| DLL analysis | Volatility 3 + Ghidra | Sideloaded `VERSION.dll` with hooked `VerQueryValueW` |
| Token reconstruction | Python | XOR of 23-byte table with `DEPOT_SESSION` |
| Network triage | TShark / Wireshark | TLS connection to `silent-night.thm` |
| Weak RSA | Python + Wireshark | 1024-bit key, Fermat factorisation in 0 steps |
| RC4 decryption | Python | Depot token decrypts the sealed manifest |

---

### Phase 1: Memory Triage — Find the Rogue Process

Use Volatility 3 to generate the process list, command lines, and network connections:

```powershell
python vol.py -f memory.mem windows.pslist
python vol.py -f memory.mem windows.cmdline
python vol.py -f memory.mem windows.netscan
```

Filtering the command line output for paths outside standard system locations reveals the odd process:

```text
PID: 8844
PPID: 2720 (explorer.exe)
Name: DepotView.exe
Path: C:\Users\clara.frost\AppData\Local\CypherCreek\DepotView\DepotView.exe
```

`DepotView.exe` runs from a **user-writable AppData folder**, launched directly by `explorer.exe` — meaning Clara double-clicked it herself. This is not a system process.

Strings from the executable reveal a hardcoded server hostname: `Depot server: silent-night.thm`, which becomes the lead for the network investigation.

---

### Phase 2: DLL Sideloading Analysis

A process name alone does not prove malice. Inspect the loaded modules for PID 8844:

```powershell
python vol.py -f memory.mem windows.dlllist --pid 8844
```

Two `version.dll` / `VERSION.dll` entries appear in the same process:

| Module | Path |
|---|---|
| `VERSION.dll` | `C:\Users\clara.frost\AppData\Local\CypherCreek\DepotView\VERSION.dll` |
| `version.dll` | `C:\Windows\system32\version.dll` |

A legitimate `version.dll` belongs in `System32`, not inside an application's own folder. This is a textbook **DLL search-order hijacking (sideloading)** attack.

Dump both images from memory for reverse engineering:

```powershell
python vol.py -f memory.mem -o out windows.dlllist --pid 8844 --dump
```

The dumped `suspicious_version.dll` should be **28,672 bytes** with SHA-256 `8e4abf2b4b5d4a7ac614d6c30de060678324a4ca7621f92e143232a4a7009859`. A second 24,576-byte file with the same name may exist — do not substitute it.

---

### Phase 3: Reverse Engineering — Reconstruct the Depot Token

The rogue `VERSION.dll` is tiny and exports only three functions: `GetFileVersionInfoSizeW`, `GetFileVersionInfoW`, and `VerQueryValueW`. Two are plain pass-throughs to the real system DLL. The third, **`VerQueryValueW`**, carries the payload.

Reconstructed logic from Ghidra:

```c
if (lstrcmpiW(lpSubBlock, L"\\StringFileInfo\\040904b0\\DepotToken") != 0)
    return real_VerQueryValueW(pBlock, lpSubBlock, lplpBuffer, puLen);

char env[64];
int n = GetEnvironmentVariableA("DEPOT_SESSION", env, 64);
if (n < 1 || n > 63) return FALSE;

for (int i = 0; i < 23; i++)
    g_token[i] = env[i % n] ^ TABLE[i];   // 23-byte TABLE in .rdata

g_token[23] = 0;
*lplpBuffer = g_token;
*puLen = 23;
return TRUE;
```

The DLL reads the environment variable **`DEPOT_SESSION`** and XORs a 23-byte static table with it, repeating the key. The resulting 23-byte value is the **"depot token"** — which is the **first half of the flag**.

### Extracting the Environment Variable

The `DEPOT_SESSION` value survives in the process environment block (PEB):

```powershell
python vol.py -f memory.mem windows.envars --pid 8844 | Select-String "DEPOT_SESSION"
```

Output:

```text
DEPOT_SESSION = CC7F-4E2A-91D3
```

### Extracting the XOR Table

The 23-byte table sits in `.rdata` at offset **`0x20B0`**. The blob is:

```text
17 0b 7a 3d 79 5c 76 6d 0f 1c 5e 59 30 6c 0b 03 44 19 6a 04 2b 01 1e
```

### Rebuilding the Token

```python
blob = bytes.fromhex("170b7a3d795c766d0f1c5e59306c0b0344196a042b011e")
key  = b"CC7F-4E2A-91D3"
token = bytes(b ^ key[i % len(key)] for i, b in enumerate(blob))
print(token)
# b'THM{Th3_N1ght_H@s_G0n3_'
```

This produces exactly **23 bytes**: `THM{Th3_N1ght_H@s_G0n3_` — the first half of the flag.

---

### Phase 4: Network Forensics — Find the Server

Search the packet capture for the hostname discovered in `DepotView.exe` strings:

```bash
tshark -r capture.pcapng -Y "frame contains 73:69:6c:65:6e:74"
```

The relevant TLS handshake frames are:

| Frame | Direction | Content |
|---|---|---|
| 14238 | 10.0.0.15 → 192.168.1.141 | Client Hello, SNI `silent-night.thm` |
| 14240 | 192.168.1.141 → 10.0.0.15 | Server Hello, Certificate, Server Hello Done |
| 14241 | 10.0.0.15 → 192.168.1.141 | Client Key Exchange |
| 14243–14244 | both ways | Encrypted application data |

Two weaknesses are immediately visible:

1. The cipher suite is **`TLS_RSA_WITH_AES_128_GCM_SHA256`** (0x009c) with **no Server Key Exchange** message. This uses plain RSA key exchange, so whoever possesses the server's private key can decrypt the session.
2. The self-signed certificate ("Cypher Creek Supply Depot") uses only a **1024-bit RSA key**.

---

### Phase 5: Break the Weak RSA Key

Extract the certificate's RSA modulus (`n`) and public exponent (`e = 65537`). The modulus is 1024 bits. Because the two prime factors are **extremely close together**, Fermat factorisation succeeds on the **very first candidate**:

```python
import math

a = math.isqrt(n) + 1
s = math.isqrt(a*a - n)      # a*a - n is a perfect square immediately
p, q = a - s, a + s
assert p * q == n

d = pow(65537, -1, (p-1)*(q-1))
```

With `p`, `q`, and `d` recovered, reconstruct the RSA private key in PEM format using Python's `cryptography` library.

---

### Phase 6: Decrypt the TLS Session

Load the recovered private key into Wireshark under **Edit → Preferences → Protocols → TLS → RSA keys list**, using the server IP (`192.168.1.141`), port `443`, and protocol `http`.

Alternatively, for newer TShark versions, generate a key log file from the Client Key Exchange and decrypt via `tls.keylog_file`.

After decryption, the HTTP traffic reveals a request for `GET /manifest/latest` and a JSON response:

```json
{
  "depot": "Cypher Creek Supply Depot",
  "manifest": "2.3",
  "cipher": "rc4",
  "key": "depot token",
  "encoding": "hex",
  "sealed": "dc1d91063867819b6ed4940a6eba2dede7b7a87c35058190"
}
```

The manifest explicitly states that the **RC4 key is the "depot token"** — the token reconstructed in Phase 3.

---

### Phase 7: RC4 Decryption — Recover the Second Half

Use the 23-byte depot token as the RC4 key to decrypt the `sealed` hexadecimal value.

The RC4 implementation is standard:

```python
def rc4(key, data):
    S = list(range(256))
    j = 0
    for i in range(256):
        j = (j + S[i] + key[i % len(key)]) % 256
        S[i], S[j] = S[j], S[i]

    out = bytearray()
    i = j = 0
    for byte in data:
        i = (i + 1) % 256
        j = (j + S[i]) % 256
        S[i], S[j] = S[j], S[i]
        out.append(byte ^ S[(S[i] + S[j]) % 256])
    return bytes(out)
```

Decrypting the `sealed` value with the depot token yields the **second half of the flag**. Combining it with the token from Phase 3 produces the complete flag:

```text
THM{Th3_N1ght_H@s_G0n3_S1l3nt_Th1s_TiMe_Ar0unD}
```

---

### Summary of Key Techniques

| Phase | Technique | Critical Detail |
|---|---|---|
| Memory triage | Volatility 3 `pslist` / `cmdline` | `DepotView.exe` (PID 8844) in AppData |
| DLL analysis | `dlllist` + memory dump | Sideloaded `VERSION.dll` alongside genuine System32 version |
| Reverse engineering | Ghidra | Hooked `VerQueryValueW` → XOR table with `DEPOT_SESSION` |
| Token rebuild | Python | 23-byte table at offset `0x20B0` XOR repeating env value |
| Network triage | TShark / Wireshark | SNI `silent-night.thm` → 192.168.1.141 |
| RSA attack | Fermat factorisation | 1024-bit key, primes almost equal → 0 iterations |
| TLS decryption | Wireshark RSA key list / keylog | Cipher suite `TLS_RSA_WITH_AES_128_GCM_SHA256` |
| Final layer | RC4 with depot token | Sealed manifest decrypted to yield second half |

### Defensive Takeaways

1. **DLL sideloading**: Applications should load DLLs from trusted, absolute paths. User-writable directories must never be in the DLL search order for privileged or sensitive processes.
2. **Environment variable exposure**: Sensitive material in process environment blocks can be extracted from memory dumps. Avoid storing keys or tokens in environment variables when a more secure store is available.
3. **Weak RSA keys**: 1024-bit RSA is deprecated. More critically, primes that are too close together are trivially factorable via Fermat's method. Cryptographic keys must be generated with sufficient entropy and separation.
4. **No forward secrecy**: `TLS_RSA_WITH_AES_128_GCM_SHA256` does not provide forward secrecy. If the private key is compromised, all recorded sessions can be decrypted retroactively. Modern deployments should prefer ECDHE-based cipher suites.
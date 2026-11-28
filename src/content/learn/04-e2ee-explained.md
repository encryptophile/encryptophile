---
title: "End-to-End Encryption, Explained"
description: "What E2EE actually guarantees, what it deliberately doesn't, and how to tell when a product's 'encryption' isn't it."
order: 4
draft: true
---

"E2EE" is the gold-standard marketing term in privacy tech — which means it's also the most abused. Products claim it while routing keys through their servers, or claim it while their client parses every message before encrypting it. Understanding the one diagram that defines E2EE immunizes you against all of them.

## The one diagram

Without E2EE, every message passes through the provider in a readable state at some point. Maybe encrypted *in transit* (TLS), maybe encrypted *at rest* on their disks — but the provider (or anyone who compromises the provider) sees plaintext, because the *provider holds the keys*.

With E2EE, the encryption happens **on your device, with keys that never leave you and your recipient**. The server relays ciphertext. It can't read your messages not because it promises not to, but because it *mathematically can't* — it never receives the key.

```
no E2EE:   [you] ──plaintext──> [SERVER reads/stores] ──plaintext──> [recipient]
   E2EE:   [you] ──ciphertext──> [SERVER relays blindly] ──ciphertext──> [recipient]
                     ↑ key lives only on the endpoints. Server has none.
```

That's the whole idea. Everything else is implementation detail — but the details decide whether the claim is true.

## Why the server relaying ciphertext can't read it

The [asymmetric crypto article](/learn/02-symmetric-vs-asymmetric/) covers the machinery: your device fetches the recipient's *public* key, generates a fresh symmetric session key, encrypts the message, and sends the ciphertext along. Only the recipient's private key — generated on their device, never uploaded — can unlock it. The relay sees blobs.

This is why E2EE programs *client apps* matter more than servers: the client is where keys are generated and crypto is performed. An open-source, reproducible client means experts can verify no sneaky key-copying happens — which is precisely why Signal's clients and protocol are open, and why "we have E2EE, trust us" from a closed client deserves skepticism.

## What E2EE guarantees — and what it doesn't

Honest scope-setting, because overselling leads to misplaced trust:

**Guaranteed:**
- The provider cannot read message contents, even under subpoena or breach
- Intermediaries on the network path can't read contents
- Message *integrity*: tampering is detectable

**Deliberately not guaranteed:**
- **Metadata.** Who you talk to, when, how often, from where — E2EE typically doesn't hide this, and metadata is surveillance gold ("you don't need the content when you have the pattern")
- **Endpoint compromise.** If your device has spyware, it sees plaintext *before* encryption ever runs. E2EE protects the pipe, not the endpoints.
- **Who you're actually talking to.** Key verification (safety numbers, QR scans) is a separate, manual step — without it, a malicious server could substitute keys and silently MITM you.

That last one deserves emphasis: the weakest link in most E2EE products isn't the math, it's that almost nobody verifies their contacts' keys. If you use Signal, scan one friend's safety number once. That's the difference between "probably private" and "provably private."

## Red flags for fake E2EE

- Keys "recoverable" via your password reset → the server derives/holds them → not E2EE (WhatsApp and Signal back up *without* E2EE by default in some flows; iCloud Keychain escrows recovery keys — know the difference)
- Closed-source clients with "proprietary encryption" → unauditable, historically a euphemism
- "Military-grade encryption" as a headline → marketing-speak; every serious product uses public, standardized primitives (AES, ChaCha20, Curve25519). Secrecy of the *algorithm* is a known anti-pattern (security by obscurity), not a feature
- E2EE that disables when you use the web version → key handling differs per client; ask why

## The one-line version

E2EE means **keys live only on the endpoints**, so the server relays ciphertext it mathematically cannot read. Verify contacts' keys, respect the metadata caveat, and distrust any product whose client can't prove where keys live.

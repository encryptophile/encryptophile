---
title: "End-to-End Encryption, Explained"
description: "What E2EE actually guarantees, what it deliberately doesn't, and how to tell when a product's 'encryption' isn't it."
order: 4
draft: false
---

"E2EE" is the gold-standard marketing term in privacy tech — which means it's also the most abused. Products claim it while routing keys through their servers, or claim it while their client parses every message before encrypting it. Understanding the one diagram that defines E2EE immunizes you against all of them.

## The one diagram

Without E2EE, every message passes through the provider in a readable state at some point. Maybe encrypted *in transit* (TLS), maybe encrypted *at rest* on their disks — but the provider (or anyone who compromises the provider) sees plaintext, because the *provider holds the keys*.

With E2EE, the encryption happens **on your device, with keys that never leave you and your recipient**. The server relays ciphertext. It can't read your messages not because it promises not to, but because it *mathematically can't* — it never receives the key.

<div class="flow">
<span class="f-hi">no E2EE:</span>   [you] ──<span class="f-ac">plaintext</span>──▶ [SERVER reads/stores] ──<span class="f-ac">plaintext</span>──▶ [recipient]

<span class="f-hi">   E2EE:</span>   [you] ──ciphertext──▶ [SERVER relays blindly] ──ciphertext──▶ [recipient]
                    ↑ key lives only on the endpoints. Server has none.
</div>

That's the whole idea. Everything else is implementation detail — but the details decide whether the claim is true.

## Why the server relaying ciphertext can't read it

The [asymmetric crypto article](/learn/02-symmetric-vs-asymmetric/) covers the machinery: your device fetches the recipient's *public* key, generates a fresh symmetric session key, encrypts the message, and sends the ciphertext along. Only the recipient's private key — generated on their device, never uploaded — can unlock it. The relay sees blobs.

This is why E2EE programs *client apps* matter more than servers: the client is where keys are generated and crypto is performed. An open-source, reproducible client means experts can verify no sneaky key-copying happens — which is precisely why Signal's clients and protocol are open, and why "we have E2EE, trust us" from a closed client deserves skepticism.

## What E2EE guarantees — and what it doesn't

Honest scope-setting, because overselling leads to misplaced trust:

<div class="figure">
<div class="fig-tag">Fig. 1 — the guarantee ledger</div>

| Guaranteed (mathematically) | Not guaranteed (by design or by gap) |
|---|---|
| Provider cannot read contents — even under subpoena or breach | **Metadata**: who, when, how often, from where — surveillance gold |
| Network intermediaries see only ciphertext | **Endpoint compromise**: spyware reads plaintext *before* encryption |
| Tampering with messages is detectable | **Identity**: without manual key verification, a malicious server can MITM you |

</div>

That last row deserves emphasis: the weakest link in most E2EE products isn't the math, it's that almost nobody verifies their contacts' keys. If you use Signal, scan one friend's safety number once. That's the difference between "probably private" and "provably private."

## Red flags for fake E2EE

<div class="callout warn">
<p class="co-title">Claim → what it actually means</p>
<strong>"Keys recoverable via password reset"</strong> → the server derives or holds them → not E2EE. Know which of your "encrypted" backups escrow keys server-side.<br>
<strong>"Proprietary encryption" + closed clients</strong> → unauditable; historically a euphemism for broken or nonexistent crypto.<br>
<strong>"Military-grade encryption" as a headline</strong> → marketing-speak. Serious products use public, standardized primitives (AES, ChaCha20, Curve25519) — secrecy of the *algorithm* is a known anti-pattern, not a feature.<br>
<strong>E2EE that vanishes in the web client</strong> → key handling differs per client; ask why, and whether the app is where trust actually lives.
</div>

## The one-line version

<div class="callout summary">
<p class="co-title">TL;DR</p>
E2EE means <strong>keys live only on the endpoints</strong>, so the server relays ciphertext it mathematically cannot read. Verify contacts' keys, respect the metadata caveat, and distrust any product whose client can't prove where keys live.
</div>

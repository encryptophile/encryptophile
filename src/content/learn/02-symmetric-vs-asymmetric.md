---
title: "Symmetric vs. Asymmetric — Why We Need Both"
description: "Shared keys are fast but create a delivery problem. Key pairs solve delivery, slowly. Modern encryption uses both at once."
order: 2
draft: true
---

Strip away the jargon and there are exactly two ways to arrange keys for encryption. Understanding both — and why nearly everything you use daily combines them — explains most of how modern secure communication actually works.

## Symmetric: one key, both directions

Symmetric encryption uses a **single shared key** to lock and unlock. AES-GCM and ChaCha20-Poly1305 are the current champions: fast, hardware-accelerated, and heavily analyzed. Your disk encryption, your VPN tunnel, your encrypted ZIP — all symmetric under the hood.

The strengths are obvious: speed (symmetric is hundreds of times faster than the alternative) and simplicity (one key to manage).

The weakness is a paradox called the **key distribution problem**. To send encrypted data to someone, they need the key. But if you have a secure channel to send the key... why not just send the data over it? Symmetric encryption assumes you already solved the exact problem you bought it to solve.

For a long time, organizations literally couriered key books — printed pads of keys — around the world. The atomic bomb's encrypted traffic used that model. It doesn't scale to talking with a stranger online.

## Asymmetric: two keys, split roles

Asymmetric (public-key) cryptography breaks the paradox with a key *pair*. What one key locks, only its partner unlocks. Publish the public half; guard the private half in your device.

- Anyone can encrypt a message to you with your public key. Only you can read it.
- You can "encrypt" with your *private* key, producing a **signature** anyone can verify with your public key — proof the message came from a holder of that private key and hasn't been altered.

The trade: asymmetric is math-heavy and slow. RSA and elliptic-curve operations are fine for a handshake, useless for streaming video.

## Hybrid: how TLS actually uses both

Every HTTPS connection you open today runs the hybrid pattern:

1. Your browser fetches the server's public key (via its certificate).
2. The parties use asymmetric math to agree on a fresh, random **session key** — typically with Diffie-Hellman, which has a bonus property: an eavesdropper watching the entire exchange still can't compute the agreed key.
3. The actual traffic is then encrypted with fast symmetric crypto under that session key, thrown away after.

Asymmetric solves *key delivery* in one handshake; symmetric does the heavy lifting afterward. Signal, SSH, WireGuard, TLS — all variations on this dance.

## Signatures deserve their own spotlight

The same key pairs also give us **digital signatures**, which is how software updates, TLS certificates, and passkey authentication prove origin. A signature isn't encryption — it's a hash of the content encrypted with a private key, verifiable by anyone. Modify one byte of a signed document and the signature check fails.

## The one-line version

**Symmetric** = one shared key, fast, but you need a secure way to deliver the key. **Asymmetric** = public/private pair, solves delivery and enables signatures, but slow. Real systems handshake with the second and transmit with the first.

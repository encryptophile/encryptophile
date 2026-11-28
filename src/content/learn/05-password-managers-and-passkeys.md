---
title: "Password Managers & Passkeys — The Same Problem, Two Generations"
description: "Why reusing one decent password everywhere is worse than one terrible password, and how passkeys retire the whole concept of a shared secret."
order: 5
draft: false
---

Human memory can't hold 100+ unique, strong passwords. That's not a personal failing — it's arithmetic. Password managers and passkeys are the two serious answers, and they attack the problem from opposite directions.

## Why reuse is the actual killer

The realistic threat to your accounts isn't someone brute-forcing your password — it's [a breach](https://haveibeenpwned.com) handing attackers a password you used somewhere else. Billions of credential pairs circulate from breached sites, and attackers "credential stuff" them into email providers, banks, and password reset flows automatically.

Reuse turns *someone else's* bad security into *your* total compromise. The fix is uniqueness, and uniqueness at scale requires a system you don't have to remember.

## Password managers: outsource memory, not trust

A password manager does two things:

1. **Generates** a unique, long, random password for every account (the generator on this site is a toy version of what they do internally)
2. **Stores** them in one vault, unlocked by your single master passphrase — the only one you actually memorize

The security model rests on that master password being strong *and* on the vault using proper [key derivation](/learn/03-what-makes-a-password-strong/): a good manager (Bitwarden, KeePassXC, Proton Pass, 1Password) stretches your passphrase with millions of hash iterations so an offline attack on a stolen vault is expensive even if the passphrase is merely decent. Some add a second secret file (1Password's Secret Key) so a stolen vault file is useless without a second factor you've never typed anywhere.

Two honest caveats:

- **You're moving trust, not eliminating it.** Cloud-synced managers hold an encrypted blob, but you're trusting their client code — pick open-source, audited clients.
- **The master passphrase is your keystone.** Six-plus random words from the [diceware generator](/tools/password-generator/) beat any memorable phrase.

## Passkeys: retire the shared secret entirely

Passwords have a structural flaw: the server has to *store* something derived from your secret to verify it. Breach that store, attack it offline, done. Passkeys (the FIDO2/WebAuthn standard) eliminate the shared secret.

When you create a passkey, your device generates a fresh key pair, keeps the private key locally, registers the public key with the site. Logging in is a **challenge-response signature**:

<div class="flow">
 registration:   device ──<span class="f-hi">public key</span>──▶ site's database      (secret stays on device)

 login:          site ──<span class="f-hi">random challenge</span>──▶ device ──<span class="f-ac">signature</span>──▶ site verifies

 what a breach yields:   public keys + signatures  =  <span class="f-hi">nothing usable</span>
</div>

Nothing secret ever crosses the wire, and nothing secret sits in the site's database. A breach yields public keys — useful to no one.

<div class="figure">
<div class="fig-tag">Fig. 1 — password vs. passkey, dimension by dimension</div>

| Dimension | Password | Passkey |
|---|---|---|
| Server stores | A password hash (attackable offline) | Public key (useless to an attacker) |
| Phishing | Trick the user into typing it | Signature bound to real domain — `paypa1.com` can't ask for a `paypal.com` signature |
| Replay | Steal it once, use it forever | Each login is a fresh signature over fresh data |
| Offline cracking | Whole database is a target | No hash to crack, ever |
| Human factor | Must be strong *and* memorable | Doesn't need to be remembered at all |

</div>

None of these dimensions are things a password can match. The passkey isn't "a better password" — it's a different shape of credential that happens to be immune to every attack vector a password is vulnerable to.

The current costs: ecosystem lock-in questions (Apple/Google/1Password vaults sync passkeys, but cross-ecosystem portability has been awkward, with passkey export standards still maturing), device loss (recovery flows vary in quality — set up a second device or a printed backup where supported), and site support still growing.

## So which do you use?

Both, for now — and passkeys increasingly where offered:

1. **Today:** a password manager everywhere, MFA on the accounts that gate everything else (primary email, password manager, banking, registrar), SMS as last resort only
2. **Where a site offers passkeys:** enroll. Your password becomes the fallback, not the front door
3. **Hardware keys** (YubiKey et al.) for the highest-value accounts — the same challenge-response idea in a physical token you can't phish remotely

The trajectory is clear: the industry spent forty years patching the shared-secret model and is finally replacing it. Managers are the bridge; passkeys are the destination.

## The one-line version

<div class="callout summary">
<p class="co-title">TL;DR</p>
A <strong>password manager</strong> buys you uniqueness now — one strong master passphrase, one strong generated secret per site, MFA at the gates. A <strong>passkey</strong> removes the shared secret entirely: nothing to guess, nothing to steal from the server, nothing to phish. Use both.
</div>

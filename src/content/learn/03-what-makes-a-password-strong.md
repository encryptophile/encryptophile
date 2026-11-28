---
title: "What Makes a Password Strong"
description: "Length lies less than complexity rules. Entropy, dictionaries, and why six random words beat a mangled quote."
order: 3
draft: false
---

Every "password rejected: must contain a symbol" prompt you've ever cursed was built on 2003-era advice that its own author has since apologized for. Here's the actual math of password strength — and why it's simpler than the rules pretend.

## Entropy: the only number that matters

Password strength is measured in **entropy** — bits of genuine unpredictability. The formula is boring: log₂(the number of possibilities). What matters is what feeds it:

- **Character mode:** a random 20-character password from a 95-symbol pool carries roughly 131 bits. Each character you add multiplies the attacker's work.
- **Word mode (diceware):** each word from a 7,776-word list contributes log₂(7776) ≈ **12.9 bits**. Six words ≈ 77 bits; eight words ≈ 103 bits.

Notice what's *not* in the formula: which characters you used, how many capitals, whether there's an exclamation mark. Those rules affect entropy only insofar as they make the password *less predictable to an attacker who knows your habits* — which brings us to the trap.

## The human-pattern trap

Attackers don't brute-force blindly. They run **dictionary attacks** powered by rules built from billions of leaked passwords: capitalize the first letter, swap a→@, i→1, append "2018"–"2030", add "!!" at the end. `Tr0mb0ne!!` isn't random complexity — it's "trombone" through the most common substitutions, and it falls in seconds.

<div class="callout warn">
<p class="co-title">The substitution illusion</p>
<code>Tr0mb0ne!!</code> <em>looks</em> like it satisfies every rule — mixed case, digits, symbols, ten characters. But every transformation applied to it comes from a playbook every cracking tool ships with, in the order crackers try them. Estimated real entropy: under 20 bits. Attackers don't see "complicated"; they see "dictionary word + mangling rules 1-7."
</div>

<div class="figure">
<div class="fig-tag">Fig. 1 — the same password through a cracker's eyes</div>

| Layer the attacker peels | What's left after peeling | Cumulative guesses (order of magnitude) |
|---|---|---|
| Raw word "trombone" | dictionary hit | ~thousands |
| + case rules (T at front) | dictionary hit + rule | ~tens of thousands |
| + leet swaps (o→0) | dictionary hit + rule | ~tens of thousands |
| + trailing "!!" | dictionary hit + rule | ~tens of thousands |
| Whole mangled string | **single known pattern** | cracked in seconds on commodity GPU |

</div>

This is exactly what the [strength analyzer](/tools/strength-analyzer/) detects: pattern-aware scoring that recognizes dictionary words, sequences (`abcd`), repeats (`aaaa`), dates, and keyboard walks (`qwertyui`).

## Why length wins

The single most leveraged thing you can do is add *uncorrelated* material:

<div class="figure">
<div class="fig-tag">Fig. 1 — entropy in bits, by construction</div>

<div class="ebars">
  <div class="ebar-row"><span class="ebar-label">P@ssw0rd123 (human-mangled)</span><div class="ebar-track"><div class="ebar-fill" style="width: 5%;"></div></div><span class="ebar-val">~7 bits</span></div>
  <div class="ebar-row"><span class="ebar-label">8 chars random (95-pool)</span><div class="ebar-track"><div class="ebar-fill" style="width: 41%;"></div></div><span class="ebar-val">52 bits</span></div>
  <div class="ebar-row"><span class="ebar-label">4 diceware words</span><div class="ebar-track"><div class="ebar-fill" style="width: 40%;"></div></div><span class="ebar-val">52 bits</span></div>
  <div class="ebar-row"><span class="ebar-label">12 chars random</span><div class="ebar-track"><div class="ebar-fill" style="width: 61%;"></div></div><span class="ebar-val">79 bits</span></div>
  <div class="ebar-row"><span class="ebar-label">6 diceware words</span><div class="ebar-track"><div class="ebar-fill" style="width: 60%;"></div></div><span class="ebar-val">77 bits</span></div>
  <div class="ebar-row"><span class="ebar-label">16 chars random</span><div class="ebar-track"><div class="ebar-fill" style="width: 82%;"></div></div><span class="ebar-val">105 bits</span></div>
  <div class="ebar-row"><span class="ebar-label">8 diceware words</span><div class="ebar-track"><div class="ebar-fill" style="width: 80%;"></div></div><span class="ebar-val">103 bits</span></div>
  <div class="ebar-row"><span class="ebar-label">20 chars random</span><div class="ebar-track"><div class="ebar-fill" style="width: 100%;"></div></div><span class="ebar-val">131 bits</span></div>
  <div class="ebar-row"><span class="ebar-label">128-bit AES key (reference)</span><div class="ebar-track"><div class="ebar-fill" style="width: 100%;"></div></div><span class="ebar-val">128 bits</span></div>
  <div class="eb-caption">Bar scale: 0–128 bits. A human-mangled common word collapses to single-digit entropy regardless of how it looks; two very different constructions can land on the same strength.</div>
</div>
</div>

Notice the crossing in the chart: **six random words ≈ twelve random characters** (77 vs 79 bits), yet the words are dramatically easier to remember and type. That's the diceware argument in one picture — rememberability and entropy are not enemies.

Meanwhile the cost to you is trivial: typing a longer password twice a day. This asymmetry — enormous cost to the attacker, negligible to you — is the whole game. It's also why NIST's current guidance dropped the complexity-character soup in favor of length minimums and checking against known-breached lists.

## The diceware case

[Diceware](/tools/password-generator/) is the honest answer to "how do humans hold strong passwords": roll physical dice (or here, your browser's CSPRNG) to pick words you memorize, with entropy you can *calculate* rather than hope for. Six words ≈ 77 bits — beyond any realistic offline attack — and a story-like string your brain actually retains. The full EFF large wordlist with its frequencies was compiled for exactly this purpose.

For accounts that matter most — your password manager's vault, your primary email, your domain registrar — diceware at 6–8 words is the sweet spot. For everything else: let a password manager generate 20+ random characters and never think about it.

## Where passwords actually leak from

In practice, the realistic risks to your passwords aren't brute force — they're breaches, phishing, and reuse. That's why the winning strategy is:

<div class="figure">
<div class="fig-tag">The four-step priority list</div>

| Priority | Move | Why it goes first |
|---|---|---|
| 1 | **Long + random** at gatekeepers (diceware or manager-generated) | The master doors: email, vault, registrar, banking |
| 2 | **Unique per site** | Reuse converts one breach into universal compromise — check [haveibeenpwned.com](https://haveibeenpwned.com) |
| 3 | **MFA everywhere offered** — passkeys/hardware keys over SMS | Neutralizes stolen passwords entirely; see [managers & passkeys](/learn/05-password-managers-and-passkeys/) |
| 4 | **Stop inventing mnemonics** | A pattern you can remember is a pattern someone can guess |

</div>

<div class="callout summary">
<p class="co-title">TL;DR</p>
<strong>Entropy beats appearance.</strong> Length of genuinely random material, uniqueness per account, and MFA everywhere — in that order of importance — and you're ahead of 99% of the internet.
</div>

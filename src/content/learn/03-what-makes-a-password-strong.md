---
title: "What Makes a Password Strong"
description: "Length lies less than complexity rules. Entropy, dictionaries, and why six random words beat a mangled quote."
order: 3
draft: true
---

Every "password rejected: must contain a symbol" prompt you've ever cursed was built on 2003-era advice that its own author has since apologized for. Here's the actual math of password strength — and why it's simpler than the rules pretend.

## Entropy: the only number that matters

Password strength is measured in **entropy** — bits of genuine unpredictability. The formula is boring: log₂(the number of possibilities). What matters is what feeds it:

- **Character mode:** a random 20-character password from a 95-symbol pool carries roughly 131 bits. Each character you add multiplies the attacker's work.
- **Word mode (diceware):** each word from a 7,776-word list contributes log₂(7776) ≈ **12.9 bits**. Six words ≈ 77 bits; eight words ≈ 103 bits.

Notice what's *not* in the formula: which characters you used, how many capitals, whether there's an exclamation mark. Those rules affect entropy only insofar as they make the password *less predictable to an attacker who knows your habits* — which brings us to the trap.

## The human-pattern trap

Attackers don't brute-force blindly. They run **dictionary attacks** powered by rules built from billions of leaked passwords: capitalize the first letter, swap a→@, i→1, append "2018"–"2030", add "!!" at the end. `Tr0mb0ne!!` isn't random complexity — it's "trombone" through the most common substitutions, and it falls in seconds.

The uncomfortable implication: a password that *looks* complicated can be weak, and a password that looks mundane — a string of truly random words like `correct horse battery staple` — can be strong. Complexity rules measure effort, not entropy. Effort isn't what attackers face.

This is exactly what the [strength analyzer](/tools/strength-analyzer/) detects: pattern-aware scoring that recognizes dictionary words, sequences (`abcd`), repeats (`aaaa`), dates, and keyboard walks (`qwertyui`).

## Why length wins

The single most leveraged thing you can do is add *uncorrelated* material:

- Going from 8 to 12 random characters multiplies guesses by ~95⁴ ≈ 80 million.
- Going from 4 to 6 diceware words multiplies guesses by 7776² ≈ 60 million.

Meanwhile the cost to you is trivial: typing a longer password twice a day. This asymmetry — enormous cost to the attacker, negligible to you — is the whole game. It's also why NIST's current guidance dropped the complexity-character soup in favor of length minimums and checking against known-breached lists.

## The diceware case

[Diceware](/tools/password-generator/) is the honest answer to "how do humans hold strong passwords": roll physical dice (or here, your browser's CSPRNG) to pick words you memorize, with entropy you can *calculate* rather than hope for. Six words ≈ 77 bits — beyond any realistic offline attack — and a story-like string your brain actually retains. The full EFF large wordlist with its frequencies was compiled for exactly this purpose.

For accounts that matter most — your password manager's vault, your primary email, your domain registrar — diceware at 6–8 words is the sweet spot. For everything else: let a password manager generate 20+ random characters and never think about it.

## Where passwords actually leak from

In practice, the realistic risks to your passwords aren't brute force — they're breaches, phishing, and reuse. That's why the winning strategy is:

1. **Long and random** at the gatekeeper accounts (diceware works, or full-manager randoms)
2. **Unique per site** — reuse converts one breach into universal compromise (check [haveibeenpwned.com](https://haveibeenpwned.com) for your exposure)
3. **Turn on MFA** wherever it's offered — and prefer passkeys or hardware keys over SMS, which is covered [here](/learn/05-password-managers-and-passkeys/)
4. **Stop inventing mnemonics** — a pattern you can remember, a pattern someone can guess

The one-line version: **entropy beats appearance.** Length of genuinely random material, uniqueness per account, and MFA everywhere — in that order of importance — and you're ahead of 99% of the internet.

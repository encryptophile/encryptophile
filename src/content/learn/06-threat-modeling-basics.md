---
title: "Threat Modeling for Normal People"
description: "Before tools: decide who you're hiding from. Security that doesn't match your threat model is theater — or worse, harm."
order: 6
draft: false
---

Security advice fails most often not because it's wrong, but because it answers the wrong question. "Use Tor." "Never use Tor in personal browsing." "Encrypt everything." "Don't bother." All of these are correct — *for someone*. Threat modeling is how you become that someone on purpose.

The core move is one question, asked honestly: **who are you hiding from, and what happens if they win?**

## The four questions

A usable personal threat model is short. Answer these concretely, not aspirationally:

<div class="figure">
<div class="fig-tag">Fig. 1 — the threat-model worksheet</div>

| Question | What it pins down | Example answer (a normal person) |
|---|---|---|
| **What do I protect?** | Assets worth defending | Passwords/email, financials, photos, medical records |
| **Who might come after it?** | Adversaries — concrete ones | Opportunist bots; data brokers; a stalker ex |
| **How likely, really?** | Probability weight | Bots: near-certain. Brokers: passive/ongoing. Stalker: hopefully never |
| **What does losing cost me?** | Impact ceiling | Money lost, credit damaged, safety risk if stalker |

<div class="eb-caption">If you can't fill a row, you're not ready to buy tools for it yet. Guesses become spending.</div>

</div>

Your answers rank the defenses. Skipping this step is why people burn weeks optimizing zero-knowledge cloud setups while their password is `Summer2024!` on every site — defending against hypothetical nation-states at the front door while the back door hangs open.

## Adversary tiers, matched to defenses

Some common tiers, roughly ascending:

<div class="figure">
<div class="fig-tag">Fig. 2 — adversary tiers, effort matched to defense</div>

| Tier | Who they are | What defeats them | Your effort should be |
|---|---|---|---|
| **Opportunist** | Botnets, scanners, credential stuffers | Unique passwords, MFA, updates | Low — one-time setup |
| **Data brokers** | Aggregators, ad-tech, people-search sites | Aliases, opt-outs, minimizing what you hand over | Medium — ongoing habit |
| **Targeted individual** | Stalker, angry ex, low-effort investigator | Device security, metadata awareness, E2EE + key verification | High — ongoing discipline |
| **Corporate / legal** | Employer MDM, litigious opponents | Account/device separation, encrypted storage, jurisdiction awareness | High — structural |
| **State actor** | Well-resourced intelligence agencies | Compartmentalization, hardened comms, air-gaps — and even then, no guarantees | Extreme; hire expertise |

</div>

<div class="callout">
<p class="co-title">Why tiers matter</p>
Defenses don't compose downward gracefully: state-actor paranoia applied to daily browsing makes you <em>more</em> conspicuous (odd browser fingerprint, rare TLS stack, unusual traffic patterns) and costs usability for zero realistic gain. Matching defense to tier isn't laziness — it's allocation.</div>

## Where people over- and under-spend

Common mismatches, seen constantly:

- **Over:** anonymity networks for casual use, bespoke encryption rituals, burner-everything for a risk tier that doesn't exist
- **Under:** password reuse, no MFA on primary email (which resets everything else), unencrypted phone backups containing every message, IoT devices on the trusted network

The correction is mechanical: pull defenses *down* to your tier, push effort *up* only where your answers to question 4 said "costs are catastrophic."

## The process, compressed

1. List assets → list adversaries → rate likelihood × impact
2. Sort. The top item is your actual security project.
3. Apply cheapest-effective defenses first: uniqueness, MFA on gates, endpoint updates, [backups of irreplaceable data](/learn/01-encryption-vs-hashing/), then tier-specific measures
4. Re-run yearly or at life changes (new job, breakup, business dispute, travel)

## The one-line version

<div class="callout summary">
<p class="co-title">TL;DR</p>
Decide <strong>who</strong> you're keeping out, and match spend to that. Security without a threat model is costume; security with one is a checklist you can actually finish.
</div>

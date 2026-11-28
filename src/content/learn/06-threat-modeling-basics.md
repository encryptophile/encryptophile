---
title: "Threat Modeling for Normal People"
description: "Before tools: decide who you're hiding from. Security that doesn't match your threat model is theater — or worse, harm."
order: 6
draft: true
---

Security advice fails most often not because it's wrong, but because it answers the wrong question. "Use Tor." "Never use Tor in personal browsing." "Encrypt everything." "Don't bother." All of these are correct — *for someone*. Threat modeling is how you become that someone on purpose.

The core move is one question, asked honestly: **who are you hiding from, and what happens if they win?**

## The four questions

A usable personal threat model is short. Answer these concretely, not aspirationally:

1. **What do I protect?** (credentials, medical data, financials, embarrassing-but-legal personal material, sources' identities, your location history)
2. **Who might come after it?** (random opportunists, data brokers, the platform itself, stalkers, employers, cybercriminals, border/immigration, legal adversaries, state actors)
3. **How likely is that adversary, really?** (Probability is where honesty lives. Most people's realistic list is short.)
4. **What does losing cost me?** (money, reputation, custody, employment, physical safety, freedom)

Your answers rank the defenses. Skipping this step is why people burn weeks optimizing zero-knowledge cloud setups while their password is `Summer2024!` on every site — defending against hypothetical nation-states at the front door while the back door hangs open.

## Adversary tiers, matched to defenses

Some common tiers, roughly ascending:

**The opportunist / botnet.** Un-targeted, scans everyone, wants easy wins. Defense: unique passwords, MFA, updates, an ad blocker. This is 95% of realistic risk for most people, and it's *cheap to mitigate*.

**The data broker ecosystem.** Not attacking you; buying and aggregating you. Defense: minimizing what you hand over (email aliases, privacy-respecting defaults, opting out where laws allow). This is a habit war, not a crypto war.

**The targeted individual.** Stalker, abusive ex, disgruntled associate, low-effort investigator. Now metadata matters, device security matters, and patterns of life are the leak — location check-ins, contact-graph exposure, predictable routines. E2EE messaging helps content, less so [metadata](/learn/04-e2ee-explained/).

**Corporate / insider.** Employer with device management, litigious opponent with subpoenas. Defense: strict separation of accounts and devices, encrypted personal storage, and knowing what your jurisdiction's discovery rules can reach.

**The state actor.** Full stop honesty: if a well-resourced intelligence agency owns you specifically, consumer tools don't save you — endpoint compromise, legal compulsion, and patience beat most cryptographic walls. Defense *is* possible (journalists and activists do it), but it means operational discipline: air-gapped devices, hardened comms, compartmentalization, physical security — not an app install.

The tier matters because defenses don't compose downward gracefully: state-actor paranoia applied to daily browsing makes you *more* conspicuous (odd fingerprint, rare TLS stack) and costs usability for zero realistic gain.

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

Decide **who** you're keeping out, and match spend to that. Security without a threat model is costume; security with one is a checklist you can actually finish.

# Xgo Crew Medical Assistant v1000.0

An educational symptom checklist and log for space crew: tick symptoms,
rate severity yourself, type in vitals you measured, read general
first-aid education cards, follow escalation steps, and export a plain
log to give a medical professional.

**Subscription: A$20/month

## ⚠ Honest limits — read first

- **NOT medical advice. NOT a diagnosis. NOT treatment. NOT triage.**
  This app produces **no diagnosis** and no treatment recommendation.
  It records and formats your own words for a professional to review.
- **In an emergency, contact professionals immediately** — your flight
  surgeon / mission control medical team, or on Earth emergency services
  (000 in Australia, 911 in the USA, or your local emergency number).
  Do not delay getting help to fill in this app.
- Vitals are **manual entry only**: no sensors, no monitoring, no
  interpretation of readings as normal or abnormal. Entry checks only
  catch typing slips.
- First-aid cards are general education of the kind taught in public
  first-aid courses — not instructions for any specific person.
- Offline / local only: no network, no accounts, no sending. Data stays
  in your browser's local storage until you clear it. Use initials, not
  full names.

## Use it

Open `index.html` in any browser. It is a single local/offline file with
no external scripts, fonts or links, designed phone-first with a left
scrolling icon rail: Alert, Check, Vitals, First aid, Escalate, Log,
Guide.

Every button works: symptom tick/filter/clear, severity slider and
chips, vitals add/delete/demo/clear, first-aid category chips and
show/hide cards, contact steps and contact recording, reporting script,
log copy/export (.txt/.json)/print/clear, demo example, larger-text and
contrast toggles, and clear-all-data.

## Tests

```sh
node test.js
```

100+ checks: file set, docs/licence, honest-limits wording, offline/no
network, structure, and the pure logic (symptom filtering, severity
labels, vitals entry checks, report/script building, demo state) loaded
directly from `index.html` — no network and no extra packages needed.

## Licence

Copyright © 2026 Joel Garland / Xgo — All Rights Reserved. See LICENSE.
Contributions are ask-first and pull-request only; moelzy merges. See
CONTRIBUTING.md.


## Style + picture guide
- Big transparent 3D realistic icon (`icon.webp`, AI-generated illustration) behind the title writing, spacey 3D icon buttons, smaller clearer font.
- Labelled SVG picture diagram in Guide/Help: Check checklist → Record vitals → First aid steps → Escalate if needed.

**Live demo:** https://xgo-dotcom.github.io/Xgo-Crew-Medical-Assistant/  
**Repo:** https://github.com/xgo-dotcom/Xgo-Crew-Medical-Assistant

## 👑 Subscribe — A$20/month (Stripe or PayPal, subscription only)

- **Subscribe with Stripe — A$20/month:** live now — [subscribe safely on Stripe](https://buy.stripe.com/7sY14nbvdgUp8IebJM33W00) (pay only on Stripe checkout).
- **Subscribe with PayPal — A$20/month:** checkout being set up by the owner (not live yet, no payment taken here).
- Subscription only — no one-off purchase. Software package + app included; cancel any time with Stripe (or PayPal once live).
- Pay only on Stripe or PayPal checkout — never by bank transfer, gift card or code. No card details are entered in this app.
- PayPal subscription checkout is still being set up by the owner; the Stripe link above is the live checkout. Owner bank/tax setup stays inside Stripe/PayPal only — never in chat or this repo.

## Add to your phone Home Screen

Open this package's `index.html` in your phone browser, then use **Add to Home Screen** (iPhone Safari: Share button; Android Chrome: browser menu) to keep an Xgo shortcut with the rest of your apps. This is a browser shortcut, not an App Store or Google Play install: it opens the same page, needs the file or hosted page to stay where it is, and does not change the honest demo/starter limits above. It never asks for your password, card details or one-time codes.


## Files (18 top-level entries)

`.editorconfig` · `.gitattributes` · `.github` · `.gitignore` · `404.html` · `BRANCH-PROTECTION.md` · `CHANGELOG.md` · `CODE_OF_CONDUCT.md` · `CODEOWNERS` · `CONTRIBUTING.md` · `icon.webp` · `index.html` · `LICENSE` · `PRIVACY.md` · `README.md` · `SECURITY.md` · `SUPPORT.md` · `test.js`

The app/demo files are the starting point; the support, privacy, security, licence, changelog and GitHub permission files explain the honest demo/starter limits and how to get help. Ask first / pull request only / only moelzy merges; never send passwords, card details or one-time codes. Where a subscription is shown, pay only through the official Stripe checkout link in this README (PayPal only once the owner confirms it is live).

## Support

See `SUPPORT.md` for how to get help, the honest demo/starter limits, and the permission-only contribution rules (ask first, pull request only, only moelzy merges).

See `PRIVACY.md` for what stays on your device, the external checkout/link rules, and the honest demo/starter limits (ask first, pull request only, only moelzy merges).


## Package picture

Xgo Crew Medical Assistant uses the Xgo realistic professional v4 picture (deep navy/gold, adult presentation, no cartoon/kid look), embedded as the hero/guide picture in `index.html`. Image: AI-generated realistic picture — not a photograph. Honest limits: An educational symptom checklist and log for space crew: tick symptoms, rate severity yourself, type in….

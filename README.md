# Xgo Crew Medical Assistant v1000.0

An educational symptom checklist and log for space crew: tick symptoms,
rate severity yourself, type in vitals you measured, read general
first-aid education cards, follow escalation steps, and export a plain
log to give a medical professional.

**Suggested price: US$19**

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

**Live demo:** https://mrj101-dotcom.github.io/Xgo-Crew-Medical-Assistant/  
**Repo:** https://github.com/mrj101-dotcom/Xgo-Crew-Medical-Assistant

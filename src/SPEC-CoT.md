# CoT Slice — Scheduling + Locations + Needs-Clock (DESIGN)

Inspiration: life-sims with a daily clock. Constraint: Life & Legacy ticks
YEARLY (Age+ = 1 year; verbs are once/capped per year). A literal daily clock
does not fit. So CoT is adapted as three YEARLY systems that compose with what
exists (stress/health/happiness, once/capYr verbs, focuses, districts, tastes).

## Phase 1 — Locations: Haunts (.014, SHIPPED as v0.1.10.014)

A Haunt is where you SPEND the year (districts = where you LIVE). One haunt at
a time, changed free once a year via a Health-tab verb + picker modal:

- 🏠 Homebody (neutral), 🏋️ The Gym (+fitness/health lean, fitness events),
  📚 The Library (+smarts, school/smarts events), 🎪 The Scene (+social/fame,
  party events), 💼 The Office (+discipline/performance, work events),
  🌙 The Streets (+crime opportunities, street events, mugging risk).
- Mechanically each haunt carries (a) small yearly stat leans via hauntTick in
  endYear, (b) event-pool tag weighting reusing the tastes machinery
  (hauntWeightMult: matched tags ×2), (c) one signature risk/opportunity.
- State: lazy `S.haunt` (default "home"), no migration. Heir keeps nothing
  (haunts are a life choice, reset each life — unlike district/tastes).

## Phase 2 — Needs-clock (.015 planned)

Three fast-swing yearly needs (0–100, decay ~20–30/yr, refilled by verb
families), distinct from slow stats — needs are the SHORT loop, stats the
LONG one. Low needs bite every year-end; full needs hum:

- 🍖 Satiation: refilled by food/spending verbs (diet, movies, vacation,
  familydinner…); low → −health, −happiness at year end.
- ⚡ Vigor: refilled by rest verbs (sleep, nap, meditate, retreat…); low →
  stress gains doubled (hook: scale every S.stress+= site? NO — too invasive;
  instead Vigor low adds a flat +10 stress at year end + halves rest-verb power).
- 👥 Company: refilled by social verbs (hangout, compliment, datenight…);
  low → −happiness, friends drift −rel.
- UI: three bars in the Health tab + year-end need report lines. Verbs declare
  their need family in ONE mapping table (VERB_NEEDS), not per-verb edits.
  Hum fires when all three sit ≥60 after decay (sustainable with yearly upkeep).
- Save: lazy `S.needs {sat, vig, com}` (default 70/70/70), no migration.

## Phase 3 — Scheduling: time budget (.016 planned)

Yearly ⏳ hours pool (e.g., 12): every verb costs hours (once-verbs 1, capped
verbs 1/use, big verbs 2–3 via a VERB_COST table defaulting to 1). Out of
hours → verbs toast "year is fully booked". Haunt/District/Focus choices refund
or discount themed verbs (Office haunt → work verbs −1?). Display: hours chip
on the dynbar. This REPLACES nothing — once/capYr stay as flavor caps; hours
are the hard budget. Balance via the pacing audit numbers.

## Non-goals

- No sub-yearly (daily/weekly) simulation — out of scope for a yearly engine.
- No new save version for any phase (all lazy state).
- Home/location verbs already covered by districts stay in Money; haunts never
  touch rent.

## Test plan (each phase)

lint 0/0/0, typo 0, migration 40/40, verb sweep 0 throws, live (stat deltas,
pool-share shift for haunts, need decay/refill curves, hour budget exhaustion),
screenshot of the new UI, then version bump + changelog.

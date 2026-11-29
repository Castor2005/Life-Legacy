# Life \& Legacy — Changelog

Current version: **v0.1.11** (canonical stamp: `LL.APP\_VERSION` in `src/engine/migrate.js`).
Save format `SAVE\_VERSION = 7`, content `CONTENT\_VERSION = 4`, event schema `EVENT\_SCHEMA = 1`.
Patch releases ship as suffix versions (`v0.1.11.00N`) with a CHANGELOG entry.

\---

## v0.1.11 — 2026-11-29 — Family traditions

* NEW 🕯️ Family traditions (Family, 18+): keep up to 3 annual traditions, adopted and dropped freely from the Tradition picker — 🎄 Holiday Lights, 🏕️ Summer Campout, 🥧 Harvest Pie Night, 🎆 Founders’ Fireworks, 📬 New Year Letters, 🌱 Spring Planting. Each fires every year (+happiness, +kid bond, and its own small blessing: fitness, health, prestige, parents, calm), logged as one line. Traditions pass to your heir.
* NEW 🏆 Keeper of Traditions badge (33 total): keep 3 traditions at once.

\---

## v0.1.10.081 — 2026-11-29 — Zoo trip

* NEW 🦁 Zoo trip (Family, 6+, $60, 1/yr): every kid bond +6, +happiness, −stress, logged. Kidless lives toast free. README bullet covers it.

\---

## v0.1.10.080 — 2026-11-29 — Family bike ride

* NEW 🚲 Family bike ride (Health, 6+, free, 2/yr): +fitness, every kid bond +2, +happiness, −stress, logged. Kidless lives toast free. README bullet covers it.

\---

## v0.1.10.079 — 2026-11-29 — Fly a kite

* NEW 🪁 Fly a kite (Family, 6+, free, 1/yr): every kid bond +4, +happiness, −stress, logged. Kidless lives toast free. README bullet covers it.

\---

## v0.1.10.078 — 2026-11-29 — Bake cookies

* NEW 🍪 Bake cookies (Family, 6+, $10, 2/yr): every kid bond +3, +happiness, −stress, logged. Kidless lives toast free. README bullet covers it.

\---

## v0.1.10.077 — 2026-11-29 — Family movie night

* NEW 🎬 Family movie night (Family, 6+, $20, 2/yr): every kid bond +3, +happiness, −stress, logged. Kidless lives toast free. README bullet covers it.

\---

## v0.1.10.076 — 2026-11-29 — Snow day

* NEW ⛄ Snow day (Family, 4+, free, 2/yr): every kid bond +5, +happiness, −stress, logged. Kidless lives toast free. README bullet covers it.

\---

## v0.1.10.075 — 2026-11-29 — Bedtime stories

* NEW 📖 Bedtime stories (Family, 18+, free, 3/yr): every kid under 10 bond +6, +happiness, −stress, logged. No-littles lives toast free. README bullet covers it.

\---

## v0.1.10.074 — 2026-11-29 — Family talent show

* NEW 🎤 Family talent show (Family, 6+, free, 1/yr): every kid bond +6, +happiness, −stress, +2 prestige, logged. Kidless lives toast free. README bullet covers it.

\---

## v0.1.10.073 — 2026-11-29 — Park picnic

* NEW 🧺 Park picnic (Family, 4+, $40, 2/yr): every kid bond +4, +happiness, −stress, logged. Kidless lives toast free. README bullet covers it.

\---

## v0.1.10.072 — 2026-11-29 — Backyard campfire

* NEW 🔥 Backyard campfire (Family, 6+, free, 2/yr): every kid bond +4, +happiness, −stress, logged. Kidless lives toast free. README bullet covers it.

\---

## v0.1.10.071 — 2026-11-29 — Family game night

* NEW 🎲 Family game night (Family, 6+, free, 3/yr): every kid bond +4, +happiness, −stress, logged. Kidless lives toast free. README bullet covers it.

\---

## v0.1.10.070 — 2026-11-29 — Foster a pet

* NEW 🐾 Foster a pet (Family, 6+, free, one at a time): +happiness on arrival, tagged on the roster; at age 2 the foster finds a forever home (+karma, +happiness, logged, record removed). Second fosters toast free. README bullet covers it.

\---

## v0.1.10.069 — 2026-11-29 — Garage sale

* NEW 🏷️ Garage sale (Money, 18+, 1/yr): +$200–800, +happiness, logged. README bullet covers it.

\---

## v0.1.10.068 — 2026-11-29 — Charity 5K

* NEW 🏅 Charity 5K (Health, 16+, $50, 2/yr): +fitness, +karma (via the shared yearly karma throttle), +happiness, logged. README bullet covers it.

\---

## v0.1.10.067 — 2026-11-29 — Time capsule

* NEW 📦 Bury a time capsule (Family, 10+, $100): one sleeps underground at a time (lazy `S.flags.capsule` with burial year); 25 years later it opens (+happiness, +10 prestige, logged, flag cleared). Second-bury guard names the opening year and is free. README bullet covers it.

\---

## v0.1.10.066 — 2026-11-29 — House party

* NEW 🎉 House party (Social, 18+, $300, 2/yr): +happiness, +social, up to 2 new friends (12-friend roster cap respected), logged. README bullet covers it.

\---

## v0.1.10.065 — 2026-11-29 — Birthdays

* NEW 🎂 every kid gets cake (+2 bond each, +2 happiness, one log line naming one kid or counting the brood); silent when kidless. README bullet covers it.

\---

## v0.1.10.064 — 2026-11-29 — Tooth fairy

* NEW 🦷 Tooth fairy (Family, 25+, $20 per 5–7 kid, 1/yr): every wiggly-tooth bond +6, +happiness, logged; the no-teeth guard is free. README bullet covers it.

\---

## v0.1.10.063 — 2026-11-29 — Firsts

* NEW 👶🗣️ baby milestones: first steps at age 1 (+happiness, logged) and first words at age 2 (logged) — per-kid lazy flags, skipped in silent years like the school/teen milestones. README bullet covers it.

\---

## v0.1.10.062 — 2026-11-29 — College send-off

* NEW 🎓 Send to college (Family, 35+, $20k, 1/yr): the oldest 18–19 kid at home moves out educated (+12 bond, +happiness, +15 prestige, logged; per-kid `college` flag, lazy on old saves); the nobody-eligible guard is free. The premium sibling to the 🚀 launch fund. README bullet covers it.

\---

## v0.1.10.061 — 2026-11-29 — Driving lessons

* NEW 🚗 Driving lessons (Family, 30+, $500, 1/yr): the oldest unlicensed 16–17 kid learns to drive (+6 bond, +happiness, logged; per-kid `license` flag, lazy on old saves); the nobody-to-teach guard is free. README bullet covers it.

\---

## v0.1.10.060 — 2026-11-29 — Hire kin

* NEW 🧒 Hire kin (Money, 18+, $1k): puts the oldest unemployed grown kid on the company payroll (+1 staff, +8 bond, 💼 tag on the roster, logged) — but −2 morale, where regular hires give +morale. Guards (no company, full roster, no kin, broke) all free. README bullet covers it.

\---

## v0.1.10.059 — 2026-11-29 — Siblings check in

* NEW 🤝 each sibling checks in at 20%/yr (+2 bond, +happiness, logged); completes the inbound-call set with the kids' 📞 and parents' 📞. README bullet covers it.

\---

## v0.1.10.058 — 2026-11-29 — Teach tricks

* NEW 🎪 Teach tricks (Family, 6+, 2/yr, free): every pet bond +8, +happiness, logged; the petless guard is free. Pairs with 🩺 vet visits on the road to Lifelong Friend. README bullet covers it.

\---

## v0.1.10.057 — 2026-11-29 — High-school reunion

* NEW 🎓 Reunion (Social, 30+, $100): only on decade birthdays (30/40/50…) — once per decade (+happiness, +2 fame, logged via per-decade flag); off-years and repeats toast free. README bullet covers it.

\---

## v0.1.10.056 — 2026-11-29 — Great-grandkids

* NEW 👶 grandkids 22+ start families of their own (6%/yr each, cap 6 total via lazy `S.flags.greats`): +15 prestige, logged. The lineage goes four deep. README bullet covers it.

\---

## v0.1.10.055 — 2026-11-29 — Graduation party

* NEW 🎓 Graduation party (Family, 30+, $500, 1/yr): the oldest ungraduated grown (18+) kid gets the party (+10 bond, +happiness, +3 prestige, logged; per-kid `grad` flag, lazy on old saves); the nobody-qualifies guard is free. Completes the kid-milestone run: prom → graduation → wedding. README bullet covers it.

\---

## v0.1.10.054 — 2026-11-29 — Prom night

* NEW 💃 Prom night (Family, 30+, $300, 1/yr): the oldest promless 16–18 kid gets the full night (+8 bond, +happiness, logged; per-kid `prom` flag, lazy on old saves); the nobody-eligible guard is free. README bullet covers it.

\---

## v0.1.10.053 — 2026-11-29 — Visit grandparents

* NEW 🏡 Visit grandparents (Family, 4+, 3/yr, free): every living grandparent +8 bond, +happiness, −stress, logged; mirrors 🏡 visiting parents. No living grandparents toasts free. README bullet covers it.

\---

## v0.1.10.052 — 2026-11-29 — Allowance day

* NEW 💵 Allowance day (Family, 18+, 2/yr): $100 per kid — every bond +5, +happiness, logged; the kid version of 🍬 spoiling grandkids. Kidless guard and broke-years toast free. README bullet covers it.

\---

## v0.1.10.051 — 2026-11-29 — Pass down an heirloom

* NEW 🏺 Pass heirloom (Family, 30+, 1/yr, free): gives the oldest heirloom-less grown (18+) kid a vault treasure (+12 bond, +5 prestige, 🏺 tag on the roster, logged) — but it leaves the vault, so its yearly blessing stops. Both guards (empty vault, no eligible kid) free. README bullet covers it.

\---

## v0.1.10.050 — 2026-11-29 — Home-front legends

* NEW 🏆 six badges for the family arc (26 → 32 total): Empty Nester (last kid moves out), Matchmaker (a kid weds), Full Roof (parents move in), Launcher (2 launch funds), Shutterbug (3 portraits), Storykeeper (3 tellings) — all read lazy state in the yearly `checkAch` pass; Anya answers + README counts updated. README bullet covers it.

\---

## v0.1.10.049 — 2026-11-29 — Under one roof

* NEW 🏠 Move parents in (Family, 25+, $2k one-time): requires a living parent; sets `S.flags.parentsIn` (+10 parent bond, +happiness, logged). Yearly tick while anyone's alive: −$500, +2 happiness, +2 bond, one log line; both gone means silence. Both guards free. README bullet covers it.

\---

## v0.1.10.048 — 2026-11-29 — Kid's wedding

* NEW 💒 Kid's wedding (Family, 35+, $5k, 1/yr): gives the oldest unmarried grown (20+) kid their wedding (+10 bond, +happiness, +10 prestige, logged; per-kid `wed` flag, lazy on old saves); wed kids start families faster (14%/yr grandkid chance vs 8% — honeymoon effect); the nobody-eligible guard is free. README bullet covers it.

\---

## v0.1.10.047 — 2026-11-29 — Grandkids drop by

* NEW 👶 bonded grandkids (70+ bond) drop by at 25%/yr each (+happiness, +1 bond, logged, max 2 visit lines a year); low-bond grandkids stay home. Rewards the spoil/babysit/story loop. README bullet covers it.

\---

## v0.1.10.046 — 2026-11-29 — Mom still calls

* NEW 📞 living parents phone YOU (mom 25%/yr, dad 20%/yr): +parent bond, +happiness, logged; dead parents stay silent. Mirrors the kids' 📞 calls — the phone rings both ways now. README bullet covers it.

\---

## v0.1.10.045 — 2026-11-29 — Tell the old stories

* NEW 📖 Tell the old stories (Family, 50+, 1/yr): retells your latest staged legend to the grandkids — every grandkid bond +5, +happiness, −stress, logged with the story title; both guards (no grandkids, empty story book) are free. Ties the 📖 stories ledger to 👶 grandkids. README bullet covers it.

\---

## v0.1.10.044 — 2026-11-29 — Family portrait

* NEW 📸 Family portrait (Family, 10+, $250, 1/yr): gathers the kids — every bond +2, +happiness, −stress, +2 prestige, logged; kidless lives get a free mirror joke. README bullet covers it.

\---

## v0.1.10.043 — 2026-11-29 — Board money

* NEW 🏠 grown kids (18+) still living at home chip in $200/yr each (one log line, silent when the nest is empty) — the quiet upside of a full nest, and real tension against the 🚀 launch fund. README bullet covers it.

\---

## v0.1.10.042 — 2026-11-29 — Launch fund

* NEW 🚀 Launch fund (Family, 18+, $3k, 1/yr): helps the oldest grown kid at home move out with first month's rent and a toolbox (+8 bond, +happiness, logged); the nobody-left guard is free and friendly. Pairs with 🪹 empty-nest, 📦 boomerangs, and 📞 calls. README bullet covers it.

\---

## v0.1.10.041 — 2026-11-29 — Calls from the kids

* NEW 📞 moved-out kids phone home (60+ bond, 30%/yr: +bond, +happiness, logged even in fast-forward) — pairs with the existing 💌 money-home gifts, which reward maintained bonds. NEW 📞 Call the kids verb (Family, 6+, 2/yr): rings every moved-out kid (+5 bond each, +happiness, −stress); the no-moved-out guard is free and friendly. README bullet covers it.

\---

## v0.1.10.040 — 2026-11-29 — Empty nest

* NEW 🪹 when the last kid moves out: a one-time milestone (`S.flags.emptynest`, +happiness, logged even in fast-forward). Grown moved-out kids with 65+ bond boomerang home at 5%/yr, and the Family roster tags moved-out kids (📦 out). README bullet covers it.

\---

## v0.1.10.039 — 2026-11-29 — Memorials

* NEW 🕯️ Hold memorial (Family, 10+, $500, 1/yr): grieve dead kin (parents, grandparents) — +karma, −stress, +happiness, Company refill; with no dead to mourn it just tells you to call them. README vows bullet covers it.

\---

## v0.1.10.038 — 2026-11-29 — Midlife

* NEW 🏎️ one midlife episode on the first birthday at 40–49 (`S.flags.midlife`, once): cherry-red convertible (−$15k, +fame; or the math), marathon (glory at 50+ fitness, mile 9 otherwise), or soul-searching (−stress). Books always kept, milestone logged even in fast-forward. README bullet covers it.

\---

## v0.1.10.037 — 2026-11-29 — Golden vows

* NEW 💒 anniversaries: proposing stamps `wedYear` (lazy-filled on old saves); every 5 married years logs an anniversary (+8 bond, +happiness), every 25th is GOLDEN (+10 prestige). NEW 💍 Renew vows (Family, married, $2k, 1/yr): +12 bond, +happiness, +prestige, Company refill. NEW 🏆 Golden Anniversary badge (26 total). Anya love + achievement answers and README vows bullet cover it.

\---

## v0.1.10.036 — 2026-11-29 — New treasures

* NEW 🏺 4 court artifacts (10 → 14, vault still caps at 8): 🌅 Dawn Mirror (+2 looks/yr), 🥾 Pilgrim Boots (+2 fitness/yr), 🕯️ Hearth Candle (+2 happiness/yr), 🔔 Crier's Bell (+3k followers/yr) — same commission verb, tick, vault slot, heir inheritance. README artifact list covers them.

\---

## v0.1.10.035 — 2026-11-29 — Golden years

* NEW 🏖️ retirement pays: retiring at 55+ banks 30% of final salary as a yearly pension ($1.5k floor, `S.pension`/`S.retireYear` lazy-filled for old saves, decade milestones logged, silent otherwise). NEW 🌻 Garden mornings (Health, 55+, 3/yr): +health/happiness, −stress, Satiation refill. Anya health answer + README bullet cover it.

\---

## v0.1.10.034 — 2026-11-29 — Dictate your ambition

* NEW 🎯 custom ambitions: 🎯 New ambition (Rule, 10+, once a year, picker modal) resolves ANY of the 9 stats to 80 — judged yearly like the 6 fixed dreams (+100 prestige, full happiness), unfinished dreams pass to heirs with the target. Anya focus answer + README custom-life bullet cover it.

\---

## v0.1.10.033 — 2026-11-29 — New trials

* NEW 🎯 3 challenges (5 → 8): 🏛️ Dynast (found a cadet branch + convene 3 councils), 🚀 Moonshot (walk the Moon + 50 fame), 🩸 Bloodline (4 kids + a grandchild) — same catalog/tick/modal machinery, +130–150 prestige on completion. Anya help answer + README challenge list cover them.

\---

## v0.1.10.032 — 2026-11-29 — Mars settlement

* NEW 🔴 Mars settlement (Activities, 18+, 2060+, $500k, once a year): +happiness/health, +100 prestige +20 fame +500k followers, Satiation refill, 3h time cost, counts toward vacation achievements. NEW 🏆 Martian badge (25 total). Anya world + achievement answers and README off-world + achievements sections updated.

\---

## v0.1.10.031 — 2026-11-29 — Legends live on

* NEW 🪦 the death screen remembers staged stories: the AI obituary prompt carries the last 3 story titles when the book is non-empty, and the lifetime ledger gains a 📖 Stories row (count + latest title). Empty book, empty lines — pure no-ops. README death-ledger bullet covers it.

\---

## v0.1.10.030 — 2026-11-29 — Stories ledger

* NEW 📖 every staged Director scene becomes house legend: title + outcome recorded to lazy `S.stories` (cap 30) at all four staging exits (direct staging, choice, custom move, offline fallback), with a 📖 Stories slot on Activities (latest 6 + count). Anya answers + README Director section cover it. Silent follow-up: Director-granted pets now arrive with `age:0` like adopted ones.

\---

## v0.1.10.029 — 2026-11-29 — Election rivals

* NEW 🗳️ every office cycle draws a named rival (`S.office.foe {name, str}`, lazy): mid-term smears (25%/yr: −6 prestige, −5 edge, logged), and re-election math now runs social + prestige/50 + campaign edge − foe strength. NEW 📣 Campaign (Rule, office-holders, $1k, once a year): +10 election edge, +fame; working incumbents survive, idle ones fall. Wins seat a fresh foe (concession logged with the old foe's name); losses name the usurper. Anya money answer + README office section cover it.

\---

## v0.1.10.028 — 2026-11-29 — Grandkids with bonds

* NEW 👶 grandkids carry `bond` (lazy-filled on old saves, shown in the Family roster with age): bonds drift −2 yearly, bonded grandkids (70+) warm the house (+1 happiness each, up to +3), every 18th birthday is a logged coming-of-age (+8 prestige, +happiness). NEW 🍬 Spoil grandkids (Family, 40+, $200, once a year): every bond +12, +happiness, Company refill. Anya answer + README dynasty section cover it.

\---

## v0.1.10.027 — 2026-11-29 — Pet depth

* NEW 🐾 pets with ages: adopted pets carry `age` (lazy-filled on old saves, shown in the Family roster with bond); bonded companions (bond 70+) warm the house (+2 happiness yearly); each year carries a 6% + 2%-per-year-of-age farewell risk (logged rainbow-bridge goodbye, −happiness); grey-muzzle flavor at 8+. NEW 🩺 Vet visit (Family, 6+, $150, once a year): all pet bonds +10, +happiness, Company refill. NEW 🏆 Lifelong Friend badge (24 total) for a pet reaching age 10 — Anya answers + README achievements section updated.

\---

## v0.1.10.026 — 2026-11-29 — New legends

* NEW 🏆 7 frontier achievements (16 → 23 badges): Oathkeeper (keep a vow 5+ years), Veteran (complete a service hitch — discharge now sets `S.flags.served`), Branch Founder (found a cadet branch), Incumbent (win re-election), Moonwalker (walk on the Moon — lunar verb counts `S.ach.moon`), Blood Feud (a feud outlives its loser — kin rises set `S.fate.kinRose`), Head of Table (convene 3 councils — gatherings count `S.flags.councils`). All read lazy state in the existing yearly `checkAch` pass; Anya answers + README achievements section updated.

\---

## v0.1.10.025 — 2026-11-29 — Off-world

* NEW 🚀 off-world: Activities opens the sky for the long-lived — Suborbital hop (2030+, $25k, once a year: +happiness, −stress, +5 fame +20k followers) and Lunar stay (2040+, $100k, once a year: +happiness/health, +40 prestige +10 fame +100k followers). Year gates toast before their era; 3h time cost; Satiation refills; count toward vacation achievements. Anya world answer + README timeline section cover it.

\---

## v0.1.10.024 — 2026-11-29 — Office terms

* NEW 🏛️ office terms: winning Run for Office seats `S.office {seat, years, terms}`. `yearlyWork` (now silent-aware) pays office-holders +10 prestige +2 fame yearly, rolls yearly scandals for dirty holders (record or karma<40, 20%: −30 prestige, −10 fame), and holds re-election every 4th year (social + prestige vs the voters — win another term, lose the office, always logged even in fast-forward). Old saves elect into it on their next office year (lazy ensure); leaving office clears it. Anya money answer + README timeline section cover it.

\---

## v0.1.10.023 — 2026-11-29 — Dynasty ledger

* NEW 📜 dynasty ledger: every heir takeover appends the passing generation (name, years, prestige, kids, cause) to `S.dynasty.ledger` (capped at 25, carried with the world), and the 🌳 Dynasty modal lists the full House history. Lazy `dynastyEnsure` field, Anya heir answer + README dynasty section cover it.

\---

## v0.1.10.022 — 2026-11-29 — Cadet branches

* NEW 🌿 cadet branches: an adult child (18+, branch-less) founds "House <Last> of the <tree>" for a $5k grant (Family, 30+, once a year; eldest eligible first, +10 bond). `yearlyBranches` in `runDynastyDepth` (silent-safe): each living branch pays +1 prestige +$200 tribute silently, 10% prospers (+3 prestige, logged), 8% withers (logged). Family-tab slot lists the branches; heirs inherit them with the world. Anya heir answer + README dynasty section cover it.

\---

## v0.1.10.021 — 2026-11-29 — Family council

* NEW 🏛️ family council: gather grown kin in Family (30+, $300 feast, once a year, needs 2+ adults — partner, adult kids, living parents, adult siblings). Everyone at the table rel+3 (hosts +happiness, −stress), then one council event: a kid's $500 stake ask, elder wisdom (+2 smarts), an aired grievance ($200 smoothing or frayed bonds), or a toast to the House (+3 prestige). Verb-only, no new state; Anya heir answer + README dynasty section cover it.

\---

## v0.1.10.020 — 2026-11-29 — Service years

* NEW 🎖️ service years: the draft is real now. War years (`eraFlags`: 1914–18, 1939–45, Korea, Vietnam) draft 18–25s into a 2-year hitch, and 🎖️ Enlist (Rule, 18–35) volunteers anytime (wartime enlistment +5 prestige). `serviceTick` rides in `fateWill` (silent-safe: books kept, logs only when loud; jail pauses): +4 discipline/fitness, +$2k/yr pay, wounds (12%) and decorations (3%), discharge +15 prestige +3 fame with the era named. Anya world answer + README timeline section cover it.

\---

## v0.1.10.019 — 2026-11-29 — Blood feud

* NEW 🩸 blood feud: a feud can outlive its loser. Ruining/exposing a rival (35%) or losing a live rival to death/old age (45%) raises the rival's kin — a new rival-role NPC carrying the family name, heat 30, an explicit rivalry goal and a "debt passes to blood" memory — fought with the same verbs (bury/expose/ruin/schemes) with no new UI. Only 🤝 reconciliation is final; the NPC cap is a graceful out (feud gutters as before). `nemName` rides lazily on `S.fate`; heirs/world carry the feud across generations automatically.

\---

## v0.1.10.018 — 2026-11-29 — Vows to the Will

* NEW 🤝 vows to the Will: the player bargains back with the Universe Will in 👑 Rule — 🙏 Pray (any age, 3/yr, +2 tide), 🕯️ Burn an offering (12+, $500, 1/yr, +6 tide +2 karma), or swear one of 4 vows in the 🤝 picker modal (Kindness: karma ≥60; Greatness: prestige ≥40, under-25s exempt; Body: health ≥70; Clean Hands: no new crimes). `vowTick` rides inside `fateWill` (silent-safe: books kept, logs only when loud; jail years pause vows): kept +3 tide/yr + small blessing, milestone log every 5 kept years; violated −15 tide, +5 stress, 5-year vow ban; renouncing is honest (−8 tide, no ban). Crown-tab bond slot + tide-chip vow suffix; Anya fate answer covers the bargain. Vows are personal: heirs and old saves start unbound.

\---

## v0.1.10.017 — 2026-11-28 — Pacing audit + perf

* Perf: faster autosaves (native `structuredClone` instead of a second JSON round-trip). Full render incrementalization deferred as a bigger design.
* Pacing audit: event pools healthy everywhere (126 at birth, 1k+ by age 5, \~3.2–4k adult; weights only 1–2, \~170 weight-2 events ≈ 4–16% per age) — no thin spots, no changes needed.

\---

## v0.1.10.016 — 2026-11-28 — Time budget

* NEW ⏳ time budget (CoT phase 3, see `src/SPEC-CoT.md`): 12 hours per year on the dynbar — every verb costs 1h, big ones 2–3h (vacation, bank jobs…), haunt-themed verbs 1h less (min 1). `doAct` blocks fully-booked years and deducts only for verbs that truly did something; the pool lives in session `perYear`, so it resets every birthday and never touches saves.

\---

## v0.1.10.015 — 2026-11-28 — Needs-clock

* NEW 🍖⚡👥 needs-clock (CoT phase 2, see `src/SPEC-CoT.md`): Satiation/Vigor/Company drain \~22/yr (12 for kids) and bite below 25 (−health/−happiness/+stress/friend-drift); all three full hums (+3 happiness). One VERB\_NEEDS table maps \~30 verbs to refills, hooked centrally in `doAct` (only verbs that truly did something refill); Health tab shows the three bars.

\---

## v0.1.10.014 — 2026-11-28 — Haunts

* NEW 📍 haunts (CoT phase 1, see `src/SPEC-CoT.md`): where the year happens — Homebody, Gym, Library, Scene, Office (late), Streets — behind a Health-tab verb (free change, once a year) with a picker modal. Yearly stat leans, ×2 matching story flavors in the event pool, street risk (muggings) + street luck (found cash) after dark. Health tab shows the current haunt; heirs start over.

\---

## v0.1.10.013 — 2026-11-28 — Tastes

* NEW 🎭 tastes (LT fetish tags): like/avoid flavor tags behind a Social verb (18+) with a tri-state picker modal — 8 flavors mapped onto real event tags (romance→love, danger→crime/underworld, taboo→sex/ownership/extreme…). Liked flavors surface \~3× as often, avoided fade to \~⅓, multiplicative with the year's rhythm lean; caps of 3 + 3, heirs inherit the palate.

\---

## v0.1.10.012 — 2026-11-28 — Districts

* NEW 📍 districts (LT): six neighborhoods behind a 💰 Money move verb ($500, 18+, once a year) with a picker modal — rent multipliers (Docks ×0.7 → Heights ×2) fold into living costs, yearly leans (+happiness Suburbs, +social Downtown, +smarts Hill, +prestige Heights), and street crime (muggings to 14% in the Docks). District chip on the money line, address inherited by the heir.

\---

## v0.1.10.011 — 2026-11-28 — Challenge lives

* NEW 🎯 challenge lives: five fixed-start lives with checkable goals from a start-screen picker — Rags to Riches, Child Star, Living Saint, Death-Proof, Kingpin. Yearly goal ticks in the log, progress on the dynbar chip (tap to reopen the picker), +120–150 prestige on completion.

\---

## v0.1.10.010 — 2026-11-28 — Court artifacts

* NEW 🏺 court artifacts (last slice on the board): commission treasures in Rule ($5k each, one per year, vault caps at 8) — ten named relics (Oathblade → Moon Chalice), each paying a small yearly blessing (+discipline/smarts/creativity/health/social, +$600, +karma/prestige/fame, −stress). The Crown tab shows the vault slot; the whole vault rides to the heir (death-screen button, takeover log, dynasty continuity).

\---

## v0.1.10.009 — 2026-11-28 — Stress meter

* NEW 😰 stress meter: named stages everywhere the stress bar shows (Composed → Strained → Fraying → Breaking → Break), plus a Health-tab readout from Strained up warning what a break looks like. At 100 the flat old breakdown is gone — the snap follows personality: social souls (gregarious/lustful/generous) blow $1.5–3k on a legendary bender (+18 happiness, friends +8); driven souls (ambitious/diligent/stubborn/greedy) blank on the big thing (performance craters, −10 prestige); angry souls (wrathful/paranoid) detonate at a friend/partner/stranger (−rel, −12 prestige); everyone else goes quiet for weeks (−bonds, +4 health, deepest reset to 60).

\---

## v0.1.10.008 — 2026-11-28 — Prison-break mini-game

* NEW 🚁 prison-break mini-game: 🚁 Escape! no longer flips one coin — it pushes a break plan (progress vs heat, best stat picks the approach: fitness tunnels, smarts schemes, social cons; d20 + bonus vs DC 12 + heat/10). Successes build 25–45% progress (crits spike it), failures add +30 heat and slip the plan −15%. At 100% progress you vanish into the night (+1 crime, +30 record, −10 karma); at 100% heat the dogs find you (+2 years, −10 health, plan in ashes). 🕊️ Behave cools heat −20 on top of its sentence dice, and early release wipes the plan. The jail panel shows the live plan/heat readout.

\---

## v0.1.10.007 — 2026-11-28 — Fear axis

* NEW 😨 fear axis (devotion-vs-fear duality, the stick to devotion's carrot): every soul carries fear 0–100 of you. Raised by cruelty — insults +10, exposed schemes +4/+12, ruin completion +20 — decaying 6/yr. Fear ≥60 buys compliance (scheme discovery −6%, loan trust +12); fear ≥80 with trust <25 risks flight (soul leaves town as ex) or a police report (−8 karma, −10 prestige, once/yr). Dossier shows a Fear bar from 10+, the AI persona line carries it, old saves read 0.

\---

## v0.1.10.006 — 2026-11-28 — Household labor + inspections

* NEW 🏠 Household inspections (Social tab, 18+): one ledger modal over every devotee — mode/stage, own/obedience/jealousy, pregnancy, real job + \~tithe/yr, with 💬 chat, 💼 put-to-work ($500) and 🕊️ release per soul.
* NEW claim jobs (labor slice): stage-2+ adult devotees take real entry jobs (fast-food → retail → driver by obedience) on their NPC mirror — the world treats them as employed, 5% tithe flows while obedience ≥30. Below 30 they pocket the wage and the yearly summary names it (train them or cut them loose). 🕊️ Release frees a claim cleanly (+6 karma, grateful ex-devotee at 55 rel).

\---

## v0.1.10.005 — 2026-11-28 — Succession laws

* NEW succession laws (last slice on the board): the 🌳 Dynasty modal sets the house rule — ⚖️ equal shares (default, today's even split), 👴 primogeniture (eldest adult forced heir, double share, naming ignored) or 👑 designated heir (named takes double, eldest holds until one is named). $1,000 lawyer fee to decree; the passed-over lose 8 bond (equal restores +5). `heirPlan` splits the will/no-will pot by shares, the death-screen button and heir-takeover log honor the law, and the law rides with the house across generations. Anya heir entry documents it.

\---

## v0.1.10.004 — 2026-11-28 — Schemes \& secrets (ruin schemes + hooks ledger)

* NEW ruin schemes (closes the v0.1.09 "ruin stays a finisher" gap): third scheme kind alongside befriend/romance — slow social destruction (job loss, halved savings, rel 0, rival flag) with +10 prestige / −10 karma on completion. Hotter discovery (22% base vs 10%, smarts discount, +8 grudge / −6 rel on exposure), preferred target = nemesis → worst rival. Three doors: 🗡️ Ruin scheme tab verb (Social), 🗡️ Push ruin scheme in every dossier (Schemes tab + quick actions).
* NEW secrets/hooks ledger (`S.hooks`, lazy, cap 12, SAVE-safe): affairs + skims bank dirt when seeded, gossip discoveries bank it when they surface, ruin completions bank the dug-up dirt. 🕵️ Blackmail spends the oldest hook first (clean payout, no jail gamble); the old blind 55/45 gamble stays only for empty hands.
* 8,777 events untouched, no content rebuild.

\---

## v0.1.10.003 — 2026-11-28 — Stateful content conversion + consequences/dynasty banks

* Whole back-catalog is stateful now (`src/tools/stateful-pass.js`, idempotent): once-per-life gates on \~70 permanent-consequence events (marriages, claims, breakups — sanitized `sc\_\*` keys the validator's rule-path grammar accepts, inserted before the terminal outcome), debt-spiral flags (`lf\_debt`/`lf\_deepdebt`) on \~750 big-loss events via runtime money branches. Audit: stateless events 3,145 → 2,638, flag-carrying 184 → 376, all 83 set flags tested except one — closed below.
* NEW banks: `14-consequences` (104: debt collectors knock in two stages + rock-bottom climb, scandal fallout, old-ghost karma debts, body-billing injury chains, windfall gold-problems — all gated on the new ledger flags) and `15-dynasty` (96: heir-grooming 3-beat chains via `someChild`, will-writing + family-reaction chains, house-naming, elder echo-telling + next-life-dream closers). Plus a `tideafter` closer family so the `chain\_tide` omen flag resolves instead of dangling.
* 8,777 events total, `validate-content` 0 errors, packs + index + fallback rebuilt. Builder gains a skip-if-identical guard (full rewrites took 60+ min); pipeline order is now builder → stateful → dedupe → validate.
* README cleanup: real counts (8,777 events, per-pack files), all 53 engine files in true boot order (genetics/history/fate/houses/romance/drives/dossier/intimacy restored), pipeline docs.

\---

## v0.1.10.002 — 2026-11-28 — Living World engine (drives, gossip, governor, retrieval, chronicle)

* NEW `src/engine/drives.js` (53rd file, boot EXPECT + load order): NPC autonomy layer. Every soul grows five lazy drives (ambition/greed/malice/sociability/loyalty, seeded from role + inner self, SAVE-safe); yearly ticks drive affairs, grifts, rival moves, kindness and promotions (each ≤5%/yr, notable-capped, silent-safe). NEW gossip diffusion: acts seed rumors that travel holder-to-holder and surface as discovery news with prestige fallout.
* Fate tension governor (`fate.js`): boon/trial streaks now bend future odds — 3+ good years draw storm pressure (trial threshold −55→−40, announced), 2+ bad years draw rope (boon threshold 55→40, announced). Era draft (`history.js eraFlags`): war-year draft notices at 18–25 (one per life, stress + prestige, logged).
* Relevance retrieval (`render.js`): `chatHistory` now ranks turns by shared terms with the live query (top-K, chronological) across replies, continuations and narrator chapters — NPCs recall what matters, not just what's recent. Also hardened `chatTurnLine` (null-safe, drops empties).
* Dynasty chronicle (`houses.js`): player milestones woven into the house chronicle — births, weddings, prestige climbs, death lay-to-rest, heir take-up-the-name (first-run silent, no spam).

\---

## v0.1.10.001 — 2026-11-28 — Player-reported fixes: global image style, world rules in chat, neighbors + memory editing

* Player report: "changing what type of image aren't working" — the Image style picker (chat settings) only fed chat /img art while portraits, events, director scenes and nights stayed photoreal. New shared `artHead()`/`photoNeg()` in `events-runtime.js` route the style everywhere: anime/oil now paint every surface, cine/portrait keep each scene's photoreal head, identity-lock tokens stay in every negative. Picker relabeled "Image style (all AI art)". Verified per-style heads + negatives headless for all four styles.
* Player report: "alternate world concept/rule I input isn't applying" — NPC chat persona and NPC news never carried the custom world (only narrator chapters did). New `worldLine()` injected into `chatWhoLine()` (every NPC reply/continuation) and the NPC-news task: chats now stay inside the world's tech, society and rules.
* Player report: "can't see neighbors in any tab" — neighbors existed as world NPCs but no surface listed them. New 🏡 Neighbors chip in World → People (deck filter + match), alongside chat dropdown and All.
* Player report: "can't edit much of anything on NPCs except closeness" — role/trait/memory editing existed but was buried in a collapsed details block. Dossier Memories tab gains an ✏️ Edit memory button that opens the chat with settings expanded and the memory box focused.

\---

## v0.1.10 — 2026-11-28 — Surpass the Five (slice 2: person views)

* NEW NPC Dossier (`src/engine/dossier.js`, 52nd file, boot EXPECT + load order updated): a full 👤 person view for any living NPC — big painted portrait (📸 paint on demand), role/age/job/sex tags, orientation/libido/inhibition-stage/wants pills, attraction-to-you readout, their goal, claim state, stat bars (Friendship / Trust / Spark / scheme / obedience / ownership), and 4 tabs — 📋 Overview (who they are, blood \& work, all actions), 💜 Heart (what moves them + suitor actions), 🧠 Memories (what they remember, last 8 moments, words exchanged), 📈 Schemes (active scheme progress bar, push befriend/romance). Actions reuse the existing verbs — chat, news, gift, insult, trust-gated loan, targeted befriend/romance long-games (same math as the tab verbs but aimed at THIS soul, with melt + discovery risk + completion beats), 🔥 Night, paint.
* World contacts deck (🌍 World → People): cards/list toggle, filter chips (All / ❤️ Close / 👋 Friends / 👪 Family / 💼 Crew / 👁️ Rivals), sort (role / bond / age). Cards show portrait, name, role, age, bond bar, goal/self line, 👤 Dossier + 💬 buttons. List view keeps every existing button and gains 👤 too.
* Family roster rows gain a 👤 button — parents, siblings, grandparents, partner, lovers, children all open their dossier.
* Death memorial: the death hero is now a tombstone card — diagonal ribbon with the legacy title, name, aged years, residence / career / children / lovers ledger, a 1-sentence eulogy woven from career, loves, fame, prestige, feud outcome and last milestone, then the cause. Heir flow, ledger, obituary untouched.
* Event-system interconnect: engine allowlists +6 calls (`npc.melt/scheme/bond/mem`, `sex.encounter`, `npc.dossier`) and +6 predicates (fate pure-S, NPC preds converge lazily, headless-safe); 280 new events in `12-chains.js` (182, flag sagas) + `13-bonds.js` (98, real-NPC lets) plus tag-driven `interconnectEcho` across the back-catalog — 8,565 total, validate-content 0 errors.
* Chat, portraits, nights: `chatMD()` mini-markdown (**bold** *italic* `code` ~~strike~~ links) in every chat surface including Anya and the night modal; custom NPC portraits per soul (📸 AI auto-paint, ⬆️ device upload, 🔗 URL) in dossier + chat settings; spicy night art default-ON with a 🌶 toggle and per-beat auto-paint. Tab section headers emit once per tab.

\---

## v0.1.09 — 2026-11-28 — NPCs With Lives (surpass-the-five, slice 1)

* NPC interiority + agency layer (first slice of the NPC program): every soul gets an inner self that shapes attraction, temptation, schemes, and household life. Later slices: scheduling/locations, ruin schemes, fear axis, challenge lives. Design notes: `src/docs/FIVE-GAMES.md`.
* Every soul gets an inner self: orientation, libido, inhibition, wants — `npcSelfEnsure`, converged lazily in `npcAgentEnsure`, carried into world NPCs from suitors. Mutual-attraction gating (`npcAttractedToPlayer`) now shapes romance odds and seduction difficulty; suitor cards show non-straight orientations.
* Temptation arcs: inhibition melts through compliments, gifts, schemes, seduction and training (`npcMeltInh`), crossing guarded → curious → uninhibited with log/news beats; AI persona and owner-chat blocks honor each soul's nature.
* Targeted schemes: `schemePush` with progress % and discovery risk. Befriend-scheme is now a real multi-turn play on a living NPC (completion = devoted friend + prestige), seduction feeds a romance scheme to completion.
* Household management: per-claim house rules (chastity/exposure/speech) + training focus (obedience/poise/arts) with yearly teeth, working-devotee tithes with a yearly summary, owner toggles in chat settings.
* Surface: world rows show inhibition stage, orientation and scheme progress; chat settings show the soul line + owner controls.

\---

## v0.1.08.002 — 2026-11-28 — NPC chat prints their portrait icon

* `renderChatThread` now prefixes every NPC bubble with their portrait icon — greeting, each reply, generated-image bubbles, and the typing indicator — via `npcFaceHTML(n.name)` (photo when painted, initials otherwise). New 24px `.cbub.npcface` sizing so icons sit inline in bubbles instead of full 40px roster size.
* `paintNpc` now refreshes the open chat (`fillChatSettings` + `renderChatThread`) when its portrait lands, so tapping 📸 in the chat title swaps initials → photo instantly instead of waiting for a re-open.

\---

## v0.1.08.001 — 2026-11-28 — Music legs stay on their own screens

* Root cause: `preludePhase` stayed `"auth"` forever after login, so every tap on the main page re-triggered `stageMusic("auth")` (login music over the main score) and the topbar unmute path played the nocturne instead of the main score. `authComplete` now sets phase `"done"`; stage legs only play on their own screens.
* Any tap during the loading motif used to start the main score on top of it. The first-gesture hook now yields while the motif owns the room; the veil lifting hands motif → main at \~7s (was 22s), with a 9s backstop timer.
* Signing out mid-load used to strand the motif under the login music. Sign-out now halts the motif silently before the nocturne starts; re-login goes straight to main (no phantom loading screen).

\---

## v0.1.08 — 2026-11-28 — The World Lives Without You

* Boot contract extended for the new globals; all version surfaces bumped.
* Universe Will 2.0 (causal, not flavor): tide bends salary ±20% (`fateIncomeMult`), health ±1 (`fateHealthDelta`), death saves ∓1 at extremes (`fateSaveMod`), mood ±5 (`fateMoodDelta`). One shared `aiWillLine()` feeds AI prompts, Director state, and the World panel — the cosmos reads as one mind.
* Real history moves markets: `historyEraEffect` (wars/depressions/crashes drag GDP/mood, booms lift) applies in `wTickWorld`, and every year logs its headline into world news (`wHistoryTick`) so each calendar year reads distinctly.
* Dynasty continuum: `dynasty:{gen,founded}` from birth (`life.js`), +1 generation on heir continue with Great Houses carried over (`houses:old.houses`, world ref as before) plus a generation log line; Dynasty modal + World panel show generation/Houses. Old saves converge lazily via `dynastyEnsure`.
* Unified AI mesh: every AI prompt now carries the Will + history line (`aiStateLine` via `aiWillLine`); offline localhost stays first-class via the custom endpoint (keyless, CORS-noted); mod `will:{radiant,dark,still}` flavor joins prompts through `modWillBlocks` (validated, capped, tide-chosen).

\---

## v0.1.07.009 — 2026-11-28 — Legal name change (deed poll)

* NEW verb 👑 Crown → 📛 Deed poll (18+, $500 court fee, once a year): a court dialog takes the new full name (letters/hyphens/apostrophes, first + last required), renames you and the House, updates records everywhere names render (dynbar, obituary/heir flow, AI context), −5 prestige paperwork notoriety, +4 happiness. Family keeps their names — realistic, and the log says so. Cancel or an unchanged name costs nothing.

\---

## v0.1.07.008 — 2026-11-28 — Director newcomers join the normal lists instantly

* Director-added characters join the normal character lists instantly: Now `applySceneFx` runs the same `wSyncNPCs` mirror the yearly tick uses the moment a scene's fx apply, and logs every newcomer ("👋 X joined your life (friend/partner/child/lover) — find them in 🌍 World and 👪 Family"). Covers staged friends, partners, children, and claimed/lovers (via `regLover` → lovers list → same mirror). Newcomers arrive as full world NPCs: chattable, goal-driven, portrait-paintable, living their own lives from year one.

\---

## v0.1.07.007 — 2026-11-28 — Local AI works (keyless endpoints, honest engine picker)

* EMERGENCY FIX (player report: local AI unreachable, picker "stuck on Gemini"). Three real defects: (1) the custom endpoint required an API key, so keyless local servers (LM Studio/Ollama) could never activate — the key is now optional and only sent when set; (2) the status line read "Server Gemini" even where no backend exists — it now reports the effective engine (Perchance built-in / custom / Gemini only when a backend probes reachable), and fresh installs default to Perchance; (3) pasting LM Studio's full `…/v1/chat/completions` URL doubled the path and 404'd — the base is now normalized on save and at call time.
* The engine dropdown now applies instantly on change (no save press needed to switch); Base URL placeholder/labels rewritten for local servers (LAN addresses allowed, exact model id, CORS-must-be-on hint); unreachable local servers now fail with "is the server running, and is CORS enabled?" instead of a bare TypeError. Help text + Anya's offline answer updated to match.

\---

## v0.1.07.006 — 2026-11-28 — AI knows about Fate (director + Anya)

* Director Mode scenes now stage with the Universe Will + real history in the prompt: `directorMechState` carries the current tide (radiant→dark, boons/trials), the active omen, and the in-game year's real headline + era — so staged scenes rhyme with the cosmos instead of ignoring it. One guarded string segment, fully silent when fate/history are unavailable.
* Anya knows Fate too: live player context includes the Will + omen + year headline (AI answers stay in-world), and the offline fallback gains a fate/omen/boon/trial/tide/karma entry pointing at the dynbar chip and World tab (keyword-chosen to never hijack "history"/"will"/"year" questions — those still route to the World/timeline answers).

\---

## v0.1.07.005 — 2026-11-28 — The Universe Will + real history + visible NPC goals

* NEW `src/engine/fate.js`: Fate/Universe Will as a top-level layer above the old personal-fate table — a slow tide (−100…100) that rises with a luminous life (karma, prestige, renown) and sinks with a dark one. Extremes intervene: boons and trials (tiny, logged, at most every 4 years each), milestone omens at life's hinge ages (18/21/30/40/50/65/80/100), faint flavor murmurs otherwise. Ticked once per year from `runYearlySocialSystems` (silent years drift the tide but never log or pay out). Dynbar chip shows the Will (🌌 radiant → 🌑 dark); 🌍 World panel shows the current omen plus the in-game year's real-history headline.
* NEW `src/engine/history.js`: a real-world historical-year engine (1900–2070 headlines + era flavor) — every distinct year reads distinctly in the World panel's "Universe Will + this-year-in-history" block and in fate omen lines, so long lives actually live through history instead of floating in a timeless pool.
* NPC inner lives become visible (gap 3 of the standing dream): 🌍 World roster rows now show each living person's current goal (🎯 detail, pure view — render never creates goals), and the 👪 Family roster shows partner + children goals. Goals themselves still come from the existing agent/drives in `world.js` (unchanged); chat/director/AI prompts already honor them via `npcPersonaLine`.
* Boot contract extended (files + order + globals for `history`/`fate`), load order `yearly → history → fate → events-runtime` so fate flavor can lean on era names.

\---

## v0.1.07.004 — 2026-11-28 — 8,285 events: the mass-content drop

* Content goes 797 → **8,285 events** (7,488 new, validator-clean, zero orphans/mismatches): every life stage gets \~10x variety — baby 222, kid \~969, teen \~990, young \~1,042, adult \~961, mid \~899, senior \~837, mature overlay \~2,953 (professions matrix, world travel, food, neighbors, seasons, sports, craft, spirit, tech eras, fate blessings/trials/omens, 42 historical year-windows 1950–2070 from moon landing to Mars tickets, all year-gated so lives actually live through history).
* NEW authoring pipeline `src/tools/mass-builder.js` + `src/tools/mass-banks/` (11 banks, 144 families): situation-template × slot-matrix expansion with seeded RNG, per-family combo budgets, title+text+outcome uniqueness, automatic builder guards (unfilled-slot detection, fame/prestige set-path routing), and real `effects-validate` gating before anything is written — any grammar slip fails the build, never the player.
* Pack bodies are now minified (`build-events.js` layoutAndEmit; identical after parse, validator-confirmed): mature 2.0 MB for 2,670 events; total packs \~5.7 MB. Loader math re-proven: 34µs compile/event, pool filter + cond eval well inside budgets.

\---

## v0.1.07.003 — 2026-11-28 — Action-Event Engine: every press is an event

* NEW `src/engine/act-events.js`: every verb that does something now produces a VISIBLE outcome, not just a log line. 15 hand-written outcomes per tab (105 verb outcomes + 15 world beats): the press pins an outcome card atop the panel; entries with choices open as full scenes (synthetic `showEvent`, majors-first) with real mini-fx. Online, the text-AI leg writes a bespoke 2-3 sentence narration that upgrades the card (throttled, gen-guarded, cards only — never a modal you are reading). NPCs get circular glow-ring portraits (photo if painted, initials if not) in the roster, suitor cards, and chat header; 📸 tap-to-paint caches into `S.npcArt` (cap 8), partner auto-paints once.

\---

## v0.1.07.002 — 2026-11-28 — Start-screen numbers removed

* The decorative 01/02/03 section numbers on the start screen are gone (they were a leftover template flourish, not meaning).

\---

## v0.1.07.001 — 2026-11-28 — One family name (bloodlines read as bloodlines)

* Family generation now shares surnames: dad's line (dad, siblings, paternal grandparents, you) carries your birth name; mom's line (mom's married name + maternal grandparents) carries her maiden name (`R.momMaiden`, distinct by construction). Newborns take the House name with a sex-appropriate first name (twins too) — so siblings match and heirs keep flowing under one name. NPC mirrors inherit the record names automatically. Old saves untouched (history stays as it was; only new lives).

\---

## v0.1.07 — 2026-11-28 — No other games' names anywhere

* Removed every mention of other games' names from the shipped game (title, tagline, style header, one history line).

\---

## v0.1.06 — 2026-11-27 — Full audit: cross-life AI guard + flatline fix

* Full test pass over the whole game (static + runtime green, bug log 0), with two real fixes below:
* **BUG #1 (real, fixed): cross-life AI contamination.** A director scene staged in life A could resolve after life B started and apply its money/log to B (proven with a held-AI experiment: +$5 landed in the wrong life). Cause: async AI completions never checked life identity — cancellation only came from UI buttons. Fix = ASYNC-GEN GUARD: `\_\_lifeGen` counter + `bumpLifeGen()` in `state.js` (also retires portrait/desc/evImg/chatArt tokens and cancels staged director runs), bumped once per identity change at the top of `afterLoad()` (covers new/load/import/heir/growTo/boot), capture-and-discard in `runDirector` (2 gates), `resolveSceneChoice`/`resolveSceneCustom`, `aiCustomResponse`/`aiCustomEvent`, `fireAIEvent`, the chat-ask funnel, `writeObituary`/`writeLegacySummary`, `chatArt`, plus an S-identity check in `aiAdjudicateBg`. Verified: a held-AI cross-life run is discarded cleanly with the UI reset (no money, no log, no stuck staging), and a same-life scene still applies. Stubbed AI throughout, no quota burned.
* **BUG #2 (real, fixed): flatline at 0 HP didn't kill.** Risk 1 was multiplied by the genetics longevity bend so \~6% of flatlines silently survived, and 0 HP routed into a survivable crisis despite the flatline-kills rule. Fix (`yearly.js`): capture health ≤ 0 at function entry and die inside the existing gate after the undying check.

\---

## v0.1.05 — 2026-11-27 — Choose your person (suitors, casual vs dating, breakup)

* NEW `romance.js`: 💘 Find date opens a suitors modal — 3 faces (name, age, vibe: trait + looks + situation) to look over BEFORE deciding. Each face: 💘 Ask out (dating → partner slot, same odds as before + hotter faces are harder to land) or 🔥 Keep casual (16+, no-strings lover, partner slot untouched). Taken players get honest choices: leave your partner for someone new, or risk an affair (jealousy roll from partner-rel/social/traits — getting caught ends the relationship + scandal).
* NEW verbs: 💔 Break up (end an unmarried partnership cleanly — no more marrying just to divorce), 💘 Commit (promote latest lover to partner), 🚶 End fling (drop the latest casual thing). Answers "can I have more than one relationship?": yes — casual lovers (up to 8, visible in the 👪 Family roster) alongside or instead of a partner, plus the 18+ claims/harem path which still exists underneath.
* Lovers sync into world NPCs (role "lover"), so they render in the roster with 💬 chat like everyone who matters. Anya love entry rewritten with the new flow.

\---

## v0.1.04 — 2026-11-27 — Great Houses (AI dynasties, Renown ladder, Hall of Houses)

* NEW `houses.js`: five AI Great Houses per life (wealth, heads, gene-carrying heirs, traits, feuds, wars) ticked yearly in `runDynastyDepth` (silent-safe; economies lean on the regime, heirs born, heads die and heirs succeed, heirless houses enter purchasable SUCCESSION CRISIS, vacancies refill). 40-entry House Chronicle; ally wars and crises also hit the main log.
* Renown ladder (Unproven→Mythic) ranks your house power against the five; Crown tab shows rank + 🏛️ Great Houses modal (ladder, chronicle, deal buttons). Dealings: ally/aid/sabotage/bid/marry — marriage writes the heir's genes onto the partner record, so children inherit house blood through the normal pregnancy pipeline (verified: twins, 9-locus genotypes, legit).
* 14 `ho-\*` flavor events in the mature pack (797 events, 0 errors). Hall of Houses: opt-in cross-player board (`hallOfHouses/{uid}`, bridge `hallPost`/`hallBoard`, owner-write + signed-in-read rules — re-publish `src/firestore.rules` to enable; signed-out reads fail closed with an honest message).
* Fixed a real `houseName` collision found by the linter.

\---

## v0.1.03.011 — 2026-11-27 — Perchance + Firebase, working together

* Yes, they can: verified the Firebase compat SDKs load inside the Perchance preview (\~150ms, popups allowed), so Google sign-in + Firestore sync run from the live game — only a Firebase project of yours was missing, no platform wall.
* `firebase-bridge.js`: new documented config path `src/firebase-config.json` (template shipped, blank = dormant local-only as before); popup-blocked now falls back to redirect sign-in with `getRedirectResult` completing it on return; `signInWithGoogle` enriches the fixable failures (unauthorized-domain prints the exact host to authorize, provider-off and bad-config each say what to do).
* `auth.js`: new `authWireFirebase()` (once-guard) registers the auth listener at init AND on `ll-firebase-ready`, so a bridge that finishes loading after the gate still signs in, shows Continue-as, and syncs — previously only the init-time race was covered. `src/firestore.rules` shipped (owner-only, matches bridge writes); `src/README.md` gained the 4-step setup (project → authorized domain → Firestore + rules → paste web config).

\---

## v0.1.03.010 — 2026-11-27 — Auth gate matches design (Google row always visible)

* `auth.js`: the Google button + "or cloud sync" divider + upgrade affordance stay visible on every host (Perchance, Pages, file://) exactly like the auth-gate design — no more local-only hiding. Without a Firebase bridge the buttons stay clickable and explain honestly that cloud sync appears automatically on server-hosted builds with Firebase configured; local + guest saves keep working. The gate note is back to the design copy (device saves + Continue with Google to sync autosave/7 slots/achievements/settings to Firestore) and `ll-firebase-ready` simply re-applies the same visible state.

\---

## v0.1.03.009 — 2026-11-27 — Cloud/AI merge (Firebase + Gemini, hardened for all hosts)

* Kept the Google-AI-Studio change set (Firebase Google Sign-In + Firestore cloud sync for autosave/7 slots/achievements/settings, server-side Gemini 4 Hydrogen + Google Search grounding with citation chips in grounding box, timeline analysis and Director Mode), and hardened every leg so the game is identical-or-better on hosts without a server (Perchance live game, GitHub Pages, file://): nothing throws, everything falls back.
* `ai-providers.js` is now a real chain — Gemini server (same-origin `/api/ai/\*`, reached only after a cached per-session probe) → Perchance built-in plugin → optional OpenAI-compatible BYOK — first success wins; BYOK engine form restored in Help (AI Studio had deleted it) with its `boot.js` wiring, plus a chain-aware PONG test reporting the answering provider. FIXED en route: their `aiCfgSave` re-rendered without persisting (engine choice was lost on reload).
* `research.js` is server-first, Wikipedia-second: `/api/ai/ground` when hosted, else the previous superFetch plugin path, else direct CORS fetch to Wikipedia, else empty string. `LL.groundingSources` + citation strip UI kept; `wikiSummary` keeps its signature.
* `auth.js` keeps Google + local + guest, plus: pre-cloud `ll\_accounts\_v1` records migrate transparently on next login (re-hashed into the new store, old record removed); the 5-fail 30s lockout is restored on login/signup; the Google button/divider/upgrade affordances hide with an honest local-only note whenever no Firebase bridge is configured (they reappear on `ll-firebase-ready`); account modal notes the server-only scope of sync.
* NEW `src/engine/firebase-bridge.js` (wired in `index.html`, optional — absent from boot EXPECTs by design): exposes the 11-method `window.LLFirebase` surface (compat SDKs, runtime config via `window.FIREBASE\_CONFIG` or `firebase-applet-config.json`, Firestore native-map encode + 650KB state trim, newer-wins profile). Dormant (undefined) when unconfigured — the whole game guards on its absence.
* `saves.js`: Firestore autosave/slot mirrors stay signed-in-only and debounced; FIXED a mirror gap — cloud-wins branches now mirror back into kv (autosave) and kv slots, not just IndexedDB, so a cloud restore no longer leaves the kv tier stale.

\---

## v0.1.03.008 — 2026-11-27 — Persistent NPC agents

* Memories drive decisions: `npcTrustScore` gates loans (rel 60 → trust 55; grudge blocks even at fine rel) and unlocks unsolicited help; grudges act yearly (rumors, open-rivalry flips); goals conflict with the player (colleague steals a promotion −8 perf, jealous lovers, social undercuts); the nemesis is pinned to rivalry until trust redeems them (`life.js`); the agent tick runs on silent and jail years too, and chat AI sees each NPC's goal + felt stance (`npcPersonaLine`).
* NPCs are now persistent agents (depth inside `world.js` + `render.js` hooks, not a new engine system; all fields lazy/undefined-safe): unique living names, explicit yearly goals with completion rewards, trust/grudge stances learned from everything the player does, and an NPC-NPC bond map along which gossip and grief propagate.
* Memories drive decisions: trust gates loans and unlocks unsolicited help; grudges act yearly (rumors, rivalry flips); goals can conflict with the player; the agent tick runs on silent and jail years too.

\---

## v0.1.03.007 — 2026-11-27 — Yearly systems integration (4 explicit couplings)

* Verdict on her proposal: correct direction, wise with constraints — three axes already had bones; all hooks are depth work (no new systems/fields/grammar, tiny numbers, logged, tested).
* Disease → mortality: NEW `genCrisisMod` (+1 DC per unmanaged sick disease, cap 3; managed/cured add nothing) read by `deathSaveDC`, NEW `genDeathCause` (unmanaged sickness writes the cause, thickheart→saltlung→thinblood→vantier→fading priority) read by `pickDeath` — live modal and silent auto-roll agree. Measured: base DC 12 → sick 13 → managed 12 → 4-sick 15 (cap 18 holds).
* Ownership → events: NEW `ow-alpha-toll` (2+ claims + tension≥50, toll pays tension−25) + NEW `ow-prowess-rumor` (skill≥60 or stamina≥80, fame path); company → standing: profitable years +1–3 prestige by size, public/giant +fame, losing years −1 (`yearlyCompany`, silent-safe; measured +2/+2 when public+giant); pregnancy → actions/events: baby verb refuses double-pay while partner is expecting (real micro-bug: deduped start but still charged $3k), `baby-news` gated on no active gestation (`pregs.length == 0`, pre-gestation-save tolerant).
* Verdict: depth work on three existing axes (no new systems, fields, or grammar; small numbers, logged, tested).
* Content 781 → 783 events (both new in mature 266→268), 0 orphans/mismatches; all 6 eligibility gates verified both directions.

\---

## v0.1.03.006 — 2026-11-27 — External-AI round 3 (20 claims, 5 fixed)

* Fixed: MCP postMessage now same-embedder-only (`window.location.origin` / perchance.org; direct `LL.mcp.handle` unaffected) + header corrected (write tools autosave like normal play).
* Fixed: `ARCHITECTURE.md` §4 rewritten to the actual ageUp order (bus dispatch → wTickWorld → advanceCalendar → body → social → ONE event slot → endYear; jail short-circuit noted).
* Fixed: PCG header renamed to WFC-inspired constrained sampler (ringOk closing-edge validation stands, not full WFC). Fixed: death screen "game legacy score — a game number, not a judgment on a life" + ledger "⭐ Game legacy" (label-only). Fixed: SCHEMA duplicate effects-parse line + fallback size rationale (622KB kept: lazy-loaded, zero happy-path cost, freshness enforced).
* Deliberately unchanged: global shared scope, one-event-modal with quiet years, dual loading paths, AI-text budgets, scope freeze.

\---

## v0.1.03.005 — 2026-11-27 — Family tree audit (2 real issues fixed)

* Tree showed generic "👪 Mom / 👪 Dad" while parents have real names since the genetics patch (roster already used names). Fixed in `openDynasty` (`actions.js`) + mermaid `dynastyGraphText` (`graphs.js`): now "👩 <name> / 🧔 <name>", Mom/Dad only as missing-data fallback SVG node labels.
* Tree kid rows dropped the legitimacy/custody markers the Family-tab roster shows. Fixed: tree kid rows mirror the roster ("⚖️ contested", "🏠 with ex")

\---

## v0.1.03.004 — 2026-11-27 — Hardening plan (lint + soak + validator edge + contracts)

* NEW `src/tools/namespace-lint.js` (worker): comment/string/regex-aware stripping, top-level decl collection, bare-call resolution, cross-file duplicate globals, LL member reads — real tree 44 files / 0 unresolved / 0 duplicates / 0 llMissing (negative probe: all 3 tripwires caught).
* `validate-content.js` now deep-compares every pack-embedded event body vs its `events/\*.json` source (negative tamper-test caught exactly, pack restored byte-identical).
* NEW `src/tools/soak-test.js`: seeded full-life marathon test plus dynasty sprint, with yearly invariants and per-decade checks.

\---

## v0.1.03.003 — 2026-11-27 — External-AI round 2 (8 claims, 7 fixed)

* Fixed **allele-order bug** (real): `inheritGenes` stored hets as Aa or aA raw; salt-lung carrier check wanted exact "Aa" → carriers misclassified as clear. Fix: canonical dominant-first ordering at creation + mutation re-canonicalized + tolerant reads + `genesEnsure` heals old saves (clear→carrier/atrisk only, never sick/managed/cured). Proven: 2000-draw Aa×aa → 50/50, zero non-canonical, both parent orders.
* Fixed **parent-role swap** (worse than stated: fully swapped for female players): `deliverPreg` always passed `S.genes` as dad. Fix: roles resolved from participants (`carrierFemaleFor`: partner record sex / NPC sex / name-list inference, default female) + donor/surrogate founder edges for same-sex; twinChance/mito/X/traits/appearance follow the resolved mom. Proven live both directions (mito + X correct).
* Fixed **PCG ring gap**: closing edge (Dec→Jan + into start month) unchecked despite BASE zeros. Fix: named `ringOk()` over all 12 month-order edges, failed walks retry, exposed as `LL.pcg.ringOk`. Proven: unit true/false/short + 300 live rhythms valid, fallback never hit.
* Fixed migrate stamp-after-failure: snapshot backup restores on step throw and the version is not stamped on partial upgrades.

\---

## v0.1.03.002 — 2026-11-27 — Intro music autostart

* Complaint: intro music only began after clicking, rendering it meaningless. Root cause: browsers block audible `play()` before the first gesture; the overture only started in the tap handler.
* Fix (`prelude.js`): overture autostarts MUTED at load (policy allows muted playback) and unmutes on the first tap (introShowcase path + document-level once pointerdown/keydown → `preludeUnmute`); `stageMusic()` clears muted before play; `musicAllowed()` (user mute) respected — muted users stay silent. Locked-down browsers play muted from load, audible from first tap — the score is underway either way., bootOK, 0 errors.
* Intro music now starts automatically.

\---

## v0.1.03.001 — 2026-11-26 — Diminishing-returns stat balance (emergency)

* Root cause (real, reproduced): stat gains were LINEAR with a hard clamp — school alone gave +3 smarts/yr free (50→95 by 15), repeatable verbs stacked uncapped (study +12/yr, read +9, library +12, jog +12…); any regular play maxed everything by the mid-teens.
* Fix (no save-shape change, no migration): NEW `gainStat(key,delta)` in `state.js` — quadratic tapering on gains (full at/below 50, shrinking with headroom, 6% floor, losses always full); routed across actions, yearly, school, director, appearance, dynasty, world, render, ownership, and event effects. Birth/identity boosts stay linear by design, plus trims on the most efficient free repeatables.

\---

## v0.1.03 — 2026-11-26 — Genetics engine + saving throws for sudden death

* Built the **genetics engine** (NEW `src/engine/genetics.js`, single source of truth): 9 autosomal loci (red hair / freckles / dimples / heterochromia AR, balding sex-influenced, hirsutism AR, twinning AD maternal-effect + Vantier/salt-lung disease loci), 2 X-linked (color-blindness, thinblood), 1 mitochondrial (fading-light), 7 polygenic scores (-1..1: height/tone/build/cog/beauty/metab/longv); founder genotypes from population freqs, kids via segregation (one allele per parent, midparent + noise for poly, 2% de novo); phenotype resolution incl. sex/age (balding stages deterministically by age).
* Fixed **nameless parents**: `R.mom`/`R.dad` are named person records with genomes chained grandparent → parent → player → sibling, plus living NPC mirrors (jobs, savings, chat, death); every NPC carries a founder genome + stable imgSeed (chat/event art no longer reuses the player seed); babies take genes/appearance/sex/congenital traits from the real parents (twins run maternal); heirs continue the bloodline on takeover; roster shows real names + bloodline row.
* Added **sex-aware custom life**: facial-hair section gated for females on the hirsutism gene (reverse-mapped from the chosen look, the gene is the gate); figures/markers filtered; lineage markers + family-illness select write the starting genome, so the designed face and the carried blood agree.
* Added **6 hereditary diseases** (Vantier's decline, salt-lung, thinblood, sweetblood, thickheart, fading-light) with onset windows, yearly onset rates, treat/manage paths, and absolute cure years checked against `S.year` (the future can cure the past); status machine clear/carrier/atrisk/sick/managed/cured on `S.genDx`; onsets only from genotype (never out of thin air), max one genetic event per year, silent fast-forward years only progress, never diagnose; `yearlyGenetics` tick (balding, hirsutism emergence); 🩺 Doctor verb screens the hidden bloodline; longevity genes bend the mortality dice, unmanaged thickheart adds sudden cardiac risk.
* Fixed **silent sudden death** (`src/engine/yearly.js`): the mortality dice now buy a crisis, not a corpse — live years open a 💀 Death Knocks modal (despair deaths 🕯️ The Edge of the Grey) with a visible d20 + stat bonus vs DC on the buttons (fight = health+fitness, calm = discipline+health, reach = social+ties, endure = discipline+health; nat 20 saves, nat 1 fails, health≥80 advantage; DC 10 + age curve + cause weight, cap 18 physical / flat 11 despair); 🕊️ Let go always offered; survival costs injury (12–25 health, +8 stress, −6 happiness, +3 prestige); silent years auto-roll the best bonus off-screen and log the dice; flatline (health 0) still kills outright. Crisis reuses `showEvent` (first-click lock, custom row hidden during crisis, restored on all exits);
* Measured: champ (100hp/60fit, 30yo, DC 12) survives 1876/2000 (93.8%); frail senior (75, DC 13, −3) 465/2000; all-50s 40yo 915/2000 — rare crises (\~0.4%/yr) so lifetime impact is small.
* Fixed stale modal on restart: starting a new life now closes any open event modal.
* Genetics rules verified: exact segregation, sex gating (female + hirsutism keeps beard), named-parent chains, disease paths, birth resemblance; old saves convert cleanly.

\---

## v0.1.02 — 2026-11-25 — Official version stamp + Director \& safety pass

* Declared the canonical game version **v0.1.02**, stored as `LL.APP\_VERSION` in `src/engine/migrate.js` (single source of truth, alongside the numeric save/content versions).
* Surfaced the version in 5 places: `main.pjs` header comment, start-screen footer ("· v0.1.02"), MCP `initialize` server info, `src/README.md` title, `src/docs/ARCHITECTURE.md` title.
* Fixed **Director Mode defect 1**: opening it with no live life silently did nothing — now toasts "✨ Start or load a life first — Director needs a soul to direct."
* Fixed **Director Mode defect 2**: unbounded AI waits wedged the modal for up to \~300s — staging is now bounded (scene \~90s + repair \~45s, then deterministic fallback), narration capped at 25s, with an elapsed ticker and an honest "\~90s max" label.
* Added **✖ Cancel** to Director staging: a run-token (`directorRunId`) drops late AI results and restores the UI, plus a token bump drops late-arriving art.
* Added **Director minor safety**: a MINOR RULE sentence is appended to all 4 Director AI tasks when the soul is under 18 (non-graphic/implied, mechanics intact).
* `paintScene` now **skips sexual-scene art for minors** (keyword-tested; dates, kisses and romance are unaffected) and the loader says so honestly.
* Added **FTUE**: a first-life-only birth-log orientation tip (`ll\_ftue\_v1` flag, never repeats) plus a pulsing gold ring on the Age+ button while under age 3 (reduced-motion safe).
* Fixed the **stale-face portrait bug**: changing identity (new life / load / heir / growTo) now clears the old portrait instantly and shows the new life's avatar until the fresh paint lands — previously the previous face lingered 8–120s and read as "my choices were ignored".
* **Pro audio compression**: music re-encoded to 128k MP3 and the 12-file SFX bank to 80k mono MP3 (\~35% smaller: 7.2MB → 4.7MB), with per-file gapless-trim offsets measured at encode time.
* Swapped the favicon to a permanent PNG (`src/images/favicon.png` → uploads URL), wired into `$meta icon`, render-time favicon, static `rel=icon` and `apple-touch-icon`.
* Trimmed the `#app` bottom blank band (110px → 48px) and the footer to a single line.

\---

## v0.1.01 — 2026-11-24/25 — Architecture, providers, performance

* Added a real **ECS layer** (`ecs.js`): recycled entity ids, bitmask components, column stores, cached queries, named systems — market tickers and NPCs run as entities.
* Added **EDA + CQRS-lite bus** (`bus.js`): `dispatch({type})` commands (act/age with timing), append-only event journal, pure `query()` reads, projection read-model (acts/ages/ticks/births/deaths).
* Added **WASM RNG** (`wasm/rng.wasm` + loader): xorshift + gaussian, validated over 20k draws, reseeded per soul at birth; central `rnd()` routes through it with a Math.random fallback.
* Added **WebGPU compute** (`compute.js`): WGSL `gbmBatch` + `lerpBatch` kernels with typed-array CPU fallback; fixed 3 real GPU bugs live (float-corrupted u32 uniform, stripped `vol` binding breaking auto-layout, STORAGE buffers missing COPY\_DST) — GPU now bit-matches CPU.
* Added **CG-WFC year-rhythm + LLM guidance** (`pcg.js`): 12-month transition ring modulated by life context, deterministic per life+year, one log line per year; `modifiersFor` (income/stress/health/ mood/GDP) wired into work/body/money; `eventWeightMult` (0.35–2x, never suppresses key events) wired into event selection; plan lines feed AI prompts and the Director STAGING PLAN.
* Added **MCP JSON-RPC 2.0** (`mcp.js`): 14 tools (life.new/act/actMany/age/status, market.status/tick, world.news, npc.list, pcg.guide/plan, bus.journal/projection, log.tail) + 6 resources + prompt templates; fixed a self-echo storm (replies re-processed as requests) by handling method-calls only.
* Drove the architecture into the sim (no new files): NPC aging/economics as ECS systems, social drift as one compute batch, ageUp/endYear on the bus, rhythm line in every AI prompt tail.
* Added the **AI provider registry** (`ai-providers.js`): Perchance built-in default + optional OpenAI-compatible BYOK endpoint (key in localStorage only, test-both button, third-party notice), auto-fallback chain, stoppable, vision-Blob support — all 19 `aiText` call sites behave identically.
* **Audio overhaul**: replaced the flaky embedded-radio player with shipped MP3s — cinematic ambient score + intro/auth/loader legs with crossfades — plus a 12-file synthesized offline SFX bank, a stall watchdog (frozen-clock retry), and a fixed loader-poison bug.
* Built the **cold-open prelude**: ember canvas + drawing crown intro, staggered title reveal, auth screen (device-local accounts with salted hashes + lockout, guest mode, sessions), \~6s cinematic loader with staged captions; music follows every leg.
* Added **500 new events** (281 → 781 unique, 0 validator errors; under-18 batches carry zero adult tags) and the **dedup `mature` pack layout** (content v3 → v4: buckets carry only exclusives, everything else 18+ lives once in `mature`, lazy-loaded at 18) with a brute-force 0-orphan proof.
* Added offline support: `#offlineBar` + online/offline listeners and Help copy.
* Wrote the **ARCHITECTURE.md** one-page contract (load order, save contract, tick order).
* Shipped the **mod system** (`mods.js`, `MOD\_SCHEMA = 1`): repo mods + pasted-JSON data (400KB cap) across 5 surfaces (bucket events, tab verbs, yearly twists, AI flavor, repo-script hooks), quarantine-first validation, Help UI with enable/disable/remove.

\---

## v0.1.00 — 2026-11-24 — Systems expansion + fairness + resilience

* Built the **schema version + migration system**: `SAVE\_VERSION` 7, `CONTENT\_VERSION`, `EVENT\_SCHEMA`, ordered idempotent steps (never edited in place), downgrade/"newer" guards, corrupt-save gate, per-event schema upgrades, `migration-test.js` (36/36); validator and build-events derive versions from `migrate.js` instead of hardcoding.
* Fixed **image generation end-to-end**: basic-leg-first race (advanced joins as backup), per-attempt timeouts, prompt caps, null-safe fallbacks, tap-to-retry loaders, avatar fallback for portraits, and a 🎨 Art toggle for fully offline text-only play.
* Fixed the **passive death spiral**: unemployed adults earn day-labor food money, homelessness quarters living costs and freezes debt interest, stray negatives fold into debt at year start, and 💸/health/stress warnings name the remedy (Jobs / Side hustle / Doctor) — neglect now kills slowly with notice instead of silently at 27.
* Added the **company war**: rival firm per company (growth, poaching, price wars, hit pieces), hostile buyout bids at 1.25x when dwarfed (accept 🤝 premium sale / snub 🦁 +hostility), gang-heat raids on company cash (security halves), buyout achievement.
* Added **gestation/custody**: conception → 3 trimesters → delivery (miscarry risk, 12% twins), legitimacy + affair scandal/karma, divorce per-kid custody rolls (money/prestige/karma/luck), sue-back verb, prenatal care, $3k yearly support.
* Added **16 achievements** (localStorage store, toast + milestone log, dynasty-grid rendering with top-4 collapsed view) and the **nemesis arc** (heat 0–100, yearly beats, 3 endings: bury/expose/ruin).
* Added the **death ledger** (peak net worth, lovers, corruption, nemesis outcome, milestones) with 📋 Copy, plus **typewriter event streaming** (click-to-complete, reduced-motion instant).
* Made chat **epic multi-bubble**: fast first message, per-leg bubbles, dynamic length (standard \~900 words / `/long` 2000+ / `/short` brief / `/medium`), Continue appends, Retry regenerates, `/world` narrator chapters, `/img`, `/clear`, `/help`, autocomplete dropdown.
* Fixed **event portraits**: composition-first prompts (wide shot, everyone visible, never a close-up) with fresh per-call seeds for scenes/events; portraits keep the locked identity seed.
* Expanded **appearance DNA v2**: 20 skins, 18 eyes (incl. heterochromia), 12 builds, 7 heights, 10 figures, 24 hairstyles, 22 hair colors, 8 lengths, 12 faces, 11 facial-hair, 19 marks, 14 styles, 12 voices — heritage-correlated pools, stat weights with live modal preview.
* Set the **portrait repaint cadence**: refresh on age-gap ≥3, every developmental tier change, job/partner/kids/house change, or after any failed generation (retry next year, never 5 frozen years).
* Hardened **saves for sandboxed iframes**: 4-tier chain (kv-plugin → native IndexedDB mirror → localStorage → in-memory) with 8s-raced newer-wins adoption, so a blocked store degrades to "Download save" instead of losing lives.
* Gave **every AI call a timeout** with stop-first semantics (fixed a plugin quirk where `.stop()` resolves instead of rejecting) and reachable deterministic fallbacks for biography, obituary, NPC chat and Director custom scenes.
* Added **bug-watch**: console/error/rejection capture, 5-year auto-report toasts, topbar 🐛 badge (hidden at rest) + error-log modal, Help entry point, auto-mode that skips open modals.
* Added the **boot health check**: 40+ files, key globals, versions and load sequence verified with `\_\_LL\_BOOT\_OK` / `\_\_LL\_BOOT\_MISSING` and a recovery banner that names what's missing.
* Adopted **remember-plugin** (tab + fate realm survive reloads), **mermaid dynasty/divergence charts**, lazy **community guestbook**, and **Wikipedia grounding** (≤280-char cached summaries, fictional worlds labeled inspiration-only).
* Removed the confusing chapters stage, hid the AI pill from the topbar, made crimson the default theme, fixed the 640px music-iframe overflow and the forced-dark-controls bug.
* Made senior risk frailty-scaled: natural lives land \~80–95 (proven alive to 105).
* Hardened load order (I18N null-guards, FX binding, sequence check, every file registers last so half-loaded files read as missing).

\---

## v0.0.01 — First playable life sim

* Core **birth → death loop**: heritage traits, childhood → school (majors, scholarships) → 40 careers → love/weddings/twins → feasts, hunts, elections, startups → fame, prestige, dynasty, heirs → ribbon + AI obituary.
* **Yearly pipeline**: world tick → jail short-circuit → calendar → body/work/money → social/family/ fate → events → endYear (story, ambition, burnout, history, autosave, render).
* **Event engine**: age-bucketed packs with weighted picks, preconditions, multi-choice outcomes, once-per-life and yearly budgets, anti-repeat rotation.
* **AI biographer** (life story, yearly beats, obituary) + **photorealistic AI portraits** on a locked seed with appearance DNA for consistency + cinematic event stills.
* Start screen (random + custom lives, quick-start presets, theme picker, "How a life goes" card), **8 game tabs** (activities, education, money, health, social, family, crown, world), create-a-life modal with 205 countries and heritage picks.
* Jail + underworld + crime sprees, stock market (10 tickers, dividends, analyst outlook) + companies, NPC life sim (jobs, marriages, babies, deaths, rivalry, rumors), world timeline with divergence tracking, Anya help guide.
* Dark/light themes, EN/ES i18n beginnings, music + SFX, full birth-to-death playtests green.
* 7 save slots + autosave (localStorage) with download/import.


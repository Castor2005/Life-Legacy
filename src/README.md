# Life \& Legacy — Life Simulator (v0.1.11)

Version history: see `CHANGELOG.md`.

Browser life-sim: born with heritage traits → school (majors, scholarships) → 40 careers → love/weddings/twins → feasts/hunts/elections/startups → fame, prestige, dynasty, heirs → ribbon + AI obituary.
Photorealistic AI portraits (locked seed + appearance DNA for consistency) + cinematic event stills.

## Files

* `index.html` — layout (start / game / death screens + modals)
* `src/style.css` — dark/light theme, responsive
* `src/style.css` — 5 themes (Midnight, Ivory, Parchment, Crimson, Abyss), responsive
* Start screen: single primary CTA (Begin a random life) + custom life; quiet row (Continue/Saves/Help/language); quick-start presets (Peasant/Royal/Chaos); visual theme picker; "How a life goes" timeline side card; Last-soul continue card fed by autosave (prefers the live life in memory). Achievements collapsed to top-4 (unlocked first) + Show-all toggle. Space bar ages a year. Topbar tagline shortened; dynbar is minimal (name/age/money/prestige), hidden on the front page so it never shows a stale life, and sticky in-sim; on phones the topbar is one scroll row with secondary controls behind a sticky ··· button.
* `src/i18n.js` — UI chrome in EN/ES/FR/PT/RU/HI/ZH (life stories stay EN)
* `src/data.js` — countries, jobs, houses, cars (+ traits/focuses/decisions/backgrounds/history; split into `src/data/\*.js` next)
* `src/content/` — 8,777 events as individual JSON files (`events/\*.json`: \~800 hand-authored + \~7,970 from the mass-content pipeline `src/tools/mass-builder.js` + `src/tools/mass-banks/` 01–15, validator-gated; `src/tools/stateful-pass.js` enriches the back-catalog in place — once-per-life gates on permanent-consequence events, debt-spiral flags after big losses — then `build-events.js` `dedupeAdultPacks` re-homes everything), 8 packs (`packs/\*.json`: 7 age buckets baby/kid/teen/young/adult/mid/senior + the `mature` overlay; files: baby 222 / kid 1188 / teen 1331 / young 971 / adult 901 / mid 840 / senior 769 / mature 3110), single `index.json` (contentVersion 4, must match `LL.CONTENT\_VERSION`) listing every pack, grammar + version/migration contract in `SCHEMA.md`. Dedup layout: buckets carry only exclusive events; everything else 18+ (all sx-/ow-/ex-, multi-bracket standards, 18-spanning boundary events) lives once in `mature` (lazy-loaded + cached at 18). The engine only reads and executes these — no game logic in content. Event files may carry `"schema": N` (default 1, must be ≤ `LL.EVENT\_SCHEMA`); old files upgrade through `LL.EVENT\_MIGRATIONS` on load. (Legacy `src/events.js` removed after cutover; a copy is kept as a chat attachment backup.)
* `src/engine/\*.js` — 53 files (52 loaded scripts + generated `content-fallback.js`; 51 modules in the boot EXPECT order: core → utils (pure; central sim RNG routes through WASM when ready) → state → migrate (versions/gates + checkS spine/typo tripwires) → ecs (DOD/ECS core: recycled ids, column stores, cached queries, named systems — market tickers + NPCs run as entities) → bus (EDA + CQRS: act/age commands, world.ticked/year.committed/life.born/life.died/log.appended events, projection read-model, pure queries incl. soul/market/rhythm) → effects-parse → effects-run → effects-validate → sex-events → appearance → genetics (appearance-DNA inheritance) → ai-core (aiPrompt = preamble + log + state + grounding + PCG guide + plan line + bus tail + mod flavor; aiText routes via the provider chain) → ai-providers (routable text adapter: Perchance built-in default + optional OpenAI-compatible BYOK endpoint, chain with auto-fallback, chain-aware .stop) → research → life (newLife reseeds WASM per soul + emits life.born) → yearly (ageUp dispatches silent flag; salary/stress/health lean with PCG modifiers; endYear emits year.committed) → history (real-world year engine 1900–2070: headlines, eras, divergence) → fate (Universe Will tide/boons/trials/omens + streak governor) → events-runtime (fireEvent weights by PCG lean/never lists) → mods (MOD\_SCHEMA registry: repo src/mods/ + player pasted-JSON, validated like core, quarantined on failure; 5 surfaces — events, tab verbs, yearly twists, AI prompt flavor, repo-script JS acts; enable/disable/remove in Help without reload) → portrait → ai-actions → director (runDirector honors STAGING PLAN; bounded waits + cancel token) → dynasty → houses (Great Houses ledger + player chronicle) → ownership → death → actions (doActInner executor + doAct wrapper: a verb that grew the log narrates via act-events) → act-events (Action-Event Engine: 15 hand-written outcomes per tab as pinned cards + choice scenes via showEvent + online AI bespoke narration; NPC glow-ring faces with tap-to-paint, cached in S.npcArt) → romance (romance odds, seduction, befriend/romance schemes) → world (market ECS + gbm kernel; NPC ECS npcAge/npcEcon + compute.lerp social batch; PCG macro nudges; world.ticked emit) → drives (NPC autonomy: ambition/greed/malice/sociability/loyalty drives + yearly ticks + gossip diffusion) → render → dossier (👤 NPC person-view: bars, tabs, targeted schemes) → intimacy (interactive 🔥 night engine: moves, statuses, mid-scene choices, group nights) → saves → ui → music → creator → community → graphs → vfx → anya → wasm (rng.wasm xorshift + reseedWasm per life) → compute (gbmBatch + lerpBatch WGSL kernels, WebGPU with CPU fallback, GPU bit-matches CPU) → pcg (WFC-inspired rhythm sampler + modifiersFor/eventWeightMult/planLine + agentPropose) → mcp (14 tools: life.actMany/world.news/npc.list/pcg.guide/bus.projection + 6 resources + prompts/get) → prelude → auth → boot (51 modules + sequence + reseedWasm check; online/offline listeners + offline bar). Shared scope: classic scripts in index.html order; `LL.files` load registry (each file pushes as its LAST line, so partial loads read as missing; boot also verifies sequence).
* `main.pjs` — meta + name lists

## Data-driven content (engine reads it, never hardcodes it)

* **Authoring**: events were migrated one-time from legacy JS closures by `src/tools/build-events.js` (acorn-based, runs in an `execute\_js` worker: `build({write:false})` dry-run reports residue, `build({write:true})` emits files only at zero residue). New events are hand-authored JSON validated by `src/tools/validate-content.js` (worker: parses with the real engine grammar, checks required fields/valid effects/pack coverage/fallback freshness; 8,777 events, 0 errors). Mass content comes from `src/tools/mass-banks/` 01–15 through `mass-builder.js` (seeded, validator-gated at build), and `src/tools/stateful-pass.js` enriches the back-catalog in place (once-per-life gates, debt-spiral flags; idempotent, validator-safe). NOTE: `dedupeAdultPacks`' brute-force proof now covers legacy events only (new files are additions, checked by validate-content coverage) — see the comment in `layoutReport`.
* **Runtime**: `events-runtime.js` loader fetches the current age pack from `src/content/packs/` (+ prefetches the next bucket; + the `mature` overlay once, cached, from age 18), compiles via `LL.fxRun.compileEvent` into the legacy `window.EVENTS` shape `{id,minAge,maxAge,title,text,choices\[{label,hint,fx}]}` (deduped by id), so `fireEvent`/`showEvent` are untouched. If pack fetch fails, the generated `content-fallback.js` snapshot is lazy-loaded once via script injection.
* **Parity**: `src/tools/parity-test.js` (page\_eval harness: 6 mock states covering all age ranges, identically-seeded RNG, cond + outcome + canonicalized-state comparison; asserts coverage via `comparedEvents`/`comparedPairs` + an `ok` flag so an unloaded-content 0/0 run fails instead of passing) — 266 fx comparisons green across 162 loaded events (of 8,777 total; the rest are age-gated out of the live pool), 0 cond mismatches, plus a full-content compile check over all 8,777 events.
* **Stress routing**: JSON `stat{key:stress}` effects write the top-level `S.stress` meter every system reads (fixed in `effects-run.js`; previously they landed in an unread `S.stats.stress`). `co-burnout`'s precondition now targets the `stats.discipline` leaf (a whole-object `stats >= 65` comparison could never fire), and the validator rejects value comparisons on whole container objects.

## State

Single mutable global `S` (kept intentionally — future modules take `S`/slices as args).
Silent fast-forward (`growTo`, custom start ages) applies off-screen self-care (body/mood drift to healthy baselines, no silent debt, `growShield` suppresses death rolls) and arrives with clamped floors — a start age never delivers a corpse.
Yearly pipeline (`ageUp`): ensure world → jail short-circuit (`serveJailYear`) → `advanceCalendar` → `runYearlyBodySystems` (school/work/money/body; death exits via `die`) → `runYearlySocialSystems` (family/lifestyle/fate/world-life) → `runYearlyEvents` (kids flavor + event/AI rolls) → `endYear` (story/ambition → `applyFlagOverrides` → `handleBurnout` (stress 100 snaps by trait: social binge / work collapse / furious blowup / silent retreat; named stages on the Health tab) → `recordYearHistory` → autofocus → save+render).
Fairness rails (so neglect is miserable, never instantly fatal): unemployed adults cover food via day labor (living costs net to \~zero, extras still bite); couch-surfing quarters living costs and freezes debt interest (balance waits, no compounding doom); broke life logs a 💸 warning naming the remedy (💼 Jobs / 💪 Side hustle) alongside the health/stress warnings; freak bolt is adults-only; senior age-risk scales with frailty, not candles (fit 75yo resists like a fit 75yo — verified lived curves: neglect → 40s with warnings, employed → 80s of old age, optimal → 80-95, engine/content proven to 105 with save round-trip at 100). Sudden death is never silent: the mortality dice open a 💀 crisis (the year's event) with a visible d20 saving throw + stat bonus vs DC (nat 20 saves, nat 1 fails, health≥80 advantage; fight = health+fitness, calm = discipline+health) and real choices — Fight / Stay calm / Let go (despair deaths get Reach out / Endure / Let go at DC 11); survival costs injury + stress; silent years auto-roll off-screen. Flatline (health 0) still kills outright — the decay + warnings were the interaction. Event modal choices lock on first click (no double-apply). `sex-events.js` aliases the global `rName` as `randName` (the name only existed as an expression helper).

## Genetics engine (`src/engine/genetics.js` — the Genitics patch)

* One genotype model for the player, every NPC, and every baby: 9 autosomal loci (red hair / freckles / dimples / heterochromia / sex-influenced balding / hirsutism / maternal twinning — all real Mendelian dominant/recessive — plus 2 disease loci), 2 X-linked loci (color blindness, thinblood), 1 mitochondrial line (fading-light), and 7 polygenic scores (-1..1: height/tone/build/cog/beauty/metab/longv). Founders roll from population frequencies; children segregate properly (one allele per parent, midparent + noise for poly, tiny de novo rate) — probable looks, never a copy.
* Hereditary disease book (6 entries: Vantier's decline, salt-lung, thinblood, sweetblood, thickheart, fading-light) with onset windows, yearly onset rates, treat/manage paths, and absolute cure years checked against `S.year` (the future can cure the past). Onsets fire only when the tree says so (affected/at-risk genotype, never out of thin air), at most one genetic event per year, never in silent fast-forward years (those only progress). Status machine per disease (clear/carrier/atrisk/sick/managed/cured) rides on `S.genDx`, backfilled for old saves — no save bump.
* Sex-aware custom life: facial hair shows for males + "other" always, but for females ONLY with the hirsutism marker checked (the gene is the gate); figures filter by body; 6 rare lineage markers + family-illness select write the starting genome (the chosen look is reverse-mapped to a consistent genome first). Longevity genes bend the mortality dice; unmanaged thickheart adds sudden cardiac risk; balding stages deterministically by age; doctors screen the hidden bloodline (🩺 Doctor verb reveals carriers).
* Parents are people: `R.mom`/`R.dad` are named person records (player-pool traits, genomes chained grandparent → parent → you, siblings share the draw) with living NPC mirrors (jobs, money, chat, death). Babies inherit genes + derivative looks + congenital traits from the real parents (twins run maternal); heirs continue the bloodline; every NPC carries a genome and its own stable portrait seed (chat portraits no longer reuse the player's seed).

## Living world (S.world, ticked every year)

* **Economy**: GDP/inflation/rates/mood + regime Markov chain (boom/stable/recession/crisis); Grand Index + housing index; salary raises scale with GDP; house values follow the housing index; living costs scale with inflation.
* **Stock market**: 10 tickers (NovaTech, Helios Green, DailyBread, CuraMed, Granite Bank, Terra REIT, Ore \& Oil, Pixelplay, Koin, Calm Utilities) with GBM prices, beta, dividends (paid in cash), breakouts/busts. Old index-fund/crypto bags follow the index/Koin; NEW per-ticker share holdings (Buy $500 / Sell half) in the 🌍 World tab, plus analyst outlook (AI, fallback computed).
* **NPC life sim**: parents/neighbors/mentor/rival seeded at birth; friends/partner/children reconciled yearly; colleagues/roommates/neighbors/fans spawn through life (cap 24). NPCs age, work, drift, marry, have babies, move, die; married partners contribute household income; rivals scheme. Interact: chat/gift/insult/loan/AI catch-up. Persistent agency: living names stay unique (stable identity); every NPC holds an explicit goal (career/wealth/family/love/fame/rivalry/peace) pursued every year with completion rewards, a trust/grudge stance learned from everything the player does to them, and NPC-NPC bonds along which gossip and grief propagate. Trust gates loans and unlocks unsolicited help; grudges act (rumors, open rivalry); 😨 fear buys compliance at a price (quieter schemes, easier loans — but the terrified flee or report); goals can conflict with the player (lost promotions, jealous lovers, social undercuts). The agent tick runs on silent fast-forward and jail years too, and chat AI sees each NPC's goal + felt stance.
* **News**: regime-aware world events + AI headline every 4 years/regime change (toggleable, silent-safe, all fallback-templated). AI prompts include market + people context.
* Old saves upgrade stepwise (world + shares land in the v6 systems step) with silent fast-forward; ticks markets/NPCs/news with no AI and major-only logs.
* **Timeline vs real history** (`GDATA.history`, 50 events 1903–2024): sim/real date recognition (SIM year · REAL year · mirroring vs beyond-history); per-domain divergence scores (war/politics/tech/economy/science/culture) fed by world events, fame, prestige, wealth, custom worlds; yearly divergence snapshots so past events are judged by the world as it was that year (ripple-correct); inevitable / diverted / averted statuses with generated alt-text; deterministic state-conditioned hypothetical futures past the real date; full-text + year + year-range + status search in the 📜 World Timeline modal; AI divergence analysis with forecasted ripples (fallback computed).
* **Service years**: war years (1914–18, 1939–45, Korea, Vietnam via `eraFlags`) draft 18–25s for a 2-year hitch; 🎖️ Enlist (Rule, 18–35) volunteers anytime. `serviceTick` in `fateWill` (silent-safe, jail-pauses): +4 discipline/fitness, +$2k/yr, wounds (12%: −8 health, +4 prestige) and decorations (3%: −20 health, +25 prestige), discharge +15 prestige +3 fame. Lazy `S.flags.service/drafted`.
* **Office terms**: winning 🏛️ Run for Office (Rule, $10k campaign, clean record + 40 karma + high social → Mayor/Senator job) starts `S.office {seat, years, terms}`. `yearlyWork` pays +10 prestige +2 fame yearly, scandals stalk dirty office-holders (record or karma<40, 20%/yr: −30 prestige, −10 fame), and every 4th year is re-election (social + prestige vs the voters — win another term, lose the office, always logged). A named rival now contests every cycle: mid-term smears (−6 prestige, −5 edge, logged) and election math (score minus foe strength) — 📣 Campaign (Rule, office-holders, $1k, once a year) banks +10 edge per year, so working incumbents survive. Silent-safe routine, loss never silent.
* **Golden years** — 🏖️ retiring at 55+ banks 30% of final salary as a yearly pension ($1.5k floor, lazy-filled for old saves, decade milestones logged) and opens 🌻 Garden mornings (Health tab, 3/yr: +health/happiness, −stress, Satiation refill) — old age with compound interest.
* **Midlife** — 🏎️ one episode on the first birthday at 40–49: a cherry-red convertible (or the math, if broke), a marathon (glory at 50+ fitness, mile 9 otherwise), or a week of soul-searching. One-time milestone, logged even in fast-forward.
* **Off-world**: live into the future and Activities opens the sky — 🚀 Suborbital hop (2030+, $25k/yr, +5 fame +20k followers), 🌙 Lunar stay (2040+, $100k/yr, +40 prestige +10 fame), 🔴 Mars settlement (2060+, $500k/yr, +100 prestige +20 fame +500k followers). Year-gated inside the verbs (toast before their era), 3h time cost, Satiation refills, count as vacations for achievements.

## Custom lives (Custom Life modal — every choice bites)

* Identity: names, bio sex, gender identity, sexuality, **race** (Black, White, East/South/Southeast Asian, Middle Eastern, Latino, Pacific Islander, Indigenous, Mixed, Other — stat-neutral by design: portrait + AI prose only; **Mixed** opens father's + mother's heritage picks, shown as "Mixed (A × B)"); **country** (205 options: all UN members + Vatican, Palestine, Taiwan, Kosovo, Western Sahara, Cook Islands, Niue, Somaliland, Northern Cyprus, Transnistria, Abkhazia, South Ossetia); city, religion, family wealth.
* Appearance DNA v2 (height, build, figure, face shape, skin, eyes, hair style/color/length, facial hair, distinguishing marks, style/grooming, voice): every axis feeds the photorealistic portrait + event/director/chat-illustration prompts (identity-first `identityLock` + `promptAppearance`), every AI description (`aiStateLine` "Looks:" line + biography clause), and NPC reactions (yearly `apprCompliment` encounters + `apprKicker` befriending lines). Stat weights in `APPEAR\_MODS` applied by `applyAppearanceMods`, previewed live in the modal (`#apprFx`). Skin/hair pools correlate with heritage; old saves migrate with filled defaults. Custom-life designer offers 20 skins, 18 eyes (incl. heterochromia), 12 builds, 7 heights, 10 figures, 24 hairstyles, 22 hair colors, 8 lengths, 12 faces, 11 facial-hair, 19 marks, 14 styles, 12 voices.
Create modal sections: identity (above + DOB that gates the rest); appearance (above); lineage (4 era-neutral backgrounds with hidden mechanics + free-type Custom Past, AI-adjudicated); traits (pick ≤3 personality + ≤1 congenital ★, incl. nemesis/trustfund/frail★/titan★ which drive fate: rival events, +$2k/yr, health drain, infinite-stats lock); attributes (30-point buy, max +10/stat); ambition (6 fixed dreams + 🎯 dictate-your-own: any stat to 80 via New ambition in Rule — auto-checked yearly, +100 prestige + full happiness on fulfillment, unfinished dreams pass to heirs).
* DOB (MM/DD/YYYY + calendar picker) derives birth year + sim start (birthYear + start age); country list is era-accurate for the DOB (static DB: MODERN\_FROM + historical states — Raj, Ottoman, Russian Empire, USSR, Yugoslavia, Czechoslovakia, Prussia, Kashmir Disputed — + curated regions/cities; everywhere else free text). Country/region/city stay locked until a valid DOB is set.
* FTUE: first life on a device gets one 🧭 birth-log orientation line (flag `ll\_ftue\_v1`, never repeated); every life gets a pulsing gold ring on ⏳ Age+ while under 3 (`ftue-pulse`, reduced-motion safe).
* In-sim Focus system: era + background generate an extensive focus list per life (`FOCUS\_X` + 6 classics); one interactive focus plaque on screen opens the focus-tree modal (trunk-and-node styling); switch anytime; ✍️ Dictate accepts free text (AI assigns an existing focus or forges a custom one, keyword fallback offline); AI auto-suggests a situational focus when unfocused past age 12 (throttled, silent-safe). Legacy gates (mogul/athlete/…) resolve through focus tags so extended focuses count.
AI sees roots/ambition/nemesis in every prompt + biography.
* Tabs: 🎯 Activities, 👥 Social, 👪 Family (roster of parents/siblings/grandparents/partner/children with jobs, rel and 💬 chat + 🌳 family-tree entry rooted at the earliest known generation; weddings, babies, adoption, will, heir…), 🎓 Education (school actions + 🔒/🎓 Higher-education block: college + 13 majors unlock after finishing high school; work actions included), 💰 Money, 🏥 Health, 👑 Rule, 🌍 World. All tab actions carry min ages and stay hidden until reachable (babies see Nap/Tummy time; weddings, jobs, college surface at 18/17…); death screen's button (with inheritance preview) returns to the front page. Clicking the 👑 logo or "Life \& Legacy" title anytime autosaves a living sim (toast confirms) and returns to the front page. Heir continuation: estate share of net worth split among children (90% with will / 65% without, house+car kept only with will) under the house ⚖️ succession law (equal shares default; primogeniture forces the eldest with a double share; designated heir takes double — decreed in 🌳 Dynasty for $1k), 70% prestige +15 will bonus, 25% fame (cap 25), full renown, 45%-per-trait inheritance, surviving partner/siblings/grandparents carried with realistic rel, unfinished ambition + nemesis/trust fate may pass on, world/markets/timeline persist, AI "inherited legacy" summary prepended to the new biography.
Old saves upgrade stepwise via the `SAVE\_MIGRATIONS` registry in `src/engine/migrate.js` (`migrateSave()` on every `afterLoad()`); damaged slot/autosave/import data is rejected with a reason instead of loading (`validateSave`).

## AI features (ai-text-plugin)

* Event modal: ✏️ Custom Response (AI adjudicates full Director-format outcome JSON + ownership keys, applied via `applySceneFx` with `fallbackDirectorFx` backup), 🌟 Custom Event Idea (AI returns full event with 2-3 resolved choices; choices may carry ownership keys, applied via `applySceneFx`).
* Prompts share a static game-master prefix (`aiPreamble` AMORAL MODE + EXTREME REQUESTS clean-staging block); dynamic char state appended at end (`aiStateLine` incl. OWNERSHIP line with per-claim mode/stage/ob/own/brk/corr/rank/preg + extreme-path hint).
* Real-world grounding (`src/engine/research.js`, super-fetch-plugin): `ensureGrounding()` fetches Wikipedia summaries of the current job + home place (2 fetches max, \~9s timeout each, session-cached, throttled, never throws; fictional custom worlds labeled inspiration-only) into `LL.groundingText`, which `aiPrompt()` appends before TASK — all 18 text call sites inherit it with no prompt-shape changes.
* Provider registry (`src/engine/ai-providers.js`): every `aiText()` call routes through `aiProviderText` — Perchance built-in default (zero config, behavior-identical to the old direct call) plus an optional OpenAI-compatible endpoint (Help → 🤖 AI engine: base URL + model + BYOK key in localStorage only, both-engines test button, third-party notice at the point of use). Chain = active → other-if-configured → caller fallback; narration calls stay short-capped, staging stays bounded + cancellable. Images always use the built-in art pipeline.
* Offline is a valid state: all content/art/music ships in `src/`, saves are local; `online`/`offline` listeners drive `#offlineBar` + toasts (`renderOffline`, boot.js); the perf harness's offline drill (network + AI stubbed dead, 10 years) must stay at zero throws / zero stuck spinners.
JSON extracted via first-`{`/last-`}` slicing (never `stopSequences:\["}"]`,
which truncates nested objects). All AI paths have non-AI fallbacks.
* Data mods (`src/engine/mods.js` + `src/mods/` + `src/tools/validate-mods.js`, Help → 🧩 Mods): JSON-first — events use the exact core grammar (`src/content/SCHEMA.md`), verbs run declarative effects through the validated executor, plus yearly twists and one AI flavor line. Same gates as core content, can only ADD (base packs merge first, dedup by id), quarantined with reasons on failure, never touch saves. Enable/disable strips and re-merges events live; player imports are pure JSON (no code, by design) with uninstall; repo script mods may register JS acts/yearly hooks (same trust as engine). Pins: `MOD\_SCHEMA` hard gate, `contentVersion` drift is a warning. Ships with a default-OFF example mod.

## Director Mode v2 (🎬 type anything — it happens)

* Staging (`runDirector`) sends the AI the full mechanical state (`directorMechState`: cash/debt, job, home/car, stats, jail/record, real relationship names, valid job/house/car/trait IDs) + adjudication rules (`directorRules`) + mechanic keys/ranges (`directorFxKeys`), and demands `{title, text, image, immediate:{...fx}, choices:\[{label, hint, fx} x3]}`.
* Every choice carries its own pre-authored `fx`; picking one applies it immediately, then the AI only narrates the outcome (no mechanics in the second call). Custom responses (`resolveSceneCustom`) require `{outcome, fx}` the same way.
* All fx pass through `sanitizeDirectorFx` (clamps: stats ±25, money −50k..+100k, prestige ±150, stress/fame ±30, jail 0..10, IDs validated against data, flags whitelisted; ownership keys: `claim/claimVia/claimStage/obedience/obsession/broken/ownership/toy/haremKeep/haremRank/ownMode/forced/preg/pregWho/pregCtrl/protection/leverageOn-Off/addiction/scandal/stamina`) and `applySceneFx` (applies + returns a human-readable summary shown on the buttons, in the scene text, log and toast). Jail always costs the job + prestige and grows the criminal record.
* Four dedicated extreme paths, staged on-page (never watered down, faded, or refused): (1) CLAIMING = `claim` + `claimVia`/`ownMode` + `claimStage>=1` + `obedience`/`ownership` (legal needs permit/prestige-300 else falls back to broken; netori = broken + tension); (2) BREAKING A WILL = `broken` +10..+30 + `obedience`/`ownership`, `ownMode` → broken at 55+ → devoted at 90/90/70 via `breakPartner`; (3) FORCING PREGNANCY = `preg:true` + `pregCtrl:forced` (+`pregWho`) + jail/crime/karma/prestige/scandal punishment (protection loses, forced conception rolls); (4) LONG-TERM TOY / HAREM MEMBER = `toy:true` and/or `haremKeep:true` + `haremRank` + `claimStage>=3` + `ownMode` collared/legal/broken + `ownership`/`obedience` (alpha + jealousy/tension fallout). `applySceneFx` resolves an explicit target (`claim` > `pregWho` > last claim > partner > lover), runs `claimPartner`/`breakPartner`/`forceSex`/`tryPregnancy`/`setHaremRank` in order, and always punishes `forced`/`pregCtrl:forced` (force path punishes once via `forceSex`, standalone forced-preg punishes alongside the scene).
* Malformed AI replies get one schema-repair retry (45s; skipped entirely when the first call fails on transport — the retry only helps malformed JSON, not a dead AI), then a deterministic keyword-grounded `fallbackDirectorFx` (crime → caught-or-away dice, money amounts, love/fight/injury/job/baby keywords; plus four extreme detectors: claim/collar/take/keep → `claim+claimVia+stage`; break/tame/train/obey/her-will/denial/chastity/kneel → `broken+obedience+ownership`; breed/impregn/pregn/bareback/creampie → `preg+pregWho+pregCtrl` with forced → jail/crime/karma/prestige/scandal; toy/pet/doll/keep-her/harem/household/rotation/alpha → `toy/haremKeep+haremRank+stage>=3`; never empty) — every direction lands with real consequences. Staging waits are bounded (scene \~90s + one \~45s repair, then fallback) with an elapsed ticker and ✖ Cancel / ← New direction (run token `directorRunId` invalidates late AI results, `cancelDirectorRun` restores the UI instantly); narration-only follow-ups (`resolveSceneChoice`/`resolveSceneCustom`) cap at 25s. Opening or running Director with no live life toasts "start a life first" instead of silently doing nothing.
* 📖 **Stories ledger** — every staged scene (direct staging, choice, custom move, fallback) is recorded as a house legend (`S.stories`, cap 30, latest 6 + count in the 📖 Stories slot on Activities). Lazy field — old saves start with an empty book.
* Minor safety (narrow): while the character is under 18, all four Director AI calls carry a MINOR RULE (romantic/sexual content stays non-graphic and implied; mechanics still apply in full), and `paintScene` skips the scene image for explicitly sexual staging (`directorSexualMinor` keyword test — plain dates/kisses/romance unaffected) with an honest loader note. Adults: zero change.

## AI chat with any NPC (💬 Chat button on every World-tab person + NPC picker in modal)

* `chatModal` (index.html) + chat engine in render.js (`openChat`, `chatSend`,
`chatArt`, `fillChatSettings`, `renderChatThread`). Per-NPC state on the NPC
object: `chat` (last 40 turns `{who,text,age}`, images stored as `{who:"img",key}`),
`mem` (AI-maintained 2-3 sentence memory summary), `memLog` (last 20 notable
player actions: gifts/insults/loans/talks/cheats, auto-appended by
`wGift/wInsult/wLoan/wChat/chatSetRole` via `npcMem`).
* Each reply streams as MULTIPLE fast bubbles instead of one slow wall of
text: the first message (\~400 words) renders the moment it arrives while
follow-ups generate, so there is always something to read. Length is
tri-state per NPC: standard default (\~900 words over \~3 bubbles), `/long`
epic (2000+ words over \~5 bubbles), `/short` brief 1-3 sentences
(`/medium` back to standard). Continuation legs never recap or wrap up
mid-run; truncated-JSON salvage keeps cut-off legs instead of falling back.
History turns are truncated to 500 chars each so long replies stay
prefix-cache-lean; a live word counter streams into the typing indicator.
AI returns `{reply, memory, rel}` JSON — rel moves update the relationship
(synced via `wPushRel`, rival/confidant thresholds logged).
Fallback: `chatFallback` (rel-toned canned lines). Old saves migrate lazily
via `npcChat()`; new NPCs get `chat/mem/memLog` in `wAddNPC`.
* Slash commands (type `/` in the chat box for autocomplete, Tab completes,
Esc dismisses): `/world \[direction]` omniscient-narrator chapter (also
epic-chained, stored as `{who:"world"}`, included in history as NARRATOR),
`/continue` (alias `/c`), `/retry` (alias `/r`; drops the whole trailing
run and regenerates — world runs regenerate in narrator voice with the
original direction kept), `/img` (alias of the 🎨 Scene button),
`/short`, `/medium` (aliases `/auto /med`), `/long`, `/clear`,
`/help` (aliases `/w /h`).
* Images: 🖼️ Portrait / 🎨 Scene buttons (`chatArt`, style via `S.chatImg`).
Portrait keeps the fixed identity seed (same face) with a "sole-subject,
eyes at camera" prompt. Scene is composition-first and never repeats:
fresh random seed every tap, "wide shot, BOTH people head to toe, NOT a
close-up/headshot/selfie" prompt built from the last 5 chat turns
(setting + action, both people named with short appearance anchors), plus
anti-close-up negatives (close-up, headshot, single person, selfie…).
Same composition-first treatment for event art (`paintEvent`) and Director
scenes (`paintScene`): wide-shot prompt with the SCENE leading, a short
identity anchor last, fresh random seed per call, anti-close-up negatives.
Only the true portrait (`paintPortrait`) keeps the fixed identity seed.
* AI status tracking (silent, no topbar UI — pill removed by user request):
`LL\_AI\_ONLINE` text + `LL\_IMG\_ONLINE` image, learned from real call outcomes
(no quota-burning boot ping). Wired in `aiText` (ai-core.js) via `aiNoteOnline()`
and in `requestImage` (events-runtime.js) via `imgNoteOnline()`; `renderAiPill()`
in ui.js is a silent no-op kept so existing callers stay safe.
* Achievements (dynasty.js `ACH\_DEFS` + `checkAch` + `renderAch`): 32 badges
(first child, 4 kids, grandkids, $500k, $1M, IPO, buyout, kingpin,
centenarian, legend, superstar, scholar, saint, villain, wanderer, charmer,
plus frontier legends: oathkeeper, veteran, branch-founder, incumbent,
moonwalker, blood-feud, head-of-table, lifelong-friend, martian,
golden-anniversary, empty-nester, matchmaker, full-roof, launcher,
shutterbug, storykeeper),
earned across lives — stored in localStorage `ll\_ach\_v1` (never in S, so
death and heir-continue never wipe them), toasted + logged as milestones,
showcased on the start screen with a live count.
* Runtime spine check (`checkS` in migrate.js, warn-only): runs at the end
of every year (endYear, before autosave), verifies S.stats/relationships/
assets/world/flags/education/log/sex exist, `console.warn`s the exact
missing paths. Also a typo-tripwire: unknown `S.stats` keys (anything
outside the 9 STAT\_KEYS, e.g. a `smatrs` typo or legacy cruft) are warned
once per session with the valid list — never deleted, never thrown.
Never repairs destructively — no wInit()/defaultSex()
assignment (those would wipe the world / claims); the only auto-fix is
the purely additive `sexEnsure()` field fill. Never throws.
Static backstop: `src/tools/typo-scan.js` greps all engine sources for
literal `.stats.<key>` / `stats\["<key>"]` against STAT\_KEYS (dynamic
`S.stats\[k]` is inherently safe; content-JSON effects are separately
gated by effects-validate + validate-content).
* Nemesis feud engine (life.js `yearlyNemesis`, called from `yearlyFate`):
heat 0-100 climbs yearly (1.6x when famous/prestigious/rich), the rival
NPC earns and employs themselves, one beat max per year (perYear gate)
unlocking by heat — smear → sabotage → poach/seduce → company/career/
scandal → frame/arson/ransom (harshest never in silent years), each with
graceful fallbacks when the player lacks the target. Ends by player
action (🤝 bury hatchet $1k / ⚖️ expose needs fame 20+ or prestige 100+ /
🔪 ruin $3k + crime/record/karma price) or rival death; heat 30 carries
to heirs. Blood feud: ruin/exposure/death may raise the rival's kin (35% on
ruin/expose, 45% when a live feud loses its rival) — same family name, heat
30, explicit rivalry goal, fought with the same verbs; only 🤝 reconciliation
is final. Slow alternative: 🗡️ ruin schemes (Social tab verb + every dossier) grind a rival down over years (job, savings, standing), and dirt learned along the way lands in the secrets ledger (`S.hooks`) — 🕵️ Blackmail spends the oldest hook for a clean payout. Buttons in TABS.social, state on S.fate (undefined-safe).
* Death screen ledger (`ledgerEl` + 📋 Copy legend): peak net worth,
lovers/partners/corruption, crimes/record, nemesis outcome, 📖 staged
stories (count + latest title), last 3
milestones ("Remembered for"); the AI obituary is told the legend when the
book is non-empty. `legacyText()` builds a shareable text
block, clipboard with textarea fallback and honest toasts.
* Event text streams (`streamEvText` in showEvent): fast typewriter
(\~1500 chars/s, click-to-complete), reduced-motion aware, self-clears on
modal close or choice click. Covers standard + AI custom events.
Pixels live in session-only `chatImgCache` (never saved — keeps localStorage
small); older sessions show an "image faded" placeholder.
* ⚙️ Chat settings \& cheats: relationship slider (live, synced), role select
(`chatSetRole` keeps partner/friends arrays consistent), traits editor,
editable memory textarea + save, wipe memory, clear chat. Debug:
`window.chatDebug()`.

## Event illustrations (text-to-image-plugin + advanced-text-to-image-plugin)

* All four image paths (event stills `paintEvent`, portraits `paintPortrait`,
director scenes `paintScene`, NPC chat art `chatArt`) go through `requestImage()`
in events-runtime.js: races BOTH plugins with basic starting immediately
(the advanced import is a deprecated stub that usually hangs — the old 20s
head-start delayed every image), advanced joining after \~4s as backup;
first dataUrl wins. Return shape is always normalized to the basic result
({dataUrl, canvas, inputs}) or null; prompts are capped (\~900 chars) and
identity-first via `identityLock()` (face-first lock + seed, thin 2-entry
log tail for scene context); negative prompts include face-change guards.
Hardened: every attempt races a 120s timeout (configurable via
window.LL\_AI\_IMAGE\_TIMEOUT\_MS; cross-origin image iframes can hang instead
of rejecting on itch.io / partitioned embeds), and the basic leg escapes
perchance specials — callers never hang, busy-flags always clear. On total
failure requestImage() resolves null and every caller offers tap-to-retry
(event/scene loaders become retry buttons, chat removes the pending message

  * retry toast) instead of spinning forever. The topbar 🎨 Art button
(`toggleArt`, persisted in localStorage `ll\_art\_off`) skips all generation
instantly for a fast text-only game. Text calls go through aiText() in ai-core.js: Promise.race with a
150s default (configurable via window.LL\_AI\_TEXT\_TIMEOUT\_MS) that rejects
with err.aiTimeout and stops the stream — every existing fallback
(biography/obituary deterministic text, fallbackDirectorFx, chatFallback,
re-enabled buttons) runs as if the AI errored fast.
* Every event paints a 768x512 storybook illustration above its description
(`paintEvent` in events-runtime.js). Prompt = identity lock + custom-world
setting + current scene + last 2 life-log entries, so the art stays
continuous with your story and keeps the same face. Animated shimmer loader
while painting; choices stay clickable; stale generations are discarded via
token; failures become tap-to-retry instead of hiding silently.

## Living portrait + biography (under name, above stats)

* `maybeStory` in portrait.js keeps a 512x512 portrait (`paintPortrait`, prompted
with age-accurate descriptors via `protagDesc`/`promptAppearance` — kids render
as kids, no beards/tattoos on under-18s — plus locked identity seed and
stronger prompt adherence) and a 2-sentence AI biography
(`writeDesc`, streamed via onChunk) fresh: on new/loaded life, every
5 years, on job/love/family/home change, or via 🔄 Retell. Silent
fast-forward years (`endYear(silent)`) never fire generations. The biography
also rewrites after every resolved event, custom response, and directed scene
(`refreshDesc`, with a dirty-flag so rapid-fire triggers collapse into one).

## Saves

localStorage (`sdls\_auto` autosave every year/action, `sdls\_slots` 7 slots, `sdls\_settings`) is the fast sync path; every autosave/slot-write is mirrored into `kv-plugin` (IndexedDB, hundreds of MB) via `kvMirrorAuto`/`kvMirrorSlot`, and `kvBootAdopt()` at boot merges newer-wins both ways then refreshes the Last-soul card. Resilient chain: kv-plugin -> native `indexedDB` (`ll-saves`/`kv`, same `{savedAt,state}` shapes + slot keys, second mirror + fallback) -> localStorage -> in-memory session with a one-time "use ⬇ Download" toast. Nothing in saves.js throws (all slot/autosave/render paths guarded; remote reads race an 8s timeout), so blocked storage can't crash ageBtn, autosave, or home. Slots downloadable as JSON + importable.

## Cloud sync (optional Firebase — yes, it works on Perchance)

* The game already talks to Firebase from inside the Perchance preview: `src/engine/firebase-bridge.js` loads the Firebase SDKs from gstatic (verified \~150ms in-preview), signs in with Google (popup, with a redirect fallback when popups are blocked), and syncs autosave/7 slots/achievements/settings to Firestore. Without a configured project the bridge stays dormant and the game is 100% local — nothing throws, nothing waits.
* Setup (one time, \~10 minutes, free Spark plan is enough): (1) [Firebase Console](https://console.firebase.google.com) → Add project (any name; Google Analytics optional) → Build → Authentication → Sign-in method → enable **Google**. (2) Authentication → Settings → **Authorized domains** → Add domain → paste your preview host (it looks like `xxxx.perchance.org` — the exact host is printed in any Google sign-in error if it is missing). (3) Build → Firestore Database → Create database (production mode, any region) → Rules tab → paste `src/firestore.rules` → Publish (owner-only: each player reads/writes only their own `users/{uid}` tree). (4) Project settings → General → Your apps → Web app (`</>`, any nickname) → copy the `firebaseConfig` values into `src/firebase-config.json` (same field names) → save. Reload the game: the auth gate's "Continue with Google" now signs in for real, the topbar chip shows ☁️, and saves/settings/achievements mirror to the cloud (local copies remain as fallback).
* Notes: the Firebase web config is public-by-design (it ships in `src/` like everything else); protection comes from `firestore.rules`, never from hiding the keys. Renaming/forking the generator keeps the same host shape, but a fresh publicId means re-adding the domain in step 2. Popup blockers are handled via redirect sign-in (the page comes back signed in).

## Dynasty depth systems (SECTION 7d: crime career · real children · family company)

* **Crime career** — `S.underworld {rank 0-5, rep, stash, territory, crew\[], prisonRep, retired}`. Ranks punk→kingpin on rep thresholds; scores scale loot/risk by rank through the existing `crime()` pipeline with 40% buried in the fine-proof stash; territory pays yearly street tax; crew gains skill and costs wages; prison has its own rep track (yard politics, cellmate recruits). Jail is a mini-game: 🚁 Escape! pushes a break plan (progress vs heat, best stat leads) while 🕊️ Behave cools heat. Retire clean at rank 3+. Heirs inherit reduced rank, half the crew, half territory, half the stash as cash.
* **Real children** — kids carry `{trait, dream, grades, trouble, moved}` (migrated onto old saves). Yearly rel drift, school grades, milestones at 5/13/16, teen trouble arcs with bailouts, move-outs, adult kids who send money and care for you after 60. Actions: bond/tutor/praise/scold/groom-heir (groomed heirs get bonus stats/prestige on succession). Roster rows show trait/dream/grades; kid NPC rel synced for chat.
* **Family company** — `S.company {name, sector tech/food/trade, value, cash, employees, morale, rep, founded, level, ipoDone}` (legacy `S.business` auto-converts on load; startup lottery now founds a company). Yearly revenue = staff × level × GDP × sector volatility minus wages with a 30% owner draw; morale/value drift, bailouts, banker IPO prompt at $500k; hire/expand/IPO/sell verbs; value counts 0.7× in net worth; passes to heirs at 80% value. Company/underworld/sex events live in `src/content/events/` (`co-\*`, `uw-\*`, `sx-\*`/`ow-\*`/`ex-\*`).
* **Company war** — every company gets a rival firm (`S.company.rival {name, value, hostility}`, generated on founding or lazily on the first tick for old saves). The rival grows yearly, poaches staff, runs price wars, plants hit pieces, hires street muscle at high hostility (your heat rises, your vans come back dented), and bids to swallow you whole once it dwarfs you (`S.company.bid {price}` — accept 🤝 in 💰 Money, or snub 🦁 and eat the hatred). Fight back in 💰 Money: 📉 undercut ($5k ad war), 🏦 acquire (absorb them when you're bigger), 🛡️ security (blunts raids/poachers), 🌃 hit the rival (crew job from the stash, heat/karma price). Rival state rides on `S.company` (undefined-safe, no migration bump); value capped in net worth as before. Gang heat also raids your business directly: at 50+ heat, crews rob/torch the company yearly (security halves it).
* **Districts** — 📍 six neighborhoods in 💰 Money (move $500, 18+): 🏘️ Hometown (neutral), 🌳 Suburbs (+happiness, ×1.15 rent), 🏙️ Downtown (+social, ×1.4 rent, rough nights), 🌃 Docks (×0.7 rent, muggings, −happiness), 🎓 University Hill (+smarts), 💎 Heights (+3 prestige/yr, ×2 rent). Rent scales living costs, the district chip rides the money line, and the heir keeps your address.
* **Tastes** — 🎭 like/avoid flavor tags (Social, 18+) that steer the yearly event pool: liked ×3, avoided ×0.3, multiplicative with the year's rhythm. Romance, family, ambition, danger, taboo, artistry, mind, vitality (cap 3 + 3); heirs inherit your palate.
* **Haunts** — 📍 where the year happens (Health tab, free change once a year): 🏠 Homebody, 🏋️ Gym, 📚 Library, 🎪 Scene, 💼 Office, 🌙 Streets. Yearly stat leans, ×2 matching story flavors, street risk + street luck after dark.
* **Needs** — 🍖⚡👥 Satiation/Vigor/Company drain \~22/yr (Health tab bars); food, rest and company verbs refill via one mapping table; below 25 they bite (−health/−happiness/+stress/drift), all ≥60 hum (+3 happiness).
* **Time budget** — ⏳ 12 hours per year on the dynbar: every verb costs (big ones 2–3, haunt-themed −1); fully booked years wait for Age+.
* **Vows to the Will** — 🤝 bargain with the Universe Will in 👑 Rule (12+): 🙏 Pray (+tide, any age), 🕯️ Burn an offering ($500, +tide +karma), or swear one of 4 vows (Kindness: karma ≥60; Greatness: prestige ≥40; Body: health ≥70; Clean Hands: no new crimes). Kept vows pay +3 tide yearly; broken ones cost −15 tide, +5 stress and 5 silent years; renouncing is honest (−8 tide, no ban). The Crown tab shows your bond; vows pause in jail and never pass to heirs.
* **Challenge lives** — 🎯 8 fixed-start lives with checkable goals (start-screen picker): 🌱 Rags to Riches (poor → $500k + found a company), ⭐ Child Star (70 fame + 50k followers), 😇 Living Saint (90 karma, clean record to 40), 🪦 Death-Proof (frail → survive 70), 🌙 Kingpin (8 crimes + $25k cash), 🏛️ Dynast (branch + 3 councils), 🚀 Moonshot (Moon + 50 fame), 🩸 Bloodline (4 kids + grandkid). Goal ticks hit the log yearly, progress rides the 👑 dynbar chip (tap to reopen), completion pays +120–150 prestige.
* **Court artifacts** — 🏺 commission treasures in Rule ($5k each, one a year, vault caps at 8 — 14 to choose from): Oathblade, Gilded Ledger, Saint's Locket, Star Chart, Marble Muse, Phoenix Quill, Harvest Horn, Jester's Mask, Iron Seal, Moon Chalice, Dawn Mirror, Pilgrim Boots, Hearth Candle, Crier's Bell. Each pays a small yearly blessing (+stats, +$, +followers, +prestige/fame/karma, −stress); the Crown vault slot lists them, and the heir inherits the whole vault.
* **Family council** — 🏛️ gather grown kin in Family (30+, $300 feast, once a year, needs 2+ adults: partner, adult kids, living parents, adult siblings). Everyone at the table rel+3 (+hosts happiness, −stress), then one council event fires: a kid's $500 stake ask, elder wisdom (+2 smarts), an aired grievance ($200 smoothing or frayed bonds), or a toast to the House (+3 prestige).
* **Cadet branches** — 🌿 an adult child (18+, branch-less) founds "House <Last> of the <tree>" for a $5k grant (Family, 30+, once a year). Each living branch pays +1 prestige +$200 tribute yearly (silent), prospers 10% (+3 prestige, logged) or withers 8% (logged); the Family tab lists them, and heirs inherit the branches — tribute outlives its founder.
* **Dynasty ledger** — 📜 the 🌳 Dynasty modal records every generation (name, years lived, prestige, kids, cause of death; capped at 25) — appended at each heir takeover, so the House history compounds.
* **Pets with ages** — 🐾 adopted pets grow old with you (the Family roster shows age + bond): bonded companions (70+ bond) warm the house (+2 happiness a year), each year carries a 6% + 2%-per-year-of-age farewell risk (logged rainbow-bridge goodbye, −happiness), grey-muzzle years at 8+. 🩺 Vet visit (Family, 6+, $150, once a year) tops every bond +10 and lifts your mood. 🏆 Lifelong Friend badge for a pet that reaches 10.
* **Grandkids with bonds** — 👶 the Family roster tracks every grandchild (age + bond): bonds drift −2 yearly, bonded grandkids (70+) warm the house (+1 happiness each, up to +3), every 18th birthday is a logged coming-of-age (+8 prestige). 🍬 Spoil grandkids (Family, 40+, $200, once a year) tops every bond +12 and lifts your mood.
* **Gestation \& custody** — conception (`tryPregnancy`, the single entry point for verbs/force/director) starts an `S.pregs` pregnancy `{carrier, ctrl, tri 1..3, care, legit}` instead of an instant baby: trimester 1 announcement, trimester 2 checkup, delivery at tri 3 (small loss risk when wrecked/42+, twins 12%). Legitimacy = carrier is your married partner; affair births add scandal/karma, ⚖️ contested tags on the roster, and whispers when grooming a contested heir. Divorce triggers a custody battle (money + prestige + karma + luck per minor kid): lost kids get `custody:"ex"` (rel hit, $3k/yr support each in living costs). 👪 Family verbs: 🩺 prenatal care ($500, healthier babies), ⚖️ sue for custody ($2k, prestige/smarts-gated). The roster shows 🤰 active pregnancies with trimester/care.
* **Vows \& anniversaries** — 💍 proposing stamps a wedding year; every 5 married years logs an anniversary (+8 bond, +happiness), every 25th is GOLDEN (+10 prestige, 🏆 Golden Anniversary badge). 💍 Renew vows (Family, married, $2k, 1/yr) tops the bond +12 anytime. Unmarried breakups stay clean; divorce still costs 40% and a custody battle.
* **Memorials** — 🕯️ Hold memorial (Family, 10+, $500, 1/yr) for dead kin (parents, grandparents): +karma, −stress, +happiness. If everyone still lives, the verb just tells you to call them.
* **Empty nest** — 🪹 when the last kid moves out: a one-time milestone (+happiness, logged even in fast-forward). Grown kids with 65+ bond boomerang home at 5%/yr — rent is rent. The roster tags moved-out kids (📦 out).
* **Calls from the kids** — 📞 moved-out kids phone home (60+ bond, 30%/yr: +bond, +happiness, logged even in fast-forward). 📞 Call the kids (Family, 6+, 2/yr) rings every moved-out kid (+5 bond each, +happiness, −stress) — bonds you maintain pay back through calls and the existing 💌 gifts.
* **Launch fund** — 🚀 Help the oldest grown kid at home move out (Family, 18+, $3k, 1/yr): first month's rent and a toolbox (+8 bond, +happiness). If nobody's left to launch, it just smiles at the empty nest.
* **Board money** — 🏠 grown kids (18+) still living at home chip in $200/yr each, one log line — the quiet upside of a full nest, and real tension against spending $3k to launch them.
* **Family portrait** — 📸 gather the kids for a portrait (Family, 10+, $250, 1/yr): every bond +2, +happiness, −stress, +2 prestige. Kidless lives get a mirror joke instead.
* **Tell the old stories** — 📖 retell your latest staged legend to the grandkids (Family, 50+, 1/yr): every grandkid bond +5, +happiness, −stress. No grandkids or no stories yet, and it tells you so for free.
* **Mom still calls** — 📞 living parents phone YOU (mom 25%/yr, dad 20%/yr): +parent bond, +happiness, logged. The calls flow both ways now.
* **Grandkids drop by** — 👶 bonded grandkids (70+ bond) visit at 25%/yr each: +happiness, +1 bond, logged (max 2 visit lines a year). Keep the bonds warm and the door busy.
* **Kid's wedding** — 💒 give the oldest unmarried grown kid their wedding (Family, 35+, $5k, 1/yr): +10 bond, +happiness, +10 prestige. Wed kids start families faster (14%/yr grandkid chance vs 8%). No eligible kids, and it toasts for free.
* **Under one roof** — 🏠 move living parents in (Family, 25+, $2k one-time): +10 parent bond, +happiness. Each year after: −$500 but +2 happiness, +2 bond, one warm log line. The full house, at a price.
* **Home-front legends** — 🏆 seven badges for the family arc (33 total): Empty Nester, Matchmaker, Full Roof, Launcher (2 launches), Shutterbug (3 portraits), Storykeeper (3 tellings), Keeper of Traditions (3 kept).
* **Pass down an heirloom** — 🏺 give the oldest heirloom-less grown kid a vault treasure (Family, 30+, 1/yr, free): +12 bond, +5 prestige, tagged on the roster — but it leaves the vault, so its yearly blessing stops. Power or love, your call.
* **Allowance day** — 💵 $100 per kid (Family, 18+, 2/yr): every bond +5, +happiness. The kid version of spoiling grandkids; broke years just toast the math.
* **Visit grandparents** — 🏡 the in-person version of calling them (Family, 4+, 3/yr, free): every living grandparent +8 bond, +happiness, −stress. Gone grandparents get a quiet toast.
* **Prom night** — 💃 the oldest promless 16–18 kid gets the full night (Family, 30+, $300, 1/yr): +8 bond, +happiness. No eligible kid, and the corsages stand down for free.
* **Graduation party** — 🎓 the oldest ungraduated grown kid gets folding chairs and too much cake (Family, 30+, $500, 1/yr): +10 bond, +happiness, +3 prestige. Caps stay shelved for free when nobody qualifies.
* **Driving lessons** — 🚗 the oldest unlicensed 16–17 kid learns to drive (Family, 30+, $500, 1/yr): +6 bond, +happiness. Empty lots, hard braking, one curb sacrificed.
* **College send-off** — 🎓 send the oldest 18–19 kid at home to college (Family, 35+, $20k, 1/yr): moves out with a hug (+12 bond, +happiness, +15 prestige). The premium launch; older kids take the 🚀 fund instead.
* **Firsts** — 👶 first steps at 1 (+happiness, logged) and 🗣️ first words at 2 (logged, it was "no") — baby milestones for the littlest kids, alongside the school/teen ones.
* **Tooth fairy** — 🦷 $20 per wiggly tooth (Family, 25+, 1/yr): every 5–7 kid +6 bond, +happiness. Magic has inflation.
* **Birthdays** — 🎂 every kid gets cake (+2 bond each, +2 happiness, one log line). The calendar remembers even when you forget the candles.
* **House party** — 🎉 throw one (Social, 18+, $300, 2/yr): +happiness, +social, up to 2 new friends (roster cap respected). The neighbors will recover.
* **Great-grandkids** — 👶 grandkids 22+ start families of their own (6%/yr each, cap 6): +15 prestige, logged. Four generations breathing.
* **High-school reunion** — 🎓 every decade on the nose (Social, 30+, $100): +happiness, +2 fame, logged once per decade. Off-years just tell you when to come back.
* **Teach tricks** — 🎪 drill the pets (Family, 6+, 2/yr, free): every bond +8, +happiness. Petless lives get the goldfish joke.
* **Time capsule** — 📦 bury one (Family, 10+, $100): it opens 25 years later (+happiness, +10 prestige, logged). One sleeps underground at a time; patience is the whole game.
* **Charity 5K** — 🏅 wheeze for a cause (Health, 16+, $50, 2/yr): +fitness, +karma, +happiness, logged. Medals for everyone.
* **Garage sale** — 🏷️ sell your junk to neighbors (Money, 18+, 1/yr): +$200–800, +happiness, logged. One person's trash…
* **Foster a pet** — 🐾 take in a foster (Family, 6+, free, one at a time): +happiness now, and at age 2 they find a forever home (+karma, +happiness, logged). The roster tags fosters; goodbye is the job.
* **Family game night** — 🎲 gather the kids (Family, 6+, free, 3/yr): every bond +4, +happiness, −stress, logged. Alliances, betrayals, a last-roll comeback.
* **Backyard campfire** — 🔥 smoke and ghost stories (Family, 6+, free, 2/yr): every bond +4, +happiness, −stress, logged. The stories get taller every year.
* **Park picnic** — 🧺 checkered blanket and deviled eggs (Family, 4+, $40, 2/yr): every bond +4, +happiness, −stress, logged. A kite stuck in the good tree.
* **Family talent show** — 🎤 magic tricks and off-key ballads (Family, 6+, free, 1/yr): every bond +6, +happiness, −stress, +2 prestige, logged. Standing ovation for everyone.
* **Bedtime stories** — 📖 one more chapter (Family, 18+, free, 3/yr): every kid under 10 bond +6, +happiness, −stress, logged. Monsters checked, small hands tucked in.
* **Snow day** — ⛄ sled runs and snow angels (Family, 4+, free, 2/yr): every bond +5, +happiness, −stress, logged. Hot cocoa with the good marshmallows.
* **Family movie night** — 🎬 popcorn and a blanket fort (Family, 6+, $20, 2/yr): every bond +3, +happiness, −stress, logged. A quote you will hear for weeks.
* **Bake cookies** — 🍪 flour everywhere (Family, 6+, $10, 2/yr): every bond +3, +happiness, −stress, logged. Warm middles.
* **Fly a kite** — 🪁 running starts and string burns (Family, 6+, free, 1/yr): every bond +4, +happiness, −stress, logged. One tree tax paid in full.
* **Family bike ride** — 🚲 training wheels and no hands (Health, 6+, free, 2/yr): +fitness, every bond +2, +happiness, −stress, logged. Somebody’s bell ringing the whole way.
* **Zoo trip** — 🦁 big cats and small ice creams (Family, 6+, $60, 1/yr): every bond +6, +happiness, −stress, logged. A penguin parade.
* **Family traditions** — 🕯️ keep up to 3 annual traditions (Family, 18+, picker): Holiday Lights, Summer Campout, Harvest Pie Night, Founders’ Fireworks, New Year Letters, Spring Planting. Each fires every year (+happiness, +kid bond, its own small blessing), logged as one line — and passes to your heir.
* **Siblings check in** — 🤝 each sibling calls at 20%/yr (+2 bond, +happiness, logged). The inbound-call set is complete: kids, parents, sibs.
* **Hire kin** — 🧒 put the oldest unemployed grown kid on the company payroll (Money, 18+, $1k): +1 staff, +8 bond — but −2 morale (nepotism grumbles), tagged on the roster. Family or firm, pick your poison.

## Great Houses (v0.1.04 — `src/engine/houses.js`)

* Five AI houses (Varro, Okafor, Delacroix…) with wealth, heads, heirs (real founder genes), traits (martial/mercantile/scheming/pious), feuds and wars, ticked every year in `yearlyHouseTick` (silent-safe): economies drift with the regime, heirs are born, heads die and heirs succeed — an heirless house enters SUCCESSION CRISIS (rotting until bought or a cadet branch returns). Chronicle capped at 40 entries; player-relevant turns (ally wars, crises) also hit the main log.
* Renown ladder: player power (net worth/prestige/fame/renown/kids) ranked against house powers; titles Unproven→Mythic by renown; Crown tab shows your rank, 🏛️ Great Houses modal shows the full ladder + chronicle + deal buttons.
* Dealings (Crown tab, 18+, modal-targeted `house-\*` verbs): ally ($5k, one ally at a time), aid ($2k/yr, can end wars), sabotage ($3k, caught = −prestige/record), bid (crisis estates at 60% wealth, vacuum refills), marry ($8k, unwed adult heir → partner record with THEIR genes/appearance, so children inherit house blood via the normal pregnancy pipeline).
* 14 `ho-\*` flavor events in the mature pack (feasts, weddings, feuds, wars, scandals, debts, tourneys, embargoes) — player-side effects only, houses-tick owns house-side change.
* Hall of Houses: opt-in cross-player board on Firestore (`hallOfHouses/{uid}`, bridge `hallPost`/`hallBoard`, owner-write + signed-in-read rules in `src/firestore.rules` — re-publish rules to enable). All state on `S.houses` (lazy-ensured at birth and on tick; no save bump).

## Sex \& Ownership (SECTION 7e+7f, 18+ adults only)

* **Player `S.sex`**: `{xp, skill 0-100, stamina 0-100, partners, corruption 0-100, kinks\[], acts{vanilla/oral/rough/tender/anal/bondage/group/public/tease/worship counts}, claims\[8 max], lovers\[8], leverageOn/Off\[6], addiction, scandal, protection bool, fertility, pregScares, affairKids, broken, haremTension 0-100, alpha name|null, netori{taken,lost,revenges}, lawNote}`. `favActs()` = top counts. Stamina drains \~10-16 per scene, regens yearly (+6, +4 if fitness 60+).
* **Per-partner claim**: `{name, stage 0-4 (interested/claimed/collared/owned/devoted), obedience, obsession, corr (personal corruption), own (ownership 0-100), mode (claimed/collared/legal/broken/willing/devoted), legal bool, broken 0-100, accepted bool, rank (0=alpha, 99=unranked), jealousy, hist{times,first,last,forced,willing,acts{}}, preg{state none/scare/pregnant/birth/prevented, ctrl none/forced/accidental/prevented/planned, child}, levOn/levOff}`. Old saves migrate in `sexEnsure()` via `richClaimFill()`; legacy `ensureClaim/bumpClaim/sxClaim` still work.
* **Ownership law (game fiction, not real law)**: `ownLaw()` — custom world text `harem legal|ownership legal` forces permit; else fictional registry list (`OWN\_CONTRACT`, subset `OWN\_HAREM`); else banned. Prestige 300+ buys paper cover anywhere. `claimPartner(name,{via:legal/broken/willing/netori/claim})` — `legal` where banned falls back to `broken`.
* **Helpers**: `raiseCorruption(name,n)` (global+personal), `logSex(name,{forced,acts\[],ctrl,pregMult})` (skill/stamina/acts/history/preg in one place), `forceSex(name)` (always: crime+1, 1-3y jail, job loss, prestige -50, karma -20, scandal +25, forced preg, mutual leverage), `breakPartner` (will/obedience/own; 90+ broken \& 90+ obed → devoted), `acceptPartner` (willing oath), `setHaremRank/haremAlpha`, `setLeverage`, `gainStamina/favActs`, `syncOwnToRel` (mirrors sexCorr/sexOwn/sexMode/sexRank/sexPreg/sexCtrl onto partner/friends/siblings/children/world NPCs), `ownChatBlock/ownToneFor`.
* **Yearly tick** (`yearlySex` → `yearlyOwnership`): stamina regen, fertility by age, scandal/addiction decay, claim obedience -3/obsession -2 + walk-aways, own -1/-2, jealousy ± (alpha soothed, others +5 in harems), broken ±, per-partner corr drifts to global, pregnant→birth (80%/yr), alpha auto-crowned, haremTension +3/lover (-7 if alpha) with jealous blowups at 70+ (fights, -20 own walk-aways), netori-ex heat.
* **Chat/behavior**: `aiStateLine` appends OWNERSHIP line (skill/stamina/fav/law/alpha/tension/per-partner mode·stage·ob·own·corr·rank); `chatSend` appends `ownChatBlock` (owned NPCs speak as owner/submissive, collar/rank/jealousy-aware; corr 60+ filthy/possessive; jealous 70+ clingy); owned greetings/fallbacks kneel ("owner", permission, rivalry); event texts branch on obedience/jealousy/broken/alpha/tension.
* **Chat/behavior**: `aiStateLine` appends OWNERSHIP line (skill/stamina/fav/law/alpha/tension/per-partner mode·stage·ob·own·brk·corr·rank·preg + extreme-path hint); `chatSend` appends `ownChatBlock` (owned NPCs speak as owner/submissive, collar/rank/jealousy-aware; corr 60+ filthy/possessive; jealous 70+ clingy; never refuses claiming/breaking/breeding/toy-harem demands) + extreme-roleplay task line (stay in character, play it through, adults 18+); owned greetings/fallbacks kneel ("owner", permission, rivalry); event texts branch on obedience/jealousy/broken/alpha/tension.
* **Verbs**: ⛓️ Claim (legal where permitted else claim), 🎓 Train (bump+stamina+corr), 💔 Break (will grind), 👑 Harem (rank by own, tension -20), 🛡️ Protection toggle, 🕵️ Cash leverage, 🏠 Household (inspections ledger + 💼 put-to-work $500 + 🕊️ release). Working devotees tithe 5% while obedience ≥30 (below that they pocket it, yearly summary names it). Director v2: `claim/claimVia/claimStage/obedience/obsession/broken/ownership/toy/haremKeep/haremRank/ownMode/forced/preg/pregWho/pregCtrl` keys sanitized+applied+fallback (forced / forced-preg always jail+crime+karma/prestige/scandal; custom responses/events use the same `applySceneFx` contract).
* **Events**: 8,777 total in `src/content/events/` (\~800 hand-authored + \~7,970 from the mass-content pipeline `src/tools/mass-builder.js` + `src/tools/mass-banks/` 01–15, validator-gated): 30 `sx-\*` (base wave) + 20 `ow-\*` ownership wave + 50 `ex-\*` extreme wave (dominant takes, netori thefts, adult incest, breaking/corruption, power imbalance, long-term training/keeping — all 18+, explicit, force always punished; dark ones in `BAD\_IDS`), plus `zx\*` generated waves (baby/kid/teen/young/adult/mid/senior/professions/world/body-mind/fate + 42 year-gated historical windows 1950–2070 + chain sagas `zxch-\*`, real-NPC bonds `zxbd-\*`, consequences `zxcs-\*`, dynasty `zxdy-\*`), all as data. The whole back-catalog is stateful: `src/tools/stateful-pass.js` adds once-per-life gates on permanent-consequence events and debt-spiral flags after big losses, so sagas and consequences key off lived history.

## Boot veil + Active-Theory treatment (front page + in-sim)

* Boot health check (boot.js, runs at parse before init): verifies every engine module registered in `LL.files`, all critical `LL.\*` namespaces, and \~60 window globals; also verifies LOAD ORDER (registry sequence vs index.html) — a swap used to pass silently and fail cryptically at runtime. On failure: bottom recovery banner listing exactly what's missing/out-of-order + Reload button; init() stays inert; saved lives untouched. Each engine file registers `LL.files.push(name)` as its LAST line, so a file that throws halfway is reported missing instead of counted present. Load-time cross-file reads are lazy by rule: `state.js` never throws when i18n.js is absent, `effects-run.js` binds `LL.fxParse` live at call time (no snapshot), sex-events registers closures only (implementations resolve at call time).
* Boot veil (`#bootVeil`, inline critical CSS in index.html so it paints before engine scripts): giant counter, drawing crown sigil, hairline bar, staged captions; driven by real boot progress (`bvStart` at parse → `bvDone` in init → fade + remove once the intro+auth prelude completes; 240s CSS failsafe only guards a total boot-JS failure; recovery banner lifts it instantly). Distinct loading music: `src/audio/music/loading-motif.mp3` (25s glass-chime loop) plays on first gesture while the veil is up, then fades into the main score (`veilMusicPlay`/`veilMusicStop` in music.js, persisted music toggle respected).
* Music legs (intro-overture 44s → auth-nocturne 58s → loading-motif 25s → dynasty-ambience 164s loop, all in `src/audio/music/`, SFX bank in `src/audio/sfx/`): stage legs via prelude `stageMusic`, motif once per session via `veilMusicPlay` (later logins fall back to the main score so the game never goes silent), mute pauses all legs and never layers them. A stall watchdog (`watchAudio`/`watchTick`, all legs registered at creation) retries frozen-but-unpaused elements (load+play, max 2) then drops them quietly — a media element with readyState 0 never fires `error`, so without this silence lasts forever on flaky networks. Logout removes `#bootVeil` outright (marking it done would poison the next `bvDone` tick into a frozen 00 counter); `bvDone` also defensively removes a leftover done-veil instead of wedging.
* Front page: indexed display type (01/02/03 kickers, clamp 44–92px headline with outlined second line), feature marquee ticker, staggered rise-in, magnetic primary buttons, hover lifts — all in `src/style.css`, theme-aware, reduced-motion safe. In-sim: active-tab indicator bar, card hover lift, section hairline rules, sticky dynbar. No game-logic changes.

## Test

* Architecture contract: `src/docs/ARCHITECTURE.md` (load order, save rules, boundaries, tick order, growth rules) + `src/tools/perf-test.js` (page\_eval: newLife/ageUp×20/fire-pick/save-load timings vs §8 budgets, plus the offline drill). Measured desktop baseline: newLife \~30ms, ageUp median \~22ms (max \~46ms), fire-pick \~0.04ms, save+load \~36ms, offline 10 years / 0 throws / 0 stuck.
* New random life → Age+ 20× → event modals appear, log grows, no console errors.
* College path (grades 55+) → graduate → job hunt → salary accrues.
* Save slot → reload → download → import round-trip.


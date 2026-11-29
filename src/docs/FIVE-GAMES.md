# NPC design notes → v0.1.09 NPCs-With-Lives (slice 1)

How NPC interiority + agency works in this game: what each slice takes, what
already existed, and what stays for later. Mechanical notes only.

## 1. Daily needs & schedules
Useful ideas: day-to-day needs/schedule; attitude + inclination systems (the
character discovers reactions, future events honor them); inhibition →
temptation arc (shame → embrace); a population of hundreds with roles;
long-term recurring plotlines reactive to the player; NPC attitudes,
inclinations, and skills gating interactions; NPC MEMORY with consequences
("they remember, and it matters").
Already here: NPC memory (memLog 20, keyword-scored into trust/grudge),
traits, large NPC pool, reactive AI chat.
Slice 1 takes: per-NPC INHIBITION + staged temptation arc (guarded → curious →
uninhibited) with stage-crossing beats; npcMeltInh hooks on compliment / gift /
seduce / scheme; wants[] (inclinations) carried into AI persona.
Later: daily scheduling (choose the day plan), location-based encounters, NPC
needs (hunger/energy) — needs a needs-clock design first.

## 2. Snappy life-sim loop
Useful ideas: snappy stat-bar loop; life stages; careers + military ladder;
crime → prison → escape minigame; lottery/lawsuits; fame/social media;
dynasty/business ladders; ribbons (death legacy titles); challenge mode;
editor mode.
Already here/surpassed: full life stages, careers, crime verbs, stocks/
crypto/business, fame, wills/heirs/dynasty, ribbons + obituary, badges.
Slice 1 takes: nothing structural (already at parity) — polish only.
Later: prison escape minigame; curated challenge lives; fame meter expansion.

## 3. Claim management
Useful ideas: per-claim RULES (diet/restrictions/speech/chastity); training
focus assignment; devotion-vs-fear dual axis; claimed-NPC jobs + income;
pregnancy logistics; inspections summary screen; raids/combat.
Already here: claims with obedience/obsession/stages, training verb,
ranks, pregnancy pipeline, protection control.
Slice 1 takes: house RULES {chastity, exposure, speech} with yearly teeth;
training FOCUS {obedience, poise, arts} with distinct payoffs; working-devotee
tithe (5% wage) with yearly summary; owner UI in chat settings.
Later: jobs assignment for claims; inspections screen; a real fear stat
(grudge tracking exists — a dedicated stat needs design).

## 4. NPC individuality
Useful ideas: NPC orientation/personality/body config; gated content;
status-effect engines; districts to explore; enslavement parity; modding
API + save editing.
Already here: genetics/bodies, traits, mod JSON pipeline, save slots.
Slice 1 takes: NPC ORIENTATION (straight/bi/gay) + LIBIDO + mutual-attraction
gating on romance odds and seduction; suitor orientation display + carry-over
into world NPCs; persona line carries ori/libido/inhibition/wants.
Later: taste tags per NPC gating scenes; district exploration; public
modding API docs.

## 5. Dynasty schemes
Useful ideas: SCHEMES with progress + discovery risk; hooks/secrets;
stress/dread meters; lifestyle perk trees; succession laws; council;
artifacts; culture.
Already here: Great Houses, succession (name/groom heir), leverage/
blackmail, seduce/befriend/ruin verbs, nemesis arcs, fate Will.
Slice 1 takes: targeted SCHEMES {befriend, romance} with progress %,
discovery risk (grudge + gossip), completion payoffs; befriend-scheme reworked
from random-friend-gamble to a real multi-step play; seduction pushes the
romance scheme.
Later: ruin schemes; hooks/favors ledger; stress meter; succession-law
choice; artifacts.

## Slice-1 acceptance (all SAVE 7, all lazy/undefined-safe)
npc.self {ori,lib,inh,wants} converges via npcAgentEnsure; schemes via
npcSchemeEnsure; claims via richClaimFill; persona/ownChatBlock carry the new
interiority; world rows + chat settings display it; verbs feed it.

## Slice 2 — person views (v0.1.10, SHIPPED)
Taken: NPC DOSSIER modal (portrait + tags + bars + 4 tabs + every action in
one place); contacts deck with filter chips + sort (cards carry goal/self
lines + dossier buttons); stat bars + profile buttons on family rows;
tombstone death memorial (ribbon, ledger, woven eulogy); dossier-page
structure (overview/heart/memories/schemes); character-screen density
(tags + meters + goal + claim in one view).
Still later: daily scheduling + locations; needs-clock; prison-escape
minigame + challenge lives; claim jobs + inspections screen + fear axis;
taste tags + districts; ruin schemes + hooks ledger + stress meter +
succession laws.

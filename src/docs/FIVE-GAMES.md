# FIVE-GAMES COMPARISON → v0.1.09 NPCs-With-Lives (slice 1)

Player order 2026-11-28: study Course of Temptation (anarchothaumaturgist),
BitLife, Free Cities pregmod, Lilith's Throne (Innoxia), CK3 — take their best
ideas, especially NPC-side, and SURPASS them. This doc records the read, what
we already match, what slice 1 takes, and what stays for later slices.

## 1. Course of Temptation — adult college life sim (itch.io)
Best ideas: day-to-day needs/schedule; attitude+inclination system (the
character discovers reactions, future events honor them); inhibition →
temptation arc (shame → embrace); population of hundreds with roles;
long-term recurring plotlines reactive to the player; NPC attitudes/inclinations/
skills gating interactions; NPC MEMORY with consequences ("they remember, and
it matters").
We already match: NPC memory (memLog 20, keyword-scored into trust/grudge),
traits, large NPC pool, reactive AI chat.
Slice 1 takes: per-NPC INHIBITION + staged temptation arc (guarded → curious →
uninhibited) with stage-crossing beats; npcMeltInh hooks on compliment / gift /
seduce / scheme; wants[] (CoT-style inclinations) carried into AI persona.
Later: daily scheduling (choose the day plan), location-based encounters, PC
needs (hunger/energy) — needs a needs-clock design first.

## 2. BitLife — mainstream life sim
Best ideas: snappy stat-bar loop; life stages; careers + military ladder;
crime → prison → escape minigame; lottery/lawsuits; fame/social media;
royalty/mafia/business; ribbons (death legacy titles); challenge mode;
God Mode editor.
We already match/surpass: full life stages, careers, crime verbs, stocks/
crypto/business, fame, wills/heirs/dynasty, ribbons + obituary, 16 badges.
Slice 1 takes: nothing structural (we are at parity) — polish only.
Later: prison escape minigame; curated challenge lives; fame meter expansion.

## 3. Free Cities pregmod — post-apoc slave management
Best ideas: per-slave RULES (diet/restrictions/speech/chastity); training
focus assignment; devotion-vs-fear dual axis; claimed-NPC jobs + income;
pregnancy/breeding logistics; inspections summary screen; raids/combat.
We already match: claims with obedience/obsession/stages, training verb,
harem ranks, pregnancy pipeline, protection control, netori.
Slice 1 takes: house RULES {chastity, exposure, speech} with yearly teeth;
training FOCUS {obedience, poise, arts} with distinct payoffs; working-devotee
tithe (5% wage) with yearly summary; owner UI in chat settings.
Later: jobs assignment for claims; inspections screen; fear axis (we track
grudge/broken — a real fear stat needs design).

## 4. Lilith's Throne (Innoxia) — adult roguelike, deep individuality
Best ideas: NPC orientation/fetishes/personality/body config; fetish-gated
content; status-effect combat/sex engine; districts to explore; enslavement
parity; modding API + save editing.
We already match: genetics/bodies, traits, mod JSON pipeline, save slots.
Slice 1 takes: NPC ORIENTATION (straight/bi/gay) + LIBIDO + mutual-attraction
gating on romance odds and seduction; suitor ori display + carry-over into
world NPCs; persona line carries ori/libido/inhibition/wants.
Later: fetish tags per NPC gating scenes; district exploration; enslavement
parity review; public modding API docs.

## 5. Crusader Kings 3 — dynasty grand strategy
Best ideas: SCHEMES with progress + agents + discovery risk; hooks/secrets;
stress/dread; lifestyles perk trees; succession laws; vassals/council;
artifacts; culture.
We already match: Great Houses, succession (name/groom heir), leverage/
blackmail, seduce/befriend/ruin verbs, nemesis arcs, fate Will.
Slice 1 takes: targeted SCHEMES {befriend, romance} with progress %,
discovery risk (grudge + gossip), completion payoffs; befriend-scheme reworked
from random-friend-gamble to a real multi-step play; seduction pushes the
romance scheme.
Later: ruin schemes (needs a no-nerf design — finishers stay instant until
then); hooks/favors ledger; stress meter; succession-law choice; artifacts.

## Slice-1 acceptance (all SAVE 7, all lazy/undefined-safe)
npc.self {ori,lib,inh,wants} converges via npcAgentEnsure; schemes via
npcSchemeEnsure; claims via richClaimFill; persona/ownChatBlock carry the new
interiority; world rows + chat settings display it; verbs feed it; lint +
migration + live smoke green.

## Slice 2 — person views (v0.1.10, SHIPPED)
Player attached 14 inspiration screenshots (Free Cities dossier pages, CoT
contacts grid + VIEW PERSON modal, BitLife profile modal + education modal +
tombstone, Lilith's Throne Background/Physique/Upper/Genes creation tabs, CK3
character screen) with a surpass-them-all overhaul mandate.
Taken: NPC DOSSIER modal (CoT VIEW PERSON beaten — portrait + tags + bars +
4 tabs + every action in one place); contacts deck with filter chips + sort
(CoT CONTACTS beaten — cards carry goal/self lines + dossier buttons);
BitLife-style bars + profile buttons on family rows; tombstone death memorial
(BitLife death screen beaten — ribbon, ledger, woven eulogy); Free Cities
dossier-page structure (overview/heart/memories/schemes); CK3 character-screen
density (tags + meters + goal + claim in one view).
Still later: daily scheduling + locations (CoT sim loop); needs-clock;
prison-escape minigame + challenge lives (BitLife); claim jobs + inspections
screen + fear axis (Free Cities); fetish tags + districts (Lilith's Throne);
ruin schemes + hooks ledger + stress meter + succession laws (CK3).

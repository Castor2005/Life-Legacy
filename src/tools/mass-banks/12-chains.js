/* MASS BANK 12 — chains (all ages): multi-beat sagas linked by flags.
 * v0.1.10.001 interconnect: beat 0 enters the pool freely; later beats are
 * gated on the saga flag, so one event LEADS TO another. Ownership sagas use
 * fixed fictional devotees (claimName/sex.claim create REAL claim records —
 * the S.sex ledger is the interconnect); tide sagas gate on the new fate.*
 * predicates; all beats pay through the same ledger as verbs. */
var MOMENT8 = ["Dawn finds you still thinking about it.", "Rain keeps time on the windows.", "The house holds its breath.", "Somewhere, a door closes softly.", "The week bends around this moment.", "You carry it with you for days.", "Nobody else notices. You do.", "It settles into family lore."];
bank({ prefix: "zxch", min: 8, max: 60, deftags: ["family"], families: [
{ slug: "locket", n: 24, tags: ["family"], age: [8, 17],
  t: "The {KEEP} locket",
  x: "{LX} {FRIEND} found it first and handed it straight to you.",
  slots: { FRIEND: "NAMES", KEEP: ["brass", "silver", "tin", "copper"], LX: ["It is warm from someone's pocket.", "It ticks faintly, or seems to.", "Someone scratched initials inside."] },
  choices: [
    { l: "Open it together", h: "love+", fx: [["stat", "happiness", "5"], ["lovName", "{FRIEND}"], ["flag", "chain_locket", "1"]], out: "A photo of two kids grinning. {FRIEND} keeps the secret with you." },
    { l: "Find the owner", h: "karma+", fx: [["stat", "karma", "6"], ["flag", "chain_locket", "1"]], out: "Asking around begins. The locket feels heavier already." }
  ] },
{ slug: "locket2", n: 16, tags: ["family"], age: [8, 17], pre: { p: "flags.chain_locket", eq: 1 },
  t: "The locket's {CLUE}",
  x: "{LX2} {MOMENT}",
  slots: { CLUE: ["second secret", "hidden compartment", "matching half"], LX2: ["The initials match your grandmother's maiden name.", "A second photo slides out: your street, decades ago.", "Inside, a date — last year."], MOMENT: MOMENT8 },
  choices: [
    { l: "Ask grandmother", h: "family+", fx: [["stat", "happiness", "6"], ["stat", "social", "4"], ["flag", "chain_locket", "2"]], out: "She goes quiet, then tells everything. Some stories wait for asking." },
    { l: "Bury it again", h: "karma+", fx: [["stat", "karma", "4"], ["stat", "discipline", "3"], ["flag", "chain_locket", "2"]], out: "Some doors stay shut. You sleep better for it." }
  ] },
{ slug: "locket3", n: 12, tags: ["family"], age: [8, 17], pre: { p: "flags.chain_locket", eq: 2 },
  t: "The locket's {END}",
  x: "{LX3} {MOMENT}",
  slots: { END: ["last chapter", "true owner", "final secret"], LX3: ["The whole street seems to hold its breath.", "Grandmother's letter says: give it to whoever needs it most.", "The matching half surfaces — in YOUR drawer."], MOMENT: MOMENT8 },
  choices: [
    { l: "Give it away", h: "karma+", fx: [["stat", "karma", "8"], ["stat", "happiness", "6"], ["flag", "chain_locket", "99"]], out: "The locket saga closes. What you gave returns triple." },
    { l: "Keep it forever", h: "keepsake", fx: [["stat", "happiness", "8"], ["flag", "chain_locket", "99"]], out: "Yours now, truly. Heirlooms choose their keepers." }
  ] },
{ slug: "devotee", n: 20, tags: ["family"], age: [18, 60],
  t: "{DEV} kneels",
  x: "{DX} {MOMENT} Nobody told them to. They simply decided you were worth it.",
  slots: { DEV: ["Vesper"], DX: ["Rain drums the windows.", "The room goes very still.", "Candlelight, held breath."], MOMENT: MOMENT8 },
  choices: [
    { l: "Accept their oath", h: "claim+", fx: [["claimName", "{DEV}", "14", "12", "1"], ["stat", "happiness", "5"], ["flag", "chain_devotee", "1"]], out: "{DEV} swears simple words and means every one." },
    { l: "Ask for time", h: "patience", fx: [["stat", "discipline", "4"], ["flag", "chain_devotee", "1"]], out: "\"Take all the time I need,\" they say. They wait. God, they wait." }
  ] },
{ slug: "devotee2", n: 14, tags: ["family"], age: [18, 60], pre: { all: [{ p: "flags.chain_devotee", eq: 1 }, { expr: "hasClaim(\"Vesper\")" }] },
  t: "{DEV} is {TEST}",
  x: "{DX2} {MOMENT}",
  slots: { DEV: ["Vesper"], TEST: ["tested", "tempted", "tried"], DX2: ["Someone bolder makes Vesper an offer, right in front of you.", "Old friends mock the collar they cannot see.", "A stranger flirts shamelessly at the market."], MOMENT: MOMENT8 },
  choices: [
    { l: "Watch closely", h: "trust?", fx: [["call", "sex.corr", { name: { expr: "\"Vesper\"" }, delta: 6 }], ["flag", "chain_devotee", "2"]], out: "{DEV} doesn't flinch. Doesn't look. Yours, completely." },
    { l: "Intervene loudly", h: "drama", fx: [["stat", "fame", "3"], ["call", "sex.corr", { name: { expr: "\"Vesper\"" }, delta: 3 }], ["flag", "chain_devotee", "2"]], out: "Everyone stares. {DEV} glows with pride anyway." }
  ] },
{ slug: "devotee3", n: 10, tags: ["family"], age: [18, 60], pre: { all: [{ p: "flags.chain_devotee", eq: 2 }, { expr: "hasClaim(\"Vesper\")" }] },
  t: "{DEV} asks for {ASK}",
  x: "{DX3} {MOMENT}",
  slots: { DEV: ["Vesper"], ASK: ["a token", "a rule", "a night"], DX3: ["Kneeling, formal, trembling with want.", "Written out, sealed, handed over.", "Asked once, never repeated."], MOMENT: MOMENT8 },
  choices: [
    { l: "Grant it fully", h: "devotion+", fx: [["call", "sex.corr", { name: { expr: "\"Vesper\"" }, delta: 8 }], ["kink", "devotion"], ["flag", "chain_devotee", "99"]], out: "{DEV} weeps with gratitude. The bond is iron now." },
    { l: "Grant it slowly", h: "tease", fx: [["call", "sex.corr", { name: { expr: "\"Vesper\"" }, delta: 4 }], ["stat", "happiness", "5"], ["flag", "chain_devotee", "99"]], out: "Anticipation is its own sacrament. {DEV} learns patience like prayer." }
  ] },
{ slug: "quarrel", n: 16, tags: ["family"], age: [18, 60],
  t: "Two {LOVERS} one {SEAT}",
  x: "{QX}",
  slots: { FRIEND: "NAMES", LOVERS: ["lovers", "flames", "sweethearts"], SEAT: ["chair", "evening", "bed"], QX: ["The seating plan was a mistake. Everyone knows it.", "A look passes between them like a thrown knife.", "Dinner cools. So does the mood."] },
  choices: [
    { l: "Seat them apart", h: "peace+", fx: [["lovName", "{FRIEND}"], ["flag", "chain_quarrel", "1"]], out: "Crisis deferred. {FRIEND} takes the buffer seat gracefully." },
    { l: "Let it burn", h: "drama+", fx: [["call", "sex.addCorr", { delta: 3 }], ["flag", "chain_quarrel", "1"]], out: "Sparks fly upward. The whole house watches, thrilled." }
  ] },
{ slug: "quarrel2", n: 12, tags: ["family"], age: [18, 60], pre: { p: "flags.chain_quarrel", eq: 1 },
  t: "The quarrel {TURN}",
  x: "{QX2} {MOMENT}",
  slots: { TURN: ["boils over", "goes quiet", "finds you"], QX2: ["Tears, then shouting, then the worst sound: silence.", "Both of them come to your door. Separately. Same hour.", "A gift arrives, unsigned, clearly for one of them."], MOMENT: MOMENT8 },
  choices: [
    { l: "Judge fairly", h: "wisdom+", fx: [["stat", "karma", "5"], ["stat", "prestige", "4"], ["flag", "chain_quarrel", "99"]], out: "Solomon nods from somewhere. The house exhales." },
    { l: "Pick a favorite", h: "fire+", fx: [["branchCall", "npc.anyOwned", [["stat", "happiness", "6"]], [["stat", "happiness", "3"]]], ["flag", "chain_quarrel", "99"]], out: "One triumphs, one plots. The story is not over — it never is." }
  ] },
{ slug: "tidedark", n: 14, tags: ["family"], age: [13, 80], pre: { call: "fate.dark" },
  t: "The Will {DARK}",
  x: "{DXD} {MOMENT} Even the weather seems to be listening.",
  slots: { DARK: ["frowns", "tests you", "goes silent"], DXD: ["A week where everything curdles.", "Doors slam in empty rooms.", "The sky sits low and grey for days."], MOMENT: MOMENT8 },
  choices: [
    { l: "Endure kindly", h: "karma+", fx: [["stat", "karma", "7"], ["stat", "discipline", "5"], ["flag", "chain_tide", "1"]], out: "You pass the test you didn't know you were taking." },
    { l: "Rage back", h: "fire+", fx: [["stat", "karma", "-4"], ["stat", "social", "4"], ["flag", "chain_tide", "1"]], out: "The dark notices you noticing. Interesting." }
  ] },
{ slug: "tiderad", n: 14, tags: ["family"], age: [13, 80], pre: { call: "fate.radiant" },
  t: "The Will {BRIGHT}",
  x: "{DXB} {MOMENT} Strangers smile at you for no reason.",
  slots: { BRIGHT: ["smiles", "opens doors", "sings"], DXB: ["Luck piles up like autumn leaves.", "Every queue is short. Every light is green.", "The wind itself seems to hurry you along."], MOMENT: MOMENT8 },
  choices: [
    { l: "Share the luck", h: "karma+", fx: [["stat", "karma", "6"], ["stat", "happiness", "7"], ["flag", "chain_tide", "1"]], out: "Radiance shared is radiance doubled. The Will approves." },
    { l: "Spend it all", h: "joy+", fx: [["stat", "happiness", "9"], ["stat", "fame", "3"], ["flag", "chain_tide", "1"]], out: "A golden week, burned at both ends. Worth it. Probably." }
  ] },
{ slug: "awakening", n: 18, tags: ["family"], age: [16, 35],
  t: "Something {WAKE} in you",
  x: "{WX} {MOMENT}",
  slots: { WAKE: ["wakes", "stirs", "unfolds"], WX: ["A look held one second too long. The air changes.", "You catch your reflection mid-laugh and barely recognize the hunger.", "Spring arrives inside you two weeks early."], MOMENT: MOMENT8 },
  choices: [
    { l: "Follow it", h: "heat+", fx: [["call", "sex.addCorr", { delta: 2 }], ["stat", "happiness", "5"], ["kink", "sensual"], ["flag", "chain_awake", "1"]], out: "The first door opens. Behind it: more doors." },
    { l: "Bank it for later", h: "patience", fx: [["stat", "discipline", "5"], ["flag", "chain_awake", "1"]], out: "Not yet. The wanting keeps, like good wine." }
  ] },
{ slug: "awakening2", n: 12, tags: ["family"], age: [16, 35], pre: { p: "flags.chain_awake", eq: 1 },
  t: "The wanting {GROW}",
  x: "{WX2} {MOMENT}",
  slots: { GROW: ["grows teeth", "learns names", "finds targets"], WX2: ["Dreams turn vivid. Mornings turn slow.", "You start noticing necks, wrists, voices.", "A stranger's laugh follows you home."], MOMENT: MOMENT8 },
  choices: [
    { l: "Indulge deeply", h: "heat+", fx: [["call", "sex.addCorr", { delta: 4 }], ["stat", "happiness", "6"], ["flag", "chain_awake", "99"]], out: "No more pretending. The wanting has a seat at the table now." },
    { l: "Channel it", h: "art+", fx: [["stat", "creativity", "7"], ["stat", "discipline", "3"], ["flag", "chain_awake", "99"]], out: "Heat into work. The work has never been better." }
  ] },
{ slug: "tideafter", n: 12, tags: ["family", "fate"], age: [13, 80], pre: { p: "flags.chain_tide", eq: 1 },
  t: "The Will {REMEMBERS}",
  x: "{DXA} {MOMENT} It kept score. Now it settles accounts.",
  slots: { REMEMBERS: ["remembers", "returns", "reckons"], DXA: ["The same grey sky. The same held breath.", "A door you thought was closed stands open.", "The air tastes like before. Exactly like before."], MOMENT: MOMENT8 },
  choices: [
    { l: "Meet it head-on", h: "fate+", fx: [["stat", "karma", "5"], ["stat", "discipline", "4"], ["flag", "chain_tide", "99"]], out: "Whatever the Will is, it nods. Debts of omen, paid." },
    { l: "Laugh in its face", h: "fire+", fx: [["stat", "happiness", "6"], ["stat", "karma", "-2"], ["flag", "chain_tide", "99"]], out: "Defiance, performed beautifully. The Will almost smiles." }
  ] }
] });

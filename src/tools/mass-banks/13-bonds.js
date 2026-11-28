/* MASS BANK 13 — bonds (ages 13+): events about REAL living NPCs.
 * v0.1.10.001 interconnect: every family binds its soul with lets
 * (topBy/whereAll over s.world.npcs — validated clean), then touches the new
 * systems directly: npc.melt / npc.scheme / npc.bond / npc.mem calls,
 * sex.encounter + npc.dossier modal openers, and preconditions on the new
 * npc.* + fate.* predicates + harem-tension exprs. */
var MOMENT8 = ["Dawn finds you still thinking about it.", "Rain keeps time on the windows.", "The house holds its breath.", "Somewhere, a door closes softly.", "The week bends around this moment.", "You carry it with you for days.", "Nobody else notices. You do.", "It settles into family lore."];
bank({ prefix: "zxbd", min: 13, max: 80, deftags: ["family", "social"], families: [
{ slug: "confidant", n: 14, tags: ["family", "social"], age: [13, 80],
  pre: { count: { arr: "world.npcs", field: "alive", op: "eq", val: true, gte: 3 } },
  lets: [{ name: "n", expr: "topBy(whereAll(s.world.npcs,\"alive\",\"eq\",true),\"rel\")" }],
  t: "Late night with {{n.name}}",
  x: "{CX} {MOMENT} {{n.name}} ({{n.age}}) tells you things they tell no one else.",
  slots: { CX: ["The kitchen light hums.", "Rain needles the windows.", "The city quiets to a murmur.", "Tea goes cold, then colder."], MOMENT: MOMENT8 },
  choices: [
    { l: "Hold the space", h: "trust+", fx: [["bond", "n.name", "4", "0"], ["nmem", "n.name", "A late night of real talk."], ["stat", "happiness", "5"]], out: "{{n.name}} leaves lighter. So do you." },
    { l: "Tease them open", h: "melt+", fx: [["melt", "n.name", "5", "a daring night"], ["nmem", "n.name", "Teased out of their shell."], ["stat", "social", "4"]], out: "{{n.name}} laughs despite themselves. Guards: lowered." }
  ] },
{ slug: "crush", n: 14, tags: ["family", "love"], age: [18, 60],
  pre: { call: "npc.anyUninhibited" },
  lets: [{ name: "n", expr: "topBy(whereAll(s.world.npcs,\"alive\",\"eq\",true),\"rel\")" }],
  t: "{{n.name}} stops pretending",
  x: "{CX} {MOMENT} {{n.name}} looks at you like the room is empty except you.",
  slots: { CX: ["The air goes strange and sweet.", "Everyone else blurs at the edges.", "Your pulse finds a new tempo."], MOMENT: MOMENT8 },
  choices: [
    { l: "Take them to bed", h: "night+", fx: [["encounter", "n.name"]], out: "The door closes. The room goes quiet in the good way." },
    { l: "Look them over", h: "dossier", fx: [["dossier", "n.name"], ["nmem", "n.name", "Looked at like that, in public."]], out: "You memorize them. They let you." }
  ] },
{ slug: "fever", n: 12, tags: ["family", "love"], age: [18, 60],
  pre: { call: "npc.anyCurious" },
  lets: [{ name: "n", expr: "topBy(whereAll(s.world.npcs,\"alive\",\"eq\",true),\"rel\")" }],
  t: "{{n.name}} is curious",
  x: "{CX} {MOMENT} Questions with answers written all over your face. {{n.name}} keeps finding reasons to stand close.",
  slots: { CX: ["A brush of hands, held one beat long.", "Laughter that lands like a touch.", "Eyes that keep coming back."], MOMENT: MOMENT8 },
  choices: [
    { l: "Melt the rest", h: "melt+", fx: [["melt", "n.name", "7", "a feverish evening"], ["nmem", "n.name", "Curiosity, fully fed."]], out: "{{n.name}} stops asking and starts showing." },
    { l: "Spend the night", h: "night+", fx: [["encounter", "n.name"]], out: "Curiosity, answered thoroughly." }
  ] },
{ slug: "longgame", n: 12, tags: ["family", "social"], age: [14, 80],
  pre: { call: "npc.schemeHot" },
  lets: [{ name: "n", expr: "topBy(whereAll(s.world.npcs,\"alive\",\"eq\",true),\"rel\")" }],
  t: "The long game with {{n.name}}",
  x: "{CX} {MOMENT} Months of remembered birthdays and well-timed favors. {{n.name}} is nearly, nearly yours.",
  slots: { CX: ["The strings are invisible by now.", "Patience, wearing a smile.", "Every favor logged, every birthday kept."], MOMENT: MOMENT8 },
  choices: [
    { l: "Close it out", h: "scheme+", fx: [["scheme", "n.name", "befriend", "20"], ["bond", "n.name", "5", "0"], ["nmem", "n.name", "Won over completely, at last."]], out: "{{n.name}} is yours — friend, ally, asset." },
    { l: "Twist to romance", h: "scheme+", fx: [["scheme", "n.name", "romance", "18"], ["melt", "n.name", "4", "the long game turns"], ["nmem", "n.name", "The game changed shape."]], out: "Friendship was the door. You walk through it." }
  ] },
{ slug: "devoted", n: 10, tags: ["family", "love"], age: [18, 80],
  pre: { call: "npc.anyOwned" },
  lets: [{ name: "n", expr: "topBy(whereAll(s.world.npcs,\"alive\",\"eq\",true),\"rel\")" }],
  t: "{{n.name}} serves",
  x: "{CX} {MOMENT} Quiet devotion, daily, without being asked. {{n.name}} runs your world smoother.",
  slots: { CX: ["Shoes by the door. Tea exactly right.", "Messages answered before you ask.", "The house hums like a tuned engine."], MOMENT: MOMENT8 },
  choices: [
    { l: "Accept the tithe", h: "money+", fx: [["money", "200"], ["bond", "n.name", "3", "0"], ["nmem", "n.name", "Their earnings, laid at your feet."]], out: "{{n.name}} insists. You stop refusing. The household prospers." },
    { l: "Praise them properly", h: "devotion+", fx: [["bond", "n.name", "5", "0"], ["stat", "happiness", "5"], ["nmem", "n.name", "Praised until glowing."]], out: "Devotion fed is devotion doubled." }
  ] },
{ slug: "quarrel", n: 10, tags: ["family", "social"], age: [18, 80],
  pre: { expr: "s.sex.haremTension>=40" },
  lets: [{ name: "n", expr: "topBy(whereAll(s.world.npcs,\"alive\",\"eq\",true),\"rel\")" }],
  t: "Tension finds {{n.name}}",
  x: "{CX} {MOMENT} The household's jealous static discharges through {{n.name}} — slammed doors, pointed silence.",
  slots: { CX: ["A look that could frost glass.", "Cold war over breakfast.", "Two conversations happening, neither the real one."], MOMENT: MOMENT8 },
  choices: [
    { l: "Talk it down", h: "peace+", fx: [["bond", "n.name", "4", "0"], ["sexset", "haremTension", "s.sex.haremTension-20"], ["nmem", "n.name", "Talked down from the ledge."]], out: "{{n.name}} exhales. The house unclenches." },
    { l: "Let them stew", h: "fire+", fx: [["bond", "n.name", "0", "4"], ["stat", "karma", "-3"], ["nmem", "n.name", "Left to stew. Noted."]], out: "{{n.name}} remembers this. Oh, they remember." }
  ] },
{ slug: "tidewatch", n: 8, tags: ["family"], age: [13, 80],
  pre: { call: "fate.dark" },
  lets: [{ name: "n", expr: "topBy(whereAll(s.world.npcs,\"alive\",\"eq\",true),\"rel\")" }],
  t: "Dark weather, {{n.name}}",
  x: "{CX} {MOMENT} The Will frowns on the world, and {{n.name}} feels it too.",
  slots: { CX: ["Grey light, low spirits.", "Bad news on every screen.", "The sky sits on the rooftops."], MOMENT: MOMENT8 },
  choices: [
    { l: "Shelter together", h: "bond+", fx: [["bond", "n.name", "5", "0"], ["melt", "n.name", "3", "shared shelter"], ["nmem", "n.name", "Held each other through the dark."]], out: "Dark outside, warm inside. {{n.name}} won't forget who stayed." },
    { l: "Face it side by side", h: "grit+", fx: [["stat", "discipline", "5"], ["bond", "n.name", "3", "0"]], out: "Jaws set, shoulders square. The dark blinks first." }
  ] },
{ slug: "tidebright", n: 8, tags: ["family"], age: [13, 80],
  pre: { call: "fate.radiant" },
  lets: [{ name: "n", expr: "topBy(whereAll(s.world.npcs,\"alive\",\"eq\",true),\"rel\")" }],
  t: "Golden hour with {{n.name}}",
  x: "{CX} {MOMENT} The Will smiles, and everything with {{n.name}} turns to honey.",
  slots: { CX: ["Light that forgives everything.", "Luck dripping from the trees.", "The kind of day songs lie about."], MOMENT: MOMENT8 },
  choices: [
    { l: "Soak it in", h: "joy+", fx: [["bond", "n.name", "4", "0"], ["stat", "happiness", "8"], ["nmem", "n.name", "A perfect day, kept like wine."]], out: "{{n.name}} glows. You bottle the hour." },
    { l: "Make it count", h: "push+", fx: [["melt", "n.name", "4", "golden courage"], ["stat", "social", "5"]], out: "Golden courage. {{n.name}} says the thing, does the thing." }
  ] },
{ slug: "reckoning", n: 10, tags: ["family", "social"], age: [16, 80],
  pre: { call: "npc.schemeHot" },
  lets: [{ name: "n", expr: "topBy(whereAll(s.world.npcs,\"alive\",\"eq\",true),\"rel\")" }],
  t: "{{n.name}} senses strings",
  x: "{CX} {MOMENT} A sideways look. A question asked twice. {{n.name}} feels the shape of your long game.",
  slots: { CX: ["The smile doesn't reach the eyes.", "Too many coincidences, noticed.", "A trap laid in return — clumsy, touching."], MOMENT: MOMENT8 },
  choices: [
    { l: "Lay cards down", h: "honest", fx: [["dossier", "n.name"], ["bond", "n.name", "2", "0"], ["nmem", "n.name", "Saw the strings — and stayed."]], out: "You show {{n.name}} the whole board. They stay at the table." },
    { l: "Play innocent", h: "risky", fx: [["scheme", "n.name", "befriend", "10"], ["bond", "n.name", "0", "5"], ["chance", "0.5", [["stat", "social", "5"]], [["stat", "karma", "-4"]]]], out: "{{n.name}} buys it. Probably. The grudge ledger keeps its own books." }
  ] }
] });

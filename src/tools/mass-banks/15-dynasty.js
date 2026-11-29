/* MASS BANK 15 — dynasty (ages 25+): heirs, wills, houses, echoes.
 * The long game made playable: groom a successor (someChild-gated chain),
 * write the will and watch the family react, build the house into a name,
 * and let old age braid the braid — elder echoes that foreshadow the next
 * life. Keys on chain_heir / chain_will / chain_echo flags, all underscore-
 * safe for the validator's rule-path grammar. */
var MOMENT8 = ["Dawn finds you still thinking about it.", "Rain keeps time on the windows.", "The house holds its breath.", "Somewhere, a door closes softly.", "The week bends around this moment.", "You carry it with you for days.", "Nobody else notices. You do.", "It settles into family lore."];
bank({ prefix: "zxdy", min: 25, max: 110, deftags: ["family"], families: [
{ slug: "groom", n: 16, tags: ["family"], age: [25, 80], pre: { someChild: { min: 5, max: 12 } },
  t: "Teach them {CRAFT}",
  x: "{CX} {MOMENT} Small hands, big questions. The future sits at your table.",
  slots: { CRAFT: ["the trade", "the books", "the garden", "the family recipes", "the workshop rules"], CX: ["Saturday mornings become school.", "They follow you around, notebook in hand.", "Homework can wait. This can't."], MOMENT: MOMENT8 },
  choices: [
    { l: "Be strict", h: "discipline+", fx: [["stat", "discipline", "4"], ["stat", "happiness", "4"], ["flag", "chain_heir", "1"]], out: "Standards, kept kindly. They grumble. They learn." },
    { l: "Be generous", h: "love+", fx: [["stat", "happiness", "7"], ["stat", "karma", "3"], ["flag", "chain_heir", "1"]], out: "Patience first. The lessons sink deeper in warm soil." }
  ] },
{ slug: "groom2", n: 12, tags: ["family"], age: [25, 80], pre: { p: "flags.chain_heir", eq: 1 },
  t: "The kid shows {SPARK}",
  x: "{CX} {MOMENT} Proof, arriving unannounced.",
  slots: { SPARK: ["promise", "steel", "a gift"], CX: ["They fix what you couldn't. Alone.", "A teacher calls: you should see this.", "First prize. They hand it to you."], MOMENT: MOMENT8 },
  choices: [
    { l: "Push them higher", h: "ambition+", fx: [["stat", "prestige", "4"], ["stat", "happiness", "4"], ["flag", "chain_heir", "2"]], out: "More road, more rope. They rise to all of it." },
    { l: "Let them play", h: "joy+", fx: [["stat", "happiness", "8"], ["flag", "chain_heir", "2"]], out: "Childhood is also curriculum. They glow for weeks." }
  ] },
{ slug: "groom3", n: 10, tags: ["family"], age: [25, 80], pre: { p: "flags.chain_heir", eq: 2 },
  t: "They choose {PATH}",
  x: "{CX} {MOMENT} The announcement lands like weather.",
  slots: { PATH: ["their own road", "the family road", "no road at all"], CX: ["Dinner goes quiet, then loud, then tearful.", "The letter from the far city arrives.", "They say it plainly, chin up."], MOMENT: MOMENT8 },
  choices: [
    { l: "Bless it", h: "family+", fx: [["stat", "karma", "6"], ["stat", "happiness", "6"], ["flag", "chain_heir", "99"]], out: "Your blessing weighs more than gold. They carry it everywhere." },
    { l: "Bargain a little", h: "wisdom+", fx: [["stat", "prestige", "4"], ["stat", "happiness", "3"], ["flag", "chain_heir", "99"]], out: "Terms, traditions, one compromise. The braid holds." }
  ] },
{ slug: "will", n: 14, tags: ["family", "money"], age: [45, 110],
  t: "Write the {WILL}",
  x: "{CX} {MOMENT} Ink, witnesses, mortality with margins.",
  slots: { WILL: ["will", "trust", "letter of wishes"], CX: ["The lawyer's office smells like leather.", "Rain on the windows. Big decisions.", "Everyone pretends this is routine."], MOMENT: MOMENT8 },
  choices: [
    { l: "Split it fair", h: "karma+", fx: [["stat", "karma", "7"], ["flag", "chain_will", "1"]], out: "Equal shares, equal love. The document reads like a hug." },
    { l: "Reward the loyal", h: "drama+", fx: [["stat", "prestige", "4"], ["flag", "chain_will", "1"]], out: "The shares tell a story about who showed up. Fuel for decades of dinners." }
  ] },
{ slug: "will2", n: 10, tags: ["family"], age: [45, 110], pre: { p: "flags.chain_will", eq: 1 },
  t: "The will {LEAKS}",
  x: "{CX} {MOMENT} Someone read what they shouldn't have. Or should have.",
  slots: { LEAKS: ["leaks", "gets discussed", "starts a debate"], CX: ["Thanksgiving will never be the same.", "Two siblings. One silence. Loud.", "The phone rings. It's family. Of course it is."], MOMENT: MOMENT8 },
  choices: [
    { l: "Explain yourself", h: "family+", fx: [["stat", "happiness", "5"], ["stat", "karma", "4"], ["flag", "chain_will", "99"]], out: "Reasons, given with love. Most of them land." },
    { l: "Let it stand", h: "steel+", fx: [["stat", "discipline", "5"], ["stat", "prestige", "3"], ["flag", "chain_will", "99"]], out: "No edits. The chips fall where the love fell." }
  ] },
{ slug: "housename", n: 12, tags: ["family"], age: [25, 110],
  t: "Name the {HOUSE}",
  x: "{CX} {MOMENT} Four walls become an institution.",
  slots: { HOUSE: ["house", "porch", "gate", "garden"], CX: ["The sign goes up on a Saturday.", "Neighbors start calling it that too.", "Paint, brass, a small ceremony."], MOMENT: MOMENT8 },
  choices: [
    { l: "Host the reunion", h: "prestige+", fx: [["money", "-2000"], ["stat", "prestige", "7"], ["stat", "happiness", "6"]], out: "Three generations on the lawn. Photos for the wall of the named house." },
    { l: "Keep it quiet", h: "peace+", fx: [["stat", "happiness", "6"], ["stat", "karma", "3"]], out: "No fuss. The name still sticks. Some things just do." }
  ] },
{ slug: "echo", n: 12, tags: ["family"], age: [55, 110],
  t: "Tell the {STORY}",
  x: "{CX} {MOMENT} The young ones lean in. This is how immortality starts.",
  slots: { STORY: ["story", "whole story", "beginning"], CX: ["The fire crackles in time.", "They ask for the scary part again.", "Your voice goes far away and back."], MOMENT: MOMENT8 },
  choices: [
    { l: "Tell it true", h: "legacy+", fx: [["stat", "karma", "6"], ["stat", "prestige", "5"], ["flag", "chain_echo", "1"]], out: "Every scar included. They will retell this for fifty years." },
    { l: "Tell it kind", h: "love+", fx: [["stat", "happiness", "7"], ["stat", "karma", "3"], ["flag", "chain_echo", "1"]], out: "Softened at the edges, sharpened at the moral. Perfect." }
  ] },
{ slug: "echo2", n: 10, tags: ["family", "fate"], age: [55, 110], pre: { p: "flags.chain_echo", eq: 1 },
  t: "Dream of {NEXT}",
  x: "{CX} {MOMENT} Sleep brings a strange, bright rehearsal.",
  slots: { NEXT: ["next time", "the next life", "a second run"], CX: ["You are young again, and you know things.", "A house you never lived in. A name you almost remember.", "Waking up laughing, crying, both."], MOMENT: MOMENT8 },
  choices: [
    { l: "Write it down", h: "fate+", fx: [["stat", "karma", "5"], ["stat", "happiness", "5"], ["flag", "chain_echo", "99"]], out: "The dream-journal fills. Whoever comes next will find instructions." },
    { l: "Let it go", h: "peace+", fx: [["stat", "happiness", "8"], ["flag", "chain_echo", "99"]], out: "Some rehearsals are just gifts. Morning comes, golden." }
  ] }
] });

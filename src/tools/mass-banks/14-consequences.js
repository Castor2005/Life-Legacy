/* MASS BANK 14 — consequences (ages 18+): the past collects its debts.
 * Stateful payoff for the lf_debt / lf_deepdebt / scandal / low-karma / low-health
 * flags the stateful pass planted across the back-catalog: collectors knock,
 * scandals rot, streets remember, bodies bill you. Every family is gated on a
 * ledger state, and every beat moves the ledger (escalate 1->2->99 or clear). */
var MOMENT8 = ["Dawn finds you still thinking about it.", "Rain keeps time on the windows.", "The house holds its breath.", "Somewhere, a door closes softly.", "The week bends around this moment.", "You carry it with you for days.", "Nobody else notices. You do.", "It settles into family lore."];
bank({ prefix: "zxcs", min: 18, max: 80, deftags: ["family", "money"], families: [
{ slug: "debtcall", n: 20, tags: ["family", "money"], age: [18, 80], pre: { p: "flags.lf_debt", eq: 1 },
  t: "Knock knock: {WHO}",
  x: "{CX} {MOMENT} {WHO} wants what you owe, with interest wearing work boots.",
  slots: { WHO: ["the collector", "the bank's man", "a polite voice on the phone", "two men in a gray car"], CX: ["The knock comes at dinner.", "The letter is the third this month.", "Your phone lights up: unknown number. Again."], MOMENT: MOMENT8 },
  choices: [
    { l: "Pay something down", h: "money+", fx: [["money", "-1500"], ["stat", "discipline", "5"], ["flag", "lf_debt", "2"]], out: "It hurts, but the knocks get quieter. For now." },
    { l: "Dodge and hustle", h: "risk+", fx: [["stat", "karma", "-4"], ["stat", "happiness", "3"], ["flag", "lf_debt", "2"]], out: "You duck, weave, pick up cash work. The debt waits. Debts always wait." }
  ] },
{ slug: "debtcall2", n: 14, tags: ["family", "money"], age: [18, 80], pre: { p: "flags.lf_debt", eq: 2 },
  t: "The squeeze {TIGHT}",
  x: "{CX} {MOMENT} It has been months. The number stopped shrinking.",
  slots: { TIGHT: ["tightens", "finds you at work", "goes legal"], CX: ["A court envelope, cream-colored, heavy.", "Your boss asks about the phone calls.", "The interest posts while you sleep."], MOMENT: MOMENT8 },
  choices: [
    { l: "Settle it all", h: "money+", fx: [["money", "-4000"], ["stat", "happiness", "6"], ["stat", "discipline", "4"], ["flag", "lf_debt", "99"]], out: "Paid. Stamped. Done. You swear on everything: never again." },
    { l: "Declare and rebuild", h: "karma+", fx: [["stat", "karma", "3"], ["stat", "prestige", "-3"], ["flag", "lf_debt", "99"]], out: "Bankruptcy is a kind of honesty. The slate empties; so does the room." }
  ] },
{ slug: "deepcut", n: 12, tags: ["family", "money"], age: [18, 80], pre: { p: "flags.lf_deepdebt", eq: 1 },
  t: "Rock {BOTTOM}",
  x: "{CX} {MOMENT} This is the part of the story people skip at parties.",
  slots: { BOTTOM: ["bottom", "bottom has a basement"], CX: ["The accounts are all red. All of them.", "Someone you love asks if you're okay. You lie.", "The car is gone. The couch stays."], MOMENT: MOMENT8 },
  choices: [
    { l: "Take the hard job", h: "money+", fx: [["money", "3000"], ["stat", "health", "-6"], ["stat", "discipline", "6"], ["flag", "lf_deepdebt", "2"]], out: "Nights, weekends, double shifts. Money comes back. So does your spine, eventually." },
    { l: "Ask family for air", h: "family+", fx: [["money", "2500"], ["stat", "happiness", "-3"], ["flag", "lf_deepdebt", "2"]], out: "Pride is expensive too. They help. You remember who showed up." }
  ] },
{ slug: "deepcut2", n: 10, tags: ["family", "money"], age: [18, 80], pre: { p: "flags.lf_deepdebt", eq: 2 },
  t: "The climb {OUT}",
  x: "{CX} {MOMENT} Up is the only direction that isn't down.",
  slots: { OUT: ["out", "begins"], CX: ["A ledger, a plan, a calendar with X's.", "The first paycheck that outruns the bills.", "Ramen tastes like victory now."], MOMENT: MOMENT8 },
  choices: [
    { l: "Stay the course", h: "discipline+", fx: [["money", "1500"], ["stat", "discipline", "6"], ["stat", "happiness", "5"], ["flag", "lf_deepdebt", "99"]], out: "Green numbers. You frame the first positive statement." },
    { l: "Help someone drowning", h: "karma+", fx: [["stat", "karma", "8"], ["stat", "happiness", "6"], ["flag", "lf_deepdebt", "99"]], out: "You throw a rope because you remember the water." }
  ] },
{ slug: "scandalfall", n: 14, tags: ["family", "social"], age: [18, 80], pre: { expr: "s.sex.scandal>=30" },
  t: "The story {SPREADS}",
  x: "{CX} {MOMENT} Everyone has heard. Half of them have opinions.",
  slots: { SPREADS: ["spreads", "won't die", "reaches work"], CX: ["A photo, a rumor, a knowing look at lunch.", "Your name in a group chat you're not in.", "The headline isn't even wrong, which is worse."], MOMENT: MOMENT8 },
  choices: [
    { l: "Lay low", h: "patience", fx: [["stat", "fame", "-6"], ["stat", "discipline", "4"]], out: "Head down, curtains drawn. Storms pass. This one passes." },
    { l: "Own the narrative", h: "fame+", fx: [["branchStat", "social", "60", [["stat", "fame", "8"], ["stat", "prestige", "4"]], [["stat", "fame", "4"], ["stat", "karma", "-3"]]]], out: "You tell it first, tell it best. The crowd decides you're interesting." }
  ] },
{ slug: "streetrem", n: 12, tags: ["family", "karma"], age: [18, 80], pre: { expr: "s.stats.karma<=-20" },
  t: "Old {GHOSTS}",
  x: "{CX} {MOMENT} The past keeps receipts.",
  slots: { GHOSTS: ["ghosts", "debts", "enemies"], CX: ["A face from the bad years, across the street.", "A message: remember me? You do.", "Your name comes up in a room you left."], MOMENT: MOMENT8 },
  choices: [
    { l: "Make amends", h: "karma+", fx: [["money", "-800"], ["stat", "karma", "9"], ["stat", "happiness", "4"]], out: "Apologies, paid in full. The ghost nods. The air clears." },
    { l: "Stand your ground", h: "fire+", fx: [["stat", "karma", "-3"], ["stat", "discipline", "5"], ["stat", "prestige", "3"]], out: "You don't flinch. Neither do they. The street respects that math." }
  ] },
{ slug: "bodybill", n: 12, tags: ["family", "health"], age: [18, 80], pre: { expr: "s.stats.health<=25" },
  t: "The body {BILLS}",
  x: "{CX} {MOMENT} Every shortcut sent an invoice.",
  slots: { BILLS: ["bills you", "collects", "says enough"], CX: ["Stairs become negotiations.", "The doctor uses the word chronic.", "Something clicks that shouldn't click."], MOMENT: MOMENT8 },
  choices: [
    { l: "Rest for real", h: "health+", fx: [["money", "-1200"], ["stat", "health", "12"], ["stat", "discipline", "3"]], out: "Sleep, soup, specialists. Boring. Miraculous." },
    { l: "Push through", h: "risk+", fx: [["stat", "health", "-6"], ["stat", "prestige", "4"], ["money", "900"]], out: "Grit pays today. The body keeps the receipt for later." }
  ] },
{ slug: "flush", n: 10, tags: ["family", "money"], age: [25, 80], pre: { expr: "s.money>=50000" },
  t: "{GOLD} problems",
  x: "{CX} {MOMENT} Wealth has its own weather.",
  slots: { GOLD: ["Gold", "Good", "Rich"], CX: ["Everyone's cousin has a business idea.", "The account earns while you sleep. So do the rumors.", "First class is quiet. Too quiet."], MOMENT: MOMENT8 },
  choices: [
    { l: "Give big", h: "karma+", fx: [["money", "-5000"], ["stat", "karma", "9"], ["stat", "prestige", "5"]], out: "The gift changes a life. Possibly yours most of all." },
    { l: "Invest cold", h: "money+", fx: [["branchStat", "smarts", "60", [["money", "8000"]], [["money", "-2000"]]]], out: "Numbers move. Some up. The game continues." }
  ] }
] });

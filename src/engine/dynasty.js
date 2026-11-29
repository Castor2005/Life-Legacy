/* LIFE & LEGACY — engine/dynasty.js
 * SECTION 7d crime career / children / company.
 * Split of src/game.js (mechanical, behavior-identical). Load order = index.html order.
 * Shared scope: classic scripts, globals (S, LL, GDATA, EVENTS). See src/content/index.json (Phase 5).
 */
"use strict";
window.LL=(window.LL||{v:1,files:[]});
/* ============ SECTION 7d — DYNASTY DEPTH: crime career · real children · family company ============
 * Three small-but-real progression systems. All state lives on S (migrated for
 * old saves), all yearly hooks run from runDynastyDepth() inside the standard
 * pipeline, and all player verbs are TABS entries routed through doAct().
 * AI plugins untouched: event text stays static; director fx already handles
 * jail/crime/addChild, and the AI biographer narrates whatever these systems log. */

// ---------- shared: real kids ----------
var KID_TRAITS=["bookworm","wild","shy","clown","dreamer","rebel","helper","artist"];
/* v0.1.10.011 challenge lives: fixed-start lives with checkable goals.
 * Catalog + start + yearly tick + progress + picker modal. State is a small
 * lazy S.challenge {id, done, complete}; old saves simply have none. */
var CHALLENGES=[
 {id:"rags",icon:"🌱",name:"Rags to Riches",desc:"Born poor and hungry. Die rich or die trying.",opts:{wealth:"poor",traits:["diligent","greedy"]},
  goals:[{id:"half",text:"Amass $500k net worth",check:function(){ return netWorth()>=500000; }},{id:"co",text:"Found a family company",check:function(){ return !!(S.company&&S.company.value>0); }}],reward:150},
 {id:"star",icon:"⭐",name:"Child Star",desc:"Beautiful and born to be watched.",opts:{wealth:"middle",traits:["beautiful","gregarious"]},
  goals:[{id:"fame",text:"Reach 70 fame",check:function(){ return S.fame>=70; }},{id:"fans",text:"Gather 50k followers",check:function(){ return S.followers>=50000; }}],reward:120},
 {id:"saint",icon:"😇",name:"Living Saint",desc:"Pure of heart in a dirty world.",opts:{wealth:"middle",traits:["charitable","honest"]},
  goals:[{id:"karma",text:"Reach 90 karma",check:function(){ return S.stats.karma>=90; }},{id:"clean",text:"Reach 40 with a clean record",check:function(){ return S.age>=40&&(S.crime||0)===0; }}],reward:150},
 {id:"survivor",icon:"🪦",name:"Death-Proof",desc:"A frail body that refuses to leave.",opts:{wealth:"poor",traits:["frail","stubborn"]},
  goals:[{id:"fifty",text:"Survive to 50",check:function(){ return S.age>=50; }},{id:"seventy",text:"Survive to 70",check:function(){ return S.age>=70; }}],reward:150},
 {id:"kingpin",icon:"🌙",name:"Kingpin",desc:"Crime pays. Try not to get caught.",opts:{wealth:"poor",traits:["deceitful","brave"]},
  goals:[{id:"crimes",text:"Commit 8 crimes",check:function(){ return (S.crime||0)>=8; }},{id:"cash",text:"Hold $25k cash at once",check:function(){ return S.money>=25000; }}],reward:120},
 /* v0.1.10.033 new trials: three more fixed-start lives for the frontier
  * systems (branches/councils, off-world, grandkids). Same machinery. */
 {id:"dynast",icon:"🏛️",name:"Dynast",desc:"Build a house that outlives you.",opts:{wealth:"rich",traits:["gregarious","diligent"]},
  goals:[{id:"branch",text:"Found a cadet branch",check:function(){ return (S.branches||[]).length>=1; }},{id:"table",text:"Convene 3 family councils",check:function(){ return ((S.flags&&S.flags.councils)||0)>=3; }}],reward:150},
 {id:"moonshot",icon:"🚀",name:"Moonshot",desc:"Live long enough to leave the planet.",opts:{wealth:"middle",traits:["brave","diligent"]},
  goals:[{id:"moon",text:"Walk on the Moon",check:function(){ return (S.ach.moon|0)>=1; }},{id:"fame",text:"Reach 50 fame",check:function(){ return S.fame>=50; }}],reward:150},
 {id:"bloodline",icon:"🩸",name:"Bloodline",desc:"Many children, many grandchildren.",opts:{wealth:"middle",traits:["charitable","gregarious"]},
  goals:[{id:"brood",text:"Raise 4 children",check:function(){ return S.relationships.children.length>=4; }},{id:"grand",text:"Hold a grandchild",check:function(){ return (S.relationships.grandkids||[]).length>=1; }}],reward:130}
];
function challengeDef(id){ for(var i=0;i<CHALLENGES.length;i++) if(CHALLENGES[i].id===id) return CHALLENGES[i]; return null; }
function startChallenge(id){
  var d=challengeDef(id); if(!d)return;
  newLife(d.opts);
  S.challenge={id:id,done:{},complete:false};
  pushLog(0,"🎯","CHALLENGE ACCEPTED: "+d.icon+" "+d.name+" — "+d.desc+" (+"+d.reward+" prestige on completion)");
  d.goals.forEach(function(g){ pushLog(0,"🎯","Goal: "+g.text); });
  toast("🎯 "+d.name+" — good luck.");
  try{ render(); }catch(e){}
}
function challengeProgress(){
  try{
    if(!S.challenge)return null;
    var d=challengeDef(S.challenge.id); if(!d)return null;
    var n=0; d.goals.forEach(function(g){ if(S.challenge.done[g.id])n++; });
    return {def:d,done:n,total:d.goals.length};
  }catch(e){ return null; }
}
function challengeTick(){
  try{
    if(!S||!S.alive||!S.challenge||S.challenge.complete)return;
    var d=challengeDef(S.challenge.id); if(!d){ S.challenge.complete=true; return; }
    d.goals.forEach(function(g){
      if(S.challenge.done[g.id])return;
      var ok=false; try{ ok=!!g.check(); }catch(e){ ok=false; }
      if(ok){ S.challenge.done[g.id]=1; pushLog(S.age,"🎯","Challenge goal done: "+g.text); }
    });
    var all=true; d.goals.forEach(function(g){ if(!S.challenge.done[g.id])all=false; });
    if(all){ S.challenge.complete=true; S.prestige+=d.reward;
      pushLog(S.age,"🏆","CHALLENGE COMPLETE: "+d.icon+" "+d.name+"! (+"+d.reward+" prestige)","milestone");
      toast("🏆 Challenge complete: "+d.name+"!"); }
  }catch(e){}
}
/* v0.1.10.021 family council: the head's table. 🏛️ Family council (Family tab,
 * 30+, $300 feast, once a year, needs 2+ grown kin) gathers partner / adult
 * kids / living parents / adult siblings: everyone at the table rel+3, host
 * happiness+3, stress−3 — then the table serves ONE event: a stake ask ($500
 * if affordable, that kid rel+8, else grumble), elder wisdom (+2 smarts),
 * an aired grievance ($200 smoothing or two bonds fray), or a toast to the
 * House (+3 prestige). Verb-only, no new state — kin rels already persist. */
function councilAttendees(){
  var out=[];
  try{
    var R=S.relationships; if(!R)return out;
    if(R.partner)out.push({kind:"partner",name:R.partner.name,ref:R.partner});
    (R.children||[]).forEach(function(c){ if(c&&c.age>=16)out.push({kind:"child",name:c.name,ref:c}); });
    try{ if(R.mom&&R.mom.name&&R.momAge>-100&&R.momAge<90)out.push({kind:"mother",name:R.mom.name,ref:null}); }catch(e){}
    try{ if(R.dad&&R.dad.name&&R.dadAge>-100&&R.dadAge<90)out.push({kind:"father",name:R.dad.name,ref:null}); }catch(e){}
    (R.siblings||[]).forEach(function(s){ if(s&&s.age>=16)out.push({kind:"sibling",name:s.name,ref:s}); });
  }catch(e){}
  return out;
}
function councilGather(){
  try{
    if(!S||!S.alive)return;
    var att=councilAttendees();
    if(att.length<2){ toast("Need at least 2 grown kin at the table — raise them first."); return; }
    if(S.money<300){ toast("A proper council feast costs $300. Come back richer."); return; }
    S.money-=300;
    try{ S.flags.councils=((S.flags&&S.flags.councils)||0)+1; }catch(e){}
    att.forEach(function(a){ try{ if(a.ref)a.ref.rel=clamp100((a.ref.rel||50)+3); }catch(e){} });
    try{ S.relationships.parentRel=clamp100((S.relationships.parentRel||50)+(att.some(function(a){return a.kind==="mother"||a.kind==="father";})?3:0)); }catch(e){}
    gainStat("happiness",3); S.stress=clamp100(S.stress-3);
    var names=att.map(function(a){return String(a.name).split(" ")[0];}).join(", ");
    var r=rnd(), evt="";
    if(r<0.3){
      var kids=att.filter(function(a){return a.kind==="child";});
      if(kids.length&&S.money>=500){ var k=kids[Math.floor(rnd()*kids.length)];
        S.money-=500; try{ k.ref.rel=clamp100(k.ref.rel+8); }catch(e){}
        evt=" "+String(k.name).split(" ")[0]+" asks the table for a $500 stake — you cover it. Young eyes shine. (+8 bond)";
      }else if(kids.length){ var k2=kids[Math.floor(rnd()*kids.length)];
        try{ k2.ref.rel=clamp100(k2.ref.rel-3); }catch(e){}
        evt=" "+String(k2.name).split(" ")[0]+" asks for a stake you can't cover. The silence is instructive. (−3 bond)";
      }else evt=" No young blood asks for stakes this year — the elders nod approvingly.";
    }else if(r<0.5){
      var elders=att.filter(function(a){return a.kind==="mother"||a.kind==="father";});
      if(elders.length){ gainStat("smarts",2);
        evt=" "+String(elders[0].name).split(" ")[0]+" tells the old story properly this time — the one with the lesson. (+2 smarts)";
      }else{ gainStat("happiness",2); evt=" You raise cups to absent elders. Their chairs stay warm. (+2 happiness)";
      }
    }else if(r<0.75&&att.length>=3){
      var a1=att[Math.floor(rnd()*att.length)], a2=att[Math.floor(rnd()*att.length)];
      if(a1===a2)a2=att[(att.indexOf(a1)+1)%att.length];
      if(S.money>=200){ S.money-=200;
        try{ if(a1.ref)a1.ref.rel=clamp100(a1.ref.rel+2); if(a2.ref)a2.ref.rel=clamp100(a2.ref.rel+2); }catch(e){}
        evt=" An old grievance between "+String(a1.name).split(" ")[0]+" and "+String(a2.name).split(" ")[0]+" surfaces — you smooth it with dessert and $200. (+bonds)";
      }else{
        try{ if(a1.ref)a1.ref.rel=clamp100(a1.ref.rel-5); if(a2.ref)a2.ref.rel=clamp100(a2.ref.rel-5); }catch(e){}
        evt=" An old grievance between "+String(a1.name).split(" ")[0]+" and "+String(a2.name).split(" ")[0]+" surfaces — no money to oil it. The table eats quietly. (−bonds)";
      }
    }else{ S.prestige=(S.prestige||0)+3;
      att.forEach(function(a){ try{ if(a.ref)a.ref.rel=clamp100((a.ref.rel||50)+2); }catch(e){} });
      evt=" A toast to House "+S.lastName+" — the walls themselves seem to stand straighter. (+3 prestige, +bonds)";
    }
    gainLog("🏛️","Family council convenes: "+names+" around one table (−$300)."+evt,"event");
  }catch(e){}
}
function openChallengeModal(){ try{ renderChallengeModal(); openModal("challengeModal"); }catch(e){} }
function renderChallengeModal(){
  var body=$("challengeBody"); if(!body)return;
  var cur=S&&S.challenge?S.challenge.id:null;
  var h="";
  CHALLENGES.forEach(function(d){
    var prog=(cur===d.id)?challengeProgress():null;
    var goals=d.goals.map(function(g){
      var tick=(prog&&S.challenge.done[g.id])?" ✅":"";
      return "<div>• "+esc(g.text)+tick+"</div>";
    }).join("");
    var tag=(cur===d.id)?(S.challenge.complete?" <b>(complete 🏆)</b>":" <b>("+prog.done+"/"+prog.total+")</b>"):"";
    h+='<div class="slot" style="grid-column:1/-1"><div class="grow"><b>'+d.icon+" "+esc(d.name)+"</b>"+tag+"<small>"+esc(d.desc)+"<br>Start: "+esc(d.opts.wealth)+" · "+esc(d.opts.traits.join(", "))+" · reward +"+d.reward+" prestige</small>"+goals+'</div><div><button class="mini" data-ch="'+d.id+'">Start</button></div></div>';
  });
  body.innerHTML=h;
  var btns=body.querySelectorAll("[data-ch]");
  for(var i=0;i<btns.length;i++)(function(b){ b.onclick=function(){ closeModal("challengeModal"); startChallenge(b.getAttribute("data-ch")); }; })(btns[i]);
}
/* v0.1.10.016 time budget, CoT phase 3 (SPEC-CoT.md): a 12-hour yearly pool.
 * VERB_COST defaults every verb to 1h (big ones cost more); haunt-themed verbs
 * cost 1h less (min 1). doAct gates (fully-booked toast) and deducts only on
 * verbs that truly did something. Session state in S.perYear.hours — resets
 * yearly, never saved, never migrated. */
var HOURS_PER_YEAR=12;
var VERB_COST={vacation:3,orbital:3,lunar:3,mars:3,grandwed:3,bank:3,wedding:2,retreat:2,audition:2,casino:2,burglary:2,biztech:2,bizfood:2,biztrade:2,ipo:2,takeover:2,publish:2,embezzle:2,hitrival:2};
var HAUNT_HOUR_CUT={office:["workhard","hustle","freelance","askraise","negotiate"],gym:["gym","jog","hike","playoutside"],scene:["hangout","party","compliment","makefriend","datenight","club","giftfriend"],library:["study","deepstudy","read","museum","library"],streets:["pickpocket","burglary","bank","hustle","laylow"]};
function verbHours(id){
  var c=VERB_COST[id]||1;
  try{ var cut=S.haunt&&HAUNT_HOUR_CUT[S.haunt]; if(cut&&cut.indexOf(id)>=0)c=Math.max(1,c-1); }catch(e){}
  return c;
}
function hoursLeft(){ try{ return Math.max(0,HOURS_PER_YEAR-((S&&S.perYear&&S.perYear.hours)||0)); }catch(e){ return HOURS_PER_YEAR; } }
/* v0.1.10.015 needs-clock, CoT phase 2 (SPEC-CoT.md): three fast-swing yearly
 * needs — 🍖 Satiation, ⚡ Vigor, 👥 Company. VERB_NEEDS maps verbs to refills
 * (ONE table, no per-verb edits); doAct refills after any verb that truly did
 * something; needsTick decays ~22/yr at year end and bites below 25. Lazy
 * S.needs {sat, vig, com} default 70 — old saves and heirs start balanced. */
var VERB_NEEDS={
 diet:["sat",18],movies:["sat",12],vacation:["sat",28],orbital:["sat",20],lunar:["sat",30],mars:["sat",30],roadtrip:["sat",18],party:["sat",15],familydinner:["sat",18],retreat:["sat",20],
 sleep:["vig",25],nap:["vig",18],meditate:["vig",15],therapy:["vig",12],stargaze:["vig",10],gym:["vig",8],jog:["vig",6],charityrun:["vig",8],hike:["vig",6],playoutside:["vig",8],garden:["sat",10],
 hangout:["com",22],houseparty:["com",18],compliment:["com",10],makefriend:["com",15],datenight:["com",18],visitparents:["com",15],visitgrandparents:["com",15],callgrandparents:["com",12],callkids:["com",12],supportparents:["com",10],memorial:["com",12],club:["com",15],mentor:["com",10],reunion:["com",10],babysit:["com",12],renew:["com",10],praise:["com",10],tutorkid:["com",10],bond:["com",12],volunteer:["com",10],vet:["com",10],tricks:["com",10],gamenight:["com",12],campfire:["com",12],picnic:["com",12],talent:["com",12],bedtime:["com",12],snowday:["com",12],movienight:["com",12],bake:["com",12],kite:["com",12],bike:["vig",8],zoo:["com",12],spoil:["com",12],allowance:["com",10],tellstories:["com",12],launch:["com",12],familyphoto:["com",12],campaign:["com",10],
 pray:["vig",8],offering:["vig",6],ambition:["vig",8],enlist:["com",10],council:["com",15]
};
function needsEnsure(){ try{ if(!S.needs||typeof S.needs!=="object")S.needs={sat:70,vig:70,com:70};
  if(typeof S.needs.sat!=="number")S.needs.sat=70; if(typeof S.needs.vig!=="number")S.needs.vig=70; if(typeof S.needs.com!=="number")S.needs.com=70;
  return S.needs; }catch(e){ return {sat:70,vig:70,com:70}; } }
function needRefill(id){
  try{ var m=VERB_NEEDS[id]; if(!m)return; var n=needsEnsure(); n[m[0]]=clamp100(n[m[0]]+m[1]); }catch(e){}
}
function needsTick(){
  try{
    if(!S||!S.alive)return;
    var n=needsEnsure(), decay=S.age<12?12:22;
    n.sat=clamp100(n.sat-decay); n.vig=clamp100(n.vig-decay); n.com=clamp100(n.com-decay);
    if(n.sat<25){ S.stats.health=clamp100(S.stats.health-4); S.stats.happiness=clamp100(S.stats.happiness-4);
      pushLog(S.age,"🍖","Running on empty — cheap food, skipped meals, no comfort. (−4 health, −4 happiness)","bad"); }
    if(n.vig<25){ S.stress=clamp100(S.stress+10);
      pushLog(S.age,"⚡","Running on fumes — no real rest all year. (+10 stress)","bad"); }
    if(n.com<25){ S.stats.happiness=clamp100(S.stats.happiness-4);
      try{ S.relationships.friends.forEach(function(f){ f.rel=clamp100(f.rel-2); }); }catch(e){}
      pushLog(S.age,"👥","A lonely year — nobody to call at midnight. (−4 happiness, friends drift)","bad"); }
    if(n.sat>=60&&n.vig>=60&&n.com>=60){ S.stats.happiness=clamp100(S.stats.happiness+3);
      pushLog(S.age,"✨","A balanced year — fed, rested, loved. (+3 happiness)","good"); }
  }catch(e){}
}
/* v0.1.10.014 haunts, CoT phase 1 (SPEC-CoT.md): where you SPEND the year
 * (districts = where you live). One haunt at a time, free change once a year.
 * Yearly stat leans + ×2 event-tag weighting (same machinery as tastes) + one
 * signature risk/opportunity. Lazy S.haunt (default "home"); heirs start over. */
var HAUNTS=[
 {id:"home",name:"Homebody",icon:"🏠",desc:"Your own four walls. Nothing happens — on purpose.",tags:[],leans:{}},
 {id:"gym",name:"The Gym",icon:"🏋️",desc:"Iron, sweat, regulars who nod at you.",tags:["fitness","health"],leans:{fitness:3,health:2}},
 {id:"library",name:"The Library",icon:"📚",desc:"Dust, quiet, centuries of margin notes.",tags:["school","smarts"],leans:{smarts:3}},
 {id:"scene",name:"The Scene",icon:"🎪",desc:"Parties, openings, afterparties. Be seen.",tags:["social","joy"],leans:{social:3,fame:1}},
 {id:"office",name:"The Office (late)",icon:"💼",desc:"Last one out. The promotion board notices.",tags:["money","company"],leans:{discipline:3,performance:5}},
 {id:"streets",name:"The Streets",icon:"🌙",desc:"Back alleys and bright lights. Fortune favors the fast.",tags:["crime","underworld","danger"],leans:{social:1},risk:true}
];
function hauntDef(id){ for(var i=0;i<HAUNTS.length;i++) if(HAUNTS[i].id===id) return HAUNTS[i]; return HAUNTS[0]; }
function hauntWeightMult(e){
  try{
    var h=hauntDef(S.haunt); if(!h||!h.tags||!h.tags.length||!e.tags||!e.tags.length)return 1;
    for(var i=0;i<h.tags.length;i++) if(e.tags.indexOf(h.tags[i])>=0)return 2;
    return 1;
  }catch(err){ return 1; }
}
function hauntTick(){
  try{
    if(!S||!S.alive)return;
    var h=hauntDef(S.haunt);
    for(var k in h.leans){
      if(k==="performance"){ S.performance=clamp100((S.performance||50)+h.leans[k]); continue; }
      if(k==="fame"){ S.fame=clamp100(S.fame+h.leans[k]); continue; }
      gainStat(k,h.leans[k]);
    }
    if(h.risk&&S.age>=12){
      if(chance(0.06)){ var loss=Math.min(S.money,100+Math.floor(rnd()*300)); S.money-=loss;
        S.stats.health=clamp100(S.stats.health-2);
        pushLog(S.age,"🔪","The streets take their cut: mugged near your haunt. (−"+fmt$(loss)+", −2 health)","bad");
      }else if(chance(0.10)){ var found=100+Math.floor(rnd()*400); S.money+=found;
        pushLog(S.age,"💸","Street luck: easy money finds fast hands. (+"+fmt$(found)+")","good");
      }
    }
  }catch(e){}
}
function openHauntsModal(){ try{ renderHauntsModal(); openModal("hauntsModal"); }catch(e){} }
function renderHauntsModal(){
  var body=$("hauntsBody"); if(!body)return;
  var cur=S.haunt||"home", h="";
  HAUNTS.forEach(function(d){
    var fx=Object.keys(d.leans).map(function(k){ return "+"+d.leans[k]+" "+k+"/yr"; });
    if(d.tags.length)fx.push("×2 "+d.tags.join("/")+ " events");
    if(d.risk)fx.push("street risk + street luck");
    if(!fx.length)fx.push("no modifiers");
    var tag=(cur===d.id)?" <b>(your haunt)</b>":"";
    h+='<div class="slot" style="grid-column:1/-1"><div class="grow"><b>'+d.icon+" "+esc(d.name)+"</b>"+tag+"<small>"+esc(d.desc)+"<br>"+esc(fx.join(" · "))+"</small></div><div>"+(cur===d.id?"":'<button class="mini" data-h="'+d.id+'">Roam</button>')+"</div></div>";
  });
  body.innerHTML=h;
  var btns=body.querySelectorAll("[data-h]");
  for(var i=0;i<btns.length;i++)(function(b){ b.onclick=function(){
    S.haunt=b.getAttribute("data-h"); S.perYear.haunt=1;
    var dd=hauntDef(S.haunt);
    gainLog("📍","Your year now orbits "+dd.icon+" "+dd.name+". New rhythms, new stories.");
    closeModal("hauntsModal"); try{ render(); }catch(e){}
  }; })(btns[i]);
}
/* v0.1.10.013 tastes (LT fetish tags): the player likes/avoids flavor tags and
 * the yearly event pool leans in — liked ×3, avoided ×0.3, multiplicative with
 * the PCG rhythm weight. Lazy S.tastes {like[], avoid[]} (cap 3 each); old
 * saves and heirs-without-tastes read neutral. */
var TASTES=[
 {id:"romance",name:"Romance",icon:"💘",desc:"love stories",tags:["love"]},
 {id:"family",name:"Family",icon:"👪",desc:"kids, kin, hearth",tags:["family","baby","kid"]},
 {id:"ambition",name:"Ambition",icon:"💰",desc:"money, companies, status",tags:["money","company","status"]},
 {id:"danger",name:"Danger",icon:"🌙",desc:"crime, underworld, risk",tags:["crime","underworld","danger"]},
 {id:"taboo",name:"Taboo",icon:"😈",desc:"sex, ownership, extremes (18+ flavors)",tags:["sex","ownership","extreme"]},
 {id:"artistry",name:"Artistry",icon:"🎨",desc:"making things",tags:["creativity"]},
 {id:"mind",name:"Mind",icon:"🧠",desc:"school, smarts",tags:["smarts","school"]},
 {id:"vitality",name:"Vitality",icon:"🌿",desc:"health, fitness, joy",tags:["health","fitness","joy"]}
];
function tasteDef(id){ for(var i=0;i<TASTES.length;i++) if(TASTES[i].id===id) return TASTES[i]; return null; }
function tastesEnsure(){ try{ if(!S.tastes||typeof S.tastes!=="object")S.tastes={like:[],avoid:[]}; if(!Array.isArray(S.tastes.like))S.tastes.like=[]; if(!Array.isArray(S.tastes.avoid))S.tastes.avoid=[]; return S.tastes; }catch(e){ return {like:[],avoid:[]}; } }
function tasteWeightMult(e){
  try{
    var t=S.tastes; if(!t||!e.tags||!e.tags.length)return 1;
    var like=t.like||[], avoid=t.avoid||[];
    if(!like.length&&!avoid.length)return 1;
    var m=1, tags=e.tags;
    for(var i=0;i<TASTES.length;i++){ var T=TASTES[i], hit=false;
      for(var j=0;j<T.tags.length;j++) if(tags.indexOf(T.tags[j])>=0){ hit=true; break; }
      if(!hit)continue;
      if(like.indexOf(T.id)>=0)m*=3;
      else if(avoid.indexOf(T.id)>=0)m*=0.3;
    }
    return m;
  }catch(err){ return 1; }
}
function openTastesModal(){ try{ renderTastesModal(); openModal("tastesModal"); }catch(e){} }
function renderTastesModal(){
  var body=$("tastesBody"); if(!body)return;
  var t=tastesEnsure(), h="";
  h+='<div class="slot" style="grid-column:1/-1"><div class="grow"><b>🎭 Your tastes</b><small>Liked flavors surface ~3× as often · avoided ones fade to ~⅓ · everything else stays neutral. Applies to the yearly event from age 18 up.</small></div></div>';
  TASTES.forEach(function(d){
    var liked=t.like.indexOf(d.id)>=0, avoided=t.avoid.indexOf(d.id)>=0;
    var tag=liked?" <b>(liked 👍)</b>":(avoided?" <b>(avoided 🚫)</b>":"");
    h+='<div class="slot" style="grid-column:1/-1"><div class="grow"><b>'+d.icon+" "+esc(d.name)+"</b>"+tag+"<small>"+esc(d.desc)+"</small></div><div>"+(liked?'':'<button class="mini" data-tl="'+d.id+'">👍 Like</button>')+" "+(avoided?'':'<button class="mini" data-ta="'+d.id+'">🚫 Avoid</button>')+(liked||avoided?'<button class="mini" data-tc="'+d.id+'">Clear</button>':"")+"</div></div>";
  });
  body.innerHTML=h;
  function wire(sel,fn){ var bs=body.querySelectorAll(sel); for(var i=0;i<bs.length;i++)(function(b){ b.onclick=function(){ fn(b); renderTastesModal(); try{ render(); }catch(e){} }; })(bs[i]); }
  wire("[data-tl]",function(b){ var tt=tastesEnsure(), id=b.getAttribute("data-tl");
    tt.avoid=tt.avoid.filter(function(x){ return x!==id; });
    if(tt.like.indexOf(id)<0){ if(tt.like.length>=3)tt.like.shift(); tt.like.push(id); }
    gainLog("🎭","You lean into "+tasteDef(id).name+" — those stories will find you more often."); });
  wire("[data-ta]",function(b){ var tt=tastesEnsure(), id=b.getAttribute("data-ta");
    tt.like=tt.like.filter(function(x){ return x!==id; });
    if(tt.avoid.indexOf(id)<0){ if(tt.avoid.length>=3)tt.avoid.shift(); tt.avoid.push(id); }
    gainLog("🎭","You turn away from "+tasteDef(id).name+" — those stories will mostly pass you by."); });
  wire("[data-tc]",function(b){ var tt=tastesEnsure(), id=b.getAttribute("data-tc");
    tt.like=tt.like.filter(function(x){ return x!==id; }); tt.avoid=tt.avoid.filter(function(x){ return x!==id; });
    gainLog("🎭","Neutral on "+tasteDef(id).name+" again."); });
}
/* v0.1.10.012 districts (LT): where you live modifies life — rent multiplier,
 * yearly social/health/smarts/prestige lean, and street crime. Lazy S.district
 * ("hometown", neutral) so old saves are unaffected. */
var DISTRICTS=[
 {id:"hometown",name:"Hometown",icon:"🏘️",desc:"The streets you grew up on. Nothing special — that's the point.",rent:1,crime:0},
 {id:"suburbs",name:"Suburbs",icon:"🌳",desc:"Safe lawns, long commutes. Good for raising kids.",rent:1.15,crime:0,hap:2},
 {id:"downtown",name:"Downtown",icon:"🏙️",desc:"Everyone passes through. Expensive, electric, a little dangerous.",rent:1.4,crime:0.06,soc:3},
 {id:"docks",name:"The Docks",icon:"🌃",desc:"Cheap rent, expensive nights. Watch your wallet.",rent:0.7,crime:0.14,hap:-2},
 {id:"hill",name:"University Hill",icon:"🎓",desc:"Coffee, books, bad landlords. Ideas in the air.",rent:1,crime:0.02,smart:2},
 {id:"heights",name:"The Heights",icon:"💎",desc:"Views cost money. Money costs views. Prestige lives here.",rent:2,crime:0,prestige:3}
];
function districtDef(id){ for(var i=0;i<DISTRICTS.length;i++) if(DISTRICTS[i].id===id) return DISTRICTS[i]; return DISTRICTS[0]; }
function districtTick(){
  try{
    if(!S||!S.alive)return;
    var d=districtDef(S.district);
    if(d.soc)gainStat("social",d.soc);
    if(d.hap)gainStat("happiness",d.hap);
    if(d.smart)gainStat("smarts",d.smart);
    if(d.prestige)S.prestige+=d.prestige;
    if(d.crime>0&&S.age>=12&&chance(d.crime)){
      var loss=Math.min(S.money,100+Math.floor(rnd()*400));
      S.money-=loss; S.stats.health=clamp100(S.stats.health-3);
      pushLog(S.age,"🔪","Mugged coming home through "+d.name+"! (−"+fmt$(loss)+", −3 health)","bad");
    }
  }catch(e){}
}
function openDistrictModal(){ try{ renderDistrictModal(); openModal("districtModal"); }catch(e){} }
function renderDistrictModal(){
  var body=$("districtBody"); if(!body)return;
  var cur=S.district||"hometown", h="";
  DISTRICTS.forEach(function(d){
    var fx=[];
    if(d.rent!==1)fx.push("rent ×"+d.rent);
    if(d.soc)fx.push("+"+d.soc+" social/yr");
    if(d.hap)fx.push((d.hap>0?"+":"")+d.hap+" happiness/yr");
    if(d.smart)fx.push("+"+d.smart+" smarts/yr");
    if(d.prestige)fx.push("+"+d.prestige+" prestige/yr");
    if(d.crime)fx.push("street crime "+Math.round(d.crime*100)+"%");
    if(!fx.length)fx.push("no modifiers");
    var tag=(cur===d.id)?" <b>(home)</b>":"";
    h+='<div class="slot" style="grid-column:1/-1"><div class="grow"><b>'+d.icon+" "+esc(d.name)+"</b>"+tag+"<small>"+esc(d.desc)+"<br>"+esc(fx.join(" · "))+"</small></div><div>"+(cur===d.id?"":'<button class="mini" data-d="'+d.id+'">Move $500</button>')+"</div></div>";
  });
  body.innerHTML=h;
  var btns=body.querySelectorAll("[data-d]");
  for(var i=0;i<btns.length;i++)(function(b){ b.onclick=function(){
    if(S.money<500){ toast("💸 Not enough money!"); return; }
    S.money-=500;
    S.district=b.getAttribute("data-d"); S.perYear.move=1;
    var dd=districtDef(S.district);
    gainLog("📍","Moved to "+dd.icon+" "+dd.name+". New streets, new rules. −$500.");
    closeModal("districtModal"); try{ render(); }catch(e){}
  }; })(btns[i]);
}
/* v0.1.10.010 court artifacts: commissioned treasures paying small yearly
 * bonuses, shown in the Crown vault slot, inherited by the heir. State is a lazy
 * id-only array on S.artifacts (cap 8), so old saves read empty — no migration. */
var ARTIFACTS=[
 {id:"oathblade",name:"Oathblade",icon:"⚔️",desc:"+2 discipline/yr"},
 {id:"ledger",name:"Gilded Ledger",icon:"📒",desc:"+$600/yr"},
 {id:"locket",name:"Saint's Locket",icon:"📿",desc:"+2 karma/yr"},
 {id:"chart",name:"Star Chart",icon:"🗺️",desc:"+1 smarts/yr"},
 {id:"muse",name:"Marble Muse",icon:"🗿",desc:"+2 creativity/yr"},
 {id:"quill",name:"Phoenix Quill",icon:"🪶",desc:"+2 prestige/yr"},
 {id:"horn",name:"Harvest Horn",icon:"📯",desc:"+2 health/yr"},
 {id:"mask",name:"Jester's Mask",icon:"🎭",desc:"+2 social/yr"},
 {id:"seal",name:"Iron Seal",icon:"💍",desc:"+1 fame/yr"},
 {id:"chalice",name:"Moon Chalice",icon:"🌙",desc:"−6 stress/yr"},
 /* v0.1.10.036 new treasures: four more commissions (12 choose 8 — more
  * choice, same vault, no power creep). */
 {id:"mirror",name:"Dawn Mirror",icon:"🌅",desc:"+2 looks/yr"},
 {id:"boots",name:"Pilgrim Boots",icon:"🥾",desc:"+2 fitness/yr"},
 {id:"candle",name:"Hearth Candle",icon:"🕯️",desc:"+2 happiness/yr"},
 {id:"bell",name:"Crier's Bell",icon:"🔔",desc:"+3k followers/yr"}
];
function artifactDef(id){ for(var i=0;i<ARTIFACTS.length;i++) if(ARTIFACTS[i].id===id) return ARTIFACTS[i]; return null; }
function artifactsEnsure(){ try{ if(!S.artifacts||!Array.isArray(S.artifacts))S.artifacts=[]; return S.artifacts; }catch(e){ return []; } }
function artifactTick(){
  var a=artifactsEnsure(); if(!a.length||!S.alive)return;
  for(var i=0;i<a.length;i++){ var o=a[i]; if(!o||!artifactDef(o.id))continue;
    switch(o.id){
      case "oathblade": gainStat("discipline",2); break;
      case "ledger": S.money+=600; break;
      case "locket": gainKarma(2); break;
      case "chart": gainStat("smarts",1); break;
      case "muse": gainStat("creativity",2); break;
      case "quill": S.prestige+=2; break;
      case "horn": gainStat("health",2); break;
      case "mask": gainStat("social",2); break;
      case "seal": S.fame=clamp100(S.fame+1); break;
      case "chalice": S.stress=clamp100(S.stress-6); break;
      case "mirror": gainStat("looks",2); break;
      case "boots": gainStat("fitness",2); break;
      case "candle": gainStat("happiness",2); break;
      case "bell": S.followers=Math.max(0,(S.followers||0)+3000); break;
    }
  }
}
var KID_DREAMS=["astronaut","chef","doctor","artist","athlete","inventor","teacher","explorer"];
function dynastyEnsure(){
  try{
    if(!S||typeof S!=="object")return null;
    if(!S.dynasty||typeof S.dynasty!=="object")S.dynasty={gen:1,founded:S.year||0};
    if(typeof S.dynasty.gen!=="number"||!(S.dynasty.gen>=1))S.dynasty.gen=1;
    if(typeof S.dynasty.founded!=="number")S.dynasty.founded=S.year||0;
    if(!S.dynasty.ledger||!Array.isArray(S.dynasty.ledger))S.dynasty.ledger=[];
    return S.dynasty;
  }catch(e){ return null; }
}
function dynastyGen(){
  try{ var d=dynastyEnsure(); return (d&&d.gen)||1; }catch(e){ return 1; }
}
function kidDefault(name,age){
  return {name:name,age:age,rel:85,trait:pick(KID_TRAITS),dream:pick(KID_DREAMS),grades:55+randInt(0,30),trouble:0,moved:false,wed:false,legit:true,custody:null};
}
function normalizeKid(c){
  if(!c.trait)c.trait=pick(KID_TRAITS); if(!c.dream)c.dream=pick(KID_DREAMS);
  if(typeof c.grades!=="number")c.grades=60; if(typeof c.trouble!=="number")c.trouble=0; if(c.legit===undefined)c.legit=true; if(c.custody===undefined)c.custody=null;
  /* GENETICS PATCH: pre-patch kids backfill a founder draw so every later
   * system (heir genome, portraits, screening) holds for old saves too. */
  if(!c.sex)c.sex=pick(["male","female"]);
  if(!c.genes){ try{ c.genes=founderGenes(c.sex); }catch(e){} }
  if(!c.cong)c.cong=[];
  if(!c.appearance){ try{
    var ka=genAppearance(c.sex,"Mixed");
    applyGenePhenotype(ka,c.genes,c.sex,0); sanitizeKidAp(ka); c.appearance=ka;
  }catch(e){} }
  return c;
}
function youngestNeedyKid(){
  var ch=S.relationships.children, best=null;
  for(var i=0;i<ch.length;i++){ normalizeKid(ch[i]); if(!best||ch[i].rel<best.rel)best=ch[i]; }
  return best;
}

// ---------- 1) CRIME CAREER: ranks, stash, territory, crew ----------
var UW_RANKS=["punk","hustler","enforcer","lieutenant","boss","kingpin"];
var UW_RANK_ICON=["🔪","💵","🦍","🤝","👑","🌃"];
var UW_NEXT=[20,45,75,110,150,1e9];
var UW_SCORES=[
  {label:"corner hustle",lo:[80,300],risk:0.30},{label:"warehouse rip",lo:[400,1400],risk:0.42},
  {label:"jewelry store",lo:[1500,5000],risk:0.55},{label:"armored truck",lo:[6000,16000],risk:0.68},
  {label:"casino vault",lo:[15000,40000],risk:0.78},{label:"city takeover",lo:[40000,100000],risk:0.85}];
function uw(){
  if(!S.underworld)S.underworld={rank:0,rep:0,stash:0,territory:0,crew:[],prisonRep:0,retired:false};
  return S.underworld;
}
function uwRankName(u){ u=u||(S.underworld||{rank:0}); return UW_RANK_ICON[u.rank]+" "+UW_RANKS[u.rank]; }
function uwJoin(){
  var u=uw();
  if(u.retired){ toast("You left that life. It doesn't take you back."); return; }
  if(u.rep>0||S.crime>0){
    if(u.rep<=0)u.rep=10; if(!u.crew.length)u.crew=[{name:rName(),skill:1}];
    gainLog("🔪","The crew claims you as one of theirs. Rep on the street: you're somebody now."); return;
  }
  u.rep=10; u.crew=[{name:rName(),skill:1}];
  gainKarma(-5); S.prestige+=3;
  gainLog("🔪",u.crew[0].name+" vouches for you. You're in the life now — small scores, big dreams.","event");
}
function uwPromote(){
  var u=uw(); if(u.rank>=5||u.rep<UW_NEXT[u.rank])return;
  u.rank++; u.territory=Math.min(100,u.territory+10);
  S.fame=clamp100(S.fame+4); S.followers+=2000*(u.rank+1); gainKarma(-4); S.prestige+=5;
  pushLog(S.age,"👑","Underworld promotion: you are now "+uwRankName()+". The streets whisper. +10% territory.","event");
}
function uwScore(){
  var u=uw();
  if(u.retired){ toast("You're out. Stay out."); return; }
  if(isJailed()){ toast("Not from inside."); return; }
  if(once("score"))return;
  var t=UW_SCORES[u.rank];
  var loot=randInt(t.lo[0],t.lo[1])+Math.round(u.territory*20)+u.crew.length*150;
  var risk=t.risk-u.crew.length*0.02-(hasTrait("deceitful")?0.08:0)-(S.flags.streetwise?0.05:0);
  var jailedBefore=S.flags.inJail;
  crime("a "+t.label+" ("+uwRankName()+")",loot,Math.max(0.05,risk));
  if(S.flags.inJail>jailedBefore)return;
  var cut=Math.round(loot*0.4); S.money-=Math.min(S.money,cut); u.stash+=cut;
  u.rep+=4+u.rank*2; uwPromote();
  if(chance(0.3))u.territory=Math.min(100,u.territory+2);
  for(var i=0;i<u.crew.length;i++)if(chance(0.25))u.crew[i].skill=Math.min(5,u.crew[i].skill+1);
}
function uwLayLow(){
  var u=uw(); if(isJailed())return;
  if(once("laylow"))return;
  S.heat=Math.max(0,(S.heat||0)-40); u.rep=Math.max(0,u.rep-3); u.territory=Math.max(0,u.territory-2);
  S.stress=clamp100(S.stress-6);
  gainLog("🧼","You vanish for a while. Heat dies down; the streets half-forget you.");
}
function uwWash(){
  var u=uw(); if(!u.stash){ toast("Stash is empty."); return; }
  var amt=Math.min(u.stash,5000), fee=Math.round(amt*0.1);
  u.stash-=amt; S.money+=amt-fee; S.totalEarned+=amt-fee;
  gainLog("🧺","Washed "+fmt$(amt)+" through a cousin's car wash. Fee "+fmt$(fee)+". Clean-ish.");
}
function uwYard(){
  if(S.flags.inJail<=0)return;
  if(once("yard"))return;
  var u=uw();
  u.prisonRep=Math.min(100,(u.prisonRep||0)+8); gainStat("fitness",2);
  if(chance(0.15)){ S.stats.health=clamp100(S.stats.health-8); gainLog("🔪","Yard politics turn bloody. You hold your ground but bleed for it.","bad"); }
  else gainLog("⛓️","You lift, listen, and earn quiet respect on the yard. Prison rep up.");
}
function yearlyUnderworld(silent){
  var u=uw(); if(u.retired)return;
  /* gang heat raids YOUR business: hot crews get robbed, torched, shaken down.
   * Runs even for non-crew criminals — heat from any crime follows you to work. */
  if(S.company&&!silent&&!isJailed()&&(S.heat||0)>=50&&chance(0.25)){
    var sec=(S.company.sec||0), dmg=Math.round((800+rnd()*2400)*(1-sec/150));
    dmg=Math.min(dmg,(S.company.cash||0)+S.money);
    var fromCash=Math.min(S.company.cash||0,dmg);
    S.company.cash-=fromCash; S.money-=Math.max(0,dmg-fromCash);
    S.company.morale=clamp100(S.company.morale-12);
    if(S.company.employees>2&&chance(0.4)){ S.company.employees--; pushLog(S.age,"🧨","Heat raid on "+S.company.name+": masked crew torches the stockroom and a cashier quits. −"+fmt$(dmg)+", −1 staff.","bad"); }
    else pushLog(S.age,"🧨","Heat raid on "+S.company.name+": your street life follows you to work. −"+fmt$(dmg)+" damage.","bad");
  }
  if(u.rep<=0&&S.crime===0)return;
  u.rep=Math.max(0,u.rep-2);
  if(u.territory>0&&!isJailed()){
    var take=Math.round(u.territory*(4+u.rank*3));
    u.stash+=take;
    if(!silent&&chance(0.12)){ S.heat=Math.min(100,(S.heat||0)+15); pushLog(S.age,"👁️","Rivals snitch about your corners. Heat rises.","bad"); }
  }
  var wages=u.crew.length*300;
  if(wages>0){
    if(u.stash>=wages)u.stash-=wages;
    else if(S.money>=wages)S.money-=wages;
    else if(u.crew.length&&chance(0.3)){ var left=u.crew.shift(); pushLog(S.age,"🚶",left.name+" walks — crew doesn't work for free.","bad"); }
  }
  if(!isJailed()&&(u.prisonRep||0)>=50&&u.crew.length<3&&chance(0.2)){
    u.prisonRep=20; var nm=rName(); u.crew.push({name:nm,skill:1});
    pushLog(S.age,"🤝","Your old cellmate "+nm+" finds you outside. Loyal to the bone — joins the crew.","event");
  }
}

// ---------- 2) REAL CHILDREN: traits, dreams, grades, trouble, milestones ----------
function yearlyChildren(silent){
  var ch=S.relationships.children; if(!ch||!ch.length)return;
  for(var i=0;i<ch.length;i++){ var c=normalizeKid(ch[i]);
    var target=55+(S.stats.karma-50)*0.2+(S.relationships.partner?5:0)-c.trouble*3+(S.age>60?5:0);
    c.rel=clamp100(c.rel+(target-c.rel)*0.08+(rnd()*4-2));
    if(c.age<18)c.grades=clamp100(c.grades+(S.stats.smarts>60?2:(chance(0.5)?1:-1))+(c.trait==="bookworm"?2:0)-(c.trouble>3?3:0));
    var n=wFindNPC(c.name); if(n)n.rel=c.rel;
    if(silent)continue;
    /* v0.1.10.063 firsts: baby milestones for the littlest kids. */
    if(c.age===1&&!c.b1){ c.b1=1; gainStat("happiness",3); pushLog(S.age,"👶",c.name+" took first steps — straight into the coffee table. Worth it. (+happiness)","good"); }
    if(c.age===2&&!c.b2){ c.b2=1; pushLog(S.age,"🗣️",c.name+" said a first real word. It was \"no.\" Of course it was.","good"); }
    if(c.age===5&&!c.m5){ c.m5=1; pushLog(S.age,"🎒",c.name+" starts school — a "+c.trait+" who dreams of being an "+c.dream+".","event"); }
    if(c.age===13&&!c.m13){ c.m13=1; pushLog(S.age,"🌪️",c.name+" is a teenager now. The "+c.trait+" energy is a lot. Doors slam, music thumps.","event"); }
    if(c.age===16&&!c.m16){ c.m16=1; pushLog(S.age,"🪪",c.name+" at 16: "+(c.grades>=70?"grades shining ("+c.grades+"), eyes on the future.":"grades wobbling ("+c.grades+"). "+(c.trouble>2?"And attitude.":"")),"event"); }
    if(c.age>=14&&c.age<18&&c.rel<30&&chance(0.12)){ c.trouble=Math.min(10,c.trouble+2); pushLog(S.age,"🌙",c.name+" is running with a rough crowd. You see the signs.","bad"); }
    if(c.trouble>=8&&chance(0.1)){ c.trouble=3; S.money=Math.max(0,S.money-1500); S.stress=clamp100(S.stress+8); pushLog(S.age,"🚔","You bail "+c.name+" out of real trouble. -$1,500. The talk afterward is the hardest part.","bad"); }
    if(c.age>=22&&!c.moved&&chance(0.15)){ c.moved=true; pushLog(S.age,"📦",c.name+" moves out — a "+c.dream+" in the making. The house is quieter.","event"); }
    if(c.age>=24&&c.moved&&c.rel>65&&chance(0.1)){ var gift=Math.round(500+c.rel*20); S.money+=gift; S.totalEarned+=gift; gainStat("happiness",4); pushLog(S.age,"💌",c.name+" sends "+fmt$(gift)+" 'for everything'. You cry a little.","good"); }
    if(c.age>=20&&c.rel>70&&S.age>60&&chance(0.08)){ gainStat("health",3); gainStat("happiness",5); pushLog(S.age,"🤲",c.name+" looks after you now — soup, appointments, company. Love, reversed.","good"); }
  }
  /* v0.1.10.040 empty nest: when the last kid has moved out, one quiet
   * milestone (flag once, +happiness, logged even silent). And boomerangs:
   * a moved-out adult with bond 65+ drifts home at 5%/yr. */
  try{
    if(ch.length&&!S.flags.emptynest&&ch.every(function(k){return k.moved;})){ S.flags.emptynest=1;
      gainStat("happiness",5); pushLog(S.age,"🪹","Empty nest: the last one moved out. The house echoes — then, weirdly, it starts to feel like yours again. (+happiness)","event"); }
    for(var _bi=0;_bi<ch.length;_bi++){ var _bk=ch[_bi];
      if(_bk.moved&&_bk.age>=22&&_bk.rel>65&&rnd()<0.05){ _bk.moved=false;
        pushLog(S.age,"📦",_bk.name+" moves BACK in — rent is rent, and home is home. The nest refills.","event"); } }
  }catch(e){}
  /* v0.1.10.041 calls from the kids: moved-out kids phone home (rel 60+,
   * 30%/yr: +rel, +happiness, logged). Pair with the 📞 verb and the
   * existing 💌 gifts: bonds you maintain pay you back. Logged even silent. */
  try{
    for(var _ci=0;_ci<ch.length;_ci++){ var _ck=ch[_ci]; if(!_ck.moved)continue;
      if(_ck.rel>=60&&rnd()<0.30){ _ck.rel=clamp100(_ck.rel+2); gainStat("happiness",1);
        pushLog(S.age,"📞",_ck.name+" called home — news, gossip, an \"I love you\" smuggled into goodbye. (+bond)","good"); } }
  }catch(e){}
  /* v0.1.10.043 board money: grown kids still at home chip in $200/yr
   * each — the quiet upside of a full nest, and real tension against the
   * 🚀 launch fund. One line when anyone pays, silent when no one does. */  try{
    var _bd=0; for(var _di=0;_di<ch.length;_di++){ var _dk=ch[_di]; if(!_dk.moved&&_dk.age>=18)_bd++; }
    if(_bd>0){ var _bp=_bd*200; S.money=Math.round(S.money+_bp);
      pushLog(S.age,"🏠","Board money: "+(_bd===1?"your grown kid chips":("your "+_bd+" grown kids chip"))+" in "+fmt$(_bp)+". A full nest pays its way. (+"+fmt$(_bp)+")","good"); }
  }catch(e){}
  /* v0.1.10.065 birthdays: every kid gets cake (+2 bond each, +2 happiness,
   * one line). The calendar remembers even when you forget the candles. */
  try{ if(ch.length){ for(var _bdi=0;_bdi<ch.length;_bdi++){ ch[_bdi].rel=clamp100(ch[_bdi].rel+2); } gainStat("happiness",2);
    pushLog(S.age,"🎂","Birthday season: cake for "+(ch.length===1?ch[0].name+" ("+ch[0].age+")":("all "+ch.length+" kids"))+". Another candle, another wish. (+bond)","good"); } }catch(e){}
}
function kidBond(){
  var c=youngestNeedyKid(); if(!c){ toast("No children yet!"); return; }
  if(once("bond"))return;
  c.rel=clamp100(c.rel+12); gainStat("happiness",4); S.stress=clamp100(S.stress-4);
  var n=wFindNPC(c.name); if(n)n.rel=c.rel;
  gainLog("❤️","Real time with "+c.name+" ("+c.trait+", future "+c.dream+"). Something unclenches between you.");
}
function kidTutor(){
  var ch=S.relationships.children; if(!ch.length){ toast("No children yet!"); return; }
  if(once("tutor"))return;
  var n=0; for(var i=0;i<ch.length;i++){ var c=normalizeKid(ch[i]); if(c.age>=5&&c.age<18){ c.grades=clamp100(c.grades+8); n++; } }
  gainStat("smarts",1);
  gainLog("📐","Homework table, pencils, patience. "+(n?n+" kid"+(n>1?"s":"")+" climbing.":"Nobody school-age — you read together anyway."));
}
function kidPraise(){
  var ch=S.relationships.children; if(!ch.length){ toast("No children yet!"); return; }
  for(var i=0;i<ch.length;i++){ var c=normalizeKid(ch[i]); c.rel=clamp100(c.rel+5); var n=wFindNPC(c.name); if(n)n.rel=c.rel; }
  gainStat("happiness",2);
  gainLog("🌟","You tell each kid exactly what makes them remarkable. They stand taller.");
}
function kidScold(){
  var ch=S.relationships.children; if(!ch.length){ toast("No children yet!"); return; }
  if(once("scold"))return;
  for(var i=0;i<ch.length;i++){ var c=normalizeKid(ch[i]); c.trouble=Math.max(0,c.trouble-3); c.rel=clamp100(c.rel-6); var n=wFindNPC(c.name); if(n)n.rel=c.rel; }
  gainLog("📏","Rules, curfews, consequences. Grumbling — but the edges smooth out.");
}
function kidGroom(){
  if(S.heirId===null||!S.relationships.children[S.heirId]){ toast("Name an heir first (👑 Name Heir)!"); return; }
  var c=normalizeKid(S.relationships.children[S.heirId]);
  if(c.age<18){ toast(c.name+" is still a minor!"); return; }
  if(once("groom"))return;
  if(!S.groomed||S.groomed.idx!==S.heirId)S.groomed={idx:S.heirId,pts:0};
  if(S.groomed.pts>=3){ toast("Fully groomed already — a finished work."); return; }
  S.groomed.pts++; c.rel=clamp100(c.rel+6);
  if(c.legit===false){ S.prestige+=3; gainLog("🌱","You school "+c.name+" in the family ways — and the old families mutter about ⚖️ bloodlines at dinner. Heircraft "+S.groomed.pts+"/3. +3 prestige."); }
  else { S.prestige+=5; gainLog("🌱","You school "+c.name+" in the family ways — money, people, power. Heircraft "+S.groomed.pts+"/3. +5 prestige."); }
}

// ---------- 3) FAMILY COMPANY: found, staff, expand, IPO, inherit ----------
var CO_SECTORS={
  tech:{icon:"💻",name:"Tech",growth:0.16,vol:0.35,wage:2200,cost:15000,gate:50},
  food:{icon:"🍲",name:"Food",growth:0.08,vol:0.12,wage:1500,cost:12000,gate:0},
  trade:{icon:"🚚",name:"Trade",growth:0.11,vol:0.20,wage:2000,cost:12000,gate:0}};
function coName(sector){ return pick(["Ironroot","Copperline","Brightfield","Stonebridge","Northmark","Vellum","Oakhart","Cinderfall"])+" "+(sector==="tech"?"Systems":(sector==="food"?"Kitchens":"Trading"))+" Co."; }
function foundCompany(sector){
  var sec=CO_SECTORS[sector]; if(!sec)return;
  if(S.company){ toast("One company at a time — grow this one!"); return; }
  if(S.age<18){ toast("🔒 18+ to sign papers!"); return; }
  if(sec.gate&&S.stats.smarts<sec.gate){ toast("🔒 Tech needs 50+ smarts!"); return; }
  if(S.money<sec.cost){ toast("💸 Need "+fmt$(sec.cost)+"!"); return; }
  S.money-=sec.cost;
  S.company={name:coName(sector),sector:sector,value:sec.cost,cash:2000,employees:2,morale:60,rep:10,founded:S.year,level:1,sec:0,bid:null,calmUntil:0,rival:{name:coRivalName(sector),sector:sector,value:Math.round(sec.cost*(0.7+rnd()*0.6)),hostility:15}};
  S.prestige+=20;
  gainLog(sec.icon,"Founded "+S.company.name+" ("+sec.name+") for "+fmt$(sec.cost)+". Two believers, one desk, no fear. +20 prestige.","good");
  pushLog(S.age,"🏚️","Across town, "+S.company.rival.name+" does the same thing you do — only older, meaner, and already watching you.","event");
}
function coHire(){
  var c=S.company; if(!c){ toast("No company yet!"); return; }
  if(c.employees>=c.level*6){ toast("Expand first — no room for more staff!"); return; }
  if(S.money<2000){ toast("💸 Need $2,000 signing bonus!"); return; }
  S.money-=2000; c.employees+=2; c.morale=clamp100(c.morale+4);
  gainLog("🧑‍💼","Two sharp hires join "+c.name+". Desks fill, energy rises.");
}
function coHireKin(){
  var c=S.company; if(!c){ toast("No company yet!"); return; }
  if(c.employees>=c.level*6){ toast("Expand first — no room for more staff!"); return; }
  var kin=(S.relationships.children||[]).filter(function(x){return x.age>=18&&!x.job;});
  if(!kin.length){ toast("No grown kids left to hire — they're all taken. 🧑‍💼"); return; }
  if(S.money<1000){ toast("💸 Need $1,000 signing bonus!"); return; }
  kin.sort(function(a,b){return b.age-a.age;}); var k=kin[0];
  S.money-=1000; c.employees+=1; c.morale=clamp100(c.morale-2); k.job="family firm"; k.rel=clamp100(k.rel+8);
  gainLog("🧑‍💼",k.name+" joins "+c.name+" — half the office rolls its eyes, all of it works harder. Nepotism, but make it love. (+bond, −morale)");
}
function coExpand(){
  var c=S.company; if(!c){ toast("No company yet!"); return; }
  if(S.money<10000){ toast("💸 Need $10,000!"); return; }
  S.money-=10000; c.level++; c.value+=8000; c.morale=clamp100(c.morale-3);
  gainLog("🏭",c.name+" opens a new floor. Level "+c.level+". Growing pains, growing gains.");
}
function coIPO(){
  var c=S.company; if(!c){ toast("No company yet!"); return; }
  if(c.ipoDone){ toast("Already public!"); return; }
  if(c.value<500000){ toast("Bankers want $500k+ value (now "+fmt$(c.value)+")!"); return; }
  c.ipoDone=true; var take=Math.round(c.value*0.4);
  S.money+=take; S.totalEarned+=take; c.value=Math.round(c.value*0.7);
  S.ach.ipo=(S.ach.ipo|0)+1;
  S.fame=clamp100(S.fame+15); S.followers+=80000; S.prestige+=60;
  gainLog("📈",c.name+" goes PUBLIC! You ring the bell and pocket "+fmt$(take)+". +60 prestige, +fame!","good");
}
function yearlyCompany(silent){
  var c=S.company; if(!c)return;
  coEnsureRival();
  var sec=CO_SECTORS[c.sector]||CO_SECTORS.trade;
  var gdp=(S.world&&typeof S.world.gdp==="number")?S.world.gdp/100:0;
  var rev=Math.round(c.employees*(1200+c.level*800)*(1+gdp)*(1+(rnd()*sec.vol*2-sec.vol)));
  var wages=c.employees*sec.wage, profit=rev-wages, draw=Math.round(profit*0.3);
  c.cash+=profit; S.money+=draw; if(draw>0)S.totalEarned+=draw;
  c.morale=clamp100(c.morale+(profit>0?3:-5)+(c.employees<=c.level*4?2:-4));
  c.value=Math.max(1000,Math.round(c.value*(1+sec.growth*0.4+(profit>0?0.06:-0.08))+profit*0.5));
  c.rep=clamp100(c.rep+(profit>0?2:-2));
  /* performance -> standing: a winning year buys prestige (a losing year nicks
   * it), a public or giant name drifts fame. Runs before the silent return so
   * fast-forward years count too; prestige feeds renown via yearlyWork. */
  if(profit>0){ S.prestige+=profit>25000?3:(profit>8000?2:1); if(c.ipoDone)S.fame=clamp100(S.fame+1); if(c.value>=1000000)S.fame=clamp100(S.fame+1); }
  else if(profit<0){ S.prestige=Math.max(0,S.prestige-1); }
  if(silent)return;
  if(c.cash<0&&chance(0.5)){ S.money+=c.cash; if(S.money<0){ S.debt+=Math.round(-S.money); S.money=0; } c.cash=0; c.morale=clamp100(c.morale-10); pushLog(S.age,"🆘","You bail out "+c.name+" from your own pocket. Payroll met. Morale dented.","bad"); }
  if(c.value>=500000&&!c.ipoReady){ c.ipoReady=true; pushLog(S.age,"🔔","Bankers are circling "+c.name+" ("+fmt$(c.value)+"). They whisper one word: IPO. (👑 Rule tab.)","event"); }
  yearlyBizWar(silent);
}
/* v0.1.10.022 cadet branches: dynasty depth across generations. 🌿 Found a
 * branch (Family tab, 30+, $5k grant, once a year): your eldest branch-less
 * adult child (18+) founds "House <Last> of the <tree>" and leaves the direct
 * line (marked c.branch, still your kid, still chattable). yearlyBranches runs
 * in runDynastyDepth: each living branch pays +1 prestige +$200 tribute
 * silently, 10% prospers (+3 prestige, logged), 8% withers (line ends, logged).
 * Branches ride on S.branches (lazy) and pass to heirs with the world — the
 * tribute outlives its founder. */
var BRANCH_TREES=["Oak","Thorn","Ash","Rowan","Holly","Alder","Birch","Willow","Elm","Yew"];
function branchesEnsure(){ try{ if(!S||typeof S!=="object")return []; if(!S.branches||!Array.isArray(S.branches))S.branches=[]; return S.branches; }catch(e){ return []; } }
function foundBranch(){
  try{
    if(!S||!S.alive)return;
    if(S.age<30){ toast("🔒 Found branches at 30+."); return; }
    var kids=[]; try{ kids=(S.relationships.children||[]).filter(function(c){ return c&&c.age>=18&&!c.branch; }); }catch(e){}
    if(!kids.length){ toast("No branch-less adult child — raise one to 18 first."); return; }
    if(S.money<5000){ toast("A cadet branch needs a $5,000 grant. Come back richer."); return; }
    S.money-=5000;
    var k=kids[0]; k.branch=true;
    var br=branchesEnsure();
    var tree=BRANCH_TREES[Math.floor(rnd()*BRANCH_TREES.length)];
    var b={name:"House "+S.lastName+" of the "+tree,founder:k.name,year:S.year};
    br.push(b);
    try{ k.rel=clamp100((k.rel||50)+10); }catch(e){}
    gainLog("🌿",String(k.name).split(" ")[0]+" founds "+b.name+" with your $5,000 grant — a new roof under the old sky. (+10 bond; yearly tribute while the line lives)","event");
  }catch(e){}
}
function yearlyBranches(silent){
  try{
    if(!S||!S.alive)return;
    var br=branchesEnsure(); if(!br.length)return;
    for(var i=br.length-1;i>=0;i--){
      var b=br[i];
      S.prestige=(S.prestige||0)+1; S.money+=200; S.totalEarned=(S.totalEarned||0)+200;
      var r=rnd();
      if(r<0.08){ br.splice(i,1);
        if(!silent)pushLog(S.age,"🍂",b.name+" gutters out — "+b.founder.split(" ")[0]+"'s line folds back into the main house. The name remains in the ledger.","bad");
      }else if(r<0.18){ S.prestige=(S.prestige||0)+3;
        if(!silent)pushLog(S.age,"🌿",b.name+" prospers — "+b.founder.split(" ")[0]+" sends word and tribute. (+3 prestige)","good");
      }
    }
  }catch(e){}
}
function runDynastyDepth(silent){
  yearlyUnderworld(silent);
  yearlyChildren(silent);
  yearlyCompany(silent);
  yearlySex(silent);
  yearlyPregs(silent);
  try{ yearlyBranches(silent); }catch(e){}
  try{ yearlyHouseTick(silent); }catch(e){}
  try{ checkAch(silent); }catch(e){}
}

// ---------- 4) COMPANY WAR: rival firm, hostile takeovers, gang muscle ----------
// Rival firms compete every year: they grow, poach, undercut, and — when big
// enough — bid to swallow you whole. You can undercut, buy them out, harden
// the company, or send the crew around. All state lives on S.company (lazy,
// undefined-safe: old saves grow a rival on the first tick, no migration bump).
var CO_RIVALS={
  tech:["Blackledger Systems","Vexbyte Labs","Nullpoint Dynamics","Hollowgrid Inc."],
  food:["Greasefire Foods","Saltlick & Sons","Copperpot Collective","MawMaw's Empire"],
  trade:["Ironwagon Traders","Coldchain Cartel","Dustroad Exchange","Harborjack Ltd."]};
function coRivalName(sector){ var p=CO_RIVALS[sector]||CO_RIVALS.trade; return pick(p); }
function coEnsureRival(){
  var c=S.company; if(!c)return null;
  if(c.calmUntil===undefined)c.calmUntil=0;
  if(c.sec===undefined)c.sec=0; if(c.bid===undefined)c.bid=null;
  if(!c.rival&&S.year>=(c.calmUntil||0)){
    var sec=CO_SECTORS[c.sector]||CO_SECTORS.trade;
    c.rival={name:coRivalName(c.sector),sector:c.sector,value:Math.max(8000,Math.round(c.value*(0.6+rnd()*0.7))),hostility:15};
    pushLog(S.age,"🏚️","A rival surfaces: "+c.rival.name+" ("+fmt$(c.rival.value)+") wants your block. Watch the 👑 Rule tab.","event");
  }
  if(c.rival&&c.rival.hostility===undefined)c.rival.hostility=20;
  return c.rival||null;
}
function yearlyBizWar(silent){
  var c=S.company; if(!c||!c.rival)return;
  var r=c.rival, sec=CO_SECTORS[c.sector]||CO_SECTORS.trade;
  r.value=Math.max(3000,Math.round(r.value*(1+sec.growth*0.5+(rnd()*sec.vol*2-sec.vol)*0.6)));
  r.hostility=clamp100(r.hostility+2+((c.ipoDone||S.fame>=40)?2:0));
  /* rival hires street muscle when it hates you: your heat rises, your windows break */
  if(!silent&&r.hostility>=60&&chance(0.2)){
    S.heat=Math.min(100,(S.heat||0)+10);
    var musc=Math.round(600+rnd()*1800);
    S.company.cash=Math.max(0,(S.company.cash||0)-musc); c.morale=clamp100(c.morale-8);
    pushLog(S.age,"🌃",r.name+" pays cash for street muscle — your delivery vans come back dented, your heat rises. −"+fmt$(musc)+".","bad");
  }
  if(silent)return;
  /* takeover bid: when they dwarf you, an offer lands on your desk */
  if(!c.bid&&r.value>=c.value*1.2&&r.value>=20000&&S.year>=(c.bidCooldown||0)){
    var price=Math.round(c.value*1.25);
    c.bid={price:price,years:0};
    pushLog(S.age,"🤝",r.name+" makes a HOSTILE takeover bid: "+fmt$(price)+" for "+c.name+" (worth "+fmt$(c.value)+"). Accept in 💰 Money (🤝 Takeover bid) — or decline and they'll remember that.","event");
    toast("🤝 Hostile takeover bid for "+c.name+"!");
  }
  if(c.bid){
    c.bid.years++;
    if(c.bid.years>3){ c.bid=null; c.bidCooldown=S.year+2; r.hostility=clamp100(r.hostility+8);
      pushLog(S.age,"🤝","The bid expires unanswered. "+r.name+" takes the silence personally.","bad"); }
    return;
  }
  var roll=rnd();
  var guard=1-((c.sec||0)/200);
  if(roll<0.16&&c.employees>2&&chance(guard)){ c.employees--; c.morale=clamp100(c.morale-10);
    pushLog(S.age,"🕵️",r.name+" poaches your best shift lead with double pay. −1 staff, morale dented.","bad"); }
  else if(roll<0.30&&chance(guard)){ var cut=Math.round(1500+rnd()*3500); c.cash=Math.max(0,(c.cash||0)-cut); c.morale=clamp100(c.morale-6);
    pushLog(S.age,"📉",r.name+" undercuts you all quarter — a price war you didn't start. −"+fmt$(cut)+" company cash.","bad"); }
  else if(roll<0.36){ c.rep=clamp100(c.rep-6);
    pushLog(S.age,"🗞️",r.name+" plants hit pieces: 'health violations at "+c.name+"'. Regulators sniff around. −6 rep.","bad"); }
}
function coUndercut(){
  var c=S.company; if(!c){ toast("No company yet!"); return; }
  if(!coEnsureRival()){ toast("No rival to undercut — enjoy the monopoly."); return; }
  if(once("undercut"))return;
  if(S.money<5000){ toast("💸 Need $5,000 ad war chest!"); return; }
  S.money-=5000; var r=c.rival;
  r.value=Math.max(3000,Math.round(r.value*0.9)); r.hostility=clamp100(r.hostility+8);
  c.rep=clamp100(c.rep+3); S.prestige+=3;
  gainLog("📉","Price war! You flood the block with loss-leaders — "+r.name+" bleeds "+fmt$(Math.round(r.value*0.11))+" in value. They'll retaliate.","event");
}
function coAcquire(){
  var c=S.company; if(!c){ toast("No company yet!"); return; }
  if(!coEnsureRival()){ toast("No rival to buy — enjoy the monopoly."); return; }
  if(once("acquire"))return;
  var r=c.rival, price=Math.round(r.value*0.4);
  if(c.value<r.value){ toast("Too small — grow "+c.name+" past "+r.name+" ("+fmt$(r.value)+") first!"); return; }
  if(S.money<price){ toast("💸 Need "+fmt$(price)+" to swallow them!"); return; }
  S.money-=price;
  c.value+=Math.round(r.value*0.8); c.employees+=2; c.morale=clamp100(c.morale+5); c.rep=clamp100(c.rep+6);
  S.prestige+=40; S.fame=clamp100(S.fame+5); S.followers+=20000;
  pushLog(S.age,"🏦","HOSTILE TAKEOVER IN REVERSE: "+c.name+" swallows "+r.name+" for "+fmt$(price)+"! Their trucks, their clients, your empire. +40 prestige.","good");
  S.ach.buyout=(S.ach.buyout|0)+1;
  c.rival=null; c.calmUntil=S.year+5; c.bid=null;
}
function coSecurity(){
  var c=S.company; if(!c){ toast("No company yet!"); return; }
  if((c.sec||0)>=100){ toast("Fort Knox already — max security."); return; }
  if(S.money<3000){ toast("💸 Need $3,000!"); return; }
  S.money-=3000; c.sec=clamp100((c.sec||0)+25);
  gainLog("🛡️","Guards, cameras, a very large dog. Corporate security "+c.sec+"% — raids and poachers bounce off.");
}
function coHitRival(){
  var c=S.company; if(!c){ toast("No company yet!"); return; }
  if(!coEnsureRival()){ toast("No rival to hit."); return; }
  var u=uw(); if(u.retired||u.rep<=0){ toast("Need an active crew for this (🔪 Join the crew first)!"); return; }
  if(once("hitr"))return;
  if(u.stash<2000){ toast("Need $2,000 in the stash to pay the crew!"); return; }
  u.stash-=2000; u.rep=Math.max(0,u.rep-3);
  var r=c.rival;
  r.value=Math.max(3000,Math.round(r.value*0.85)); r.hostility=clamp100(r.hostility+12);
  S.heat=Math.min(100,(S.heat||0)+15); S.record=Math.min(100,(S.record||0)+5);
  S.stats.karma=clamp100(S.stats.karma-8);
  gainLog("🌃","The crew visits "+r.name+" after dark — torched vans, broken windows, a message. Their value craters. Your heat climbs. (−$2k stash, +15 heat, −8 karma)","event");
}
function coAnswerBid(accept){
  var c=S.company; if(!c||!c.bid){ toast("No bid on the table."); return; }
  if(accept){
    var price=c.bid.price, rn=c.rival?c.rival.name:"the rival";
    S.money+=price; S.totalEarned+=price; S.prestige=Math.max(0,S.prestige-10);
    pushLog(S.age,"🤝","SOLD: "+c.name+" goes to "+rn+" for "+fmt$(price)+". You walk away rich and a little hollow. (−10 prestige)","event");
    S.company=null;
  } else {
    if(once("snub"))return;
    c.bid=null; c.bidCooldown=S.year+2;
    if(c.rival)c.rival.hostility=clamp100(c.rival.hostility+10);
    S.prestige+=5;
    gainLog("🦁","You decline the bid and frame the letter. "+(c.rival?c.rival.name+" will not forget this. ":"")+"(+5 prestige, they hate you more)");
  }
}

// ---------- 5) ACHIEVEMENTS: persistent across lives (localStorage, never in S) ----------
// S resets every life; achievements live OUTSIDE it so dynasties accumulate glory.
// Store: localStorage ll_ach_v1 = {ids:{id:{at,life}}}. Never throws, never blocks.
var ACH_DEFS=[
  {id:"baby",icon:"🍼",name:"New Blood",desc:"Have a child",test:function(){return S.relationships.children.length>=1;}},
  {id:"brood",icon:"👨‍👩‍👧‍👦",name:"Full House",desc:"4+ children",test:function(){return S.relationships.children.length>=4;}},
  {id:"grand",icon:"👶",name:"Grandparent",desc:"Hold a grandchild",test:function(){return (S.relationships.grandkids||[]).length>=1;}},
  {id:"rich500",icon:"💎",name:"Comfortable",desc:"Net worth $500k",test:function(){return netWorth()>=500000;}},
  {id:"million",icon:"💰",name:"Millionaire",desc:"Net worth $1M",test:function(){return netWorth()>=1000000;}},
  {id:"ipo",icon:"📈",name:"Gone Public",desc:"Take a company public",test:function(){return (S.ach.ipo|0)>=1;}},
  {id:"tycoon",icon:"🏦",name:"Tycoon",desc:"Swallow a rival firm",test:function(){return (S.ach.buyout|0)>=1;}},
  {id:"kingpin",icon:"🌃",name:"Kingpin",desc:"Reach underworld rank 5",test:function(){return !!(S.underworld&&S.underworld.rank>=5);}},
  {id:"century",icon:"🎂",name:"Centenarian",desc:"Live to 100",test:function(){return S.age>=100;}},
  {id:"legend",icon:"👑",name:"Living Legend",desc:"400+ prestige",test:function(){return S.prestige>=400;}},
  {id:"star",icon:"⭐",name:"Superstar",desc:"80+ fame",test:function(){return S.fame>=80;}},
  {id:"scholar",icon:"🎓",name:"Scholar",desc:"Graduate degree + 85 smarts",test:function(){return S.education.highest==="grad"&&S.stats.smarts>=85;}},
  {id:"saint",icon:"😇",name:"Saint",desc:"90+ karma",test:function(){return S.stats.karma>=90;}},
  {id:"villain",icon:"🌙",name:"Villain",desc:"5+ crimes or karma ≤ 15",test:function(){return S.crime>=5||S.stats.karma<=15;}},
  {id:"wander",icon:"✈️",name:"Wanderer",desc:"5+ vacations",test:function(){return (S.ach.vacations|0)>=5;}},
  {id:"charmer",icon:"💘",name:"Charmer",desc:"10+ partners",test:function(){return (S.ach.partners|0)>=10||((S.sex&&S.sex.lovers)?S.sex.lovers.length>=10:false);}},
/* v0.1.10.026 new legends: achievements for the frontier systems (.018–.025).
 * All tests read lazy state (no new saves beyond the flags/counters the
 * systems already write); checkAch picks them up in its yearly pass. */
{id:"oathkeeper",icon:"🤝",name:"Oathkeeper",desc:"Keep a vow 5+ years",test:function(){return !!(S.fate&&S.fate.vow&&S.fate.vow.kept>=5);}},
{id:"veteran",icon:"🎖️",name:"Veteran",desc:"Complete a service hitch",test:function(){return !!(S.flags&&S.flags.served);}},
{id:"branches",icon:"🌿",name:"Branch Founder",desc:"Found a cadet branch",test:function(){return (S.branches||[]).length>=1;}},
{id:"incumbent",icon:"🏛️",name:"Incumbent",desc:"Win re-election",test:function(){return !!(S.office&&S.office.terms>=2);}},
{id:"moonwalker",icon:"🌙",name:"Moonwalker",desc:"Walk on the Moon",test:function(){return (S.ach.moon|0)>=1;}},
{id:"bloodfeud",icon:"🩸",name:"Blood Feud",desc:"A feud outlives its loser",test:function(){return !!(S.fate&&S.fate.kinRose);}},
{id:"headtable",icon:"🍽️",name:"Head of Table",desc:"Convene 3 family councils",test:function(){return ((S.flags&&S.flags.councils)||0)>=3;}},
{id:"oldfriend",icon:"🐾",name:"Lifelong Friend",desc:"A pet reaches age 10",test:function(){try{return (S.relationships.pets||[]).some(function(p){return (p.age||0)>=10;});}catch(e){return false;}}},
{id:"martian",icon:"🔴",name:"Martian",desc:"Settle Mars",test:function(){return (S.ach.mars|0)>=1;}},
{id:"goldenyears",icon:"💛",name:"Golden Anniversary",desc:"25 married years",test:function(){try{return !!(S.relationships.partner&&S.relationships.partner.married&&(S.year-((S.relationships.partner.wedYear==null?S.year:S.relationships.partner.wedYear)))>=25);}catch(e){return false;}}},
/* v0.1.10.050 home-front legends: badges for the family arc (.040–.049).
 * All tests read lazy state the systems already write (counters bumped in
 * the verbs); checkAch picks them up in its yearly pass. */
{id:"emptynester",icon:"🪹",name:"Empty Nester",desc:"The last kid moves out",test:function(){return !!(S.flags&&S.flags.emptynest);}},
{id:"matchmaker",icon:"💒",name:"Matchmaker",desc:"Give a kid their wedding",test:function(){try{return (S.relationships.children||[]).some(function(c){return !!c.wed;});}catch(e){return false;}}},
{id:"fullroof",icon:"🏠",name:"Full Roof",desc:"Move your parents in",test:function(){return !!(S.flags&&S.flags.parentsIn);}},
{id:"launcher",icon:"🚀",name:"Launcher",desc:"Launch 2 kids into the world",test:function(){return ((S.flags&&S.flags.launches)||0)>=2;}},
{id:"shutterbug",icon:"📸",name:"Shutterbug",desc:"Sit 3 family portraits",test:function(){return ((S.flags&&S.flags.photos)||0)>=3;}},
{id:"storykeeper",icon:"📖",name:"Storykeeper",desc:"Tell old stories 3 times",test:function(){return ((S.flags&&S.flags.told)||0)>=3;}},
  {id:"tradkeeper",icon:"🕯️",name:"Keeper of Traditions",desc:"Keep 3 traditions at once",test:function(){return (S.traditions||[]).length>=3;}}
];
function achStore(){
  var d={ids:{}};
  try{
    var raw=window.localStorage?window.localStorage.getItem("ll_ach_v1"):null;
    if(raw){ var p=JSON.parse(raw); if(p&&p.ids)d=p; }
  }catch(e){}
  return d;
}
function achSave(d){
  try{ if(window.localStorage)window.localStorage.setItem("ll_ach_v1",JSON.stringify(d)); }catch(e){}
  try{
    if(window.LLFirebase&&window.LLFirebase.getUser()&&window.LLPlayer&&window.LLPlayer.cloud===true&&!window.LLPlayer.guest&&d&&d.ids){
      window.LLFirebase.saveAchievements(d.ids).catch(function(e){ console.warn("Cloud achievements mirror failed:",e); });
    }
  }catch(e){}
}
async function cloudSyncAchievements(){
  if(!window.LLFirebase||!window.LLFirebase.getUser()||!window.LLPlayer||window.LLPlayer.cloud!==true||window.LLPlayer.guest)return;
  var remote=await window.LLFirebase.loadAchievements();
  var local=achStore();
  var merged={}, k;
  for(k in (remote||{})) if(Object.prototype.hasOwnProperty.call(remote,k)) merged[k]=remote[k];
  for(k in (local.ids||{})) if(Object.prototype.hasOwnProperty.call(local.ids,k)) {
    if(!merged[k]||(local.ids[k].at&&(!merged[k].at||local.ids[k].at<merged[k].at))) merged[k]=local.ids[k];
  }
  var out={ids:merged};
  try{ if(window.localStorage)window.localStorage.setItem("ll_ach_v1",JSON.stringify(out)); }catch(e){}
  if(Object.keys(merged).length>Object.keys(remote||{}).length){
    await window.LLFirebase.saveAchievements(merged);
  }
  try{ renderAch(); }catch(e){}
}
window.cloudSyncAchievements=cloudSyncAchievements;
function achUnlock(id){
  var d=achStore();
  if(d.ids[id])return false;
  var life=S?(S.firstName+" "+S.lastName):"unknown";
  d.ids[id]={at:Date.now(),life:life};
  achSave(d);
  var def=null; for(var i=0;i<ACH_DEFS.length;i++)if(ACH_DEFS[i].id===id)def=ACH_DEFS[i];
  if(def){ try{ toast("🏆 Achievement: "+def.icon+" "+def.name+"!"); }catch(e){}
    try{ pushLog(S.age,"🏆","ACHIEVEMENT — "+def.icon+" "+def.name+": "+def.desc+".","milestone"); }catch(e2){} }
  try{ renderAch(); }catch(e){}
  return true;
}
function checkAch(){
  if(!S||!S.alive)return;
  for(var i=0;i<ACH_DEFS.length;i++){
    var a=ACH_DEFS[i], ok=false;
    try{ ok=!!a.test(); }catch(e){ ok=false; }
    if(ok)achUnlock(a.id);
  }
}
function renderAch(){
  var g=$("achGrid"), n=$("achCount");
  if(!g)return;
  var d=achStore(), have=Object.keys(d.ids).length;
  if(n)n.textContent="("+have+"/"+ACH_DEFS.length+")";
  var all=!!window.__llAchAll, h="";
  var order=ACH_DEFS.slice().sort(function(x,y){ return ((d.ids[y.id]?1:0)-(d.ids[x.id]?1:0)); });
  var list=all?order:order.slice(0,4), i, a, got;
  for(i=0;i<list.length;i++){
    a=list[i]; got=d.ids[a.id];
    h+='<div class="stage"><span>'+(got?a.icon:"🔒")+'</span>'+(got?("<b>"+esc(a.name)+"</b> "+esc(a.desc)):"<b>???</b> locked")+'</div>';
  }
  if(!all&&ACH_DEFS.length>4)h+='<div class="stage"><span>…</span>Plus '+(ACH_DEFS.length-4)+' more — expand to see them</div>';
  g.innerHTML=h;
  g.classList.toggle("ach-collapsed",!all);
  var t=$("achToggle"); if(t)t.textContent=all?"Show less":"Show all";
}

/* v0.1.11 family traditions: up to 3 kept practices that fire every
 * year in yearlyFamily (one log line). Lazy S.traditions [ids]; heirs inherit. */
var TRADITIONS=[
 {id:"lights",icon:"🎄",name:"Holiday Lights",desc:"String the lights every winter.",fx:{hap:5,kid:2,stress:2}},
 {id:"campout",icon:"🏕️",name:"Summer Campout",desc:"One tent, no signal, all stars.",fx:{hap:4,kid:2,fit:2}},
 {id:"pie",icon:"🥧",name:"Harvest Pie Night",desc:"Roll the crust, argue the lattice.",fx:{hap:5,kid:3}},
 {id:"fireworks",icon:"🎆",name:"Founders' Fireworks",desc:"Light the sky for the name.",fx:{hap:4,kid:2,pres:2}},
 {id:"letters",icon:"📬",name:"New Year Letters",desc:"Write everyone you love.",fx:{hap:3,kid:2,par:4}},
 {id:"planting",icon:"🌱",name:"Spring Planting",desc:"Mud on the nails, hope in rows.",fx:{hap:4,kid:2,health:2}}
];
function traditionsEnsure(){ try{ if(!S.traditions)S.traditions=[]; return S.traditions; }catch(e){ return []; } }
function adoptTradition(id){
  try{
    var T=traditionsEnsure(), d=null, i;
    for(i=0;i<TRADITIONS.length;i++) if(TRADITIONS[i].id===id)d=TRADITIONS[i];
    if(!d){ toast("No such tradition."); return; }
    if(T.indexOf(id)>=0){ toast("Already keeping "+d.name+". 🕯️"); return; }
    if(T.length>=3){ toast("Three traditions is plenty — drop one first. 🕯️"); return; }
    T.push(id);
    pushLog(S.age,"🕯️","Started a family tradition: "+d.icon+" "+d.name+". First of many.");
    try{ renderTraditionsModal(); }catch(e){}
    try{ render(); }catch(e2){}
  }catch(e){}
}
function dropTradition(id){
  try{
    var T=traditionsEnsure(), i=T.indexOf(id);
    if(i<0)return;
    T.splice(i,1);
    toast("Let go of a tradition. The years will feel it. 🕯️");
    try{ renderTraditionsModal(); }catch(e){}
    try{ render(); }catch(e2){}
  }catch(e){}
}
function traditionsTick(){
  try{
    if(!S||!S.alive)return;
    var T=traditionsEnsure(); if(!T.length)return;
    var names=[], i, d, fx;
    T.forEach(function(id){
      d=null; for(i=0;i<TRADITIONS.length;i++) if(TRADITIONS[i].id===id)d=TRADITIONS[i];
      if(!d)return; names.push(d.icon+" "+d.name);
      fx=d.fx||{};
      if(fx.hap)gainStat("happiness",fx.hap);
      if(fx.stress)S.stress=clamp100(S.stress-fx.stress);
      if(fx.fit)gainStat("fitness",fx.fit);
      if(fx.health)gainStat("health",fx.health);
      if(fx.pres)S.prestige=(S.prestige||0)+fx.pres;
      if(fx.par&&S.relationships)S.relationships.parentRel=clamp100((S.relationships.parentRel||50)+fx.par);
      (S.relationships.children||[]).forEach(function(k){ k.rel=clamp100(k.rel+(fx.kid||0)); });
    });
    if(names.length)pushLog(S.age,"🕯️","Traditions kept: "+names.join(", ")+". The year has a shape because you gave it one.");
  }catch(e){}
}
function openTraditionsModal(){ try{ renderTraditionsModal(); openModal("traditionsModal"); }catch(e){} }
function renderTraditionsModal(){
  try{
    var body=$("traditionsBody"); if(!body)return;
    var T=traditionsEnsure(), h="";
    TRADITIONS.forEach(function(d){
      var kept=T.indexOf(d.id)>=0;
      var fx=d.fx||{}, bits=["+"+(fx.hap||0)+" happiness","+"+(fx.kid||0)+" kid bond"];
      if(fx.stress)bits.push("−"+fx.stress+" stress");
      if(fx.fit)bits.push("+"+fx.fit+" fitness");
      if(fx.health)bits.push("+"+fx.health+" health");
      if(fx.pres)bits.push("+"+fx.pres+" prestige");
      if(fx.par)bits.push("+"+fx.par+" parents");
      var btn=kept?'<button class="mini" data-trdrop="'+d.id+'">Drop</button>':'<button class="mini" data-tr="'+d.id+'">Keep</button>';
      h+='<div class="slot" style="grid-column:1/-1"><div class="grow"><b>'+d.icon+" "+esc(d.name)+"</b>"+(kept?" <b>(keeping 🕯️)</b>":"")+"<small>"+esc(d.desc)+"<br>"+bits.join(" · ")+"</small></div><div>"+btn+"</div></div>";
    });
    body.innerHTML=h;
    var bs=body.querySelectorAll("[data-tr]"), i;
    for(i=0;i<bs.length;i++)(function(b){ b.onclick=function(){ adoptTradition(b.getAttribute("data-tr")); }; })(bs[i]);
    var ds=body.querySelectorAll("[data-trdrop]");
    for(i=0;i<ds.length;i++)(function(b){ b.onclick=function(){ dropTradition(b.getAttribute("data-trdrop")); }; })(ds[i]);
  }catch(e){}
}
LL.files.push("dynasty"); /* end-of-file registration: counts as loaded only after this file fully ran */
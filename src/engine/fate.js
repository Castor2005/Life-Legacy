/* LIFE & LEGACY — engine/fate.js
 * The Universe Will: a top-level layer above the old fate table (nemesis/ill/
 * trust in life.js yearlyFate). Where yearlyFate tracks personal fortunes,
 * fateWill tracks the UNIVERSE's stance toward you — a slow tide (-100..100)
 * that rises with a luminous life (high karma, prestige, renown) and sinks
 * with a dark one. At the extremes it intervenes: boons and trials, plus
 * milestone omens at life's hinge ages. Everything is tiny, logged, and
 * lazy-ensured (no save bump; old saves grow the fields on first tick).
 * Load order: after history.js (uses historyEra for flavor), called once per
 * year from runYearlySocialSystems in yearly.js. Shared scope: classic scripts.
 */
"use strict";
window.LL=(window.LL||{v:1,files:[]});
var FATE_MILESTONES=[18,21,30,40,50,65,80,100];
function fateEnsure(){
  try{
    if(!S||typeof S!=="object")return null;
    if(!S.fate||typeof S.fate!=="object")S.fate={nemesis:false,ill:false,trust:false};
    var F=S.fate;
    if(typeof F.tide!=="number")F.tide=0;
    if(typeof F.boons!=="number")F.boons=0;
    if(typeof F.trials!=="number")F.trials=0;
    if(typeof F.lastBoon!=="number")F.lastBoon=-99;
    if(typeof F.lastTrial!=="number")F.lastTrial=-99;
    if(typeof F.omen!=="string")F.omen="";
    if(typeof F.omenAge!=="number")F.omenAge=0;
    if(typeof F.goodY!=="number")F.goodY=0;
    if(typeof F.badY!=="number")F.badY=0;
      if(!F.mile||typeof F.mile!=="object")F.mile={};
    /* v0.1.10.018 vows to the Will: F.vow {id,swornAge,crimes,kept}|null + F.vowBanUntil year. Lazy here so old saves and heirs (fresh fate) start unbound. */
    if(F.vow===undefined)F.vow=null;
    if(F.vow&&typeof F.vow!=="object")F.vow=null;
    if(typeof F.vowBanUntil!=="number")F.vowBanUntil=0;
    return F;
  }catch(e){ return null; }
}
function fateTideWord(){
  try{
    var t=(S&&S.fate&&typeof S.fate.tide==="number")?S.fate.tide:0;
    if(t>=60)return "radiant";
    if(t>=25)return "warming";
    if(t>-25)return "still";
    if(t>-60)return "cooling";
    return "dark";
  }catch(e){ return "still"; }
}
function fateChipHTML(){
  try{
    if(!S||!S.alive)return "";
    fateEnsure();
    var w=fateTideWord();
    var icon=w==="radiant"?"🌌":(w==="dark"?"🌑":(w==="still"?"🌗":(w==="warming"?"🌅":"🌇")));
    var title='The Universe Will: '+w+' (boons '+S.fate.boons+' · trials '+S.fate.trials+')';
    var vowBit="";
    try{ if(S.fate.vow&&S.fate.vow.id){ var _vd=vowDef(S.fate.vow.id); title+=' · sworn: '+(_vd?_vd.name:S.fate.vow.id)+' ('+(S.fate.vow.kept||0)+'y kept)'; vowBit=' · 🤝 '+(_vd?_vd.icon:"")+(_vd?_vd.name:"vow"); } }catch(e){}
    return '<span class="dynch" title="'+esc(title)+'">'+icon+' '+w+vowBit+'</span>';
  }catch(e){ return ""; }
}
/* v0.1.10.018 vows to the Will — the player bargains back. Swear one vow at a
 * time (12+, picker modal); each year's end judges it: kept → tide +3 and a
 * small blessing; violated → tide −15, +5 stress, 5-year ban on new vows.
 * Renouncing is honest (−8 tide, no ban). Vows pause in jail (fateWill never
 * runs there) and never pass to heirs — each soul bargains for itself. */
var VOWS=[
  {id:"kind",icon:"💗",name:"Vow of Kindness",desc:"walk gently through the world",cond:"karma ≥ 60",check:function(){ return (S.stats.karma||0)>=60; },keep:function(){ gainStat("happiness",2); }},
  {id:"great",icon:"👑",name:"Vow of Greatness",desc:"become someone the age remembers",cond:"prestige ≥ 40 (under-25s exempt)",check:function(){ return S.age<25||(S.prestige||0)>=40; },keep:function(){ S.prestige=(S.prestige||0)+1; }},
  {id:"body",icon:"💪",name:"Vow of the Body",desc:"honor the vessel that carries you",cond:"health ≥ 70",check:function(){ return (S.stats.health||0)>=70; },keep:function(){ gainStat("health",1); }},
  {id:"clean",icon:"🕊️",name:"Vow of Clean Hands",desc:"take nothing by force or stealth",cond:"no new crimes since swearing",check:function(){ try{ return (S.crime||0)<=((S.fate&&S.fate.vow&&S.fate.vow.crimes)||0); }catch(e){ return true; } },keep:function(){ gainKarma(1); }}
];
function vowDef(id){ for(var i=0;i<VOWS.length;i++) if(VOWS[i].id===id) return VOWS[i]; return null; }
function vowActive(){ try{ var F=fateEnsure(); return (F&&F.vow&&F.vow.id)?F.vow:null; }catch(e){ return null; } }
function swearVow(id){
  try{
    var F=fateEnsure(); if(!F||!S||!S.alive)return;
    var d=vowDef(id); if(!d){ toast("No such vow."); return; }
    if(S.age<12){ toast("🔒 Vows are sworn at 12+."); return; }
    if(F.vow&&F.vow.id){ toast("🤝 You already kneel under one vow — renounce it first."); return; }
    if(S.year<(F.vowBanUntil||0)){ toast("🌑 The Will is not ready to hear you (until "+F.vowBanUntil+")."); return; }
    F.vow={id:id,swornAge:S.age,crimes:(S.crime||0),kept:0};
    pushLog(S.age,"🤝","You swear the "+d.icon+" "+d.name+" ("+d.cond+"). The air feels heavier — in a good way.","event");
    toast("🤝 "+d.name+" sworn.");
    try{ closeModal("vowsModal"); }catch(e){}
    try{ render(); }catch(e2){}
  }catch(e){}
}
function renounceVow(){
  try{
    var F=fateEnsure(); if(!F||!vowActive())return;
    var d=vowDef(F.vow.id);
    F.tide=Math.max(-100,Math.min(100,Math.round((F.tide||0)-8)));
    pushLog(S.age,"🌗","You release the "+(d?d.icon+" "+d.name:"vow")+" with honest words. The Will accepts the parting (−8 tide), no grudge.","event");
    F.vow=null;
    try{ closeModal("vowsModal"); }catch(e){}
    try{ render(); }catch(e2){}
  }catch(e){}
}
function vowTick(silent){
  try{
    var F=fateEnsure(); if(!F||!S||!S.alive||!F.vow||!F.vow.id)return;
    var d=vowDef(F.vow.id); if(!d){ F.vow=null; return; }
    var ok=false; try{ ok=!!d.check(); }catch(e){ ok=false; }
    if(ok){
      F.vow.kept=(F.vow.kept||0)+1;
      F.tide=Math.max(-100,Math.min(100,Math.round((F.tide||0)+3)));
      try{ d.keep(); }catch(e){}
      if(!silent&&F.vow.kept%5===0)pushLog(S.age,d.icon,(F.vow.kept+" years true to the "+d.name+". The Will approves (+tide)."),"good");
    }else{
      F.tide=Math.max(-100,Math.min(100,Math.round((F.tide||0)-15)));
      S.stress=clamp100(S.stress+5);
      if(!silent)pushLog(S.age,"💔","VOW BROKEN: the "+d.icon+" "+d.name+" ("+d.cond+") lies shattered. The Will turns colder (−15 tide, +5 stress) and will not hear new vows for 5 years.","bad");
      F.vow=null; F.vowBanUntil=S.year+5;
    }
  }catch(e){}
}
function openVowsModal(){ try{ renderVowsModal(); openModal("vowsModal"); }catch(e){} }
function renderVowsModal(){
  var body=$("vowsBody"); if(!body)return;
  var F=null; try{ F=fateEnsure(); }catch(e){}
  var w=""; try{ w=fateTideWord(); }catch(e){}
  var cur=(F&&F.vow&&F.vow.id)?F.vow:null;
  var h='<div class="slot" style="grid-column:1/-1"><div class="grow"><b>🌌 The Will is '+esc(w||"silent")+'</b><small>'+(cur?("You kneel under the "+esc((vowDef(cur.id)||{}).name||cur.id)+" — "+(cur.kept||0)+" year"+((cur.kept||0)===1?"":"s")+" kept."):"No vow binds you. Swearing is free; breaking costs −15 tide and 5 silent years.")+' Vows are judged every birthday, pause in jail, and die with you — heirs bargain for themselves.</small></div></div>';
  VOWS.forEach(function(d){
    var mine=cur&&cur.id===d.id;
    var btn="";
    if(mine)btn='<button class="mini" data-renounce="1">Renounce (−8 tide)</button>';
    else if(cur)btn='<span class="sub">renounce first</span>';
    else if(S.age<12)btn='<span class="sub">12+ to swear</span>';
    else if(F&&S.year<(F.vowBanUntil||0))btn='<span class="sub">silent until '+F.vowBanUntil+'</span>';
    else btn='<button class="mini" data-vow="'+d.id+'">Swear it</button>';
    h+='<div class="slot" style="grid-column:1/-1"><div class="grow"><b>'+d.icon+" "+esc(d.name)+"</b>"+(mine?" <b>(your vow)</b>":"")+"<small>"+esc(d.desc)+"<br>Keep: "+esc(d.cond)+" · kept years: +3 tide each</small></div><div>"+btn+"</div></div>";
  });
  body.innerHTML=h;
  var sw=body.querySelectorAll("[data-vow]");
  for(var i=0;i<sw.length;i++)(function(b){ b.onclick=function(){ swearVow(b.getAttribute("data-vow")); renderVowsModal(); }; })(sw[i]);
  var rn=body.querySelectorAll("[data-renounce]");
  for(var j=0;j<rn.length;j++)(function(b){ b.onclick=function(){ renounceVow(); renderVowsModal(); }; })(rn[j]);
}
/* One tick per year. silent years (fast-forward/jail-path skips) still drift
 * the tide but never log or pay out — fate keeps its books either way. */
function fateWill(silent){
  var F=fateEnsure(); if(!F||!S||!S.alive)return;
  try{
    if(S.perYear&&S.perYear.fateWill)return;
    try{ S.perYear.fateWill=1; }catch(e){}
    var karma=(S.stats&&typeof S.stats.karma==="number")?S.stats.karma:50;
    var prestige=(typeof S.prestige==="number")?S.prestige:0;
    var renown=(typeof S.renown==="number")?S.renown:0;
    var drift=(karma-50)/12+Math.max(-20,Math.min(20,prestige/60))+Math.max(-10,Math.min(10,renown/20));
    F.tide=Math.max(-100,Math.min(100,Math.round(F.tide*0.92+drift)));
    try{ if(typeof vowTick==="function")vowTick(silent); }catch(e2){}
    try{ if(typeof serviceTick==="function")serviceTick(silent); }catch(e3){}
    if(silent)return;
    var tidem=fateTideWord();
    /* milestone omens: hinge ages get a line from the universe + a breath of luck */
    if(FATE_MILESTONES.indexOf(S.age)>=0&&!F.mile[S.age]){
      F.mile[S.age]=1;
      var line=fateOmenLine(tidem);
      F.omen=line; F.omenAge=S.age;
      S.stats.happiness=clamp100(S.stats.happiness+2);
      pushLog(S.age,tidem==="dark"?"🌑":"🌌","Fate omen at "+S.age+": "+line,"event");
      return;
    }
    /* streak governor: sustained ease draws a storm; sustained pain draws rope */
    var mercy=(F.badY||0)>=2, crisis=(F.goodY||0)>=3, q=0;
    var boonAt=mercy?40:55, trialAt=crisis?-40:-55;
    /* boons and trials: extremes intervene, at most every 4 years each */
    if(F.tide>=boonAt&&S.year-F.lastBoon>=4){
      F.lastBoon=S.year; F.boons++; q=1;
      var b=Math.floor(rnd()*3), txt="";
      if(b===0){ S.stats.happiness=clamp100(S.stats.happiness+4); txt="Fortune smiles without reason: +4 happiness."; }
      else if(b===1){ var g=Math.max(200,Math.min(1500,Math.round(netWorth()*0.02)+200)); S.money+=g; S.totalEarned+=g; txt="Found money, honest kind: +"+fmt$(g)+"."; }
      else { S.prestige+=3; txt="Your name travels well this year: +3 prestige."; }
      F.omen="The universe leans your way."; F.omenAge=S.age;
      pushLog(S.age,"🌌","Boon: "+txt,"good");
    } else if(F.tide<=trialAt&&S.year-F.lastTrial>=4){
      F.lastTrial=S.year; F.trials++; q=-1;
      var t2=Math.floor(rnd()*3), txt2="";
      if(t2===0){ S.stats.happiness=clamp100(S.stats.happiness-4); txt2="Grey days with no name: -4 happiness."; }
      else if(t2===1&&S.money>500){ var l=Math.min(S.money-100,Math.max(100,Math.round(netWorth()*0.02))); S.money-=l; txt2="A careless loss stings: -"+fmt$(l)+"."; }
      else { S.stress=clamp100(S.stress+5); txt2="Static in the air: +5 stress."; }
      F.omen="The universe watches, arms crossed."; F.omenAge=S.age;
      pushLog(S.age,"🌑","Trial: "+txt2,"bad");
    } else if(rnd()<0.06){
      /* faint static: the Will turns over in its sleep (pure flavor, no fx) */
      var murmur=pick(["Somewhere, a door you never opened clicks shut.","The stars keep their own counsel tonight.","A stranger thinks of you kindly and moves on.","The wind changes over your house.","Your name is spoken well where you cannot hear it.","Coincidence winks and keeps walking."]);
      pushLog(S.age,"🌗","Murmur of the Will: "+murmur,"event");
    }
    /* streak bookkeeping + shift announcements + era draft */
    if(q>0){ F.goodY=(F.goodY||0)+1; F.badY=0; }
    else if(q<0){ F.badY=(F.badY||0)+1; F.goodY=0; }
    else { F.goodY=Math.max(0,(F.goodY||0)-1); F.badY=Math.max(0,(F.badY||0)-1); }
    if(F.goodY===3)pushLog(S.age,"🌌","The Will grows bored of your ease — storms gather.","event");
    if(F.badY===2)pushLog(S.age,"🌌","The Will throws you a rope — fortune leans closer for a while.","event");
    try{
      var fl=(typeof eraFlags==="function")?eraFlags(S.year):null;
      if(fl&&fl.draft&&S.age>=18&&S.age<=25&&!S.flags.drafted){
        S.flags.drafted=true; S.flags.service=2;
        S.stress=clamp100(S.stress+6); S.prestige=(S.prestige||0)+2;
        pushLog(S.age,"🎖️","Draft notice with your name on it. Two years in uniform — service, sweat and stories. (The hitch ticks every birthday; discharge pays +15 prestige, +3 fame)","bad");
      }
    }catch(e2){}
  }catch(e){}
}
/* v0.1.10.020 service years: a 2-year hitch (drafted in war years at 18–25,
 * or 🎖️ Enlist in Rule at 18–35). Ticks inside fateWill (silent-safe: books
 * kept, logs only when loud; pauses in jail like everything fate-side).
 * Every service year: +4 discipline/fitness, +$2k pay, −happiness, +stress;
 * 3% decorated (−20 health, +25 prestige), else 12% wounded (−8, +4).
 * Discharge: +15 prestige, +3 fame. Lazy S.flags.service/drafted — no bump. */
function serviceTick(silent){
  try{
    if(!S||!S.alive)return;
    if(!(S.flags&&S.flags.service>0))return;
    S.flags.service--;
    gainStat("discipline",4); gainStat("fitness",4);
    S.stress=clamp100(S.stress+4); S.stats.happiness=clamp100(S.stats.happiness-3);
    S.money+=2000; S.totalEarned=(S.totalEarned||0)+2000;
    var r=rnd(), left=S.flags.service;
    if(r<0.03){ S.stats.health=clamp100(S.stats.health-20); S.prestige=(S.prestige||0)+25;
      if(!silent)pushLog(S.age,"🎖️","Decorated under fire — and it shows in the scars. (−20 health, +25 prestige, "+left+"y left)","event");
    }else if(r<0.15){ S.stats.health=clamp100(S.stats.health-8); S.prestige=(S.prestige||0)+4;
      if(!silent)pushLog(S.age,"🎖️","A wound, a story, a stripe. (−8 health, +4 prestige, "+left+"y left)","bad");
    }else if(!silent)pushLog(S.age,"🎖️","Service year: drills, duties, deployment pay. (+discipline, +fitness, +$2,000, "+left+"y left)");
    if(S.flags.service<=0){
      S.prestige=(S.prestige||0)+15; S.fame=clamp100((S.fame||0)+3);
      try{ S.flags.served=1; }catch(e){}
      if(!silent)pushLog(S.age,"🎖️","DISCHARGED with honor. The uniform folds away; the bearing stays. (+15 prestige, +3 fame, veteran of the "+historyEra(S.year)+")","good");
    }
  }catch(e){}
}
function fateOmenLine(tidew){
  try{
    var era=""; try{ era=historyEra(S.year); }catch(e){}
    if(tidew==="radiant")return "a bright road through "+era+" — walk tall.";
    if(tidew==="warming")return "fair winds gathering over "+era+".";
    if(tidew==="cooling")return "grey water ahead in "+era+" — mind your compass.";
    if(tidew==="dark")return "a hard winter inside "+era+" — endure, and keep kind.";
    return "still water in "+era+" — the choice is wholly yours.";
  }catch(e){ return "the choice is wholly yours."; }
}
function fateIncomeMult(){
  try{
    var t=(S&&S.fate&&typeof S.fate.tide==="number")?S.fate.tide:0;
    var m=1+t/500;
    return Math.max(0.8,Math.min(1.2,m));
  }catch(e){ return 1; }
}
function fateHealthDelta(){
  try{
    var t2=(S&&S.fate&&typeof S.fate.tide==="number")?S.fate.tide:0;
    if(t2>=25)return 1;
    if(t2<=-25)return -1;
    return 0;
  }catch(e){ return 0; }
}
function fateSaveMod(){
  try{
    var t3=(S&&S.fate&&typeof S.fate.tide==="number")?S.fate.tide:0;
    if(t3>=55)return -1;
    if(t3<=-55)return 1;
    return 0;
  }catch(e){ return 0; }
}
function fateMoodDelta(){
  try{
    var t4=(S&&S.fate&&typeof S.fate.tide==="number")?S.fate.tide:0;
    return Math.max(-5,Math.min(5,Math.round(t4/20)));
  }catch(e){ return 0; }
}
function aiWillLine(){
  try{
    fateEnsure();
    var w=fateTideWord();
    var tide=(S&&S.fate&&typeof S.fate.tide==="number")?S.fate.tide:0;
    var om=(S&&S.fate&&S.fate.omen)||"The Will has not spoken yet.";
    var hh=""; try{ hh=historyHeadline(S.year); }catch(e){}
    var er=""; try{ er=historyEra(S.year); }catch(e){}
    var boons=(S&&S.fate&&S.fate.boons)||0, trials=(S&&S.fate&&S.fate.trials)||0;
    return "Universe Will: "+w+" (tide "+tide+", boons "+boons+" trials "+trials+") - "+String(om).slice(0,120)+" | Real history "+S.year+" ("+er+"): "+String(hh).slice(0,140)+".";
  }catch(e){ return ""; }
}
LL.files.push("fate");

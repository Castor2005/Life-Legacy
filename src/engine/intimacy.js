/* LIFE & LEGACY — engine/intimacy.js
 * INTERACTIVE ENCOUNTER ENGINE (adults 18+ only, fully consensual).
 * A turn-based night in four stages — spark, build, peak, afterglow — played
 * inside the bedroom modal. Every round reads the NPC's v0.1.09 inner self
 * (orientation, libido, inhibition, wants), the relationship (trust, grudge,
 * ownership, jealousy) and the player's skill/stamina, then resolves through
 * the central logSex() so NOTHING here is a side-channel: xp, kinks, stamina,
 * corruption, pregnancy, history and addiction all flow through the same
 * ledger as every other verb. AI writes the finale paragraph when reachable;
 * the rounds themselves are instant offline prose (game feel first).
 * Companion art is SEEDED + SYNCHRONIZED: bedSeed() derives every beat's
 * image seed from the NPC's stable portrait seed + act + stage, so the same
 * pairing re-paints the same composition. Session-only cache, never saved.
 */
"use strict";
window.LL=(window.LL||{v:1,files:[]});
var __bed=null;
var bedImgCache={};
var BED_MOVES=[
 {id:"tease",icon:"💋",label:"Kiss and tease",heat:9,stam:3,stage:0,tags:["romance","praise"]},
 {id:"worship",icon:"🤲",label:"Worship them",heat:7,stam:3,stage:0,tags:["devotion","praise"]},
 {id:"caress",icon:"🤗",label:"Full-body caress",heat:10,stam:4,stage:0,tags:["tenderness","praise"]},
 {id:"dance",icon:"💃",label:"Dance for you",heat:8,stam:2,stage:0,tags:["romance","luxury"],gate:"dance"},
 {id:"tender",icon:"🌹",label:"Slow and tender",heat:11,stam:5,stage:1,tags:["tenderness","romance"]},
 {id:"oral",icon:"👄",label:"Mouth on skin",heat:15,stam:6,stage:1,tags:["praise"],gate:"oral"},
 {id:"foot",icon:"🦶",label:"Foot worship",heat:14,stam:6,stage:1,tags:["devotion"],gate:"foot"},
 {id:"roleplay",icon:"🎭",label:"Roleplay twist",heat:13,stam:5,stage:1,tags:["risk","luxury"]},
 {id:"beg",icon:"🙏",label:"Make them beg",heat:12,stam:4,stage:1,tags:["roughness","devotion"],gate:"beg"},
 {id:"rough",icon:"🔥",label:"Take them hard",heat:19,stam:9,stage:2,tags:["roughness"],gate:"rough"},
 {id:"spank",icon:"👋",label:"Spank them",heat:16,stam:7,stage:2,tags:["roughness"],gate:"spank"},
 {id:"bondage",icon:"⛓️",label:"Tie and tease",heat:17,stam:8,stage:2,tags:["roughness","devotion"],gate:"bondage"},
 {id:"slow",icon:"🛑",label:"Slow down",heat:-12,stam:0,restore:6,stage:0,tags:["tenderness"]},
 {id:"cuddle",icon:"🥰",label:"Hold them close",heat:-6,stam:0,restore:10,stage:0,tags:["tenderness","devotion"]},
 {id:"climax",icon:"💥",label:"Lose control",heat:0,stam:10,stage:0,tags:[],fin:true}
];
var BED_STAGE_NAMES=["spark","build","peak","afterglow"];
function bedMoveDef(id){ for(var i=0;i<BED_MOVES.length;i++) if(BED_MOVES[i].id===id)return BED_MOVES[i]; return null; }
function bedNPC(){ try{ if(!__bed)return null; if(typeof npcById==="function"){ var n=npcById(__bed.nid); if(n)return n; } if(typeof wFindNPC==="function")return wFindNPC(__bed.name); }catch(e){} return null; }
/* Seeded + synchronized: same souls + same act + same stage = same setup. */
function bedActIndex(id){ for(var i=0;i<BED_MOVES.length;i++) if(BED_MOVES[i].id===id)return i; return 0; }
function bedSeed(n,actId,stage){
  try{
    var base=(typeof npcSeed==="function")?npcSeed(n):7;
    var st=(stage===undefined||stage===null)?0:(stage+1);
    return Math.abs((base+bedActIndex(actId)*7919+st*131))%1999999999;
  }catch(e){ return 12345; }
}
function bedGate(mv,n){
  if(!mv||!n)return "—";
  if(__bed&&__bed.done)return "the night is over";
  if(mv.fin&&__bed.heat<70)return "heat 70+ first";
  if(mv.stage>__bed.stage)return "deeper in ("+BED_STAGE_NAMES[mv.stage]+") first";
  var inh=50, lib=50, corr=0, owned=false, skill=0;
  try{ var s=(typeof npcSelfEnsure==="function")?npcSelfEnsure(n):null; if(s){ inh=s.inh; lib=s.lib; } }catch(e){}
  try{ var c=(typeof getClaim==="function")?getClaim(n.name):null; owned=!!(c&&(c.stage>=2||c.accepted)); corr=c?c.corr:0; }catch(e2){}
  try{ var x=(typeof sexEnsure==="function")?sexEnsure():null; skill=x?x.skill:0; }catch(e3){}
  if(mv.gate==="oral"&&(inh<60||corr>=30||owned||lib>=70))return "";
  if(mv.gate==="oral")return "too shy yet — melt their guards first";
  if(mv.gate==="dance"&&(inh<55||owned||corr>=30||lib>=65))return "";
  if(mv.gate==="dance")return "too shy to perform for you yet";
  if(mv.gate==="foot"&&(corr>=20||owned||skill>=25))return "";
  if(mv.gate==="foot")return "too vanilla… for now (corruption, skill, or a devotee)";
  if(mv.gate==="beg"&&(owned||corr>=50||skill>=30))return "";
  if(mv.gate==="beg")return "they won't beg for you yet";
  if(mv.gate==="rough"&&(inh<45||owned||corr>=50))return "";
  if(mv.gate==="rough")return "not that kind of night… yet";
  if(mv.gate==="spank"&&(inh<45||owned||corr>=50))return "";
  if(mv.gate==="spank")return "not that kind of night… yet";
  if(mv.gate==="bondage"){
    var kink=false; try{ var x2=(typeof sexEnsure==="function")?sexEnsure():null; kink=x2&&x2.kinks&&x2.kinks.indexOf("bondage")>=0; }catch(e4){}
    if(kink||skill>=40||(owned&&corr>=40))return "";
    return "needs trust, skill 40, or a trained devotee";
  }
  return "";
}
/* Compatibility multiplier: attraction x appetite x appetite-match x trust. */
function bedMult(n,mv){
  try{
    var m=0.7;
    try{ var a=(typeof npcAttractedToPlayer==="function")?npcAttractedToPlayer(n):1; m+=(a>=1?0.3:(a>=0.5?-0.2:-0.4)); }catch(e){}
    try{
      var s=(typeof npcSelfEnsure==="function")?npcSelfEnsure(n):null;
      if(s&&s.wants&&mv.tags) for(var i=0;i<mv.tags.length;i++) if(s.wants.indexOf(mv.tags[i])>=0){ m+=0.25; break; }
      if(s)m-=Math.abs((s.lib||50)-60)/400;
    }catch(e2){}
    try{ var c=(typeof getClaim==="function")?getClaim(n.name):null; if(c&&(c.stage>=2||c.accepted))m+=0.15; }catch(e3){}
    try{ var ag=(typeof npcAgentEnsure==="function")?npcAgentEnsure(n):null; if(ag){ m+=(ag.trust||0)/200-(ag.grudge||0)/150; } }catch(e4){}
    return Math.max(0.3,Math.min(1.7,m));
  }catch(e){ return 1; }
}
function pickLine(arr){ try{ return arr[Math.floor((typeof rnd==="function"?rnd():Math.random())*arr.length)]; }catch(e){ return arr[0]; } }
/* ---- LT-lite statuses: burning / denied / adored / wrecked ride the night ----
 * Shown as icons under the bars; they bend heat gains and the finale. */
var BED_FX_ICON={burning:"🔥Aflame",denied:"🥵Denied",adored:"😍Adored",wrecked:"🥴Wrecked"};
function bedStatus(key,dur){ if(!__bed)return; try{ __bed.fx=__bed.fx||{}; __bed.fx[key]=Math.max(__bed.fx[key]||0,dur||2); }catch(e){} }
function bedTickFx(){ if(!__bed||!__bed.fx)return; try{ for(var k in __bed.fx){ __bed.fx[k]--; if(__bed.fx[k]<=0)delete __bed.fx[k]; } }catch(e){} }
function bedFxHeatMult(){ var m=1; try{ if(__bed&&__bed.fx){ if(__bed.fx.burning)m*=1.25; if(__bed.fx.wrecked)m*=0.75; if(__bed.fx.denied)m*=1.5; } }catch(e){} return m; }
function bedFxLine(){
  try{
    if(!__bed||!__bed.fx)return "";
    var out=[]; for(var k in __bed.fx) if(BED_FX_ICON[k])out.push(BED_FX_ICON[k]+"×"+__bed.fx[k]);
    return out.join(" · ");
  }catch(e){ return ""; }
}
/* ---- LT-lite mid-scene choices: every 3rd round past spark, they ask — ----
 * — you indulge or deny, and the night bends. */
var BED_OFFERS=[
 {q:"They beg for release — voice breaking, hands fisted in the sheets.",
  a:{label:"Indulge them",heat:8,harm:6,melt:2,note:"You give in to their begging — mercy, and heat."},
  b:{label:"Deny them",heat:14,harm:-4,fx:"denied",note:"You hold them on the edge. Cruel. Perfect."}},
 {q:"\"Tell me how you want me,\" they whisper — eyes huge, waiting.",
  a:{label:"Tender",heat:6,harm:8,fx:"adored",melt:2,note:"You choose tenderness; they glow with it."},
  b:{label:"Rough",heat:14,harm:-2,fx:"burning",note:"You choose rough; the room catches fire."}},
 {q:"A floorboard creaks outside — nobody. They laugh, breathless, clinging.",
  a:{label:"Soothe them",heat:4,harm:8,melt:1,note:"You soothe them; safety turns to hunger."},
  b:{label:"Use the scare",heat:12,harm:-3,fx:"burning",note:"Adrenaline does your work for you."}}
];
function bedMaybeOffer(){
  try{
    if(!__bed||__bed.done||__bed.offer)return;
    if(__bed.stage<1||__bed.rounds<3||__bed.rounds%3!==0)return;
    var idx=(Math.floor(__bed.rounds/3)-1)%BED_OFFERS.length;
    __bed.offer=BED_OFFERS[idx];
    bedSay("sys","⚡ "+__bed.offer.q);
  }catch(e){}
}
function bedChoose(i){
  try{
    if(!__bed||__bed.done||!__bed.offer)return;
    var n=bedNPC(); if(!n){ __bed.offer=null; renderBed(); return; }
    var pick=i?__bed.offer.b:__bed.offer.a;
    __bed.heat=Math.max(0,Math.min(110,__bed.heat+(pick.heat||0)));
    __bed.harm=Math.max(0,Math.min(100,__bed.harm+(pick.harm||0)));
    if(pick.fx)bedStatus(pick.fx,3);
    if(pick.melt&&typeof npcMeltInh==="function")npcMeltInh(n,pick.melt,"midnight choice");
    bedSay("you","You: "+pick.label+".");
    bedSay("them",pick.note||"");
    __bed.offer=null;
    bedAdvanceStage();
    renderBed();
    try{ if(typeof autosave==="function")autosave(); }catch(e){}
  }catch(e){}
}
/* ---- group nights: the whole harem, one bed (the two photos, surpassed) -- */
function bedGroup(){ try{ return (__bed&&__bed.group&&__bed.group.length)?__bed.group:[]; }catch(e){ return []; } }
function bedGroupNames(){ try{ var g=bedGroup(),o=[]; for(var i=0;i<g.length;i++)o.push(g[i].name); return o.length?o:[__bed.name]; }catch(e){ return [__bed?__bed.name:"?"]; } }
function bedGroupSeed(actId,stage){
  try{
    var s=bedSeed(bedNPC(),actId,stage), g=bedGroup();
    for(var i=1;i<g.length;i++){ var n=null; try{ if(typeof npcById==="function")n=npcById(g[i].nid); }catch(e){} if(n&&(typeof npcSeed==="function"))s=(s+npcSeed(n)*(i*97))%1999999999; }
    return Math.abs(s)%1999999999;
  }catch(e){ return 777; }
}
function bedGatherLovers(leadName){
  var out=[], seen={};
  function add(nm){
    if(!nm||seen[nm]||out.length>=3)return;
    var n=null; try{ if(typeof wFindNPC==="function")n=wFindNPC(nm); }catch(e){}
    if(!n||!n.alive||(n.age||18)<18)return;
    if((n.rel||0)<30)return;
    seen[nm]=1; out.push(nm);
  }
  try{
    if(leadName)add(leadName);
    if(S&&S.relationships&&S.relationships.partner&&S.relationships.partner.name)add(S.relationships.partner.name);
    var lv=(S&&S.sex&&S.sex.lovers)||[];
    for(var i=lv.length-1;i>=0;i--)add(lv[i]);
  }catch(e){}
  return out;
}
function openGroupNight(lead){
  try{
    if(!S||!S.alive){ toast("No life yet!"); return; }
    if(S.age<18){ toast("🔞 Adulthood first — this door opens at 18."); return; }
    var names=bedGatherLovers(lead||null);
    if(names.length<2){ toast("🌹 Need 2+ willing lovers (rel 30+) — seduce someone first."); return; }
    var g=[];
    for(var i=0;i<names.length;i++){
      var n=null; try{ if(typeof wFindNPC==="function")n=wFindNPC(names[i]); }catch(e){}
      if(!n)continue;
      g.push({nid:n.id,name:n.name});
    }
    if(g.length<2){ toast("🌹 They are not around right now."); return; }
    try{ closeModal("chatModal"); closeModal("dossierModal"); }catch(e){}
    __bed={nid:g[0].nid,name:g[0].name,group:g,heat:10,harm:55,stage:0,rounds:0,moves:[],log:[],keys:[],fx:{},offer:null,done:false};
    bedSay("them",g.map(function(m){return m.name;}).join(", ")+ " — the door closes on all of you. The room goes quiet in the good way. (Stage: spark — build heat to 25 for build, 55 for peak, 70+ to finish.)");
    renderBed();
    openModal("bedModal");
    bedPaint("cover",-1,true);
    try{ if(typeof autosave==="function")autosave(); }catch(e){}
  }catch(e){ try{ toast("Could not start the night."); }catch(e2){} }
}
function bedGroupFlavor(){
  try{
    var g=bedGroup(); if(g.length<2)return "";
    var others=[]; for(var i=1;i<g.length;i++)others.push(g[i].name);
    var who=pickLine(others);
    return " "+pickLine([who+" watches, flushed, then joins in.",who+" trades places, breathless and eager.",who+" kisses down your shoulder while you work.",who+" whispers encouragement, hands wandering."]);
  }catch(e){ return ""; }
}
/* Instant offline prose — reactive to self, ownership, corruption, stage. */
function bedLine(n,mv,tier){
  var P=(window.S&&(S.firstName||"you"))||"you", N=n.name, hot=false, owned=false, corr=0;
  try{ var c=(typeof getClaim==="function")?getClaim(N):null; owned=!!(c&&(c.stage>=2||c.accepted)); corr=c?c.corr:0; }catch(e){}
  try{ var s=(typeof npcSelfEnsure==="function")?npcSelfEnsure(n):null; hot=s&&(s.inh<30||s.lib>=70); }catch(e2){}
  var own=owned?(corr>=60?" They call you owner between gasps.":" They obey, breathless, bargaining for more."):"";
  var bank={
   tease:["Your mouth finds theirs and stays — "+N+" melts into it, fingers in your hair.","A slow kiss deepens; "+N+" makes a small sound and pulls you closer."+own,"Teeth graze lips; "+N+" laughs, low, and stops laughing."],
   worship:["You kneel into worship and "+N+" comes undone being adored — shaking, glowing."+own,"Every compliment lands on skin; "+N+" arches like praise is a hand.","You take your time and "+N+" learns what it is to be devoured slowly."],
   caress:["Your hands map every inch of "+N+" like treasured ground; they shiver and lean in.","Slow strokes down back and thigh — "+N+" goes boneless and sighing under you."+own,"You memorize them by touch and "+N+" whimpers approval at every discovery."],
   dance:[""+N+" dances for you — slow, wicked, eyes locked — and the room gets hotter by the second.","Hips rolling to a silent beat, "+N+" sheds inhibition with every sway, performing only for you."+own,"A private show, all smolder and promise; "+N+" ends it in your lap, breathing fast."],
   foot:[""+N+" melts as you worship their feet — kisses, tongue, reverence — toes curling hard."+own,"You take their foot like a sacrament; "+N+" watches, flushed and fascinated, then begs quietly.","Slow licks along the arch; "+N+" groans, surprised at how much they needed this."],
   beg:["\"Please — please, I need —\" "+N+" begs prettily and you make them say it twice."+own,"You hold them on the edge with a look; "+N+" babbles, bargaining, gorgeous in ruin.","Denied and aching, "+N+" pleads your name like a prayer you might answer."],
   spank:["Your palm cracks down and "+N+" yelps, then pushes back for more — cheeks burning."+own,"A rhythm of sting and soothing; "+N+" counts for you, voice breaking sweetly.","Reddening and radiant, "+N+" takes it beautifully and begs the count higher."],
   cuddle:["You gather "+N+" close and just hold them — hearts settling, breath syncing."+own,"Wrapped tight and safe, "+N+" sighs into your chest, utterly content to be kept.","Soft kisses, no hurry; "+N+" melts into the warmth like it is the point — it is."],
   tender:["Skin on skin, unhurried — "+N+" holds your face like it matters."+own,"You move like there is all night, and there is; "+N+" cries a little, happy.","Heartbeat against heartbeat. "+N+" whispers your name like a kept promise."],
   oral:["Your mouth ruins their composure; "+N+" forgets every word but yours."+own,"They come apart gloriously under your tongue, hands fisted in sheets.",""+N+" begs prettily and you do not hurry. Cruel. Perfect."],
   roleplay:["The game takes over — "+N+" plays their part wickedly well."+own,"Costumes of voice and nerve; "+N+" surprises you, then surpasses you.","You set the scene and "+N+" steals it, breathless and brilliant."],
   rough:["You take "+N+" hard and they meet you harder — the bed protests."+own,"Rough, roaring, glorious — "+N+" leaves marks and takes worse.","No mercy asked, none given; "+N+" screams your name into the pillow."],
   bondage:["Rope and trust — "+N+" surrenders beautifully into the tie."+own,"Bound and burning, "+N+" begs in the exact voice you trained.","Every knot is a promise; "+N+" hangs in them, trembling, safe, wild."],
   slow:["You slow to a glide; "+N+" sighs relief and clings, grateful.","A breather, foreheads touching — "+N+" smiles, wrecked and happy."],
   climaxHot:["You both go over together — white, endless, shaking. "+N+" screams into your shoulder."+own],
   climaxSweet:["You crest together, tangled and laughing, and hold on through the aftershocks."+own],
   climaxMeh:["It ends smaller than it promised — still warm, still yours, still "+N+"."]
  };
  var key=mv.id;
  if(mv.fin)key=tier>=80?"climaxHot":(tier>=55?"climaxSweet":"climaxMeh");
  var arr=bank[key]||bank.tease;
  var line=pickLine(arr);
  if(hot&&!mv.fin)line+=" They want more — hands already asking.";
  return line.replace(/\{n\}/g,N).replace(/\{p\}/g,P);
}
function openEncounter(idOrName){
  try{
    if(!S||!S.alive){ toast("No life yet!"); return; }
    if(S.age<18){ toast("🔞 Adulthood first — this door opens at 18."); return; }
    var n=null;
    try{ if(typeof npcById==="function")n=npcById(idOrName); }catch(e){}
    if(!n&&typeof wFindNPC==="function"){ try{ n=wFindNPC(idOrName); }catch(e2){} }
    if(!n||!n.alive){ toast("They are not here right now."); return; }
    if((n.age||18)<18){ toast("🔞 They are not an adult — never. Pick someone grown."); return; }
    try{ closeModal("chatModal"); }catch(e){}
    __bed={nid:n.id,name:n.name,group:null,heat:8,harm:50,stage:0,rounds:0,moves:[],log:[],keys:[],fx:{},offer:null,done:false};
    bedSay("them",n.name+" closes the door. The room goes quiet in the good way. (Stage: spark — build heat to 25 for build, 55 for peak, 70+ to finish.)");
    renderBed();
    openModal("bedModal");
    bedPaint("cover",-1,true);
    try{ if(typeof autosave==="function")autosave(); }catch(e){}
  }catch(e){ try{ toast("Could not start the night."); }catch(e2){} }
}
function bedSay(who,text){
  if(!__bed)return;
  __bed.log.push({who:who,text:String(text||"")});
  if(__bed.log.length>60)__bed.log.splice(0,__bed.log.length-60);
}
function bedAdvanceStage(){
  if(!__bed||__bed.done)return;
  var h=__bed.heat, ns=h>=55?2:(h>=25?1:0);
  if(ns>__bed.stage){
    __bed.stage=ns;
    bedSay("sys",ns===1?"The night deepens — BUILD. New moves unlock.":(ns===2?"PEAK. Hold nothing back.":"AFTERGLOW."));
  }
}
function bedMove(id){
  try{
    if(!__bed||__bed.done)return;
    var n=bedNPC(); if(!n||!n.alive){ toast("They slipped away."); return; }
    var mv=bedMoveDef(id); if(!mv)return;
    if(mv.fin){ bedClimax(); return; }
    var gate=bedGate(mv,n);
    if(gate){ toast("🔒 "+gate+"."); return; }
    var x=(typeof sexEnsure==="function")?sexEnsure():null;
    if(x&&(x.stamina||0)<=0){ bedFizzle("spent"); return; }
    var mult=bedMult(n,mv)*bedFxHeatMult();
    var heatGain=Math.round(mv.heat*mult);
    __bed.heat=Math.max(0,Math.min(110,__bed.heat+heatGain));
    var harmGain=(mv.id==="slow"?6:(mult>=1?4:2));
    try{ if(__bed.fx&&__bed.fx.wrecked)harmGain=Math.round(harmGain/2); }catch(e){}
    __bed.harm=Math.max(0,Math.min(100,__bed.harm+harmGain));
    if(x){ x.stamina=Math.max(0,(x.stamina||0)-Math.max(0,mv.stam)); if(mv.restore)x.stamina=Math.min(100,(x.stamina||0)+mv.restore); }
    __bed.rounds++; __bed.moves.push(mv.id);
    bedTickFx();
    try{
      if(mv.id==="tender"||mv.id==="worship"){ if(typeof npcMeltInh==="function")npcMeltInh(n,2,"a tender night"); bedStatus("adored",3); }
      else if(mv.id==="caress"||mv.id==="cuddle"){ if(typeof npcMeltInh==="function")npcMeltInh(n,1,"soft hands"); bedStatus("adored",2); if(mv.id==="cuddle"&&__bed.fx)delete __bed.fx.wrecked; }
      else if(mv.id==="tease"||mv.id==="dance"){ if(typeof npcMeltInh==="function")npcMeltInh(n,1,"kisses"); }
      else if(mv.id==="rough"||mv.id==="spank"){ bedStatus("wrecked",2); if(typeof npcMeltInh==="function")npcMeltInh(n,2,"rough love"); }
      else if(mv.id==="slow"){ bedStatus("denied",2); }
      else if(mv.id==="beg"){ bedStatus("denied",2); if(typeof npcMeltInh==="function")npcMeltInh(n,2,"begging"); }
      else if(mv.id==="foot"||mv.id==="bondage"){ if(typeof npcMeltInh==="function")npcMeltInh(n,2,"worship"); }
      if(typeof schemePush==="function"&&__bed.rounds%3===0)schemePush(n,"romance",4,true);
      /* the rest of the bed warms too — smaller melts, small rel, shared heat */
      var __g=bedGroup();
      if(__g.length>1){
        for(var __gi=1;__gi<__g.length;__gi++){
          var __gn=null; try{ if(typeof npcById==="function")__gn=npcById(__g[__gi].nid); }catch(e2){}
          if(!__gn||!__gn.alive)continue;
          try{ if(typeof npcMeltInh==="function")npcMeltInh(__gn,1,"shared heat"); }catch(e3){}
          try{ __gn.rel=(typeof clamp100==="function"?clamp100((__gn.rel||50)+1):(__gn.rel||50)+1); if(typeof wPushRel==="function")wPushRel(__gn); }catch(e4){}
          try{ if(typeof schemePush==="function")schemePush(__gn,"romance",2,true); }catch(e5){}
        }
      }
    }catch(e){}
    bedSay("you","You: "+mv.icon+" "+mv.label+".");
    bedSay("them",bedLine(n,mv,0)+bedGroupFlavor());
    bedAdvanceStage();
    bedMaybeOffer();
    var x2=(typeof sexEnsure==="function")?sexEnsure():null;
    if(x2&&(x2.stamina||0)<=0){ bedFizzle("spent"); renderBed(); return; }
    if(__bed.heat>=100){ bedClimax(); return; }
    renderBed();
    try{ bedPaint(mv.id,__bed.stage,true); }catch(e){} // every beat paints itself — NSFW-always
  }catch(e){}
}
function bedTopActs(){
  try{
    var counts={}, i;
    for(i=0;i<__bed.moves.length;i++){ var id=__bed.moves[i]; if(id==="slow"||id==="cuddle"||id==="climax")continue; counts[id]=(counts[id]||0)+1; }
    var keys=Object.keys(counts).sort(function(a,b){return counts[b]-counts[a];});
    var map={tease:"vanilla",worship:"worship",caress:"tender",dance:"tease",tender:"tender",oral:"oral",foot:"worship",roleplay:"vanilla",beg:"tease",rough:"rough",spank:"rough",bondage:"bondage"};
    var out=[]; for(i=0;i<keys.length&&out.length<3;i++){ var a=map[keys[i]]||"vanilla"; if(out.indexOf(a)<0)out.push(a); }
    return out.length?out:["vanilla"];
  }catch(e){ return ["vanilla"]; }
}
function bedClimax(){
  try{
    if(!__bed||__bed.done)return;
    var n=bedNPC(); if(!n){ toast("They slipped away."); return; }
    var q=Math.round(__bed.heat*0.6+__bed.harm*0.4);
    try{ if(__bed.fx&&__bed.fx.adored)q+=5; if(__bed.fx&&__bed.fx.denied)q+=3; }catch(e){}
    try{ var c0=(typeof getClaim==="function")?getClaim(n.name):null; if(c0&&(c0.stage>=3||c0.accepted))q+=5; }catch(e){}
    q=Math.max(5,Math.min(110,q));
    var tier=q>=85?"transcendent":(q>=55?"sweet":"awkward");
    var acts=bedTopActs();
    var x=(typeof sexEnsure==="function")?sexEnsure():null;
    var prot=x?!!x.protection:true;
    var c=null;
    var parts=bedGroup(); if(!parts.length)parts=[{nid:n.id,name:n.name}];
    var relUp=tier==="transcendent"?12:(tier==="sweet"?8:3);
    var meltUp=tier==="transcendent"?8:(tier==="sweet"?5:2);
    for(var pi=0;pi<parts.length;pi++){
      var pn=null;
      try{ if(typeof npcById==="function")pn=npcById(parts[pi].nid); }catch(e2a){}
      if(!pn&&pi===0)pn=n;
      if(!pn||!pn.alive)continue;
      try{ if(typeof logSex==="function"){ var lc=logSex(pn.name,{acts:acts,corr:tier==="transcendent"?4:(tier==="sweet"?2:1),pregMult:prot?0:1.1,ctrl:prot?"planned":"accidental"}); if(pi===0)c=lc; } }catch(e2){}
      try{
        pn.rel=(typeof clamp100==="function"?clamp100((pn.rel||50)+relUp):(pn.rel||50)+relUp);
        if(typeof wPushRel==="function")wPushRel(pn);
        if(typeof npcMem==="function")npcMem(pn,"A "+tier+" night with you ("+(parts.length>1?"group of "+parts.length+", ":"")+acts.join("/")+", "+__bed.rounds+" rounds).");
        if(typeof npcAgentLearn==="function")npcAgentLearn(pn,tier==="awkward"?"an awkward night — still, closeness.":("a "+tier+" night together."));
        if(typeof npcMeltInh==="function")npcMeltInh(pn,meltUp,"afterglow");
        if(typeof schemePush==="function")schemePush(pn,"romance",15,true);
      }catch(e4){}
    }
    try{
      var xx=(typeof sexEnsure==="function")?sexEnsure():null;
      if(xx){
        xx.addiction=Math.min(100,(xx.addiction||0)+1);
        var here={}; for(var hi=0;hi<parts.length;hi++)here[parts[hi].name]=1;
        for(var i=0;i<xx.claims.length;i++){ var oc=xx.claims[i]; if(!here[oc.name]){ oc.jealousy=Math.min(100,(oc.jealousy||0)+(parts.length>1?4:3)); } }
        if(xx.claims.length>1||parts.length>1)xx.haremTension=Math.min(100,(xx.haremTension||0)+2);
        var cc=(typeof getClaim==="function")?getClaim(n.name):null;
        if(cc&&cc.rules&&cc.rules.exposure){ xx.scandal=Math.min(100,(xx.scandal||0)+2); S.fame=Math.min(100,(S.fame||0)+1); }
      }
    }catch(e3){}
    __bed.done=true; __bed.tier=tier; __bed.q=q;
    bedSay("them",bedLine(n,{id:"climax"},q)+bedGroupFlavor());
    var whoList=parts.map(function(p){return p.name;}).join(", ");
    var sum=tier==="transcendent"?"🌟 TRANSCENDENT ("+q+") — the kind of night songs lie about." :(tier==="sweet"?"💛 Sweet and shattering ("+q+") — held through the aftershocks.":"🌧️ Awkward but warm ("+q+") — practice makes legend.");
    bedSay("sys",sum+" Acts: "+acts.join(", ")+". "+__bed.rounds+" rounds.");
    try{
      var how=(c&&c.mode==="legal")?"📜":(tier==="transcendent"?"🌟":"🔥");
      gainLog(how,sum+" with "+whoList+".","event");
    }catch(e5){}
    renderBed();
    bedPaint("afterglow",3,true);
    bedFinaleAI(n,tier,acts);
    try{ if(typeof autosave==="function")autosave(); if(typeof render==="function")render(); }catch(e6){}
  }catch(e){}
}
function bedFinaleAI(n,tier,acts){
  try{
    if(typeof aiText!=="function")return;
    var task="Write 3-5 sentences of consensual adult afterglow prose (tasteful, explicit but artful, no fade-to-black): "+bedGroupNames().join(", ")+" and the player just shared a "+tier+" night ("+(bedGroupNames().length>1?"group of "+bedGroupNames().length+", ":"")+acts.join(", ")+", "+__bed.rounds+" rounds). Second person for the player, present tense, sensory, emotionally true to a "+tier+" night. Adults only. No preamble.";
    bedSay("sys","✍️ The night writes itself…");
    renderBed();
    Promise.resolve(aiText({instruction:(typeof aiPrompt==="function"?aiPrompt(task):task)})).then(function(res){
      try{
        if(!__bed||__bed.name!==n.name)return;
        var t=res&&res.text?String(res.text).trim():"";
        if(t){ bedSay("them",t); renderBed(); }
      }catch(e){}
    },function(){});
  }catch(e){}
}
function bedFizzle(why){
  try{
    if(!__bed||__bed.done)return;
    var n=bedNPC();
    __bed.done=true; __bed.tier="fizzle";
    if(n){
      bedSay("sys",why==="spent"?"Spent bodies, racing hearts — you collapse laughing instead of finishing. Still counts.":"The moment cools. No shame in it.");
      try{
        n.rel=(typeof clamp100==="function"?clamp100((n.rel||50)+2):(n.rel||50)+2);
        if(typeof wPushRel==="function")wPushRel(n);
        if(typeof npcMem==="function")npcMem(n,"A fizzled but fond night.");
        gainLog("🌙","A fizzled but fond night with "+n.name+". Bodies have limits; love does not care.","");
      }catch(e){}
    }
    renderBed();
    try{ if(typeof autosave==="function")autosave(); if(typeof render==="function")render(); }catch(e2){}
  }catch(e){}
}
function bedAgain(){
  try{
    if(!__bed)return;
    var x=(typeof sexEnsure==="function")?sexEnsure():null;
    if(x&&(x.stamina||0)<30){ toast("🥵 Too spent — rest first."); return; }
    __bed.done=false; __bed.heat=30; __bed.rounds=0; __bed.moves=[]; __bed.tier=null;
    __bed.fx={}; __bed.offer=null;
    bedSay("sys","Round two — the sheets barely survived round one.");
    renderBed();
  }catch(e){}
}
/* ---------- modal rendering ---------- */
function bedBarsHTML(){
  try{
    var x=(typeof sexEnsure==="function")?sexEnsure():null;
    var st=x?(x.stamina||0):50;
    function bar(label,v,cls){ return '<div class="stat"><div class="row"><span>'+label+'</span><b>'+Math.round(v)+'</b></div><div class="bar'+(cls?" "+cls:"")+'"><i style="width:'+Math.max(0,Math.min(100,Math.round(v)))+'%"></i></div></div>'; }
    return bar("🔥 Heat",__bed.heat)+bar("💞 Harmony",__bed.harm)+bar("⚡ Stamina",st);
  }catch(e){ return ""; }
}
function renderBed(){
  try{
    if(!__bed)return;
    var n=bedNPC();
    var t=$("bedTitle");
    if(t){ try{ t.innerHTML=(typeof npcFaceHTML==="function"?npcFaceHTML(__bed.name,false,false):"🔥")+" A night with "+esc(bedGroupNames().join(", "))+(BED_STAGE_NAMES[__bed.stage]?" · "+BED_STAGE_NAMES[__bed.stage]:""); }catch(e){ t.textContent="A night with "+__bed.name; } }
    var b=$("bedBars"); if(b)b.innerHTML=bedBarsHTML()+(function(){ var f=bedFxLine(); return f?'<div class="sub" style="margin-top:4px">'+esc(f)+'</div>':""; })();
    var th=$("bedThread");
    if(th){
      var h="";
      for(var i=0;i<__bed.log.length;i++){ var l=__bed.log[i];
        if(l.who==="you")h+='<div class="cbub me">'+chatMD(l.text)+'</div>';
        else if(l.who==="sys")h+='<div class="cbub sys">'+chatMD(l.text)+'</div>';
        else h+='<div class="cbub them">'+chatMD(l.text)+'</div>';
      }
      if(__bed.done)h+='<div class="chatmore"><span>'+(__bed.tier||"done")+(typeof __bed.q==="number"?" · "+__bed.q:"")+'</span><button class="mini" onclick="bedAgain()">🔁 Again</button></div>';
      th.innerHTML=h; th.scrollTop=th.scrollHeight;
    }
    var mv=$("bedMoves");
    if(mv){
      if(__bed.done){ mv.innerHTML=""; }
      else{
        var h2="";
        if(__bed.offer){
          h2+='<div class="slot" style="grid-column:1/-1"><div class="grow"><b>⚡ '+esc(__bed.offer.q)+'</b></div><div class="rowbtns">'
            +'<button class="mini" onclick="bedChoose(0)">'+esc(__bed.offer.a.label)+'</button>'
            +'<button class="mini" onclick="bedChoose(1)">'+esc(__bed.offer.b.label)+'</button>'
            +'</div></div>';
        }
        for(var j=0;j<BED_MOVES.length;j++){ var m=BED_MOVES[j];
          var g=bedGate(m,n);
          h2+='<button class="mini" '+(g?'disabled title="'+esc(g)+'"':'onclick="bedMove(\''+m.id+'\')"')+'>'+m.icon+" "+esc(m.label)+'</button>';
        }
        mv.innerHTML=h2;
      }
    }
    var gi=$("bedImg");
    if(gi){
      var gh="";
      for(var k=0;k<__bed.keys.length;k++){ var u=bedImgCache[__bed.keys[k]]; if(u)gh+='<img src="'+u+'" alt="a painted beat of the night" />'; }
      gi.innerHTML=gh||'<div class="sub">🎨 The cover paints itself — more beats on demand.</div>';
    }
    var sb=$("bedSpicyBtn"); if(sb)sb.textContent=bedSpicyOn()?"🌶 Spicy: on":"🖼️ Spicy: off";
  }catch(e){}
}
/* ---------- seeded synchronized beats ---------- */
/* Spicy art: NSFW imagery is ON by default in the night interface (the player
 * asked for it always-on); the 🌶️ button opts back to tasteful mode. */
function bedSpicyOn(){ try{ return !(S&&S.flags&&S.flags.bedTame===true); }catch(e){ return true; } }
window.bedSpicyOn=bedSpicyOn;
function bedSpicyToggle(){
  try{
    if(!S) { toast("No life yet!"); return; }
    if(!S.flags)S.flags={};
    S.flags.bedTame=bedSpicyOn()?true:false;
    try{ autosave(); }catch(e){}
    try{ var __sb=$("bedSpicyBtn"); if(__sb)__sb.textContent=bedSpicyOn()?"🌶 Spicy: on":"🖼️ Spicy: off"; }catch(e){}
    toast(bedSpicyOn()?"🌶️ Spicy art ON — beats paint hot.":"🖼️ Spicy art off — beats paint tasteful.");
    try{ renderBed(); }catch(e){}
    try{ bedPaintCurrent(); }catch(e2){}
  }catch(e){}
}
window.bedSpicyToggle=bedSpicyToggle;
function bedPrompt(n,actLabel,stage){
  try{
    var spicy=bedSpicyOn();
    var tame=", romantic, tasteful implied sensuality, no nudity, no explicit content";
    var hot=", romantic, tasteful erotic sensuality, artistic nudity, consensual adults";
    var tone=spicy?hot:tame;
    var g=bedGroup();
    if(g.length>1){
      var scene={
        "-1":"first glance across a candlelit room, longing, tension, several lovers",
        0:"passionate kisses in candlelight, tangled group embrace, romantic",
        1:"tender group embrace on soft sheets, elegant evening wear coming undone, tasteful",
        2:"fiery passionate tangle of lovers, dramatic chiaroscuro light, sheets, tasteful",
        3:"afterglow, tangled sheets, several lovers asleep, morning light, peaceful, tasteful"
      }[String(stage)]||"romantic tangle of adult lovers, candlelight, tasteful";
      if(spicy)scene=scene.replace(/tasteful/g,"erotic");
      return "Ultra-photorealistic cinematic film still, real human photography, natural skin texture. A group of "+g.length+" adult lovers together, same people in every beat, same faces. "+scene+". Adult consensual"+tone+". Beat: "+actLabel+".";
    }
    var subj=(typeof npcSubj==="function")?npcSubj(n):"a woman";
    var age=(n&&(n.age||25))||25;
    var look=(typeof npcLookBits==="function")?npcLookBits(n):"";
    var stages={
      "-1":"first glance across a candlelit room, longing, tension",
      0:"passionate kiss in candlelight, close, romantic",
      1:"tender embrace, elegant evening wear coming undone, soft sheets, tasteful",
      2:"fiery passionate embrace, dramatic chiaroscuro light, tangled sheets, tasteful",
      3:"afterglow, tangled sheets, morning light through curtains, peaceful, tasteful"
    };
    var scene=stages[String(stage)]||stages[1];
    if(spicy)scene=scene.replace(/tasteful/g,"erotic");
    var who="Sole subjects: "+subj+" aged "+age+look+" and their lover, same two people in every beat, same faces and clothes as always. ";
    return "Ultra-photorealistic cinematic film still, real human photography, natural skin texture. "+who+scene+". Adult consensual couple"+tone+". Beat: "+actLabel+".";
  }catch(e){ return "cinematic romantic couple, candlelight, tasteful"; }
}
function bedPaint(actId,stage,auto){
  try{
    if(!__bed)return;
    if(typeof artEnabled==="function"&&!artEnabled()){ if(!auto)toast("🎨 AI art is OFF — tap 🎨 Art to paint."); return; }
    var n=bedNPC(); if(!n)return null;
    var key="b"+bedActIndex(actId)+"_"+stage;
    if(bedImgCache[key]){ renderBed(); return null; }
    var label=actId==="cover"?"🖼️ The night begins":(actId==="afterglow"?"🌅 Afterglow":"🎨 "+actId+", "+BED_STAGE_NAMES[Math.max(0,stage)]);
    bedImgCache[key+"::pending"]=true;
    if(__bed.keys.indexOf(key)<0)__bed.keys.push(key);
    bedSay("sys",label+" — painting…");
    renderBed();
    var seed=bedGroup().length>1?bedGroupSeed(actId,stage):bedSeed(n,actId,stage);
    var prompt=bedPrompt(n,actId,stage);
    var neg=bedSpicyOn()?"text, watermark, logo, cartoon, illustration, CGI, deformed, blurry, close-up face only"
      :"text, watermark, logo, cartoon, illustration, CGI, deformed, blurry, explicit, nudity, genitalia, close-up face only";
    Promise.resolve(requestImage({prompt:prompt,negativePrompt:neg,resolution:"512x768",guidanceScale:8,seed:seed})).then(function(r){
      try{
        delete bedImgCache[key+"::pending"];
        if(!r||!r.dataUrl){ bedSay("sys","The paint fizzled — tap 🎨 Paint this moment to retry."); if(__bed)renderBed(); return; }
        bedImgCache[key]=r.dataUrl;
        if(__bed)renderBed();
        try{ if(typeof render==="function")render(); }catch(e){}
      }catch(e2){}
    },function(){
      try{ delete bedImgCache[key+"::pending"]; if(__bed)renderBed(); }catch(e){}
    });
    return null;
  }catch(e){ return null; }
}
function bedPaintCurrent(){
  try{
    if(!__bed)return;
    var last="cover", st=__bed.stage;
    for(var i=__bed.moves.length-1;i>=0;i--){ if(__bed.moves[i]!=="slow"&&__bed.moves[i]!=="climax"){ last=__bed.moves[i]; break; } }
    bedPaint(last,st,false);
  }catch(e){}
}
window.openEncounter=openEncounter;
window.openGroupNight=openGroupNight;
window.bedMove=bedMove;
window.bedChoose=bedChoose;
window.bedAgain=bedAgain;
window.bedPaintCurrent=bedPaintCurrent;
LL.files.push("intimacy");

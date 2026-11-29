/* LIFE & LEGACY — engine/drives.js
 * NPC autonomy layer: drives + yearly ticks + gossip diffusion.
 * Every living soul gets five lazy drives (ambition/greed/malice/sociability/
 * loyalty, 0..100, seeded once from role + inner self, then persisted on the
 * NPC record). Once a year each soul acts on them (affairs, grifts, rival
 * moves, kindness, promotions) and secrets diffuse holder-to-holder until
 * they surface as discovery news. Notable outputs are capped at 2/year like
 * every other NPC system; silent years diffuse without logging.
 * SAVE-safe: all fields lazy (old saves grow them on first tick). Pure view
 * callers (dossier bars, chat lines) read drives via npcDriveEnsure only.
 * Load order: after world.js (wNote/wNews/wPushRel/npcMem), before render.js.
 * Shared scope: classic scripts, globals (S, LL).
 */
"use strict";
window.LL=(window.LL||{v:1,files:[]});
function npcDriveEnsure(n){
  try{
    if(!n||typeof n!=="object")return null;
    if(!n.drives||typeof n.drives!=="object"){
      var amb=30+Math.floor(rnd()*50), gre=20+Math.floor(rnd()*50),
          mal=10+Math.floor(rnd()*40), soc=30+Math.floor(rnd()*50), loy=40+Math.floor(rnd()*40);
      try{
        var s=(typeof npcSelfEnsure==="function")?npcSelfEnsure(n):null;
        if(s){
          if(s.lib>65)soc=Math.min(100,soc+15);
          if(s.wants&&s.wants.length>2)amb=Math.min(100,amb+8);
        }
      }catch(e){}
      if(n.role==="rival"){ mal=Math.min(100,mal+30); loy=Math.max(0,loy-20); }
      if(n.role==="friend"||n.role==="partner"){ loy=Math.min(100,loy+15); mal=Math.max(0,mal-10); }
      if(n.role==="neighbor"){ soc=Math.min(100,soc+10); }
      n.drives={amb:amb,gre:gre,mal:mal,soc:soc,loy:loy};
    }
    return n.drives;
  }catch(e){ return null; }
}
function driveNoted(){
  try{
    if(!S.perYear)S.perYear={};
    if((S.perYear.driveNotes||0)>=2)return true;
    S.perYear.driveNotes=(S.perYear.driveNotes||0)+1;
    return false;
  }catch(e){ return true; }
}
/* One soul, one year. Mirrors wTickNPCs odds discipline: each arc ≤5%/yr. */
function npcDriveTick(n,silent){
  try{
    if(!n||!n.alive||!S||!S.alive)return;
    var d=npcDriveEnsure(n); if(!d)return;
    var r=rnd();
    /* affair: sociable + loose, adults only — seeds a rumor, not a scene */
    if(n.age>=18&&n.age<=60&&d.soc>55&&d.loy<45&&r<0.03){
      var pool=[]; try{ pool=S.world.npcs.filter(function(x){ return x.alive&&x!==n&&x.age>=18; }); }catch(e){}
      if(pool.length){
        var o=pool[Math.floor(rnd()*pool.length)];
        n.note="Seeing "+o.name+" on the side.";
        try{ if(typeof npcMem==="function")npcMem(n,"Started seeing "+o.name+" behind backs."); }catch(e){}
        npcRumor(n.name+" is cheating with "+o.name+".",60,n.name);
        try{ if(typeof hookAdd==="function")hookAdd(n.name,n.name+" is cheating with "+o.name+"."); }catch(e){}
        if(!silent&&!driveNoted())wNews(S.age,"💔",n.name+" is giving off guilty, lipstick-collar energy.");
        return;
      }
    }
    /* grift: greedy souls skim — money now, rumor forever */
    if(d.gre>60&&r<0.055){
      var take=200+Math.floor(rnd()*1800);
      n.money=(n.money||0)+take;
      npcRumor(n.name+" skimmed "+fmt$(take)+".",55,n.name);
      try{ if(typeof hookAdd==="function")hookAdd(n.name,n.name+" skimmed "+fmt$(take)+"."); }catch(e){}
      try{ if(typeof npcMem==="function")npcMem(n,"Skimmed "+fmt$(take)+" and told no one."); }catch(e){}
      if(!silent&&!driveNoted())wNews(S.age,"🤑",n.name+" suddenly has nicer things than their pay explains.");
      return;
    }
    /* rivalry: malicious souls move against you directly */
    if(d.mal>60&&r<0.085){
      n.rel=clamp100((n.rel||50)-8);
      try{ if(typeof wPushRel==="function")wPushRel(n); }catch(e){}
      try{ if(typeof npcMem==="function")npcMem(n,"Decided you are in the way."); }catch(e){}
      if(n.rel<12&&n.role!=="rival"){ n.role="rival"; if(!silent)wNote(S.age,"👁️",n.name+" now moves against you openly. Old kindnesses are spent.","bad",true,silent); }
      else if(!silent&&!driveNoted())wNews(S.age,"🗯️",n.name+" is telling stories about you. Mud sticks.");
      return;
    }
    /* kindness: loyal souls show up (small; the agent trust-gifts stay the big ones) */
    if(d.loy>65&&r<0.115){
      if(n.money>300){ var g=Math.min(150,Math.round(n.money*0.05)); n.money-=g; S.money+=g; try{ S.totalEarned+=g; }catch(e){} }
      gainStat("happiness",2);
      try{ if(typeof npcAgentLearn==="function")npcAgentLearn(n,"showed up for you, quietly."); }catch(e){}
      if(!silent&&!driveNoted())wNews(S.age,"💛",n.name+" checks in — exactly when you needed it.");
      return;
    }
    /* ambition: hungry employed souls climb (the unemployed find work in wTickNPCs) */
    if(d.amb>65&&n.jobId&&n.jobId!=="unemployed"&&n.age>=18&&n.age<=60&&r<0.16){
      var bump=Math.round(300+rnd()*1200);
      n.money=(n.money||0)+bump;
      n.note="Climbing at work.";
      if(!silent&&!driveNoted())wNews(S.age,"📈",n.name+" got a raise — ambition pays.");
      return;
    }
  }catch(e){}
}
/* ---- gossip diffusion: secrets travel holder -> holder until discovery ---- */
function npcRumor(text,heat,holder){
  try{
    if(!S||!S.world)return;
    if(!(S.world.rumors instanceof Array))S.world.rumors=[];
    S.world.rumors.push({t:String(text).slice(0,140),heat:Math.max(20,Math.min(100,heat||50)),holders:[String(holder||"")],age:S.age});
    if(S.world.rumors.length>12)S.world.rumors=S.world.rumors.slice(-12);
  }catch(e){}
}
function rumorFind(name){
  try{
    for(var i=0;i<S.world.npcs.length;i++) if(S.world.npcs[i].name===name&&S.world.npcs[i].alive)return S.world.npcs[i];
  }catch(e){}
  return null;
}
function npcGossipTick(silent){
  try{
    if(!S||!S.world||!(S.world.rumors instanceof Array)||!S.world.rumors.length)return;
    for(var ri=S.world.rumors.length-1;ri>=0;ri--){
      var ru=S.world.rumors[ri];
      ru.heat-=8+Math.floor(rnd()*8);
      if(ru.heat<=0){ S.world.rumors.splice(ri,1); continue; }
      /* each holder tells one bonded soul */
      var hs=ru.holders.slice();
      for(var hi=0;hi<hs.length;hi++){
        var teller=rumorFind(hs[hi]);
        if(!teller)continue;
        var d=null; try{ d=npcDriveEnsure(teller); }catch(e){}
        var mal=d?d.mal:30;
        if(rnd()<0.25+mal/200){
          var cand=[]; try{ cand=S.world.npcs.filter(function(x){ return x.alive&&x.name!==teller.name&&ru.holders.indexOf(x.name)<0; }); }catch(e){}
          if(cand.length){
            var nt=cand[Math.floor(rnd()*cand.length)];
            ru.holders.push(nt.name);
            try{ if(typeof npcMem==="function")npcMem(nt,"Heard: "+ru.t); }catch(e){}
          }
        }
      }
      /* discovery: a soul close to you knows and talks */
      if(!silent&&ru.holders.length>=3){
        var close=null;
        for(var ci=0;ci<ru.holders.length;ci++){ var h=rumorFind(ru.holders[ci]); if(h&&(h.rel||0)>=60){ close=h; break; } }
        if(close&&rnd()<0.35){
          wNote(S.age,"👂",close.name+" lets it slip: "+ru.t+" (Mud sticks: −5 prestige.)","bad",false,silent);
          S.prestige=Math.max(0,(S.prestige||0)-5);
          try{ if(typeof hookAdd==="function")hookAdd(ru.holders[0]||"Someone",ru.t); }catch(e){}
          S.world.rumors.splice(ri,1);
        }
      }
    }
  }catch(e){}
}
LL.files.push("drives");

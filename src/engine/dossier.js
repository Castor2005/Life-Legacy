/* LIFE & LEGACY — engine/dossier.js
 * v0.1.10 NPC DOSSIER (slice 2: person views).
 * One full-screen PERSON view per living soul: portrait, tags, stat bars,
 * personality pills, scheme/claim state, memories, and every action in one
 * place. Pure view + thin action dispatch (all mutations reuse
 * the existing world/chat/ownership verbs) — SAVE shape untouched.
 * Load order = index.html order (after render, before intimacy).
 * Shared scope: classic scripts, globals (S, LL, GDATA). See src/content/index.json.
 */
"use strict";
window.LL=(window.LL||{v:1,files:[]});
/* ---- dossier state (session-only: who + which tab) ---- */
var dossierNpcId=null, dossierTab="overview";
/* world people view state (session-only): cards vs list, filter, sort */
var wCardView=true, wFilter="all", wSort="role";

function dossierFind(idOrName){
  if(idOrName===null||idOrName===undefined)return null;
  try{
    if(typeof npcById==="function"){ var byId=npcById(idOrName); if(byId)return byId; }
    if(typeof wFindNPC==="function"){ var byName=wFindNPC(idOrName); if(byName)return byName; }
  }catch(e){}
  return null;
}
function dossierSpark(n){
  /* 0-100 pull between you: claim ownership, else rel bent by mutual heat */
  try{
    var cc=(typeof getClaim==="function")?getClaim(n.name):null;
    if(cc&&typeof cc.own==="number")return Math.max(0,Math.min(100,Math.round(cc.own)));
    var lib=50; try{ var s=(typeof npcSelfEnsure==="function")?npcSelfEnsure(n):null; if(s&&typeof s.lib==="number")lib=s.lib; }catch(e){}
    var heat=1; try{ heat=(typeof npcAttractedToPlayer==="function")?npcAttractedToPlayer(n):1; }catch(e){}
    return Math.max(0,Math.min(100,Math.round((n.rel||50)*0.55+(lib/100)*30+(heat>=1?15:0))));
  }catch(e){ return Math.round(n.rel||50); }
}
function dossierTrust(n){
  try{ return (typeof npcTrustScore==="function")?npcTrustScore(n):Math.round(n.rel||50); }
  catch(e){ return Math.round(n.rel||50); }
}
function dossierBars(n){
  var bars=[];
  try{ bars.push(statBar("🤝 Friendship",Math.round(n.rel||0),"")); }catch(e){}
  try{ bars.push(statBar("🛡️ Trust",dossierTrust(n),"")); }catch(e){}
  try{ var _fr2=(typeof npcFearEnsure==="function")?npcFearEnsure(n):0; if(_fr2>=10)bars.push(statBar("😨 Fear",Math.round(_fr2),"stress")); }catch(e){}
  try{ bars.push(statBar("🔥 Spark",dossierSpark(n),"fame")); }catch(e){}
  try{
    if(n.scheme&&n.scheme.kind&&n.scheme.prog>0&&n.scheme.prog<100)
      bars.push(statBar("📈 "+n.scheme.kind+" scheme",Math.round(n.scheme.prog),"prestige"));
  }catch(e){}
  try{
    var cc=(typeof getClaim==="function")?getClaim(n.name):null;
    if(cc&&cc.stage>=1){
      bars.push(statBar("⛓️ Obedience",Math.round(cc.obedience||0),""));
      bars.push(statBar("🕸️ Ownership",Math.round(cc.own||0),"stress"));
    }
  }catch(e){}
  return bars.join("");
}
function dossierTags(n){
  var t=[];
  try{
    t.push((WORLD_ROLE_ICON[n.role]||"👤")+" "+esc(n.role||"soul"));
    t.push("🎂 "+n.age);
    t.push(n.sex==="female"?"♀ female":(n.sex==="male"?"♂ male":"⚧ "+esc(n.sex||"soul")));
    t.push("💼 "+esc((typeof jobNameById==="function"?jobNameById(n.jobId):n.jobId)||"between jobs"));
    if(typeof npcSelfEnsure==="function"){
      var s=npcSelfEnsure(n);
      if(s){
        if(s.ori&&s.ori!=="straight")t.push("💜 "+esc(s.ori));
        t.push("🔥 libido "+Math.round(s.lib||0));
        if(typeof npcInhStage==="function")t.push(npcInhStage(n));
        if(s.wants&&s.wants.length)t.push("💭 "+esc(s.wants.join(" · ")));
      }
    }
    var hx=(typeof npcAttractedToPlayer==="function")?npcAttractedToPlayer(n):1;
    t.push(hx>=1?"💘 into you":(hx>=0.5?"🌗 maybe into you":"🧊 not into you"));
  }catch(e){}
  return t;
}
function dossierGoalLine(n){
  try{
    if(n.agent&&n.agent.goal&&n.agent.goal.detail)return "🎯 They want: "+n.agent.goal.detail;
    if(n.agent&&n.agent.goal)return "🎯 Driving them: "+n.agent.goal.kind;
  }catch(e){}
  return "";
}
function dossierPersona(n){
  try{ if(typeof npcPersonaLine==="function")return npcPersonaLine(n)||""; }catch(e){}
  return "";
}
function dossierClaimLine(n){
  try{
    if(typeof getClaim!=="function")return "";
    var cc=getClaim(n.name); if(!cc||!cc.stage)return "";
    var st=["","interested","claimed","collared","owned","devoted"][Math.min(5,cc.stage)]||"claimed";
    return "⛓️ "+st+(cc.mode?" · "+cc.mode:"")+(cc.rank===0?" · 👑 alpha":"");
  }catch(e){ return ""; }
}
function openDossier(idOrName){
  if(!S||!S.alive){ toast("No life yet!"); return; }
  var n=dossierFind(idOrName);
  if(!n||!n.alive){ toast("They're gone. 🕊️"); return; }
  dossierNpcId=n.id; dossierTab="overview";
  dossierRender();
  openModal("dossierModal");
  try{ if(typeof artEnabled==="function"&&artEnabled()&&typeof npcPhoto==="function"&&!npcPhoto(n.name))paintNpc(n.name); }catch(e){}
}
window.openDossier=openDossier;
function dossierPhotoName(){ try{ var n=dossierFind(dossierNpcId); return n?n.name:null; }catch(e){ return null; } }
function dossierPhotoAI(){ var nm=dossierPhotoName(); if(nm&&typeof paintNpc==="function")paintNpc(nm); }
window.dossierPhotoAI=dossierPhotoAI;
function dossierPhotoFiles(input){ var nm=dossierPhotoName(); if(nm&&typeof npcPhotoFile==="function")npcPhotoFile(input,nm); else if(input)input.value=""; }
window.dossierPhotoFiles=dossierPhotoFiles;
function dossierPhotoURLToggle(){ var r=$("dossierPhotoURLRow"); if(!r)return; var show=r.classList.contains("hidden"); r.classList.toggle("hidden"); r.style.display=show?"flex":""; if(show){ var i=$("dossierPhotoURL"); if(i)i.focus(); } }
window.dossierPhotoURLToggle=dossierPhotoURLToggle;
function dossierPhotoURLGo(){ var nm=dossierPhotoName(); var i=$("dossierPhotoURL"); if(nm&&i&&typeof npcPhotoURL==="function")npcPhotoURL(nm,i.value); }
window.dossierPhotoURLGo=dossierPhotoURLGo;
function dossierPhotoClear(){ var nm=dossierPhotoName(); if(nm&&typeof npcPhotoClear==="function")npcPhotoClear(nm); }
window.dossierPhotoClear=dossierPhotoClear;
function dossierTabSet(t){ dossierTab=t; dossierRender(); }
window.dossierTabSet=dossierTabSet;
function dossierRender(){
  var n=dossierFind(dossierNpcId), body=$("dossierBody"), title=$("dossierTitle");
  if(!n||!n.alive){ if(body)body.innerHTML='<div class="slot"><div class="grow"><b>They\'re gone. 🕊️</b><small>The dossier closes itself.</small></div></div>'; return; }
  try{ if(typeof npcAgentEnsure==="function")npcAgentEnsure(n); }catch(e){}
  if(title)title.textContent=n.name;
  var face=""; try{ face=npcFaceHTML(n.name,true,true); }catch(e){}
  var h='<div class="dossier-head"><div class="dossier-face">'+face+'</div>'
    +'<div class="dossier-id"><h2>'+esc(n.name)+'</h2>'
    +'<div class="prow" style="display:flex;gap:6px;flex-wrap:wrap;margin:4px 0">'
    +'<button class="mini" onclick="dossierPhotoAI()" title="Paint their portrait with AI">📸 AI</button>'
    +'<label class="mini" style="cursor:pointer" title="Upload jpg/png/webp/gif from your device">⬆️ Upload<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" hidden onchange="dossierPhotoFiles(this)" /></label>'
    +'<button class="mini" onclick="dossierPhotoURLToggle()" title="Use a direct image link">🔗 URL</button>'
    +'<button class="mini" onclick="dossierPhotoClear()" title="Remove custom portrait">✖️</button>'
    +'</div>'
    +'<div class="prow hidden" id="dossierPhotoURLRow" style="gap:6px;margin:4px 0">'
    +'<input class="tin" id="dossierPhotoURL" placeholder="https://… direct image link" maxlength="2000" style="flex:1;min-width:140px" />'
    +'<button class="mini" onclick="dossierPhotoURLGo()">Set</button>'
    +'</div>'
    +'<div class="pills">'+dossierTags(n).map(function(t){return '<span class="pill">'+t+'</span>';}).join("")+'</div>'
    +(function(){ var g=dossierGoalLine(n); return g?'<div class="dgoal">'+esc(g)+'</div>':""; })()
    +(function(){ var c=dossierClaimLine(n); return c?'<div class="dgoal">'+esc(c)+'</div>':""; })()
    +'</div></div>';
  h+='<div class="dtabs">'
    +[["overview","📋 Overview"],["heart","💜 Heart"],["memories","🧠 Memories"],["schemes","📈 Schemes"]].map(function(t){
      return '<button class="mini'+(dossierTab===t[0]?" on":"")+'" onclick="dossierTabSet(\''+t[0]+'\')">'+t[1]+'</button>';
    }).join("")+'</div>';
  h+='<div class="dbars">'+dossierBars(n)+'</div>';
  if(dossierTab==="overview"){
    var per=dossierPersona(n);
    h+='<div class="slot"><div class="grow"><b>📋 Who they are</b><small>'
      +chatMD(per||((n.traits||[]).join(", ")||"ordinary soul")+(n.note?". Lately: "+n.note:""))+'</small></div></div>';
    h+='<div class="slot"><div class="grow"><b>🧬 Blood & work</b><small>'
      +esc("age "+n.age+" · "+(n.sex||"?")+" · "+((typeof jobNameById==="function"?jobNameById(n.jobId):"")||"between jobs"))
      +(n.money?esc(" · carries "+fmt$(n.money)):"")+'</small></div></div>';
    h+=dossierActions(n,false);
  }else if(dossierTab==="heart"){
    var at=""; try{ at=(typeof npcAttractedToPlayer==="function")?npcAttractedToPlayer(n):1; }catch(e){ at=1; }
    h+='<div class="slot"><div class="grow"><b>💜 What moves them</b><small>'
      +esc("Attraction to you: "+(at>=1?"mutual heat":(at>=0.5?"could kindle":"not their direction")))
      +'</small></div></div>';
    h+=dossierActions(n,true);
  }else if(dossierTab==="memories"){
    var mem=""; try{ mem=(typeof npcChat==="function"?npcChat(n):n).mem||""; }catch(e){ mem=n.mem||""; }
    h+='<div class="slot"><div class="grow"><b>🧠 What they remember of you</b><small>'+chatMD(mem||"Nothing yet — you are still a stranger.")+'</small></div></div>';
    var log=[]; try{ log=(n.memLog||[]).slice(-8).reverse(); }catch(e){}
    h+='<div class="slot"><div class="grow"><b>📜 Moments ('+log.length+')</b><small>'
      +(log.length?chatMD(log.join("\n")):"No moments yet. Make some — gifts, talks, trouble.")+'</small></div></div>';
    h+='<div class="slot"><div class="grow"><b>💬 Words exchanged</b><small>'
      +esc(String(((n.chat||[]).length||0))+" chat turns kept")+'</small></div></div>';
    h+='<div class="rowbtns"><button class="mini" onclick="dossierEditMem()">✏️ Edit memory</button></div>';
  }else{
    var sc=null; try{ sc=(typeof npcSchemeEnsure==="function")?npcSchemeEnsure(n):n.scheme; }catch(e){}
    if(sc&&sc.kind&&sc.prog>0)
      h+='<div class="slot"><div class="grow"><b>📈 Active scheme: '+esc(sc.kind)+'</b><small>'+Math.round(sc.prog)+'% — push it below.</small><div class="relbar"><i style="width:'+Math.round(sc.prog)+'%"></i></div></div></div>';
    else h+='<div class="slot"><div class="grow"><b>📈 No scheme running</b><small>Start a long game below — befriend them into devotion, romance them into surrender, or ruin them slowly.</small></div></div>';
    h+='<div class="rowbtns">'
      +'<button class="mini" onclick="dossierAct(\'scheme-befriend\')">🤝 Push befriend scheme</button>'
      +'<button class="mini" onclick="dossierAct(\'scheme-romance\')">🔥 Push romance scheme</button>'
      +'<button class="mini" onclick="dossierAct(\'scheme-ruin\')">🗡️ Push ruin scheme</button>'
      +'</div>';
  }
  body.innerHTML=h;
}
function dossierActions(n,heart){
  var h='<div class="rowbtns">';
  h+='<button class="mini" onclick="dossierAct(\'chat\')">💬 Chat</button>';
  h+='<button class="mini" onclick="dossierAct(\'news\')" title="Hear what they have been up to">💬 News</button>';
  h+='<button class="mini" onclick="dossierAct(\'gift\')">🎁 Gift $100</button>';
  h+='<button class="mini" onclick="dossierAct(\'insult\')">😈 Insult</button>';
  if((n.rel||0)>=60)h+='<button class="mini" onclick="dossierAct(\'loan\')">💵 Loan</button>';
  if(S&&S.age>=16)h+='<button class="mini" onclick="dossierAct(\'scheme-befriend\')">🤝 Befriend</button>';
  if(S&&S.age>=16)h+='<button class="mini" onclick="dossierAct(\'scheme-romance\')">🔥 Seduce</button>';
  if(S&&S.age>=16)h+='<button class="mini" onclick="dossierAct(\'scheme-ruin\')">🗡️ Ruin</button>';
  if(S&&S.age>=18)h+='<button class="mini" onclick="dossierAct(\'night\')">🔥 Night</button>';
  if(S&&S.age>=18)h+='<button class="mini" onclick="dossierAct(\'group\')" title="Bring them plus your other lovers">🌹 Group night</button>';
  if(heart)h+='<button class="mini" onclick="dossierAct(\'paint\')">📸 Paint</button>';
  h+='</div>';
  return h;
}
function dossierAct(kind){
  var n=dossierFind(dossierNpcId);
  if(!n||!n.alive){ toast("They're gone. 🕊️"); return; }
  try{
    if(kind==="chat"){ closeModal("dossierModal"); openChat(n.id); return; }
    if(kind==="night"){ if(typeof openEncounter==="function"){ closeModal("dossierModal"); openEncounter(n.id); } return; }
    if(kind==="group"){ if(typeof openGroupNight==="function"){ openGroupNight(n.name); } return; }
    if(kind==="news"){ if(typeof wCatchUp==="function")wCatchUp(n.id,null); dossierRender(); return; }
    if(kind==="paint"){ if(typeof paintNpc==="function")paintNpc(n.name); return; }
    if(kind==="gift"||kind==="insult"||kind==="loan"){
      if(typeof wGift==="function"&&kind==="gift")wGift(n.id);
      if(typeof wInsult==="function"&&kind==="insult")wInsult(n.id);
      if(typeof wLoan==="function"&&kind==="loan")wLoan(n.id);
      dossierRender(); return;
    }
    if(kind==="scheme-befriend"||kind==="scheme-romance"||kind==="scheme-ruin"){
      dossierScheme(n,kind==="scheme-romance"?"romance":(kind==="scheme-ruin"?"ruin":"befriend"));
      dossierRender(); return;
    }
  }catch(e){ toast("That didn't land. Try again."); }
}
window.dossierAct=dossierAct;
function dossierEditMem(){ var n=dossierFind(dossierNpcId); if(!n||!n.alive)return; closeModal("dossierModal"); openChat(n.id); setTimeout(function(){ try{ var d=$("chatSetDetails"); if(d)d.open=true; var m=$("chatMem"); if(m)m.focus(); }catch(e){} },200); }
window.dossierEditMem=dossierEditMem;
/* Targeted long-game on THIS soul (same math as the tab verbs, but aimed —
 * the tab verbs pick their own mark). Old saves safe: scheme object is lazy. */
function dossierScheme(n,kind){
  if(!S||!S.alive||!n||!n.alive)return;
  if(S.age<16){ toast("🔥 Come back at 16."); return; }
  try{
    var soc=(S.stats&&S.stats.social)||0;
    /* ruin is a different animal: no befriending, no melting — just dirt, whispers, collapse */
    if(kind==="ruin"){
      var rpw=8+(soc>55?8:0)+(((S.stats&&S.stats.smarts)||0)>60?6:0);
      try{ if(hasTrait("deceitful"))rpw+=8; }catch(e0){}
      var rres=(typeof schemePush==="function")?schemePush(n,"ruin",rpw):0;
      try{ if(typeof npcMem==="function")npcMem(n,"You started digging into their life."); }catch(e0b){}
      if(rres==="complete"){
        n.money=Math.round((n.money||0)*0.5); n.jobId="unemployed"; n.rel=0; n.role="rival"; n.note="Destroyed by your long game — has nothing left.";
        try{ n.fear=clamp100(((typeof npcFearEnsure==="function")?npcFearEnsure(n):(n.fear||0))+20); }catch(e0b2){}
        try{ if(typeof wPushRel==="function")wPushRel(n); }catch(e0c){}
        try{ if(typeof npcAgentLearn==="function")npcAgentLearn(n,"You ruined them completely. They fled with nothing."); }catch(e0d){}
        try{ if(typeof hookAdd==="function")hookAdd(n.name,"Ruined by your long game — the dirt you dug up."); }catch(e0e){}
        S.prestige=(S.prestige||0)+10; S.stats.karma=clamp100(S.stats.karma-10);
        pushLog(S.age,"🗡️","Ruin scheme COMPLETE: "+n.name+" loses work, savings, standing. Whispers did what knives couldn't. (+10 prestige, −10 karma)","event");
      }else if(rres==="risk"){
        S.stats.karma=clamp100(S.stats.karma-4); n.rel=clamp100((n.rel||50)-6);
        try{ n.fear=clamp100(((typeof npcFearEnsure==="function")?npcFearEnsure(n):(n.fear||0))+10); }catch(e0b3){}
        try{ if(typeof wPushRel==="function")wPushRel(n); }catch(e0f){}
        pushLog(S.age,"🎭",n.name+" smells the smear campaign (ruin "+Math.round((n.scheme&&n.scheme.prog)||0)+"%). They hate you for it — and they're watching.","bad");
      }else{
        pushLog(S.age,"🗡️","Ruin scheme vs "+n.name+": "+Math.round((n.scheme&&n.scheme.prog)||0)+"% — ledgers copied, friends turned, stories planted. Patience.","event");
      }
      try{ autosave(); }catch(e0g){}
      try{ if(typeof render==="function")render(); }catch(e0h){}
      return;
    }
    var pw=(kind==="befriend")?(8+(soc>55?10:0)):14;
    try{ if(hasTrait("gregarious")&&kind==="befriend")pw+=8; }catch(e){}
    try{ if(hasTrait("charming")||hasTrait("beautiful"))pw+=4; }catch(e){}
    var heat=1; try{ heat=(typeof npcAttractedToPlayer==="function")?npcAttractedToPlayer(n):1; }catch(e){}
    if(kind==="romance")pw=Math.round(pw*heat);
    var res=(typeof schemePush==="function")?schemePush(n,kind,pw):0;
    n.rel=clamp100((n.rel||50)+Math.round(pw*0.4));
    try{ if(typeof wPushRel==="function")wPushRel(n); }catch(e){}
    try{ if(typeof npcMem==="function")npcMem(n,"You played the long "+kind+" game with them."); }catch(e){}
    try{ if(typeof npcMeltInh==="function")npcMeltInh(n,kind==="romance"?6:4,"your long game"); }catch(e2){}
    if(res==="complete"){
      n.rel=clamp100((n.rel||50)+(kind==="romance"?12:10));
      try{ if(typeof wPushRel==="function")wPushRel(n); }catch(e){}
      try{ if(typeof npcAgentLearn==="function")npcAgentLearn(n,kind==="romance"?"fell for your long romantic game.":"became a trusted friend through your long game."); }catch(e3){}
      if(kind==="befriend"){ S.prestige=(S.prestige||0)+8; }
      pushLog(S.age,kind==="romance"?"💘":"🤝",(kind==="romance"?"Romance":"Befriend")+" scheme COMPLETE: "+n.name+(kind==="romance"?" is utterly yours.":" is a trusted friend who owes you favors."),"event");
    }else if(res==="risk"){
      S.stats.karma=clamp100(S.stats.karma-2);
      pushLog(S.age,"🎭",n.name+" senses strings behind your smiles ("+kind+" "+Math.round((n.scheme&&n.scheme.prog)||0)+"%). Play it cool.","bad");
    }else{
      pushLog(S.age,kind==="romance"?"🔥":"🤝",(kind==="romance"?"Romance":"Befriend")+" scheme vs "+n.name+": "+Math.round((n.scheme&&n.scheme.prog)||0)+"% — patience, gifts, remembered birthdays.","event");
    }
    try{ autosave(); }catch(e){}
    try{ if(typeof render==="function")render(); }catch(e){}
  }catch(e){}
}
/* ---- world people filters for the card grid ---- */
function wCardMatch(n){
  try{
    if(wFilter==="close")return (n.rel||0)>=60;
    if(wFilter==="friends")return n.role==="friend";
    if(wFilter==="family")return n.role==="parent"||n.role==="child"||n.role==="sibling"||n.role==="grandparent"||n.role==="partner";
    if(wFilter==="work")return n.role==="colleague"||n.role==="mentor";
    if(wFilter==="neighbors")return n.role==="neighbor";
    if(wFilter==="rivals")return n.role==="rival";
  }catch(e){}
  return true;
}
function wSetCards(v){ wCardView=!!v; try{ if(typeof render==="function")render(); }catch(e){} }
window.wSetCards=wSetCards;
function wSetFilter(f){ wFilter=f; try{ if(typeof render==="function")render(); }catch(e){} }
window.wSetFilter=wSetFilter;
function wSetSort(s){ wSort=s; try{ if(typeof render==="function")render(); }catch(e){} }
window.wSetSort=wSetSort;
function wSortNPCs(list){
  var rank={partner:0,child:1,friend:2,rival:3,colleague:4,neighbor:5,mentor:6,parent:7,fan:8,ex:9};
  return list.slice().sort(function(a,b){
    if(wSort==="bond")return (b.rel||0)-(a.rel||0);
    if(wSort==="age")return (b.age||0)-(a.age||0);
    return (rank[a.role]===undefined?9:rank[a.role])-(rank[b.role]===undefined?9:rank[b.role]);
  });
}
LL.files.push("dossier"); /* end-of-file registration: counts as loaded only after this file fully ran */

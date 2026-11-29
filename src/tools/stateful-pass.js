/* LIFE & LEGACY — src/tools/stateful-pass.js
 * Stateful conversion + ruthless audit for the 8,500+ event corpus.
 *
 * WHY: most back-catalog events are stateless one-shots (pure stat/money,
 * repeatable forever, no memory). This pass (1) audits everything, (2)
 * enriches mechanically and schema-safely: once-per-life flags for
 * permanent-consequence events, debt-spiral flags via runtime branches.
 * New chain banks (14/15) key follow-ups on those flags.
 *
 * HOW TO RUN (worker with workspace fs):
 *   const code = await fs.readTextFile('src/tools/stateful-pass.js');
 *   const sp = new Function('fs', code + '\nreturn statefulPass;')(fs);
 *   const rep = await sp({write:false});  // audit report only
 *   const rep2 = await sp({write:true});  // enrich events/*.json (then rebuildPacks + validate)
 *
 * Rules: only existing schema (flag/branch/preconditions). No new op family,
 * no CONTENT bump. Idempotent: reruns change nothing.
 */
"use strict";
async function statefulPass(opts) {
  opts = opts || {};
  var files = (await fs.listFiles()).filter(function (f) { return f.path.indexOf('src/content/events/') === 0 && /\.json$/.test(f.path); });
  var evs = [];
  for (var fi = 0; fi < files.length; fi++) {
    try {
      var ev = JSON.parse(await fs.readTextFile(files[fi].path));
      ev._file = files[fi].path; evs.push(ev);
    } catch (e) { /* reported below */ }
  }
  // ---- helpers ----
  function eachFx(ev, cb) {
    var out = [];
    (ev.choices || []).forEach(function (c, ci) {
      (c.effects || []).forEach(function (fx, fi2) { out.push(cb(fx, c, ci, fi2)); });
    });
    return out;
  }
  function hasOp(ev, ops) {
    var hit = false;
    eachFx(ev, function (fx) {
      if (ops.indexOf(fx.op) >= 0) hit = true;
      if (fx.op === "call" && fx.fn && ops.indexOf("call:" + fx.fn) >= 0) hit = true;
    });
    return hit;
  }
  function choicesHaveFlag(ev, key) {
    var hit = false;
    eachFx(ev, function (fx) {
      if (fx.op === "flag" && fx.key === key) hit = true;
      if (fx.op === "branch" && fx.then) (fx.then || []).forEach(function (t) { if (t.op === "flag" && t.key === key) hit = true; });
    });
    return hit;
  }
  function preTestsFlag(pre, key) {
    if (!pre || typeof pre !== "object") return false;
    if (pre.p === "flags." + key) return true;
    var hit = false;
    ["all", "any"].forEach(function (k) { (pre[k] || []).forEach(function (r) { if (preTestsFlag(r, key)) hit = true; }); });
    if (pre.not && preTestsFlag(pre.not, key)) hit = true;
    return hit;
  }
  // once-per-life candidates: bond/claim milestones only (NOT pregSet/partnerSet — those must refire across lives/loves)
  var PERM_OPS = ["partnerMarry", "partnerClear", "claimAdd", "call:sex.claim", "call:sex.ownClaim"];
  // ---- audit ----
  var rep = { total: evs.length, noPre: 0, stateless: 0, shallow: 0, perm: [], withFlag: 0,
    flagsSet: {}, flagsTested: {}, weights: {}, minAge: {}, maxAge: {}, perYear: {}, changed: [] };
  evs.forEach(function (ev) {
    if (!ev.preconditions) rep.noPre++;
    var stateful = false;
    eachFx(ev, function (fx) {
      if (["flag", "set", "call", "partnerSet", "partnerMarry", "partnerClear", "addChild", "addFriend", "claimAdd", "pregSet", "branch", "chance", "forChildren", "forClaims", "lovAdd", "lovPush"].indexOf(fx.op) >= 0) stateful = true;
      if (fx.op === "flag" && fx.key) rep.flagsSet[fx.key] = (rep.flagsSet[fx.key] || 0) + 1;
    });
    if (!stateful) rep.stateless++;
    if (ev.preconditions) {
      var ps = "";
      try { ps = JSON.stringify(ev.preconditions); } catch (e) {}
      var mm = ps.match(/flags\.([A-Za-z0-9_]+)/g) || [];
      mm.forEach(function (x) { var k = x.slice(6); rep.flagsTested[k] = (rep.flagsTested[k] || 0) + 1; });
    }
    var nops = 0, onlyMoney = true;
    eachFx(ev, function (fx) { nops++; if (fx.op !== "money" && fx.op !== "outcome") onlyMoney = false; });
    if (onlyMoney && nops > 0) rep.shallow++;
    rep.weights[ev.weight || 1] = (rep.weights[ev.weight || 1] || 0) + 1;
    if (hasOp(ev, PERM_OPS)) rep.perm.push(ev.id);
    var f = false;
    eachFx(ev, function (fx) { if (fx.op === "flag") f = true; });
    if (f) rep.withFlag++;
    for (var a = ev.minAge || 0; a <= (ev.maxAge == null ? 0 : ev.maxAge); a++) rep.perYear[a] = (rep.perYear[a] || 0) + 1;
  });
  var setK = Object.keys(rep.flagsSet), testedK = Object.keys(rep.flagsTested);
  rep.orphanFlags = setK.filter(function (k) { return !testedK[k]; }).slice(0, 40);
  rep.untestedNote = setK.length + " set vs " + testedK.length + " tested";
  var years = Object.keys(rep.perYear).map(Number).sort(function (x, y) { return x - y; });
  rep.coverMin = Math.min.apply(null, years.map(function (y) { return rep.perYear[y]; }));
  rep.coverMax = Math.max.apply(null, years.map(function (y) { return rep.perYear[y]; }));
  rep.coverMinAges = years.filter(function (y) { return rep.perYear[y] === rep.coverMin; }).slice(0, 12);
  // ---- enrich ----
  function firstNegAmount(s) {
    var m = String(s || "").match(/-?\(?\d[\d,]*/g) || [];
    var vals = m.map(function (x) { return parseInt(x.replace(/[^0-9-]/g, ""), 10); }).filter(function (x) { return !isNaN(x); });
    if (!vals.length) return 0;
    return Math.min.apply(null, vals);
  }
  // validator-safe: flag keys must match [\w$] (no hyphens); inserted
  // effects must sit BEFORE the terminal outcome/branch/chance (a trailing
  // flag breaks "terminal outcome", a trailing branch is legal but ugly).
  function scKey(id) { return "sc_" + String(id).replace(/-/g, "_"); }
  function insertBeforeTerminal(effects, fx) {
    var idx = -1;
    for (var i = 0; i < effects.length; i++) {
      if (effects[i] && (effects[i].op === "outcome" || effects[i].op === "returnIf")) { idx = i; break; }
    }
    if (idx < 0 && effects.length) idx = effects.length - 1;
    if (idx < 0) effects.push(fx); else effects.splice(idx, 0, fx);
  }
  if (opts.write) {
    for (var ei = 0; ei < evs.length; ei++) {
      var ev2 = evs[ei], dirty = false, key2 = scKey(ev2.id);
      // P1: once-per-life for permanent-consequence events
      if (rep.perm.indexOf(ev2.id) >= 0 && !choicesHaveFlag(ev2, key2) && !preTestsFlag(ev2.preconditions, key2)) {
        var gate = { p: "flags." + key2, ne: 1 };
        ev2.preconditions = ev2.preconditions ? { all: [ev2.preconditions, gate] } : gate;
        (ev2.choices || []).forEach(function (c) {
          c.effects = c.effects || [];
          insertBeforeTerminal(c.effects, { op: "flag", key: key2, value: 1 });
        });
        dirty = true; rep.changed.push(ev2.id + ":once");
      }
      // P2: debt-spiral flags after big losses (per choice, idempotent)
      (ev2.choices || []).forEach(function (c) {
        var worst = 0;
        (c.effects || []).forEach(function (fx) { if (fx.op === "money") worst = Math.min(worst, firstNegAmount(fx.amount)); });
        var hasD = false;
        (c.effects || []).forEach(function (fx) {
          if (fx.op === "flag" && (fx.key === "lf_debt" || fx.key === "lf_deepdebt")) hasD = true;
          if (fx.op === "branch") (fx.then || []).forEach(function (t) { if (t.op === "flag" && (t.key === "lf_debt" || t.key === "lf_deepdebt")) hasD = true; });
        });
        if (worst <= -2000 && !hasD) {
          var dk = worst <= -20000 ? "lf_deepdebt" : "lf_debt";
          insertBeforeTerminal(c.effects, { op: "branch", cond: { p: "money", lt: 0 }, then: [{ op: "flag", key: dk, value: 1 }] });
          dirty = true; if (rep.changed.indexOf(ev2.id + ":debt") < 0) rep.changed.push(ev2.id + ":debt");
        }
      });
      if (dirty) { var fp = ev2._file; delete ev2._file; await fs.writeTextFile(fp, JSON.stringify(ev2, null, 1)); }
    }
  }
  delete rep.perm;
  return rep;
}

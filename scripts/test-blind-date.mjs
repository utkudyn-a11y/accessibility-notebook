// Plays every path of "Blind Date" with the page's own engine: every choice and every lucky or wrong
// random pick. Prints the ending distribution and checks that no path breaks (missing text, NaN, etc.).
// Every text a path shows is checked against what happened on that path (flags and choices),
// so a text variant can never contradict the story.
// Usage: node scripts/test-blind-date.mjs
import fs from 'node:fs';
import { createEngine, LUCK } from '../src/lib/blind-date-engine.js';
const D = JSON.parse(fs.readFileSync(new URL('../src/data/blind-date.json', import.meta.url)));
const G = createEngine(D);
const clone = (s) => JSON.parse(JSON.stringify(s));
const dist = {}, over = {}, problems = []; let perfect = 0; const luckAt30 = {};
let paths = 0;
const DECISIONS = G.scenes.filter((s) => s.options).length;
const norm = 3 ** DECISIONS; // every policy counts equally, like the design simulator
const RULES = [
  ['covered in cartoon bananas', (s) => s.fl.weird],
  ['plain white shirt, as promised', (s) => !s.fl.weird],
  ['last week', (s) => s.fl.goodchat],
  ['voice message', (s) => s.fl.goodchat],
  ['Just that.', (s) => !s.fl.goodchat],
  ['The chat keeps going', (s) => s.fl.goodchat],
  ['You stumbled a little', (s) => !s.fl.goodchat],
  ['Deniz is impressed', (s) => s.chosen.volley === 'research'],
  ['The tea works', (s) => s.fl.tea],
  ['double espresso', (s) => s.fl.coffee],
  ['soaked in seconds', (s) => !s.fl.storm],
  ['dripping wet', (s) => !s.fl.storm],
  ['café across town', (s) => s.fl.storm],
  ['gives you a hug', (s) => s.fl.storm],
  ['on campus anyway', (s) => s.chosen.email === 'ignore'],
  ['Rested,', (s) => s.chosen.email !== 'ignore'],
  ['volleyball net', (s) => s.chosen.day === 'photos'],
];
const shown = (s, t) => { s.tx = (s.tx || '') + ' | ' + t; };
function checkTexts(s) {
  for (const [text, ok] of RULES) if (s.tx.includes(text) && !ok(s)) problems.push([text, s.chosen, s.fl]);
}
function walk(s, p) {
  if (s.phase === 'over') {
    const g = G.gameOverText(s);
    shown(s, g.text); checkTexts(s);
    if (s.over.why === 'C' && !(s.fl.weird && s.fl.soaked)) problems.push(['C game over', s.chosen]);
    if (!g.text || g.text.includes('{')) problems.push(['gameover text', s.over]);
    over[`${s.over.why} ${s.over.time}`] = (over[`${s.over.why} ${s.over.time}`] || 0) + p; paths++; return;
  }
  if (s.phase === 'final') {
    const sc = G.score(s), e = G.ending(s);
    if (!e || Number.isNaN(sc)) problems.push(['ending', sc]);
    if (!D.final.photo[e.id]) problems.push(['photo', e.id]);
    // 30 is only reachable with luck: every random pick on the way must have been lucky
    if (sc >= 30) { perfect++; luckAt30[`${G.luck(s)} of ${G.guesses(s)}`] = (luckAt30[`${G.luck(s)} of ${G.guesses(s)}`] || 0) + 1;
      if (!G.luck(s)) problems.push(['perfect without luck', s.chosen]); }
    shown(s, D.final.photo[e.id] + ' ' + e.text); checkTexts(s);
    dist[sc] = (dist[sc] || 0) + p; paths++; return;
  }
  if (s.phase === 'choose') {
    const sc = G.scenes[s.i];
    if (sc.pre && !G.preText(s)) problems.push(['pre', sc.id]);
    shown(s, G.preText(s) + ' ' + sc.text);
    sc.options.forEach((o, k) => walk(G.choose(clone(s), k), p / 3));
    return;
  }
  if (s.phase === 'pick') {
    walk(G.pick(clone(s), 1, true), p * LUCK);
    walk(G.pick(clone(s), 2, false), p * (1 - LUCK));
    return;
  }
  if (s.phase === 'result') { if (!s.last.msg) problems.push(['msg', G.scenes[s.i].id]); shown(s, s.last.msg); }
  if (s.phase === 'night') { if (G.nightText(s).some((t) => !t)) problems.push(['night', s.fl]); shown(s, G.nightText(s).join(' ')); }
  if (s.phase === 'parcel') { if (!G.parcelText(s)) problems.push(['parcel']); shown(s, G.parcelText(s)); }
  walk(G.next(s), p);
}
walk(G.enter(G.fresh()), 1);
const pct = (v) => Math.round(v * 10000) / 100;
const tot = Object.values(over).reduce((a, b) => a + b, 0);
const tiers = {};
for (const [k, v] of Object.entries(dist)) { const e = D.endings.find((x) => +k >= x.min).id; tiers[e] = (tiers[e] || 0) + v; }
console.log('paths', paths, 'problems', problems.length ? problems.slice(0, 5) : 'none');
console.log('game over', pct(tot), Object.fromEntries(Object.entries(over).map(([k, v]) => [k, pct(v)])));
console.log('endings', Object.fromEntries(Object.entries(tiers).map(([k, v]) => [k, pct(v)])));
console.log('dist', JSON.stringify(Object.fromEntries(Object.entries(dist).map(([k, v]) => [k, pct(v)]))));
console.log('paths with 30', perfect, 'lucky guesses', luckAt30);
if (!perfect) problems.push(['30 is not reachable']);
if (problems.length) process.exit(1);

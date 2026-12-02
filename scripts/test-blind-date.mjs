// Plays every path of "Blind Date" with the page's own engine: every choice and every lucky or wrong
// random pick. Prints the ending distribution and checks that no path breaks (missing text, NaN, etc.).
// Usage: node scripts/test-blind-date.mjs
import fs from 'node:fs';
import { createEngine, LUCK } from '../src/lib/blind-date-engine.js';
const D = JSON.parse(fs.readFileSync(new URL('../src/data/blind-date.json', import.meta.url)));
const G = createEngine(D);
const clone = (s) => JSON.parse(JSON.stringify(s));
const dist = {}, over = {}, problems = [];
let paths = 0;
const DECISIONS = G.scenes.filter((s) => s.options).length;
const norm = 3 ** DECISIONS; // every policy counts equally, like the design simulator
function walk(s, p) {
  if (s.phase === 'over') {
    const g = G.gameOverText(s);
    if (!g.text || g.text.includes('{')) problems.push(['gameover text', s.over]);
    over[`${s.over.why} ${s.over.time}`] = (over[`${s.over.why} ${s.over.time}`] || 0) + p; paths++; return;
  }
  if (s.phase === 'final') {
    const sc = G.score(s), e = G.ending(s);
    if (!e || Number.isNaN(sc)) problems.push(['ending', sc]);
    if (!D.final.photo[e.id]) problems.push(['photo', e.id]);
    dist[sc] = (dist[sc] || 0) + p; paths++; return;
  }
  if (s.phase === 'choose') {
    const sc = G.scenes[s.i];
    if (sc.pre && !G.preText(s)) problems.push(['pre', sc.id]);
    sc.options.forEach((o, k) => walk(G.choose(clone(s), k), p / 3));
    return;
  }
  if (s.phase === 'pick') {
    walk(G.pick(clone(s), 1, true), p * LUCK);
    walk(G.pick(clone(s), 2, false), p * (1 - LUCK));
    return;
  }
  if (s.phase === 'result' && !s.last.msg) problems.push(['msg', G.scenes[s.i].id]);
  if (s.phase === 'night' && G.nightText(s).some((t) => !t)) problems.push(['night', s.fl]);
  if (s.phase === 'parcel' && !G.parcelText(s)) problems.push(['parcel']);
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
if (problems.length) process.exit(1);

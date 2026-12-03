// Engine of the interactive story "A User’s Journey: Blind Date" (src/pages/stories/blind-date.astro).
// Pure functions over a plain state object, so the same code runs in the page and in the path tests
// (scripts/test-blind-date.mjs plays every path and checks it against the design simulator).
// Rules: energy, charisma and time; any of them at 0 ends the story. Energy never goes above 10.
// A random option shows four identical buttons; one in four is lucky. A wrong pick costs 2 energy and
// 1 time, except the shirt and the tea, whose result shows up later (parcel at 18:00, sleep at night).

export const MAX_ENERGY = 10;
export const LUCK = 0.25;
export const ACCESSIBLE = 30;

// a text variant: "storm" means the flag storm is set; "email:ignore" means option ignore was chosen at email
const pickText = (m, fl, chosen = {}) => {
  for (const k of Object.keys(m)) {
    if (k === 'else') continue;
    if (k.includes(':')) {
      const [scene, option] = k.split(':');
      if (chosen[scene] === option) return m[k];
    } else if (fl[k]) return m[k];
  }
  return m.else;
};

export function createEngine(D) {
  const scenes = D.scenes;
  const fresh = () => ({ i: 0, phase: 'choose', st: { ...D.start }, fl: {}, chosen: {}, last: null, opt: null, soak: null, over: null });

  // apply a change; returns the change that really happened (energy is capped) and whether energy was already full
  const apply = (s, d) => {
    const before = { ...s.st };
    s.st.E = Math.min(MAX_ENERGY, s.st.E + (d[0] || 0));
    s.st.C += d[1] || 0;
    s.st.T += d[2] || 0;
    const fx = { E: s.st.E - before.E, C: s.st.C - before.C, T: s.st.T - before.T };
    fx.full = (d[0] || 0) > 0 && fx.E === 0;
    return fx;
  };
  const dead = (s) => (s.st.E <= 0 ? 'E' : s.st.T <= 0 ? 'T' : s.st.C <= 0 ? 'C' : null);
  const endGame = (s, why, time) => { s.phase = 'over'; s.over = { why, time }; return s; };

  function enter(s) {
    s.opt = null; s.soak = null;
    if (s.i >= scenes.length) { s.phase = 'final'; return s; }
    const sc = scenes[s.i];
    if (sc.kind === 'night') {
      const add = 2 + (s.fl.tea ? 2 : 0) + (s.fl.goodchat ? 1 : 0);
      s.last = { fx: apply(s, [add, 0, 0]) };
      s.phase = 'night'; return s;
    }
    if (sc.kind === 'parcel') {
      s.last = { fx: s.fl.weird ? apply(s, sc.weird) : { E: 0, C: 0, T: 0 } };
      s.phase = 'parcel'; return s;
    }
    s.phase = 'choose';
    if (sc.soaked && !s.fl.storm) {
      s.fl.soaked = true;
      s.soak = apply(s, sc.soaked);
      const why = dead(s);
      if (why) return endGame(s, why, sc.time);
    }
    return s;
  }

  function choose(s, k) {
    const sc = scenes[s.i], o = sc.options[k];
    s.opt = k;
    if (o.random) { s.phase = 'pick'; return s; }
    s.chosen[sc.id] = o.id;
    (o.flags || []).forEach((f) => { s.fl[f] = true; });
    s.last = { msg: o.msg, fx: apply(s, o.d), label: o.label };
    s.phase = 'result';
    return s;
  }

  // n: which of the four buttons (1–4), lucky: whether it was the right one
  function pick(s, n, lucky) {
    const sc = scenes[s.i], o = sc.options[s.opt];
    const br = lucky ? o.ok : o.fail;
    s.chosen[sc.id] = `${o.id}:${lucky ? 'ok' : 'fail'}`;
    (br.flags || []).forEach((f) => { s.fl[f] = true; });
    const d = br.d || (o.delayed ? [0, 0, 0] : D.fail);
    s.last = { msg: br.msg, fx: apply(s, d), label: o.label, n, noun: o.pickNoun };
    s.phase = 'result';
    return s;
  }

  function next(s) {
    if (s.phase === 'result') {
      const why = dead(s);
      if (why) return endGame(s, why, scenes[s.i].time);
    }
    if (s.phase === 'final') { s.phase = 'end'; return s; }
    s.i += 1;
    return enter(s);
  }

  const score = (s) => s.st.E + s.st.C + s.st.T;
  const ending = (s) => D.endings.find((e) => score(s) >= e.min);
  const gameOverText = (s) => {
    const g = D.gameover[s.over.why];
    const text = s.over.why === 'C' || s.over.time < D.date_starts ? g.before : g.date;
    return { title: g.title, fig: g.fig, text: text.replace('{time}', s.over.time) };
  };
  const preText = (s) => { const sc = scenes[s.i]; return sc.pre ? pickText(sc.pre, s.fl, s.chosen) : ''; };
  const nightText = (s) => { const sc = scenes[s.i]; return [pickText(sc.message, s.fl), pickText(sc.sleep, s.fl)]; };
  const parcelText = (s) => pickText(scenes[s.i].msg, s.fl);

  // guesses: how many times the player faced four identical buttons; luck: how many of those guesses were right
  const guesses = (s) => Object.values(s.chosen).filter((v) => String(v).includes(':')).length;
  const luck = (s) => Object.values(s.chosen).filter((v) => String(v).endsWith(':ok')).length;

  return { scenes, fresh, enter, choose, pick, next, score, ending, gameOverText, preText, nightText, parcelText, guesses, luck };
}

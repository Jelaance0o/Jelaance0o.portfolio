// Synthesized sound effects (Web Audio API) — no audio files, no dependencies.
// Style: Nothing-OS-inspired — dry, tight, slightly lo-fi tonal dots. No piano/bell tones, no reverb.
// Audio can only start after a user gesture (browser rule); a persistent toggle lets people mute everything.
let ctx = null,
  master = null,
  crush = null,
  nbuf = null,
  on = true;
try {
  on = localStorage.getItem("sfx") !== "off";
} catch {}
const last = {};
const throttle = (k, ms) => {
  const n = performance.now();
  if (last[k] && n - last[k] < ms) return false;
  last[k] = n;
  return true;
};
const ok = () => !!ctx && on && ctx.state === "running";

function unlock() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = on ? 0.5 : 0;
    master.connect(ctx.destination);
    crush = ctx.createWaveShaper();
    const c = new Float32Array(2048);
    for (let i = 0; i < 2048; i++)
      c[i] = Math.round((i / 1023.5 - 1) * 28) / 28; // 28-level quantiser = subtle lo-fi grit
    crush.curve = c;
    crush.connect(master);
    nbuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = nbuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  if (ctx.state === "suspended") ctx.resume();
}
// lp = optional lowpass cutoff (keeps square/saw blips soft instead of harsh)
function tone({
  f = 440,
  to,
  type = "sine",
  dur = 0.12,
  vol = 0.15,
  delay = 0,
  lp,
  grit,
}) {
  if (!ok()) return;
  const t = ctx.currentTime + delay,
    o = ctx.createOscillator(),
    g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f, t);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g);
  const out = grit ? crush : master;
  if (lp) {
    const fl = ctx.createBiquadFilter();
    fl.type = "lowpass";
    fl.frequency.value = lp;
    g.connect(fl);
    fl.connect(out);
  } else g.connect(out);
  o.start(t);
  o.stop(t + dur + 0.05);
}
function noise({
  from = 300,
  to = 3000,
  dur = 0.3,
  vol = 0.08,
  q = 1.2,
  delay = 0,
  peak = 0.02,
}) {
  if (!ok()) return;
  const t = ctx.currentTime + delay,
    s = ctx.createBufferSource(),
    f = ctx.createBiquadFilter(),
    g = ctx.createGain();
  s.buffer = nbuf;
  s.loop = true;
  f.type = "bandpass";
  f.Q.value = q;
  f.frequency.setValueAtTime(from, t);
  f.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + dur * peak * 10);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f).connect(g).connect(master);
  s.start(t);
  s.stop(t + dur + 0.05);
}

export const sfx = {
  isOn: () => on,
  setOn(v) {
    on = v;
    try {
      localStorage.setItem("sfx", v ? "on" : "off");
    } catch {}
    if (master) master.gain.value = v ? 0.5 : 0;
    if (v) unlock();
  },
  unlock,
  // Palette inspired by Nothing OS: dry, tight, slightly lo-fi tonal "dots" — pitched clicks, stepped dot-matrix runs, no reverb, no bells.
  click() {
    if (!throttle("click", 40)) return;
    tone({ f: 1500, to: 650, dur: 0.028, vol: 0.13, grit: true });
    noise({ from: 2400, to: 3400, dur: 0.02, vol: 0.05, q: 2 });
  },
  hover() {
    if (!throttle("hover", 55)) return;
    tone({ f: 2600, dur: 0.01, vol: 0.022, grit: true });
  },
  tab() {
    if (!throttle("tab", 70)) return;
    tone({ f: 700, dur: 0.034, vol: 0.07, grit: true });
    tone({ f: 1050, dur: 0.045, vol: 0.07, grit: true, delay: 0.04 });
  }, // "do-dit"
  scroll() {
    if (!throttle("scroll", 55)) return;
    tone({ f: 2000 + Math.random() * 250, dur: 0.01, vol: 0.016, grit: true });
  },
  rise() {
    [520, 620, 760, 920, 1120].forEach((f, i) =>
      tone({ f, dur: 0.04, vol: 0.05, grit: true, delay: i * 0.04 }),
    );
  }, // stepped dot-matrix run up
  pop() {
    tone({ f: 110, to: 45, dur: 0.26, vol: 0.18 });
    sfx.rise();
    [1400, 1850, 2400].forEach((f, i) =>
      tone({ f, dur: 0.035, vol: 0.04, grit: true, delay: 0.24 + i * 0.05 }),
    );
  },
  menu(open) {
    (open ? [520, 680, 880, 1120] : [1120, 880, 680, 520]).forEach((f, i) =>
      tone({ f, dur: 0.04, vol: 0.05, grit: true, delay: i * 0.045 }),
    );
  },
  success() {
    [880, 1175, 1760].forEach((f, i) =>
      tone({
        f,
        dur: i === 2 ? 0.09 : 0.045,
        vol: 0.06,
        grit: true,
        delay: i * 0.06,
      }),
    );
  },
  error() {
    tone({ f: 170, to: 110, dur: 0.05, vol: 0.14, grit: true });
    tone({ f: 170, to: 110, dur: 0.07, vol: 0.14, grit: true, delay: 0.1 });
  },
  whoosh() {
    // back to top: rising rush that peaks and fades (~1.4s)
    if (!ok()) return;
    const t = ctx.currentTime,
      s = ctx.createBufferSource(),
      f = ctx.createBiquadFilter(),
      g = ctx.createGain();
    s.buffer = nbuf;
    s.loop = true;
    f.type = "bandpass";
    f.Q.value = 1.4;
    f.frequency.setValueAtTime(180, t);
    f.frequency.exponentialRampToValueAtTime(5200, t + 1.2);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.35, t + 0.9);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.5);
    s.connect(f).connect(g).connect(master);
    s.start(t);
    s.stop(t + 1.6);
    tone({ f: 140, to: 1100, type: "sawtooth", dur: 1.3, vol: 0.04 });
  },
};

// Global wiring: unlock on first gesture; click on every press; tab-select on tabs; hover tick (mouse only); scroll ticks.
export function initSfx() {
  let lastT = null,
    ly = window.scrollY,
    acc = 0;
  const TAB = "[role=tab]";
  const down = (e) => {
    sfx.unlock();
    const tab = e.target.closest?.(TAB);
    if (tab) {
      if (e.pointerType !== "mouse") sfx.tab();
    } else sfx.click(); // mouse already heard the tab sound on hover
  };
  const key = () => sfx.unlock();
  const over = (e) => {
    if (e.pointerType !== "mouse") return;
    const t = e.target.closest?.("a,button," + TAB + ",input,textarea,select");
    if (t && t !== lastT) {
      lastT = t;
      t.matches(TAB) ? sfx.tab() : sfx.hover();
    } else if (!t) lastT = null;
  };
  const scroll = () => {
    const y = window.scrollY;
    acc += Math.abs(y - ly);
    ly = y;
    if (acc > 150) {
      acc = 0;
      sfx.scroll();
    }
  };
  window.addEventListener("pointerdown", down, true);
  window.addEventListener("keydown", key);
  window.addEventListener("pointerover", over, { passive: true });
  window.addEventListener("scroll", scroll, { passive: true });
  return () => {
    window.removeEventListener("pointerdown", down, true);
    window.removeEventListener("keydown", key);
    window.removeEventListener("pointerover", over);
    window.removeEventListener("scroll", scroll);
  };
}

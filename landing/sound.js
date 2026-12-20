// Cozy loop and small game sounds. Nothing plays until the visitor clicks, and the button in the header turns it all off.
const KEY = 'habitarc-landing-sound'; let ctx = null, out = null, tone = null, loop = null, on = false, btn = null, want = true, night = () => 0;
try { want = localStorage.getItem(KEY) !== 'off'; } catch { /* private mode: just use the default */ }
const label = () => { btn.setAttribute('aria-pressed', String(on)); };
async function tune() {
  const r = await fetch('assets/cozy-loop.mp3'), b = await ctx.decodeAudioData(await r.arrayBuffer()), s = ctx.createBufferSource(); s.buffer = b; s.loop = true; s.loopStart = .12; s.loopEnd = .12 + 60 / 70 * 64; s.connect(tone); s.start(0, .12); return s;
}
function start() {
  if (on) return; on = true; label();
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)(); out = ctx.createGain(); out.gain.value = 0; out.connect(ctx.destination); tone = ctx.createBiquadFilter(); tone.type = 'lowpass'; tone.frequency.value = 9000; tone.Q.value = .4; const g = ctx.createGain(); g.gain.value = .5; tone.connect(g); g.connect(out); loop = tune().catch(() => null);
    setInterval(() => { if (on && !document.hidden) tone.frequency.setTargetAtTime(9000 * Math.pow(.2, night()), ctx.currentTime, 1.2); }, 500);   // later in the evening it gets softer
    document.addEventListener('visibilitychange', () => { if (document.hidden) ctx.suspend(); else if (on) ctx.resume(); });
  }
  ctx.resume(); out.gain.cancelScheduledValues(ctx.currentTime); out.gain.setTargetAtTime(1, ctx.currentTime, .5);
}
function stop() { on = false; label(); if (ctx) out.gain.setTargetAtTime(0, ctx.currentTime, .12); setTimeout(() => { if (!on) ctx?.suspend(); }, 700); }
const note = (f, at, d, v, type = 'triangle', to = f) => { const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + at; o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(to, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g); g.connect(out); o.start(t); o.stop(t + d + .02); };
const air = (at, d, v, f, to) => { const n = Math.ceil(ctx.sampleRate * d), b = ctx.createBuffer(1, n, ctx.sampleRate), c = b.getChannelData(0); for (let i = 0; i < n; i++) c[i] = Math.random() * 2 - 1; const s = ctx.createBufferSource(), q = ctx.createBiquadFilter(), g = ctx.createGain(), t = ctx.currentTime + at; s.buffer = b; q.type = 'bandpass'; q.frequency.setValueAtTime(f, t); q.frequency.exponentialRampToValueAtTime(to, t + d); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + d * .3); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(q); q.connect(g); g.connect(out); s.start(t); };
const FX = {
  tick: () => { note(880, 0, .10, .10); note(1318, .06, .16, .09); }, untick: () => note(520, 0, .12, .07, 'triangle', 390), light: () => { note(392, 0, .3, .06, 'sine'); note(587, .05, .4, .06, 'sine'); air(0, .12, .02, 2400, 3600); }, dim: () => note(330, 0, .2, .05, 'sine', 240),
  door: () => { note(784, 0, .35, .06, 'sine'); note(659, .16, .45, .06, 'sine'); air(.1, .6, .03, 900, 400); }, leave: () => { air(0, 2.2, .045, 240, 900); for (let i = 0; i < 7; i++) note(96, .5 + i * (.34 - i * .02), .07, .06, 'square', 70); },
  chest: () => { air(0, .18, .04, 500, 1400);[523, 659, 784, 1046, 1318].forEach((f, i) => note(f, .06 + i * .07, .5, .07)); }, blip: () => note(520 + Math.random() * 90, 0, .035, .022, 'square'), pick: () => note(660, 0, .07, .06, 'square')
};
// the film has its own sound, so the music steps back while it plays
export const hush = q => { if (on && ctx) out.gain.setTargetAtTime(q ? 0 : 1, ctx.currentTime, .4); };
export const play = n => { if (on && ctx?.state === 'running') FX[n]?.(); };
export function setup(button, nightOf) {
  btn = button; night = nightOf; label(); btn.addEventListener('click', e => { e.stopPropagation(); want = !on; try { localStorage.setItem(KEY, want ? 'on' : 'off'); } catch { /* not saved */ } if (want) start(); else stop(); });
  const first = e => { if (e.target.closest?.('a[href]:not([href^="#"]),video') || btn.contains(e.target)) return; removeEventListener('click', first, true); if (want) start(); }; addEventListener('click', first, true);
}

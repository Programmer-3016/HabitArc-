// The night journey's own music, the score of the castle film, and small game sounds. Nothing plays until the visitor clicks, and the button in the header turns it all off.
const KEY = 'habitarc-landing-sound'; let ctx = null, out = null, tone = null, bed = null, reel = null, score = null, loop = null, on = false, btn = null, want = true, night = () => 0;
try { want = localStorage.getItem(KEY) !== 'off'; } catch { /* private mode: just use the default */ }
const label = () => { btn.setAttribute('aria-pressed', String(on)); };
async function tune() {
  const r = await fetch('assets/night-journey.mp3'), b = await ctx.decodeAudioData(await r.arrayBuffer()), s = ctx.createBufferSource(); s.buffer = b; s.loop = true; s.loopStart = .12; s.loopEnd = .12 + 72; s.connect(tone); s.start(0, .12); return s;
}
function start() {
  if (on) return; on = true; label();
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)(); out = ctx.createGain(); out.gain.value = 0; out.connect(ctx.destination); tone = ctx.createBiquadFilter(); tone.type = 'lowpass'; tone.frequency.value = 9000; tone.Q.value = .4; const g = bed = ctx.createGain(); g.gain.value = .85; tone.connect(g); g.connect(out); loop = tune().catch(() => null); reel = fetch('assets/castle-film.mp3').then(r => r.arrayBuffer()).then(b => ctx.decodeAudioData(b)).catch(() => null);
    setInterval(() => { if (on && !document.hidden) tone.frequency.setTargetAtTime(9000 * Math.pow(.62, night()), ctx.currentTime, 1.2); }, 500);   // later in the evening it gets softer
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
  chest: () => { air(0, .18, .04, 500, 1400);[523, 659, 784, 1046, 1318].forEach((f, i) => note(f, .06 + i * .07, .5, .07)); }, blip: () => note(520 + Math.random() * 90, 0, .035, .022, 'square'), next: () => { note(494, 0, .05, .045, 'square'); note(740, .045, .07, .04, 'square'); }, pick: () => note(660, 0, .07, .06, 'square')
};
// the film has its own score, so the music steps back while it plays; ending early lets it fade
let run = 0;
export async function film(go) {
  const me = ++run; if (!ctx || !reel) return; if (!go) { bed.gain.setTargetAtTime(.85, ctx.currentTime + .6, 1.4); if (score) { const { g, s } = score; score = null; g.gain.setTargetAtTime(0, ctx.currentTime, .5); s.stop(ctx.currentTime + 3); } return; }
  const t0 = ctx.currentTime, b = await reel; if (!b || me !== run) return; bed.gain.setTargetAtTime(0, ctx.currentTime, .3); const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b; g.gain.value = .95; s.connect(g); g.connect(out); s.start(0, ctx.currentTime - t0); score = { s, g };
}
// every power gathers the same way and lands in its own voice
const boom = (f, v) => { note(f * 2.6, 0, .9, v, 'sine', f); air(0, .5, v * .5, 900, 120); };
Object.assign(FX, {
  cut: () => { air(0, .2, .075, 4200, 620); note(1760, .02, .22, .03, 'triangle', 700); note(196, .05, .16, .06, 'sine', 90); },
  gather: () => { air(0, .85, .06, 220, 2600); note(110, 0, .85, .05, 'triangle', 440); },
  beam: () => { boom(52, .16); air(0, 1.1, .08, 700, 3800); [587, 880, 1175].forEach((f, i) => note(f, .03 + i * .06, .9, .045)); }, winky: () => { boom(42, .2); air(.02, .5, .10, 3800, 500); note(196, .02, .8, .05, 'sawtooth', 98); },
  nova: () => { note(2400, 0, .5, .05, 'sine', 1900); air(.12, 1.2, .11, 380, 1500); boom(48, .10); }, shades: () => { for (let i = 0; i < 6; i++) air(i * .075, .12, .07, 5200 - i * 300, 1600); note(740, .4, .3, .04, 'square', 370); },
  locked: () => { [1568, 2093, 2637, 3136, 3951].forEach((f, i) => note(f, i * .045, .9, .04, 'sine')); air(0, .35, .09, 6500, 2600); boom(60, .08); }, zen: () => { boom(34, .24); [.0, .13, .26, .39].forEach(d => air(d, .28, .13, 3200, 160)); note(74, 0, 1.1, .07, 'sawtooth', 36); }
});
// each speaker has a voice: a pitch, a colour and how much it wavers
const VOICES = { sage: [150, 'square', .20, .030], beam: [392, 'triangle', .16, .075], winky: [208, 'square', .10, .026], nova: [294, 'triangle', .26, .075], shades: [466, 'square', .05, .018], locked: [698, 'sine', .22, .07], zen: [104, 'sawtooth', .16, .034] };
export const voice = (who, ch) => { if (!(on && ctx?.state === 'running')) return; const [f, type, w, v] = VOICES[who] || VOICES.sage, k = 1 + (((ch.charCodeAt(0) * 7) % 11) / 10 - .5) * w * 2; note(f * k, 0, .055, v, type, f * k * .94); };
export const play = n => { if (on && ctx?.state === 'running') FX[n]?.(); };
export function setup(button, nightOf) {
  btn = button; night = nightOf; label(); btn.addEventListener('click', e => { e.stopPropagation(); want = !on; try { localStorage.setItem(KEY, want ? 'on' : 'off'); } catch { /* not saved */ } if (want) start(); else stop(); });
  const first = e => { if (e.target.closest?.('a[href]:not([href^="#"]),video') || btn.contains(e.target)) return; removeEventListener('click', first, true); if (want) start(); }; addEventListener('click', first, true);
}

// The landing page: every choice walks one night's road, and scrolling still works both ways. Harbour, the old keeper, town, forest, the long steps, the castle.
import { setup, play, voice, film as score } from './sound.js';
const $ = s => document.querySelector(s), still = matchMedia('(prefers-reduced-motion: reduce)'), go = sel => $(sel).scrollIntoView({ behavior: still.matches ? 'auto' : 'smooth', block: sel === '#keeper' || innerWidth <= 820 ? 'end' : 'center' });   // on a phone a card always comes to rest at the bottom
const make = (t, c, f) => { const e = document.createElement(t); if (c) e.className = c; if (t === 'button') { e.type = 'button'; e.onclick = f; } return e; }, chip = (label, f) => { const b = make('button', 'chip', f); b.textContent = label; return b; };
let W = null, who = 0, habit = '', stop = ''; setup($('#sound'), () => 1);

const CREW = [
  ['beam', 'Kai', 'Swordsman', 'Quit sword school twice. The third time, he promised one swing a day.', 'Steady. One day at a time.', 'Small and steady. Here is tomorrow.', 'I quit sword school twice. The third time I promised one swing a day.', 'One swing. That is how every master starts.'],
  ['winky', 'Daigo', 'Samurai', 'Guards a gate nobody has attacked in nine years. He is still there at dawn.', 'A promise is kept daily.', 'A promise, then. We keep it daily.', 'Nobody has attacked my gate in nine years. I was still there every dawn.', 'Then showing up will be no trouble.'],
  ['nova', 'Jiro', 'Ronin', 'Lost his master, his map and most Mondays. He always finds the road again.', 'Missed one? So did I. Come on.', 'Even I can do this one.', 'I lost my master, my map and most Mondays. I always find the road again.', 'Good. Finding it again is the whole skill.'],
  ['shades', 'Rin', 'Ninja', 'Said four words last winter. Finished everything on the list.', 'Less talk. Go.', 'Good. Go.', 'We leave now.', 'Four words last winter, three tonight. Chatty.'],
  ['locked', 'Yuki', 'Ice mage', 'Froze a waterfall one drop a night. It took eleven years.', 'Slow is still forward.', 'No hurry. This is enough.', 'I froze a waterfall, one drop a night. It took eleven years.', 'And nobody remembers the slow nights. Only the waterfall.'],
  ['zen', 'Goro', 'Oni', 'Used to be the monster under the bed. Now he chases people out of it.', 'I do not take excuses.', 'No excuses left. Look.', 'I was the monster under the bed. Now I chase people out of it.', 'Ha! Then mornings are safe with you.']];

// ── every choice walks on by itself: a bar fills, then the next place comes. Tap it to go now, scroll to stay. ──
function onward(slot, label, to, ms) {
  const b = make('button', 'onward', () => leave()), i = make('i'), s = make('span'), from = slot.closest('section');
  const leave = () => { hold(); play('next'); const key = from.contains(document.activeElement) && document.activeElement.matches(':focus-visible'); go(to); if (key) $(to).querySelector('.card button')?.focus({ preventScroll: true }); };
  s.textContent = label; i.style.animationDuration = ms + 'ms'; i.addEventListener('animationend', () => { if (cur === from && !document.hidden && !i.classList.contains('held')) leave(); }); b.append(i, s); slot.replaceChildren(b);
}
const hold = () => document.querySelectorAll('.onward i').forEach(i => i.classList.add('held')), hint = (slot, t) => { const p = make('p'); p.textContent = t; slot.replaceChildren(p); };
{ let y = 0; addEventListener('touchstart', e => { y = e.touches[0].clientY; }, { passive: true }); addEventListener('touchmove', e => { if (Math.abs(e.touches[0].clientY - y) > 12) hold(); }, { passive: true }); addEventListener('wheel', hold, { passive: true }); addEventListener('keydown', e => { if (/^(Arrow|Page|Home|End)/.test(e.key)) hold(); }); }

let firstTick = () => { };
// ── tonight: a tick sends the companion out ──
{ const done = [0, 0, 0], names = ['Read 10 pages', 'Drink water', 'Walk for 10 minutes'], box = $('#ticks'), all = [];
  const draw = () => { const n = done.filter(Boolean).length; all.forEach((b, i) => b.setAttribute('aria-checked', String(!!done[i]))); if (n) onward($('#on-town'), `${n === 3 ? 'Street clear' : n + ' caught'}. Into the forest`, 'section[data-at=forest]', 4200); else hint($('#on-town'), 'Tick one, and we walk on.'); };
  names.forEach((n, i) => { const b = make('button', 'tick', () => { done[i] ^= 1; play(done[i] ? 'tick' : 'untick'); if (done[i]) W?.hunt(); draw(); }); b.setAttribute('role', 'checkbox'); b.innerHTML = '<i><svg viewBox="0 0 24 24" fill="none" stroke="#121215" stroke-width="4" stroke-linecap="square" aria-hidden="true"><path d="M4 12.5l5.5 5.5L20 6.5"/></svg></i><span></span>'; b.lastChild.textContent = n; all.push(b); box.append(b); });
  draw(); firstTick = n => { all[0].lastChild.textContent = n; if (/^Walk/.test(n)) all[2].lastChild.textContent = 'Stretch for 5 minutes'; else all[2].lastChild.textContent = names[2]; }; }

// ── the old keeper: a lamp, and one question ──
let given = false, typing = 0, met = false, step = '', skip = null;
const give = () => { if (given) return; given = true; W?.take(true); }, box = $('#talk'), face = $('#face').getContext('2d'), pic = {}, img = src => pic[src] ||= Object.assign(new Image(), { src });
const SAGE = 'art/baba.png'; img(SAGE);
function portrait(sage) {   // the sage from his own sprite, the companions from their portraits
  const i = img(sage ? SAGE : `art/crew/${CREW[who][0]}.png`), draw = () => { face.clearRect(0, 0, 34, 34); face.imageSmoothingEnabled = false; if (sage) { face.save(); face.translate(34, 0); face.scale(-1, 1); face.drawImage(i, 37, 44, 34, 34, 0, 0, 34, 34); face.restore(); } else face.drawImage(i, 0, 0, i.naturalWidth, i.naturalHeight, 0, 0, 34, 34); }; if (i.complete && i.naturalWidth) draw(); else i.onload = draw;
}
// one line of talk: the speaker's face and name, letters with a voice, then what you can do
function say(sage, text, after) {
  const id = CREW[who][0], p = $('#speech'), end = () => { clearInterval(typing); skip = null; p.textContent = text; box.classList.remove('speaking'); W?.old('idle'); W?.chat(false); if (after) after(); };
  clearInterval(typing); portrait(sage); box.classList.toggle('hero-speaks', !sage); $('#tag').textContent = sage ? 'The old keeper' : CREW[who][1]; $('#reply').replaceChildren(); if (still.matches) return end();
  const a = make('span'), b = make('span'); b.style.opacity = 0; b.textContent = text; p.replaceChildren(a, b); box.classList.add('speaking'); W?.old(sage ? 'talk' : 'idle'); W?.chat(!sage); let n = 0, wait = 0; skip = end;
  typing = setInterval(() => { if (wait > 0) { wait--; return; } const c = text[n++]; a.textContent = text.slice(0, n); b.textContent = text.slice(n); if (/[a-z0-9]/i.test(c) && n % 2) voice(sage ? 'sage' : id, c); if (n >= text.length) return end(); if (/[.!?]/.test(c)) wait = 9; else if (c === ',') wait = 4; }, sage ? 34 : 28);
}
const nextB = f => { const b = make('button', 'next', e => { e.stopPropagation(); play('next'); keepFocus = true; f(); }); b.innerHTML = 'Next<i aria-hidden="true"></i>'; put([b]); }, opts = list => put(list.map(([t, f, main]) => { const b = make('button', main ? 'btn' : 'opt', e => { e.stopPropagation(); play('pick'); keepFocus = true; f(); }); b.textContent = t; return b; }));
let keepFocus = false; const put = els => { $('#reply').replaceChildren(...els); if (keepFocus) els[0].focus({ preventScroll: true }); };
box.addEventListener('click', e => { if (skip && !e.target.closest('button')) skip(); });
const TALK = {
  hello: () => say(true, 'Careful, the boards are old. So am I.', () => nextB(TALK.light)),
  light: () => say(true, 'You saw the castle go dark? That happens every time someone says “tomorrow”.', () => opts([['I say it too', () => TALK.why('Most do. You are the first tonight to admit it.')], ['Who can light it again?', () => TALK.why('Anyone who does one small thing tonight. It never needed a hero.')]])),
  why: t => say(true, t, () => nextB(TALK.who)),
  who: () => { step = 'who'; say(true, 'But nobody walks the night road alone. Who goes with you?', () => { $('#crew').hidden = false; pickOne(who, true); frame(); }); },
  chosen: () => { step = 'chosen'; $('#crew').hidden = true; frame(); say(false, CREW[who][6], () => nextB(() => say(true, CREW[who][7], () => nextB(TALK.sure)))); },
  sure: () => say(true, `Sure about ${CREW[who][1]}? Past this jetty, it is the two of you for good.`, () => opts([['Let me choose again', TALK.again], [`Yes, ${CREW[who][1]} comes with me`, TALK.what, true]])),
  again: () => { step = 'who'; say(true, 'Take your time. A long road deserves the right company.', () => { $('#crew').hidden = false; pickOne(who); frame(); }); },
  what: () => say(true, 'One more thing. What do you keep leaving for tomorrow?', () => opts(Object.keys(HABIT).map(k => [k, () => { habit = k; firstTick(HABIT[k][0]); arc(); TALK.carry(); }]))),
  carry: () => say(false, `${habit}. Then that is what we carry up.`, () => nextB(TALK.lamp)),
  lamp: () => { play('chest'); give(); say(true, 'The lamp is yours. Keep it close. The road starts in town.', () => opts([['Walk to town', () => go('section[data-at=town]'), true]])); W?.old('wave'); step = 'done'; }
};
const frame = () => { if (cur?.id === 'keeper') { const e = cur; cur = null; arrive(e); } };
let show = 0; const pickOne = (i, jump) => { who = i; const [, n, role, story] = CREW[i]; document.querySelectorAll('#faces button').forEach((b, j) => b.setAttribute('aria-pressed', String(i === j))); $('#name').innerHTML = `${n}<small>${role}</small>`; $('#story').textContent = story; document.querySelectorAll('[data-name]').forEach(e => { e.textContent = n; }); document.querySelectorAll('[data-face]').forEach(e => { e.src = `art/crew/${CREW[i][0]}.png`; }); if (step === 'who') { keepFocus = false; opts([[`Go with ${n}`, TALK.chosen, true]]); } W?.follow(i); if (jump) { play('pick'); clearTimeout(show); show = setTimeout(() => W?.power(i), 180); } arc(); };
CREW.forEach(([id, n], i) => { const b = make('button', '', () => pickOne(i, true)); b.setAttribute('aria-label', n); b.innerHTML = `<img src="art/crew/${id}.png" alt="">`; $('#faces').append(b); });
$('#walk').onclick = () => go('#keeper');

// ── the forest: three reasons, three answers ──
{ const S = [['One video became ten', 'Then we shut the gate.', 'A 25-minute Focus block, one task. The rest waits outside.', 'I get distracted'], ['I forgot again', 'Then I will knock.', 'A reminder at the hour you would really do it.', 'I forget'], ['I missed a day, so I quit', 'Then we start small.', 'Clear days still count. A 2-minute version gets you moving.', 'I lose interest']];
  let at = -1; const show = i => { at = at === i ? -1 : i; [...$('#stops').children].forEach((b, j) => { b.setAttribute('aria-pressed', String(at === j)); b.hidden = at >= 0 && at !== j; }); $('#answer').replaceChildren(); $('#on-forest').replaceChildren(); stop = at < 0 ? '' : S[at][3]; arc(); if (at < 0) return play('untick'); $('#answer').innerHTML = '<b></b><p></p>'; $('#answer b').textContent = S[i][1]; $('#answer p').textContent = S[i][2]; play('light'); W?.hunt(); onward($('#on-forest'), 'On to the long steps', 'section[data-at=stairs]', 5200); };   // tap the chosen one again to choose another
  S.forEach(([t], i) => $('#stops').append(chip(t, () => show(i)))); }

// ── the steps: clear days only go up ──
{ const CH = { 1: ['Spark', 30], 7: ['Pulse', 70], 14: ['Nova', 140], 30: ['Apex', 260] }, log = ['c', 'c', 'm', 'c', 'c', 'c', 'c']; const SHOWN = innerWidth > 820 ? 20 : 10; let n = 6;
  const next = () => { const k = Object.keys(CH).map(Number).find(k => k > n); return k ? `The ${CH[k][0]} chest opens on clear day ${k}.` : 'Every chest is open. Keep walking.'; };
  const draw = () => { $('#n').textContent = n; $('#days').replaceChildren(...Array.from({ length: SHOWN }, (_, i) => make('i', log.slice(-SHOWN)[i] || ''))); };
  const up = () => onward($('#on-stairs'), 'Up to the castle', '#lightit', 5000);
  $('#clear').onclick = () => { n++; log.push('c'); draw(); const c = CH[n]; play(c ? 'chest' : 'tick'); $('#news').textContent = c ? `${c[0]} chest open: +${c[1]} XP.` : next(); W?.hunt(); up(); };
  $('#miss').onclick = () => { log.push('m'); draw(); play('untick'); $('#news').textContent = `Still ${n} clear days. Nothing was taken away.`; up(); }; draw(); hint($('#on-stairs'), 'Pick one. We walk on either way.'); }

// ── a plan in two taps, in the voice of the one you picked ──
const HABIT = { Reading: ['Read 10 pages', 'Read one page'], 'A walk': ['Walk for 15 minutes', 'Walk to the corner and back'], Workouts: ['Work out for 20 minutes', 'Ten squats'], Studying: ['Study for 25 minutes', 'Open the book and read one page'] };
const BLOCK = { 'I forget': ['After dinner, 8:30 PM', 'A reminder at 8:30 PM'], 'I get distracted': ['After breakfast, 8:00 AM', 'A 25-minute Focus block'], 'No time': ['Right after lunch, 1:30 PM', 'The small version still counts'], 'I lose interest': ['After dinner, 8:30 PM', 'A chest after 1, 7, 14 and 30 clear days'] };
// what stopped you in the forest is already known at the gate, so the plan is ready when you get there
let lit = false, plan = [0];
function arc(step = habit ? stop ? 2 : 1 : 0, block = stop) {
  plan = [step, block];
  const [, n, , , , open] = CREW[who], dl = $('#plan'), pick = $('#pick'); dl.hidden = step < 2;
  if (step === 0) { $('#line').textContent = 'We made it. One plan lights this place up. Which habit keeps slipping?'; pick.replaceChildren(...Object.keys(HABIT).map(k => chip(k, () => { habit = k; play('pick'); arc(); focusFirst(); }))); }
  else if (step === 1) { $('#line').textContent = `You told the old keeper: ${habit.toLowerCase()}. What gets in the way?`; pick.replaceChildren(...Object.keys(BLOCK).map(k => chip(k, () => { play('chest'); arc(2, k); focusFirst(); if (innerWidth <= 820) $('#lightit').scrollIntoView({ block: 'end' }); })), Object.assign(make('button', 'text', () => { arc(0); focusFirst(); }), { textContent: 'Something else' })); }
  else { const [full, small] = HABIT[habit], [when, app] = BLOCK[block], rows = [['Do', full], ['When', when], ['Bad day', small], ['In the app', app]]; $('#line').textContent = open; dl.replaceChildren(...rows.flatMap(([a, b]) => { const t = make('dt'), d = make('dd'); t.textContent = a; d.textContent = b; return [t, d]; })); const light = Object.assign(make('button', 'btn', () => lit ? go('#end') : film()), { textContent: lit ? 'Step back and look' : 'Light the castle' }); light.style.marginTop = 0; pick.replaceChildren(light, Object.assign(make('button', 'text', () => { stop = ''; arc(0); focusFirst(); }), { textContent: 'Another habit' })); }
}
const focusFirst = () => $('#pick').firstChild?.focus({ preventScroll: true });
pickOne(0); portrait(true); $('#speech').textContent = '';

// ── scrolling decides where we are ──
// ── the film: the castle is lit, and nothing else is on the screen ──
let filming = false, high = false, since = 0; const timers = [];
function film() {
  if (filming || !W) return; lit = true; if (still.matches) { W.fire(true, true); arc(...plan); return go('#end'); }
  filming = true; since = performance.now(); document.body.classList.add('film'); W.frame(0, 0); W.go('castle'); W.fire(false, true); W.port('near', true); here = 'castle'; $('#end').scrollIntoView({ behavior: 'instant', block: 'center' }); score(true); if (!W.cine()) filmEnd();
}
function filmEnd() { if (!filming) return; filming = false; timers.splice(0).forEach(clearTimeout); score(false); document.body.classList.remove('film'); if (W.state.place === 'top') { high = true; here = 'castle'; document.body.classList.add('high'); } arc(...plan); cur = null; look(); }
const skipFilm = () => { if (filming && performance.now() - since > 1600) W.skip(); };
$('#skip').onclick = () => { if (filming) W.skip(); }; addEventListener('keydown', e => { if (filming && ['Escape', 'Enter', ' '].includes(e.key)) { e.preventDefault(); W.skip(); } }); addEventListener('touchmove', skipFilm, { passive: true });
addEventListener('wheel', e => { if (filming) e.preventDefault(); }, { passive: false });
function climb(up) { high = up; play(up ? 'pick' : 'next'); document.body.classList.add('cut'); setTimeout(() => { document.body.classList.toggle('high', up); W?.go(up ? 'top' : 'castle'); if (!up) { W?.fire(true, true); W?.port('reveal', true); } const e = cur; cur = null; if (e) arrive(e); setTimeout(() => document.body.classList.remove('cut'), 120); $(up ? '#descend' : '#climb').focus({ preventScroll: true }); }, still.matches ? 0 : 250); }
$('#climb').onclick = () => climb(true); $('#descend').onclick = () => climb(false);

const spots = [...document.querySelectorAll('[data-at]')]; let here = '', cur = null, turn = 0;
// on a phone the castle stands under the words and the two on the jetty above the buttons
const heroLift = e => { const h = innerHeight, y = scrollY, p = e.querySelector('p').getBoundingClientRect().bottom + y, b = e.querySelector('.btn').getBoundingClientRect().top + y; return -(Math.max(p + 10 + .206 * h, b - 6 - .228 * h) - h / 2) / h; };
function arrive(e, now) {
  if (cur !== e) hold(); cur = e; if (filming) return; if (high && e.id !== 'end') { high = false; document.body.classList.remove('high'); here = 'top'; } const { at, x, port, scrim } = e.dataset, wide = innerWidth > 820; document.documentElement.style.setProperty('--scrim', scrim ? 1 : 0); if (scrim) { $('#world').classList.toggle('dim', e.classList.contains('hero')); $('#world').classList.toggle('last', e.id === 'end'); }
  const card = e.querySelector('.card'), plain = e.classList.contains('hero') || e.classList.contains('end');
  W?.frame(wide ? +x : e.classList.contains('hero') && innerWidth >= 560 ? .15 : 0, wide ? (e.id === 'keeper' ? Math.min(.31, .13 + Math.max(0, card.offsetHeight - 200) / innerHeight * .75) : 0) : plain ? (e.id === 'end' ? -.1 : innerWidth < 560 ? heroLift(e) : -.04) : Math.min(.46, Math.max(.1, (card.offsetHeight + 16) / innerHeight - (at === 'castle' ? .13 : .262))), now);
  if (!W) return; if (e.id === 'keeper') { W.light(false); if (!met) { met = true; setTimeout(TALK.hello, still.matches ? 0 : 1500); } } else if (at !== 'harbour') give(); if (e.id === 'end' && !lit && !now) { setTimeout(() => { if (cur === e && !lit) film(); }, 500); }
  if (high) return; if (at === here) { if (port) W.port(port, now); return; } here = at; const mine = ++turn, move = () => { if (mine !== turn) return; W.go(at); if (port) W.port(port, true); W.rain(false); if (at === 'castle') W.fire(lit, true); setTimeout(() => document.body.classList.remove('cut'), 120); };
  if (now || still.matches) return move(); document.body.classList.add('cut'); setTimeout(move, 250);
}
const look = () => { const mid = innerHeight * (innerWidth > 820 ? .5 : .62); let best = null, d0 = 1e9; for (const e of spots) { const b = e.getBoundingClientRect(), d = Math.max(0, b.top - mid, mid - b.bottom); if (d < d0) { d0 = d; best = e; } } if (best && best !== cur) arrive(best); };
addEventListener('scroll', look, { passive: true }); addEventListener('resize', () => { const e = cur; cur = null; look(); if (!cur && e) arrive(e); });

try {
  const { createNight } = await import('./world.js'); W = await createNight({ canvas: $('#world canvas'), still, moves: 'art/', scenes: 'art/scenes/', onCatch: () => play('light'), onSwing: () => play('cut'), onPower: (c, hit) => play(hit ? c.id : 'gather'), onFilm: on => { if (!on) filmEnd(); } });
  W.alone(true); W.follow(who); cur = null; look(); const e = cur || spots[0]; here = ''; arrive(e, true); setTimeout(() => W.light(false), 6500); window.W = W;
} catch (e) { console.warn('The 3D town could not start, so the page shows a picture of it.', e); document.documentElement.classList.add('flat'); if (!met) { met = true; TALK.hello(); } }

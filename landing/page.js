// What the visitor can do on the landing page: tick the day, knock on doors, open chests, talk to ARC.
import { setup, play, hush } from './sound.js';
const $ = s => document.querySelector(s), still = matchMedia('(prefers-reduced-motion: reduce)'), make = (t, c, h = '') => { const e = document.createElement(t); if (c) e.className = c; e.innerHTML = h; return e; }, sum = a => a.reduce((p, c) => p + c, 0);
const button = (c, h, f) => { const b = make('button', c, h); b.type = 'button'; b.onclick = f; return b; };
let world = null, last = -1, mine = ''; const done = [0, 0, 0, 0], on = [0, 0, 0, 0, 0, 0];
setup($('#sound'), () => world?.night ?? 0);

// ── 1. today at the station ──
const TICK = '<i><svg viewBox="0 0 11 11" shape-rendering="crispEdges" aria-hidden="true"><path fill="#0d2d24" d="M1 5h2v2H1zM3 7h2v2H3zM5 5h2v2H5zM7 3h2v2H7zM9 1h2v2H9z"/></svg></i>';
const boxes = [], onward = Object.assign(make('a', 'text', 'See the town'), { href: '#t1' }), today = () => { const d = sum(done); $('#count').textContent = d === 4 ? 'Day clear!' : d ? `${d} of 4` : 'Try it: tick all 4'; onward.textContent = d === 4 ? 'Follow the train' : 'See the town'; boxes.forEach((b, i) => b.setAttribute('aria-checked', String(!!done[i]))); world?.ticks(d); world?.chest(0, d === 4 || chest === 0); building(); summary(); };
[['7:00', 'Drink water'], ['7:45', 'Morning walk'], ['10:30', 'Deep work'], ['20:30', 'Read 20 pages']].forEach(([t, n], i) => {
  const b = button('dep', `<time>${t}</time><span>${n}</span>${TICK}`, () => { done[i] ^= 1; play(done[i] ? 'tick' : 'untick'); today(); }); b.setAttribute('role', 'checkbox'); b.setAttribute('aria-checked', 'false'); boxes.push(b); $('#board').append(b);
});
{ const f = make('div', 'foot'); f.append(button('text', 'Reset demo', () => { done.fill(0); play('untick'); today(); }), onward); $('#board').append(f); }

// the day is done and the train is leaving: the page rides along to the street, unless the visitor takes over
function ride() {
  const y0 = scrollY, e = $('[data-shot=h0]'); if (still.matches || y0 > innerHeight * .35) return; let stop = false, t0 = 0; const off = () => { stop = true; }, ev = ['wheel', 'touchstart', 'pointerdown', 'keydown']; ev.forEach(n => addEventListener(n, off, { passive: true, once: true })); const end = () => ev.forEach(n => removeEventListener(n, off));
  setTimeout(() => requestAnimationFrame(function f(t) { if (stop || sum(done) < 4) return end(); t0 ||= t; const k = Math.min(1, (t - t0) / 3400), q = k * k * (3 - 2 * k), b = e.getBoundingClientRect(), y1 = b.top + scrollY + (b.height - innerHeight) / 2; scrollTo({ top: y0 + (y1 - y0) * q, behavior: 'instant' }); k < 1 ? requestAnimationFrame(f) : end(); }), 900);
}

// ── 2. the street: three neighbours say the excuse, HabitArc answers. Scrolling walks from door to door ──
const TALK = [
  [0, 'The student', 'I couldn’t focus. One video became ten.', 'Focus for 25 minutes', 'Pick one task and start a Focus block. Everything else waits until the timer ends.', 'distracted'],
  [3, 'The night owl', 'I forgot today. Again.', 'A reminder at your time', 'Every habit gets its own reminder, at the hour you would really do it.', 'forget'],
  [4, 'The app hopper', 'I quit five habit apps. Yours is next.', 'Quit, then come back', 'Your clear days are still counted after a gap, and a 2-minute version gets you moving again.', 'miss'],
];
const go = k => document.querySelector(`[data-shot=${k}]`).scrollIntoView({ block: 'center', behavior: still.matches ? 'auto' : 'smooth' });
let door = 0; const bubble = $('#bubble');
TALK.forEach(([h]) => { const d = make('div'); d.dataset.shot = `h${h}`; $('#doors').append(d); });
function talk() {
  const [h, who, excuse, title, text] = TALK[door]; $('#who').textContent = who; $('#excuse').textContent = `“${excuse}”`; $('#t1').textContent = title; $('#answer').textContent = text; $('#nth').textContent = `Door ${door + 1} of ${TALK.length}`;
  const me2 = button('', 'That’s me', () => { last = last === door ? -1 : door; play('pick'); talk(); if (!talked) hello(); }), on = last === door; me2.setAttribute('aria-pressed', String(on)); const next = door < TALK.length - 1 ? button('', 'Next door', () => go(`h${TALK[door + 1][0]}`)) : button('', 'Come to the cinema', () => go('gate')); $('#reply').replaceChildren(me2, next);
}
const knock = k => { const i = TALK.findIndex(t => `h${t[0]}` === k); if (i < 0) return; for (let j = 0; j <= i; j++) if (!on[TALK[j][0]]) { on[TALK[j][0]] = 1; world?.house(TALK[j][0], true); if (j === i) play('light'); } if (i !== door) { door = i; talk(); } };
function summary() { $('#sum').textContent = mine ? `And your light is on: ${mine}.` : 'Your house is the dark one. One habit turns its light on.'; world?.you(mine); }

// ── 3. the town square: two buildings, two screens of the app ──
const PLACE = { tower: ['Clock tower: Insights', 'See your whole week', 'Every row is a habit and every square is a day. The tower’s windows show it the same way.', 'vault', 'Next, the chests'], vault: ['Vault: Rewards', 'Finish days, open chests', 'They open after 1, 7, 14 and 30 clear days. Tap one to look inside.', 'arc', 'Next, talk to ARC'] };
const CHESTS = [['Spark chest', 30, 'First Clear'], ['Pulse chest', 70, 'Week Strong'], ['Nova chest', 140, 'Fortnight Arc'], ['Apex vault', 260, '30-Day Crest']]; let chest = -1, at = 'tower';
function building() {
  const [tag, title, text, to, next] = PLACE[at]; $('#place').textContent = tag; $('#t2').textContent = title; $('#here').textContent = at === 'vault' && chest >= 0 ? `${CHESTS[chest][0]}: +${CHESTS[chest][1]} XP and the “${CHESTS[chest][2]}” power.` : text; $('#on').replaceChildren(button('', next, () => go(to)));
}
{ const o = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const k = e.target.dataset.shot; if (PLACE[k]) { at = k; building(); } else knock(k); }), { rootMargin: '-50% 0px -49% 0px' }); document.querySelectorAll('.stops [data-shot]').forEach(e => o.observe(e)); }
const peek = i => { if (chest >= 0) world?.chest(chest, chest === 0 && sum(done) === 4); chest = chest === i ? -1 : i; if (chest >= 0) { world?.chest(chest, true); play('chest'); } building(); };

// ── 4. ARC: habit → what gets in the way → when → a plan that follows from the answers ──
const HABIT = { read: ['Reading', ['Read 20 pages', 'Read 10 pages', 'Read 5 pages', 'Read one page']], walk: ['A walk', ['Walk for 30 minutes', 'Walk for 15 minutes', 'Walk to the corner and back', 'Put your shoes on and step outside']], gym: ['Workouts', ['Work out for 45 minutes', 'Work out for 20 minutes', 'One set of each exercise', 'Ten squats']], study: ['Studying', ['Study for one hour', 'Study for 25 minutes', 'Finish one topic', 'Open the book and read one page']], sleep: ['Sleeping on time', ['Lights out by 10:30 PM', 'Lights out by 11 PM', 'Phone away by 11 PM', 'Phone out of reach when you lie down']] };
const BLOCK = { forget: ['I forget', 0, 'So the size is fine. It needs a cue.', t => `A reminder ${t}`.replace('when you usually have it', 'around the time you have it')], distracted: ['I get distracted', 1, 'Then we keep it short and do only this.', () => 'A 25-minute Focus block'], time: ['No time', 2, 'Then we plan for your busiest day.', () => 'A 2-minute version when it slips'], bored: ['I lose interest', 1, 'Then you should see it add up.', () => 'Your train, and a chest after 1, 7, 14 and 30 clear days'], miss: ['One miss and I stop', 2, 'One miss is normal. We make the day after it easy.', () => 'Your week, so you see the gap and the good days'], pile: ['Too much piled up', 2, 'Then one small habit, and the pile waits its turn.', () => 'Rescue Mode for the overdue tasks'] };
const WHEN = { early: ['Morning', 'Right after you brush your teeth', 'at 7:15 AM'], noon: ['Midday', 'Right after lunch', 'at 1:30 PM'], late: ['Evening', 'Right after dinner', 'at 8:30 PM'], any: ['It changes', 'After the first tea or coffee of the day', 'when you usually have it'] };
const me = { habit: '', block: '', when: '', size: 0 }; let typing = 0, talked = false, seen = false;
const mood = m => world?.arc(m);
function say(line, choices, o = {}) {
  const p = $('#say'), pick = $('#pick'), plan = $('#plan'); clearInterval(typing); plan.hidden = !o.plan; if (o.plan) plan.replaceChildren(...o.plan.flatMap(([a, b]) => { const t = make('dt'), d = make('dd'); t.textContent = a; d.textContent = b; return [t, d]; }));
  pick.replaceChildren(...(o.link ? [Object.assign(make('a', 'go', o.link), { href: '../Onboarding.html' })] : []), ...choices.map(([t, f]) => button('', t, () => { talked = true; play('pick'); f(); }))); if (o.focus !== false && talked) pick.firstChild?.focus({ preventScroll: true }); if (o.reveal) { const low = $('.talk').getBoundingClientRect().bottom - innerHeight + 14; if (low > 0) scrollBy({ top: low, behavior: still.matches ? 'auto' : 'smooth' }); }
  if (still.matches || !seen) { p.textContent = line; return; }
  const a = make('span'), b = make('span'); b.style.opacity = 0; b.textContent = line; p.replaceChildren(a, b); let n = 0; mood('talk'); typing = setInterval(() => { n += 2; a.textContent = line.slice(0, n); b.textContent = line.slice(n); if (n % 6 === 0) play('blip'); if (n >= line.length) { clearInterval(typing); mood(o.mood ?? 'idle'); } }, 34);
}
const askHabit = (line = 'Which habit keeps slipping?') => say(line, Object.entries(HABIT).map(([k, [n]]) => [n, () => { me.habit = k; if (me.block) return k === 'sleep' ? plan() : askWhen(); askBlock(); }]), { mood: talked ? 'idle' : 'wave' });
const askBlock = () => say({ read: 'Reading, good. What usually gets in the way?', walk: 'A walk is a good one to fix first. What stops you?', gym: 'Workouts. What happens on the days you skip?', study: 'Studying. What gets in the way?', sleep: 'Sleep helps every other habit. What keeps you up?' }[me.habit], Object.entries(BLOCK).map(([k, [n]]) => [n, () => { me.block = k; me.habit === 'sleep' ? plan() : askWhen(); }]), { mood: 'think' });
const askWhen = () => say(`${BLOCK[me.block][2]} When is your day calmest?`, Object.entries(WHEN).map(([k, [n]]) => [n, () => { me.when = k; plan(); }]), { mood: 'think' });
function plan(line) {
  const [, sizes] = HABIT[me.habit], b = BLOCK[me.block], s = me.habit === 'sleep'; if (!line) me.size = b[1]; const [, anchor, at] = s ? ['', 'When you plug your phone in, away from the bed', 'at 10:15 PM'] : WHEN[me.when], end = sizes.length - 1; mine = `${sizes[me.size][0].toLowerCase()}${sizes[me.size].slice(1)}, ${anchor[0].toLowerCase()}${anchor.slice(1)}`; summary();
  const first = s ? `${b[2]} Here is a plan for tonight.` : 'Here is a plan that fits that. One habit, one cue, and a small version for bad days.';
  say(line ?? first, [['See my house', () => go('town')], ...(me.size < end ? [['Make it smaller', () => { me.size++; plan(me.size === end ? 'That is as small as it goes. It still counts as a check-in.' : 'Smaller is fine. You can always do more than the plan.'); }]] : []), ...(s ? [] : [['Another time', () => { const k = Object.keys(WHEN); me.when = k[(k.indexOf(me.when) + 1) % k.length]; plan(`Moved. ${WHEN[me.when][1]} works too.`); }]]), ['Another habit', () => { Object.assign(me, { habit: '', block: '', when: '' }); askHabit('Sure. One at a time, though. Which one?'); }]],
    { mood: 'happy', reveal: true, link: 'Start with this', plan: [['Do', sizes[me.size]], ['When', me.when === 'any' && !s ? anchor : `${anchor}, ${at}`], ...(me.size < end ? [['Bad day', sizes[end]]] : []), ['In the app', b[3](at)]] });
}
function hello() {
  const h = last >= 0 ? TALK[last] : null, d = sum(done); Object.assign(me, { habit: '', block: '', when: '' });
  if (h) { me.block = h[5]; return askHabit(`Hi, I’m ARC. “${h[2]}” You said that’s you too. Which habit does it happen with?`); }
  say(d === 4 ? 'Hi, I’m ARC, the station master. You cleared a whole day back there. Which habit would you like to keep?' : 'Hi, I’m ARC, the station master. I turn “tomorrow” into a plan. Which habit keeps slipping?', Object.entries(HABIT).map(([k, [n]]) => [n, () => { me.habit = k; askBlock(); }]), { mood: 'wave' });
}
// ── 5. the cinema: the film starts quietly once you are inside, and stops when you leave ──
const film = $('#film'), inside = () => film.dataset.in === '1', run = () => film.play().catch(() => { film.muted = true; return film.play().catch(() => { }); });
function booth() {
  const b = (t, f) => button('', t, f), full = film.requestFullscreen || film.webkitEnterFullscreen; hush(!film.paused && !film.muted);
  $('#booth').replaceChildren(b(film.ended ? 'Play again' : film.paused ? 'Play' : 'Pause', () => { if (film.paused) { film.muted = false; run(); } else film.pause(); }), b(film.muted ? 'Sound on' : 'Sound off', () => { film.muted = !film.muted; if (!film.muted) run(); }), ...(full ? [b('Full screen', () => { full.call(film); film.muted = false; run(); })] : []), b('Next, the town', () => go('tower')));
}
$('#enter').onclick = () => go('cinema');
['play', 'pause', 'ended', 'volumechange'].forEach(n => film.addEventListener(n, booth)); booth();
new IntersectionObserver(([e]) => { const v = e.isIntersecting; if (v === inside()) return; film.dataset.in = v ? '1' : '0'; if (!v) film.pause(); else if (!still.matches) { film.muted = $('#sound').getAttribute('aria-pressed') !== 'true'; run(); } }, { threshold: .6 }).observe($('.cinema'));
new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); for (let i = 0; i < 6; i++) if (!on[i]) { on[i] = 1; world?.house(i, true); } } }, { threshold: .3 }).observe($('.town'));

new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); seen = true; hello(); } }, { threshold: .4 }).observe($('.talk')); hello(); talk(); building(); summary();

try {
  const { createWorld } = await import('./world.js'); world = await createWorld({ canvas: $('#world'), stops: [...document.querySelectorAll('[data-shot]')], still, film, onChest: peek, onEvent: e => { play(e); if (e === 'leave') ride(); }, onTalk: (i, x, y) => { const v = i >= 0 && i === TALK[door][0]; bubble.classList.toggle('up', v); if (v) { const w = bubble.offsetWidth, l = Math.max(12, Math.min(innerWidth - w - 12, x - w * (i % 2 ? .72 : .28))); bubble.style.transform = `translate(${l.toFixed(1)}px,${Math.max(10, y - bubble.offsetHeight - 14).toFixed(1)}px)`; bubble.style.setProperty('--tip', `${(x - l).toFixed(0)}px`); } } });
  world.ticks(sum(done)); world.you(mine); on.forEach((v, i) => v && world.house(i, true)); if (chest >= 0) world.chest(chest, true); window.__world = world;
} catch (e) { console.warn('The 3D town could not start, so the page shows pictures of it.', e); document.documentElement.classList.add('flat'); document.documentElement.dataset.world = 'flat'; }

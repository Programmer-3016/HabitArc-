// Today greeting "typing" quote bubble. Pure line picker + a tiny DOM mount.
// Frontend only: reads real progress from HabitArc, never sends anything anywhere.

const LINES = {
  empty: ['Add one tiny habit. Momentum starts small.'],
  start: [
    'Start small. One check-in beats a plan.',
    'First check-in sets the tone for today.',
    'Pick the easiest one. Begin there.',
  ],
  mid: [
    '{n} more and today is yours.',
    '{n} to go. You are closer than you think.',
    'Keep the chain going. {n} left today.',
  ],
  late: [
    'Still time tonight. Save your streak.',
    'One more before bed keeps the streak alive.',
    'Night check-in? Your streak says yes.',
  ],
  done: [
    'All clear. Chest earned. Rest well.',
    'Day cleared. Protect it again tomorrow.',
    'Streak locked in. See you tomorrow.',
  ],
};

export function pickQuote({ total = 0, completed = 0, hour = 12, seed = 0 } = {}) {
  let bucket;
  if (total <= 0) bucket = 'empty';
  else if (completed >= total) bucket = 'done';
  else if (hour >= 20) bucket = 'late';
  else if (completed === 0) bucket = 'start';
  else bucket = 'mid';
  const pool = LINES[bucket];
  const line = pool[Math.abs(Math.trunc(seed)) % pool.length];
  const left = Math.max(0, total - completed);
  return line.replace('{n}', String(left));
}

let controller = null;

export function mountTodayQuote() {
  const box = document.getElementById('ha-today-quote');
  if (!box || !window.HabitArc?.getTodayProgress) return;
  if (controller && controller.box === box && box.isConnected) {
    controller.refresh();
    return;
  }
  controller?.destroy?.();

  const ghost = box.querySelector('.ha-today-quote-ghost');
  const typed = box.querySelector('.ha-today-quote-typed');
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  let current = '';
  let timer = 0;
  let caretTimer = 0;

  function show(text) {
    if (text === current) return;
    current = text;
    clearInterval(timer);
    clearTimeout(caretTimer);
    ghost.textContent = text;
    box.setAttribute('aria-label', text);
    if (reduced?.matches) {
      typed.textContent = text;
      box.dataset.typing = 'false';
      return;
    }
    typed.textContent = '';
    box.dataset.typing = 'true';
    let i = 0;
    timer = setInterval(() => {
      i += 1;
      typed.textContent = text.slice(0, i);
      if (i >= text.length) {
        clearInterval(timer);
        caretTimer = setTimeout(() => { box.dataset.typing = 'false'; }, 1100);
      }
    }, 24);
  }

  function refresh() {
    if (!box.isConnected) { destroy(); return; }
    const p = window.HabitArc.getTodayProgress();
    const now = new Date();
    const day = Math.floor(now.getTime() / 86400000);
    show(pickQuote({
      total: p.total,
      completed: p.completed,
      hour: now.getHours(),
      seed: day + p.completed,
    }));
  }

  function destroy() {
    clearInterval(timer);
    clearTimeout(caretTimer);
    if (controller?.box === box) controller = null;
    if (window.HabitArcTodayQuote === controller) window.HabitArcTodayQuote = null;
  }

  controller = { box, refresh, destroy };
  window.HabitArcTodayQuote = controller;
  refresh();
}

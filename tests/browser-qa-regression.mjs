// Zero-dependency real-browser QA regression check over Chrome DevTools Protocol.
// Verifies mobile font-blocked layout, cross-tab completion sync, shared AudioContext reuse,
// offline missing-habit recovery, celebration overlay dismissal, and all 8 themes.
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { spawn, execFileSync } from 'node:child_process';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const MIME = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.webmanifest': 'application/manifest+json'
};
const ALL_THEMES = ['light', 'dark', 'sage', 'forest', 'midnight', 'ocean', 'purple', 'sunset'];

function findBrowserExecutable() {
  const candidates = [
    process.env.CHROME_PATH,
    process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser'
  ].filter(Boolean);

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) return candidate;
  }

  for (const cmd of ['google-chrome', 'chromium', 'chromium-browser', 'chrome', 'msedge']) {
    try {
      const locator = process.platform === 'win32' ? 'where' : 'which';
      const resolved = execFileSync(locator, [cmd], { stdio: ['ignore', 'pipe', 'ignore'] })
        .toString()
        .split(/\r?\n/)
        .map(line => line.trim())
        .find(Boolean);
      if (resolved && fs.existsSync(resolved)) return resolved;
    } catch {
      // Check next binary candidate.
    }
  }

  throw new Error('Could not find Chrome/Chromium/Edge. Set CHROME_PATH to run browser QA tests.');
}

const browserBin = findBrowserExecutable();
const screenshotDir = process.env.QA_SCREENSHOT_DIR ? path.resolve(process.env.QA_SCREENSHOT_DIR) : '';
if (screenshotDir) fs.mkdirSync(screenshotDir, { recursive: true });

const server = http.createServer((req, res) => {
  const clean = decodeURIComponent(new URL(req.url, 'http://127.0.0.1').pathname).slice(1) || 'index.html';
  if (clean === 'firebase-auth.js') {
    res.writeHead(200, { 'Content-Type': 'text/javascript' });
    res.end('throw new Error("Offline browser QA test: Firebase intentionally disabled");');
    return;
  }
  const target = path.resolve(ROOT, clean);
  if (!target.startsWith(path.resolve(ROOT)) || !fs.existsSync(target) || fs.statSync(target).isDirectory()) {
    res.writeHead(404);
    res.end('Not found');
    return;
  }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(target)] || 'application/octet-stream' });
  fs.createReadStream(target).pipe(res);
});

await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const base = `http://127.0.0.1:${server.address().port}`;
const userDir = fs.mkdtempSync(path.join(os.tmpdir(), 'habitarc-qa-'));
let proc;
let ws;

try {
  proc = spawn(
    browserBin,
    [
      '--headless=new',
      '--remote-debugging-port=0',
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-background-networking',
      `--user-data-dir=${userDir}`,
      'about:blank'
    ],
    { stdio: ['ignore', 'pipe', 'pipe'] }
  );

  const wsUrl = await new Promise((resolve, reject) => {
    let stderr = '';
    const timer = setTimeout(() => reject(new Error(stderr || 'Timed out waiting for Chrome CDP endpoint')), 12000);
    const onData = chunk => {
      stderr += chunk.toString();
      const match = stderr.match(/DevTools listening on (ws:\/\/\S+)/);
      if (match) {
        clearTimeout(timer);
        resolve(match[1]);
      }
    };
    proc.stderr.on('data', onData);
    proc.stdout.on('data', onData);
  });

  const targets = await (await fetch(wsUrl.replace('ws://', 'http://').replace(/\/devtools.*/, '/json/list'))).json();
  ws = new WebSocket(targets.find(t => t.type === 'page').webSocketDebuggerUrl);
  await new Promise(resolve => ws.addEventListener('open', resolve, { once: true }));

  let msgId = 1;
  const pending = new Map();
  const errors = [];
  let blockFonts = false;
  let blockedFontReqs = 0;
  const blockedReqIds = new Map();

  ws.addEventListener('message', ev => {
    const data = JSON.parse(ev.data);
    if (data.id && pending.has(data.id)) {
      pending.get(data.id).resolve(data.result);
      pending.delete(data.id);
    } else if (data.method === 'Runtime.exceptionThrown') {
      const ex = data.params.exceptionDetails;
      const msg = `${ex?.url || ''}:${ex?.lineNumber ?? ''} ${ex?.exception?.description || ex?.text || 'Runtime exception'}`;
      if (!/Offline browser QA test: Firebase intentionally disabled/.test(msg)) {
        errors.push(msg);
      }
    } else if (data.method === 'Network.requestWillBeSent') {
      if (blockFonts && /fonts\.(googleapis|gstatic)\.com/i.test(data.params.request.url)) {
        blockedReqIds.set(data.params.requestId, data.params.request.url);
      }
    } else if (data.method === 'Network.loadingFailed') {
      if (blockedReqIds.has(data.params.requestId)) blockedFontReqs++;
    }
  });

  const cdp = (method, params = {}) => new Promise(resolve => {
    const id = msgId++;
    pending.set(id, { resolve });
    ws.send(JSON.stringify({ id, method, params }));
  });

  const ev = async expression => {
    const res = await cdp('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (res.exceptionDetails) {
      throw new Error(`${res.exceptionDetails.text}: ${res.exceptionDetails.exception?.description || ''}`);
    }
    return res.result?.value;
  };

  const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
  const go = async url => {
    await cdp('Page.navigate', { url });
    await sleep(850);
  };
  const saveShot = async name => {
    if (!screenshotDir) return;
    const shot = await cdp('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(screenshotDir, name), Buffer.from(shot.data, 'base64'));
  };

  await cdp('Page.enable');
  await cdp('Runtime.enable');
  await cdp('Network.enable');
  await cdp('Network.setBlockedURLs', { urls: ['*fonts.googleapis.com*', '*fonts.gstatic.com*'] });
  await cdp('Page.addScriptToEvaluateOnNewDocument', {
    source: `const originalQaFetch = window.fetch.bind(window);
    window.qaWeatherRequests = [];
    window.fetch = (input, options = {}) => {
      const url = String(input?.url ?? input);
      if (url.startsWith('https://get.geojs.io/')) {
        window.qaWeatherRequests.push({ url, credentials: options.credentials, referrer: options.referrerPolicy });
        return Promise.resolve(Response.json({ latitude: '0', longitude: '35.17' }));
      }
      if (url.startsWith('https://api.open-meteo.com/')) {
        window.qaWeatherRequests.push({ url, credentials: options.credentials, referrer: options.referrerPolicy });
        return Promise.resolve(Response.json({ current: { weather_code: 61, precipitation: 0.6 } }));
      }
      return originalQaFetch(input, options);
    };
    if (!localStorage.getItem('habitarc_data')) localStorage.setItem('habitarc_data', JSON.stringify({
      onboardingComplete: true,
      habits: [
        { id: 'h1', name: 'Read 20 pages', icon: 'menu_book', category: 'Learning', repeat: ['sun','mon','tue','wed','thu','fri','sat'], createdAt: '2026-11-01', completions: {} },
        { id: 'h2', name: 'Workout', icon: 'fitness_center', category: 'Health', repeat: ['sun','mon','tue','wed','thu','fri','sat'], createdAt: '2026-11-01', completions: {} }
      ],
      completionHistory: {},
      settings: { userName: 'Sarthak', theme: 'light', cleanThemeChosen: true }
    }));`
  });

  // 1) Font-blocked mobile:true overflow checks at 390px and 320px before any font/SW caching
  blockedFontReqs = 0;
  blockFonts = true;
  for (const width of [390, 320]) {
    await cdp('Emulation.setDeviceMetricsOverride', { width, height: 844, deviceScaleFactor: 2, mobile: true });
    for (const page of ['Dashboard.html', 'Habits.html', 'Arc_AI.html', 'Leaderboard.html', 'Insights.html', 'Notes.html', 'Habit_Detail.html?id=h1', 'Add_Habit.html', 'Settings.html', 'Profile.html']) {
      await go(`${base}/${page}`);
      const metrics = await ev(`({ vw: innerWidth, sw: document.documentElement.scrollWidth })`);
      assert.ok(metrics.vw <= width && metrics.sw <= width, `${page} font-blocked overflow at ${width}px: ${JSON.stringify(metrics)}`);
      if (page === 'Dashboard.html') {
        const scenery = await ev(`(async () => {
          for (let i = 0; i < 40; i++) {
            const c = document.querySelector('.ha-s1-card');
            if (window.HabitArcScenery && c?.dataset.s1Weather === 'rain') break;
            await new Promise(r => setTimeout(r, 25));
          }
          const card = document.querySelector('.ha-s1-card');
          return {
            weather: card?.dataset.s1Weather,
            loaded: [...card.querySelectorAll('.ha-s1-sky-plate')].every(img => img.naturalWidth > 0),
            calls: window.qaWeatherRequests,
            cache: JSON.parse(localStorage.getItem('habitarc_local_weather_v1')),
            cardFits: card.scrollWidth <= card.clientWidth
          };
        })()`);
        assert.equal(scenery.weather, 'rain', 'mock local weather renders rain and survives navigation');
        assert.equal(scenery.loaded, true, 'Blossom Bay artwork loads');
        assert.equal(scenery.cardFits, true, 'Sunset Express and summary fit inside the hero');
        assert.deepEqual(Object.keys(scenery.cache).sort(), ['ts', 'wx'], 'weather cache does not retain coordinates');
        if (width === 390) {
          assert.equal(scenery.calls.length, 2);
          assert.match(scenery.calls[1].url, /latitude=0\.0&longitude=35\.2/);
          assert.ok(scenery.calls.every(call => call.credentials === 'omit' && call.referrer === 'no-referrer'));
        } else {
          assert.equal(scenery.calls.length, 0, 'fresh weather is not fetched again');
        }
        await cdp('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
        const still = await ev(`(async () => {
          window.HabitArcScenery.setPreview({ hour: 23, weather: 'snow' });
          const canvas = document.getElementById('ha-s1-sky-canvas');
          const frame = canvas.toDataURL();
          await new Promise(resolve => setTimeout(resolve, 180));
          return frame === canvas.toDataURL() && document.querySelector('.ha-s1-card').dataset.s1Weather === 'snow';
        })()`);
        assert.equal(still, true, 'reduced-motion weather is static');
        const phases = [[7,'clear'],[13,'clear'],[18.8,'clear'],[23,'clear'],
          [13,'rain'],[18.8,'rain'],[23,'rain'],[13,'storm'],[13,'snow'],[13,'fog']];
        const filters = new Set();
        for (const [hour, weather] of phases) {
          const frame = await ev(`(async () => {
            window.HabitArcScenery.setPreview(${JSON.stringify({ hour, weather })});
            const image = document.querySelector('.ha-s1-sky-plate');
            await image.decode();
            const style = getComputedStyle(image);
            return {filter:style.filter, opacity:style.opacity, src:image.currentSrc,
              weather:document.querySelector('.ha-s1-card').dataset.s1Weather};
          })()`);
          assert.match(frame.src, /blossom-bay\.webp$/);
          assert.equal(frame.opacity, '1');
          assert.equal(frame.weather, weather);
          assert.notEqual(frame.filter, 'none');
          filters.add(frame.filter);
        }
        assert.equal(filters.size, phases.length, 'Distinct lighting across weather and solar phases');
        await cdp('Emulation.setEmulatedMedia', { features: [] });
        await ev(`window.HabitArcScenery.setPreview()`);
      }
    }
    if (width === 320 || width === 390) {
      await go(`${base}/Add_Habit.html`);
      const addHabitCheck = await ev(`(() => {
        const sub = document.getElementById('habit-form-submit')?.getBoundingClientRect();
        const cancel = document.getElementById('habit-form-cancel')?.getBoundingClientRect();
        const nameInp = document.getElementById('habit-name-input')?.getBoundingClientRect();
        return {
          subRightOk: Boolean(sub && sub.right <= innerWidth + 1 && sub.left >= 0),
          cancelLeftOk: Boolean(cancel && cancel.left >= 0 && cancel.right <= innerWidth + 1),
          inputFit: Boolean(nameInp && nameInp.right <= innerWidth + 1)
        };
      })()`);
      assert.equal(addHabitCheck.subRightOk, true, `Add_Habit submit fits ${width}px viewport`);
      assert.equal(addHabitCheck.cancelLeftOk, true, `Add_Habit cancel fits ${width}px viewport`);
      assert.equal(addHabitCheck.inputFit, true, `Add_Habit name input fits ${width}px viewport`);
    }
    await go(`${base}/Habits.html`);
    for (const mode of ['tasks', 'day', 'habits']) {
      await ev(`document.querySelector('[data-plan-mode="${mode}"]')?.click()`);
      await sleep(150);
      const metrics = await ev(`({ vw: innerWidth, sw: document.documentElement.scrollWidth })`);
      assert.ok(metrics.vw <= width && metrics.sw <= width, `Habits (${mode}) font-blocked overflow at ${width}px: ${JSON.stringify(metrics)}`);
    }
    if (width === 390) await saveShot('habits-390-fontblocked.png');
    await go(`${base}/Arc_AI.html`);
    if (width === 390) {
      const materialLoaded = await ev(`[...document.fonts].filter(f => /Material/i.test(f.family) && f.status === 'loaded').length`);
      assert.equal(materialLoaded, 0, 'Confirmed Material Symbols font stayed blocked during mobile font-blocked check');
      await saveShot('arc-390-fontblocked.png');
    }
    await ev(`document.querySelector('#arc-zen-home').classList.add('hidden'); document.querySelector('#arc-thread-view').classList.remove('hidden');`);
    await sleep(100);
    const arcThread = await ev(`({ vw: innerWidth, sw: document.documentElement.scrollWidth })`);
    assert.ok(arcThread.vw <= width && arcThread.sw <= width, `Arc_AI thread font-blocked overflow at ${width}px: ${JSON.stringify(arcThread)}`);
  }
  blockFonts = false;
  await cdp('Network.setBlockedURLs', { urls: [] });
  assert.ok(blockedFontReqs > 0, 'Confirmed Google Fonts requests were blocked during test');

  // 1b) Tablet (768px) & Desktop (1366px) A-Z layout alignment & overflow checks
  const allShellPages = ['Dashboard.html', 'Habits.html', 'Arc_AI.html', 'Leaderboard.html', 'Insights.html', 'Notes.html', 'Habit_Detail.html?id=h1', 'Add_Habit.html', 'Settings.html', 'Profile.html', 'privacy.html', 'offline.html'];
  await cdp('Emulation.setDeviceMetricsOverride', { width: 768, height: 1024, deviceScaleFactor: 1, mobile: true });
  for (const page of allShellPages) {
    await go(`${base}/${page}`);
    const m = await ev(`({ vw: innerWidth, sw: document.documentElement.scrollWidth })`);
    assert.ok(m.vw <= 768 && m.sw <= 768, `${page} overflow at 768px tablet: ${JSON.stringify(m)}`);
  }

  await cdp('Emulation.setDeviceMetricsOverride', { width: 1366, height: 900, deviceScaleFactor: 1, mobile: false });
  for (const page of allShellPages) {
    await go(`${base}/${page}`);
    const m = await ev(`({ vw: innerWidth, sw: document.documentElement.scrollWidth })`);
    assert.ok(m.vw <= 1366 && m.sw <= 1366, `${page} overflow at 1366px desktop: ${JSON.stringify(m)}`);
  }
  await go(`${base}/Dashboard.html`);
  const hdrAlign = await ev(`(() => {
    const links = [...document.querySelectorAll('header.md\\\\:block nav a')].map(a => {
      const r = a.getBoundingClientRect();
      return { text: a.textContent.trim(), top: r.top, height: r.height };
    });
    const tops = links.map(l => l.top);
    const heights = links.map(l => l.height);
    return {
      count: links.length,
      maxTopSpread: Math.max(...tops) - Math.min(...tops),
      maxHeightSpread: Math.max(...heights) - Math.min(...heights)
    };
  })()`);
  assert.equal(hdrAlign.count, 6, 'Desktop header shows all 6 primary tabs');
  assert.ok(hdrAlign.maxTopSpread <= 1.5, `Desktop header tabs must align vertically (spread ${hdrAlign.maxTopSpread}px)`);
  assert.ok(hdrAlign.maxHeightSpread <= 1.5, `Desktop header tabs must share uniform height (spread ${hdrAlign.maxHeightSpread}px)`);

  await go(`${base}/Habits.html`);
  const planAlign = await ev(`(() => {
    const modes = document.querySelector('.ha-plan-modes');
    const parent = modes?.parentElement;
    if (!modes || !parent) return { ratio: 0 };
    return { ratio: modes.getBoundingClientRect().width / parent.getBoundingClientRect().width };
  })()`);
  assert.ok(planAlign.ratio >= 0.95, `Habits mode switcher spans full desktop column (ratio ${planAlign.ratio.toFixed(2)})`);

  await go(`${base}/Notes.html`);
  const notesToolbarGap = await ev(`(() => {
    const s = document.querySelector('.notes-search')?.getBoundingClientRect();
    const f = document.querySelector('.notes-filters')?.getBoundingClientRect();
    if (!s || !f) return { gap: 999 };
    return { gap: Math.round(f.left - s.right) };
  })()`);
  assert.ok(notesToolbarGap.gap <= 32 && notesToolbarGap.gap >= 0, `Notes search fills desktop toolbar cleanly (gap ${notesToolbarGap.gap}px)`);

  // Review fixes: avoid a false backup/score/rank and keep Plan controls contextual.
  await cdp('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await ev(`document.getElementById('new-note').click()`);
  assert.equal(await ev(`document.getElementById('np-save-status').textContent`), 'New note');
  assert.equal(await ev(`document.getElementById('np-backup-status').textContent`), '', 'Blank unsaved note makes no save claim');
  assert.equal(await ev(`document.getElementById('np-backup-banner').hidden`), true);
  assert.equal(await ev(`getComputedStyle(document.querySelector('.notes-accessory button')).flexDirection`), 'column', 'Note actions use the stacked icons from the reference');
  await saveShot('v171-notes-390.png');
  await go(base + '/Insights.html');
  assert.match(await ev(`document.getElementById('metric-progress').textContent`), /^(?:0%|—)$/);
  assert.match(await ev(`document.getElementById('ha-insights-v1-summary').textContent`), /No check-ins logged/);
  assert.equal(await ev(`getComputedStyle(document.getElementById('metric-trend-pill')).display`), 'none', 'Unrecorded history does not show a delta');
  assert.equal(await ev(`document.getElementById('ha-insights-first-checkin').getAttribute('href')`), 'Dashboard.html');
  assert.equal(await ev(`getComputedStyle(document.getElementById('ha-insights-28d-grid')).gridTemplateColumns.split(' ').length`), 7, 'Empty monthly history renders four rows of seven');
  await saveShot('v171-insights-390.png');
  await go(base + '/Arc_AI.html');
  assert.equal(await ev(`document.getElementById('arc-card-priority').dataset.priorityMode`), 'today');
  assert.equal(await ev(`document.getElementById('arc-priority-title').textContent`), 'Make your first check-in');
  assert.equal(await ev(`document.getElementById('arc-extra-actions').open`), false, 'Additional actions stay available without crowding the starter state');
  assert.equal(await ev(`getComputedStyle(document.querySelector('#arc-card-priority .ha-arc-spot-body')).flexDirection`), 'column');
  await saveShot('v171-arc-390.png');
  await go(base + '/Habits.html');
  await ev(`document.querySelector('[data-plan-mode="tasks"]').click()`);
  assert.equal(await ev(`document.getElementById('ha-plan-v1-add').textContent.trim()`), '+ Task');
  await ev(`document.getElementById('ha-plan-v1-add').click()`);
  assert.equal(await ev(`document.getElementById('ha-task-dialog').open`), true);
  await ev(`document.getElementById('ha-task-dialog').close(); document.querySelector('[data-plan-mode="day"]').click();`);
  assert.equal(await ev(`document.getElementById('ha-day-v1-focus-title').textContent`), 'Focus Mode');
  assert.ok(await ev(`document.getElementById('ha-day-unified-card').getBoundingClientRect().bottom <= document.getElementById('ha-day-v1-focus-banner').getBoundingClientRect().top`));
  assert.ok(await ev(`document.querySelector('.ha-day-v1-row .ha-day-v1-item-icon').getBoundingClientRect().left < document.querySelector('.ha-day-v1-row .ha-day-v1-box').getBoundingClientRect().left`));
  assert.ok(await ev(`document.getElementById('ha-day-v1-focus-banner').getBoundingClientRect().bottom <= document.querySelector('.ha-dock-arc').getBoundingClientRect().top`), 'Focus Mode stays clear of the mobile ARC tab');
  assert.ok(await ev(`!document.getElementById('ha-arc-fab').getBoundingClientRect().width && document.querySelector('.ha-dock-arc').getBoundingClientRect().width >= 44`), 'ARC uses the dock instead of covering Calendar controls');
  await saveShot('v171-calendar-390.png');
  await go(base + '/Leaderboard.html');
  assert.equal(await ev(`document.getElementById('league-view').dataset.solo`), 'true');
  assert.equal(await ev(`getComputedStyle(document.querySelector('.lb-standings')).display`), 'none', 'Single-member standings are not shown as a competitive league');
  assert.equal(await ev(`document.querySelectorAll('#lb-solo-rules .lb-solo-rule-row').length`), 2, 'Solo XP rules appear on their own card');
  assert.ok(await ev(`document.getElementById('league-footer').textContent.includes('Habit names stay private') && !document.getElementById('league-footer').textContent.includes('pts/check')`), 'Solo League footer avoids repeating check-in XP rules');
  assert.ok(await ev(`(async () => { const bot = document.querySelector('.lb-solo-buddy-img'); await bot.decode(); return bot.src.endsWith('/icons/habitarc-pixel-bot.svg') && bot.getBoundingClientRect().width >= 64; })()`), 'Solo League draws the new full-body mascot');
  assert.ok(await ev(`['#lb-solo-chests', '.lb-view-switch'].every(selector => { const css = getComputedStyle(document.querySelector(selector)); return css.borderTopWidth === '2px' && css.boxShadow !== 'none'; })`), 'League controls use the existing outlined keycap style');
  assert.ok(await ev(`(() => { const root = document.documentElement; const prev = root.dataset.theme; root.dataset.theme = 'dark'; const c = getComputedStyle(document.getElementById('lb-solo-xp')).color; root.dataset.theme = prev; return c !== 'rgb(18, 18, 21)'; })()`), 'Solo XP badge ink adapts in dark theme');
  await saveShot('v173-league-buttons-390.png');
  await saveShot('v171-league-390.png');
  await ev(`document.getElementById('lb-solo-chests').click()`);
  assert.equal(await ev(`document.getElementById('treasures').hidden`), false);

  // 2) Cross-tab stale-button undo guard + focus + StorageEvent refresh across Habits, Dashboard, Habit_Detail
  await cdp('Emulation.setDeviceMetricsOverride', { width: 1366, height: 900, deviceScaleFactor: 1, mobile: false });
  for (const [pageName, sel] of [
    ['Habits.html', '.habit-toggle[data-id="h1"]'],
    ['Dashboard.html', '.habit-toggle[data-id="h1"]'],
    ['Habit_Detail.html?id=h1', '#complete-today-btn']
  ]) {
    await go(`${base}/${pageName}`);
    await ev(`HabitArc.uncompleteHabit('h1'); document.querySelector('#haSrCtaBtn')?.click();`);
    await sleep(100);
    await ev(`window.dispatchEvent(new CustomEvent('habitarc:data-changed', { detail: { source: 'user-cache' } }))`);
    assert.equal(await ev(`document.querySelector('${sel}').getAttribute('aria-pressed')`), 'false', `${pageName}: starts unchecked`);

    await ev(`(() => {
      const d = JSON.parse(localStorage.getItem('habitarc_data'));
      const today = HabitArc.today();
      const h = d.habits.find(x => x.id === 'h1');
      h.completions = h.completions || {};
      h.completions[today] = true;
      d.completionHistory = d.completionHistory || {};
      const now = new Date().toISOString();
      d.completionHistory['h1_' + today] = { id: 'h1_' + today, habitId: 'h1', date: today, status: 'completed', completedAt: now, updatedAt: now };
      localStorage.setItem('habitarc_data', JSON.stringify(d));
    })()`);
    assert.equal(await ev(`HabitArc.isCompletedToday('h1')`), true);
    assert.equal(await ev(`document.querySelector('${sel}').getAttribute('aria-pressed')`), 'false', `${pageName}: button reflects stale tab state before click`);

    await ev(`document.querySelector('${sel}').click()`);
    assert.equal(await ev(`HabitArc.isCompletedToday('h1')`), true, `${pageName}: stale click must not undo completed habit`);
    assert.equal(await ev(`document.querySelector('${sel}').getAttribute('aria-pressed')`), 'true', `${pageName}: button resyncs to completed`);

    await ev(`(() => {
      const d = JSON.parse(localStorage.getItem('habitarc_data'));
      const today = HabitArc.today();
      const h = d.habits.find(x => x.id === 'h1');
      if (h.completions) delete h.completions[today];
      d.completionHistory['h1_' + today] = { id: 'h1_' + today, habitId: 'h1', date: today, status: 'not_completed', completedAt: null, updatedAt: new Date().toISOString() };
      localStorage.setItem('habitarc_data', JSON.stringify(d));
      window.dispatchEvent(new Event('focus'));
    })()`);
    assert.equal(await ev(`document.querySelector('${sel}').getAttribute('aria-pressed')`), 'false', `${pageName}: foreground focus refreshes state`);

    await ev(`(() => {
      const d = JSON.parse(localStorage.getItem('habitarc_data'));
      const today = HabitArc.today();
      d.habits.find(x => x.id === 'h1').completions[today] = true;
      const now = new Date().toISOString();
      d.completionHistory['h1_' + today] = { id: 'h1_' + today, habitId: 'h1', date: today, status: 'completed', completedAt: now, updatedAt: now };
      localStorage.setItem('habitarc_data', JSON.stringify(d));
      window.dispatchEvent(new StorageEvent('storage', { key: 'habitarc_data', newValue: JSON.stringify(d) }));
    })()`);
    assert.equal(await ev(`document.querySelector('${sel}').getAttribute('aria-pressed')`), 'true', `${pageName}: StorageEvent syncs state`);
  }

  // 3) Completing all daily habits leaves #edit-habit-btn unobstructed (no runner overlay)
  await go(`${base}/Habit_Detail.html?id=h1`);
  await ev(`HabitArc.uncompleteHabit('h1'); HabitArc.completeHabit('h2'); window.dispatchEvent(new Event('focus'));`);
  await sleep(150);
  await ev(`document.querySelector('#complete-today-btn').click()`);
  await sleep(260);
  const editUnblocked = await ev(`(() => {
    const edit = document.querySelector('#edit-habit-btn');
    const r = edit.getBoundingClientRect();
    const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return !document.querySelector('#haSrCtaBtn') && !!hit && (hit === edit || edit.contains(hit));
  })()`);
  assert.equal(editUnblocked, true, 'Completing all daily habits keeps #edit-habit-btn unobstructed');

  // 4) Single shared AudioContext reused across 100 completions
  await go(`${base}/Habits.html`);
  const audioStats = await ev(`(() => {
    let created = 0, oscs = 0;
    const RealCtx = window.AudioContext || window.webkitAudioContext;
    window.AudioContext = window.webkitAudioContext = function() {
      created++;
      const c = new RealCtx();
      const origOsc = c.createOscillator.bind(c);
      c.createOscillator = () => { oscs++; return origOsc(); };
      return c;
    };
    for (let i = 0; i < 100; i++) {
      HabitArc.completeHabit('h1');
      HabitArc.uncompleteHabit('h1');
    }
    return { created, oscs };
  })()`);
  assert.equal(audioStats.created, 1, 'Creates only 1 shared AudioContext across 100 completions');
  assert.ok(audioStats.oscs >= 200, `Schedules all 200 oscillators cleanly (${audioStats.oscs})`);

  // 5) Fast offline/local missing habit recovery with immediate Back to Habits link
  const recoveryStart = Date.now();
  await cdp('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await cdp('Page.navigate', { url: `${base}/Habit_Detail.html?id=invalid-missing-id` });
  let backHref = '';
  for (let i = 0; i < 40; i++) {
    await sleep(50);
    backHref = await ev(`([...document.querySelectorAll('a')].find(a => a.textContent.includes('Back to Habits'))?.getAttribute('href')) || ''`).catch(() => '');
    if (backHref) break;
  }
  assert.equal(backHref, 'Habits.html', 'Immediate Back to Habits recovery link appears');
  let alertText = '';
  for (let i = 0; i < 60; i++) {
    alertText = await ev(`document.querySelector('[role="alert"]')?.textContent || ''`).catch(() => '');
    if (alertText.includes('could not be loaded')) break;
    await sleep(50);
  }
  const elapsed = Date.now() - recoveryStart;
  assert.ok(elapsed < 3000, `Missing habit recovery took too long: ${elapsed}ms`);
  assert.ok(alertText.includes('could not be loaded'), `Unexpected alert message: ${alertText}`);

  // 6) Font-enabled Plan action pill integrity + all 8 themes settled & persisted
  await go(`${base}/Habits.html`);
  const badgeRect = await ev(`(() => {
    const r = document.querySelector('#ha-plan-v1-add, .ha-plan-badge').getBoundingClientRect();
    return { w: Math.round(r.width), h: Math.round(r.height) };
  })()`);
  assert.ok(badgeRect.w >= 44 && badgeRect.h >= 28, `Expected crisp Plan CTA pill, got ${JSON.stringify(badgeRect)}`);

  await go(`${base}/Settings.html`);
  assert.deepEqual(await ev(`[...document.querySelectorAll('.hs-section h2')].map(el => el.textContent.trim())`),
    ['Theme & Appearance', 'Notifications', 'HabitArc AI'], 'Settings presents its original controls in the reviewed visual order');
  assert.deepEqual(await ev(`[...document.querySelectorAll('.hs-ledger-block .hs-ledger-hdr h3')].map(el => el.textContent.trim())`),
    ['01 · App & Device Health', '02 · Routine Defaults', '03 · Personal Data Vault', '04 · Safety & Danger Zone'],
    'Settings lower half renders Look B numbered system ledger blocks');
  const themeColors = {};
  for (const theme of ALL_THEMES) {
    const settled = await ev(`(async () => {
      const btn = document.querySelector('[data-theme-val="${theme}"]');
      btn.click();
      for (let i = 0; i < 20 && document.documentElement.dataset.theme !== '${theme}'; i++) await new Promise(r => setTimeout(r, 20));
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      return {
        dataTheme: document.documentElement.dataset.theme,
        bg: getComputedStyle(document.body).backgroundColor,
        chosen: btn.getAttribute('aria-pressed'),
        label: document.getElementById('settings-current-theme').textContent.trim(),
        expected: btn.innerText.trim() + ' selected'
      };
    })()`);
    assert.equal(settled.dataTheme, theme, `${theme}: data-theme updated`);
    assert.equal(settled.chosen, 'true');
    assert.equal(settled.label, settled.expected);
    if (theme === 'light') await saveShot('settings-refresh-paper.png');
    themeColors[theme] = settled.bg;
    await go(`${base}/Dashboard.html`);
    assert.equal(await ev(`document.documentElement.dataset.theme`), theme, `${theme}: persisted across navigation`);
    await go(`${base}/Settings.html`);
  }
  assert.equal(new Set(Object.values(themeColors)).size, ALL_THEMES.length, `Expected 8 distinct theme backgrounds: ${JSON.stringify(themeColors)}`);
  assert.equal(await ev(`document.getElementById('settings-privacy-link').getAttribute('href')`), 'privacy.html');
  await cdp('Emulation.setDeviceMetricsOverride', { width: 320, height: 700, deviceScaleFactor: 1, mobile: true });
  await go(`${base}/privacy.html`);
  assert.ok(await ev(`document.documentElement.scrollWidth <= innerWidth`), 'Privacy policy stays readable at 320px');
  assert.deepEqual(await ev(`[document.querySelectorAll('.privacy-section').length,
    document.querySelectorAll('table tbody tr').length, document.querySelector('.privacy-back').getAttribute('href'),
    document.querySelector('.danger-box ol').children.length]`), [4, 6, 'Settings.html', 3]);
  await cdp('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await saveShot('privacy-refresh-mobile.png');

  // Profile keeps one working install row, without duplicating the Today banner.
  for (const [width, height, mobile] of [[390, 844, true], [1366, 900, false]]) {
    await cdp('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });
    await go(`${base}/Dashboard.html`);
    await ev(`(() => {
      localStorage.removeItem('habitarc_pwa_banner_dismissed_at');
      const prompt = new Event('beforeinstallprompt', { cancelable: true });
      window.profileInstallPromptCalls = 0;
      prompt.prompt = () => { window.profileInstallPromptCalls++; };
      prompt.userChoice = Promise.resolve({ outcome: 'dismissed' });
      window.dispatchEvent(prompt);
    })()`);
    assert.ok(await ev(`document.querySelector('[data-dashboard-install] + #ha-pwa-install-banner') !== null`),'Today install banner remains');
    await ev(`[...document.querySelectorAll('header a[href="Profile.html"]')].find(link => link.getBoundingClientRect().width > 0).click()`);
    const profileInstall = await ev(`(async () => {
      for (let i = 0; i < 60 && !document.querySelector('.ha-pass-ticket'); i++) await new Promise(r => setTimeout(r, 25));
      const row = document.getElementById('profile-pwa-install-btn');
      const firstVisible = [...document.querySelector('main.ha-profile').children].find(el => el.getBoundingClientRect().height > 0);
      return {
        banner: Boolean(document.getElementById('ha-pwa-install-banner')),
        passFirst: Boolean(firstVisible?.matches('.ha-pass-ticket')),
        install: Boolean(row && !row.disabled),
      };
    })()`);
    assert.deepEqual(profileInstall, { banner: false, passFirst: true, install: true }, `Pass-first Profile at ${width}px`);
    await saveShot(`profile-pass-first-${width}.png`);
    await ev(`document.getElementById('profile-pwa-install-btn').click()`);
    assert.equal(await ev('window.profileInstallPromptCalls'), 1, 'The Profile row still calls the install prompt');
  }

  // Test the actual avatar route: direct page loads alone miss head-only CSS.
  async function expectProfileSettingsStyles(width, alreadyRevealed = false) {
    await go(`${base}/Dashboard.html`);
    if (!alreadyRevealed) await ev("localStorage.removeItem('habitarc_pass_basic_revealed:guest')");
    await ev(`if (!HabitArc.getBadges().find(b => b.id === 'first_arc')?.unlocked) HabitArc.completeHabit('h1', '2026-11-23')`);
    const dashboardDocument = await ev('performance.timeOrigin');
    await ev(`[...document.querySelectorAll('body > header a[href="Profile.html"]')].find(link => link.getBoundingClientRect().width > 0).click()`);
    await ev(`(async () => {
      for (let i = 0; i < 60 && !document.querySelector('.ha-pass-ticket'); i++) await new Promise(r => setTimeout(r, 25));
      await document.querySelector('.ha-pass-avatar-art').decode();
    })()`);
    const profile = await ev(`(() => {
      const pass = document.querySelector('.ha-pass-ticket');
      const sections = [...document.querySelectorAll('main.ha-profile > section')].filter(el => !el.matches('.ha-pwa-banner'));
      const badges = [...document.querySelectorAll('#profile-badges-container > li')];
      const actions = document.querySelector('.ha-profile-account');
      return {
        page: location.pathname,
        document: performance.timeOrigin,
        display: getComputedStyle(pass).display,
        icon: pass.querySelector('.ha-profile-kicker svg').getBoundingClientRect().width,
        passMascot: pass.querySelector('.ha-pass-avatar-art').getAttribute('src'),
        profileDock: [...document.querySelectorAll('nav.ha-bottom-nav use')].map(el => el.getAttribute('href').split('#')[1]),
        heading: pass.querySelector('#profile-display-name').tagName,
        gaps: sections.slice(1).every((el, i) => el.getBoundingClientRect().top - sections[i].getBoundingClientRect().bottom >= 18),
        scratchOnStub: Boolean(pass.querySelector('.ha-pass-stub #profile-pass-scratch')),
        scratchAvailable: pass.querySelector('#profile-pass-scratch').getBoundingClientRect().width >= 44,
        tier: pass.querySelector('#profile-pass-tier').textContent,
        tierAnimating: pass.querySelector('#profile-pass-tier').hasAttribute('data-animate'),
        faceMeta: [...pass.querySelectorAll('.ha-pass-face .ha-pass-meta > span')].map(el => el.textContent.trim()),
        readOnly: !pass.querySelector('#profile-display-bio, #profile-edit-btn, #profile-edit-panel'),
        passQuote: pass.querySelector('.ha-pass-quote').textContent.trim(),
        pixelBadges: badges.map(el => [el.dataset.badgeId, el.dataset.unlocked === 'true', el.querySelector('use').getAttribute('href').startsWith('icons/profile-badges.svg#')]),
        badgeStatuses: badges.map(el => el.querySelector('.ha-profile-badge-status')?.textContent || ''),
        insightsShortcut: Boolean(document.querySelector('.ha-profile-badges-header a[href="Insights.html"]')),
        insightsInDock: Boolean(document.querySelector('nav.ha-bottom-nav a[href="Insights.html"]')),
        columns: getComputedStyle(document.getElementById('profile-badges-container')).gridTemplateColumns.split(' ').length,
        badgeBeforeActions: document.querySelector('.ha-profile-badges').getBoundingClientRect().bottom < actions.getBoundingClientRect().top,
        fits: document.documentElement.scrollWidth <= innerWidth
      };
    })()`);
    const badges = await ev('HabitArc.getBadges().map(b => [b.id, b.unlocked, true])');
    assert.ok(badges.some(([, earned]) => earned) && badges.some(([, earned]) => !earned), 'Verify both earned and locked trophy cards');
    assert.deepEqual(profile, {
      page: '/Profile.html', document: dashboardDocument, display: 'grid', icon: 13,
      passMascot: 'icons/profile-arcade-pass.svg', profileDock: ['dock-today', 'dock-plan', 'dock-notes', 'dock-insights'],
      heading: 'H1', gaps: true,
      scratchOnStub: true, scratchAvailable: !alreadyRevealed, tier: alreadyRevealed ? 'Basic' : '', tierAnimating: false,
      faceMeta: ['Status: Free', 'Ref: HA-FREE'], readOnly: true, passQuote: 'Small steps still move you forward.',
      pixelBadges: badges, badgeStatuses: badges.map(([, earned]) => earned ? '' : 'Locked'), insightsShortcut: false, insightsInDock: true,
      columns: width < 360 ? 2 : 3, badgeBeforeActions: true, fits: true
    }, `Arcade Profile keeps its pass, card gutters and badge states via avatar at ${width}px`);
    const original = await ev('({userName:HabitArc.getSettings().userName,userBio:HabitArc.getSettings().userBio})');
    await ev(`HabitArc.updateSettings({userName:'W'.repeat(40),userBio:'North Star: Daily meditation'})`);
    assert.ok(await ev(`(() => {
      const copy = document.querySelector('.ha-profile-id-copy');
      const pass = document.querySelector('.ha-pass-ticket');
      return copy.scrollWidth <= copy.clientWidth + 1 && pass.scrollWidth <= pass.clientWidth + 1;
    })()`), `Long profile values stay in the ticket at ${width}px`);
    assert.deepEqual(await ev(`[document.querySelector('.ha-pass-ticket').textContent.includes('North Star:'),
      document.getElementById('profile-display-name').textContent, HabitArc.getSettings().userBio]`),
    [false, 'W'.repeat(40), 'North Star: Daily meditation'], 'Pass reads the saved name without displaying or deleting the North Star');
    await ev(`HabitArc.updateSettings(${JSON.stringify(original)})`);
    await saveShot(`arcade-profile-${width}.png`);
    if (!alreadyRevealed && (width === 390 || width === 1366)) {
      const pad = await ev(`(() => {
        const el = document.getElementById('profile-pass-scratch');
        el.scrollIntoView({ block: 'center', behavior: 'instant' });
        const r = el.getBoundingClientRect();
        return { x: r.left, y: r.top, w: r.width, h: r.height };
      })()`);
      const [left, right, top, middle, bottom] = [
        pad.x + pad.w * .18, pad.x + pad.w * .82, pad.y + pad.h * .22,
        pad.y + pad.h * .50, pad.y + pad.h * .78
      ];
      const points = [[left, top], [right, top], [right, middle], [left, middle], [left, bottom], [right, bottom]];
      if (width === 390) {
        await cdp('Emulation.setTouchEmulationEnabled', { enabled: true });
        try {
          await cdp('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: left, y: top }] });
          await cdp('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
          assert.ok(await ev("document.getElementById('profile-pass-tier').hidden"), 'A single tap does not unlock Pixel Dust');
          await cdp('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: left, y: top }] });
          for (const [x,y] of points.slice(1)) {
            await cdp('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x,y }] });
          }
          await cdp('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
        } finally {
          await cdp('Emulation.setTouchEmulationEnabled', { enabled: false });
        }
      } else {
        await cdp('Input.dispatchMouseEvent', { type: 'mousePressed', x: left, y: top, button: 'left', buttons: 1, clickCount: 1 });
        for (const [x,y] of points.slice(1)) {
          await cdp('Input.dispatchMouseEvent', { type: 'mouseMoved', x,y, button: 'left', buttons: 1 });
        }
        await cdp('Input.dispatchMouseEvent', { type: 'mouseReleased', x: right, y: bottom, button: 'left', buttons: 0, clickCount: 1 });
      }
      assert.deepEqual(await ev(`[document.getElementById('profile-pass-scratch').hidden,
        document.getElementById('profile-pass-tier').hidden, document.getElementById('profile-pass-tier').textContent,
        localStorage.getItem('habitarc_pass_basic_revealed:guest')]`),
        [true, false, 'Basic', '1'], `Pixel Dust reveals and remembers Basic on the side at ${width}px`);
      await sleep(250);
      await saveShot(`arcade-profile-scratched-${width}.png`);
    } else if (width === 320) {
      assert.deepEqual(await ev(`(() => {
        const el=document.getElementById('profile-pass-scratch');
        el.focus();
        el.click();
        return [document.activeElement.id, document.getElementById('profile-pass-tier').textContent];
      })()`), ['profile-pass-tier', 'Basic'], 'Keyboard alternative reveals the pass tier and transfers focus');
      assert.deepEqual(await ev(`(() => {
        const setUser = user => window.dispatchEvent(new CustomEvent('habitarc-auth-state-changed', { detail: { user } }));
        const pad = document.getElementById('profile-pass-scratch');
        const tier = document.getElementById('profile-pass-tier');
        const ref = document.getElementById('profile-pass-ref');
        setUser({ uid: 'pass-qa-account' });
        const firstRef = ref.textContent;
        const fresh = !pad.hidden && tier.hidden;
        pad.click();
        const userRevealed = localStorage.getItem('habitarc_pass_basic_revealed:user:pass-qa-account') === '1';
        setUser({ uid: 'pass-qa-other' });
        const otherFresh = !pad.hidden && tier.hidden;
        const ownRef = ref.textContent !== firstRef && /^HA-[0-9A-Z]{7}$/.test(firstRef);
        const [statusBox, refBox] = [...document.querySelector('.ha-pass-meta').children].map(el => el.getBoundingClientRect());
        const sameRow = Math.abs(statusBox.top - refBox.top) < 1 &&
          statusBox.right < refBox.left && refBox.right <= document.querySelector('.ha-pass-face').getBoundingClientRect().right;
        setUser({ uid: 'pass-qa-account' });
        const accountRestored = pad.hidden && tier.textContent === 'Basic' && !tier.hasAttribute('data-animate') && ref.textContent === firstRef;
        setUser(null);
        return [fresh, userRevealed, otherFresh, ownRef, sameRow, accountRestored, pad.hidden];
      })()`), [true, true, true, true, true, true, true], 'Reference stays beside Status at 320px and scratch state stays isolated by profile');
    }
    assert.ok(await ev(`(async () => {
      window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' });
      await new Promise(requestAnimationFrame);
      const dock = document.querySelector('body > nav.ha-bottom-nav').getBoundingClientRect();
      if (!dock.height) return true;
      return ['export-csv-btn', 'profile-sign-out-btn'].every(id => {
        const button = document.getElementById(id);
        const rect = button.getBoundingClientRect();
        return rect.bottom <= dock.top && button.contains(document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2));
      });
    })()`), `Profile actions are scrollable above the bottom dock at ${width}px`);

    await ev(`document.querySelector('main a[href="Settings.html"]').click()`);
    await ev(`(async () => {
      for (let i = 0; i < 60 && !document.querySelector('.hs-theme-panel'); i++) await new Promise(r => setTimeout(r, 25));
    })()`);
    const settings = await ev(`(() => {
      const panel = document.querySelector('.hs-theme-panel');
      return {
        page: location.pathname,
        sameDocument: performance.timeOrigin === ${dashboardDocument},
        headingSize: parseFloat(getComputedStyle(document.querySelector('main h1')).fontSize),
        panelBorder: getComputedStyle(panel).borderTopWidth,
        panelShadow: getComputedStyle(panel).boxShadow,
        fits: document.documentElement.scrollWidth <= innerWidth
      };
    })()`);
    assert.equal(settings.page, '/Settings.html');
    assert.equal(settings.sameDocument, true);
    assert.equal(await ev("document.querySelectorAll('nav.ha-bottom-nav use').length"), 0, 'Profile-only art does not leak into the standard dock');
    assert.ok(settings.headingSize >= 32 && settings.panelBorder === '2px' && settings.panelShadow !== 'none' && settings.fits,
      `Settings keeps its design via Profile at ${width}px: ${JSON.stringify(settings)}`);
    assert.ok(await ev(`(async () => {
      const status = document.getElementById('notification-status');
      for (let i = 0; i < 60 && !status.textContent; i++) await new Promise(r => setTimeout(r, 25));
      const footer = document.querySelector('.hs-notifications > .hs-notification-footer');
      const test = document.getElementById('test-notification-btn');
      const box = footer.getBoundingClientRect();
      const action = test.getBoundingClientRect();
      return !document.getElementById('daily-reminder-times') && document.querySelector('#toggle-daily') &&
        footer.contains(status) && footer.contains(test) && status.textContent.length > 0 &&
        action.height >= 44 && action.left >= box.left && action.right <= box.right &&
        (innerWidth >= 360 || action.top >= status.getBoundingClientRect().bottom);
    })()`), `Settings reminders keep a readable status and test action inside the card at ${width}px`);
    if (!alreadyRevealed && width === 390) {
      assert.deepEqual(await ev(`(async () => {
        const test = document.getElementById('test-notification-btn');
        const status = document.getElementById('notification-status');
        const send = HabitArc.sendTestReminder;
        let sent = 0;
        try {
          HabitArc.sendTestReminder = async () => { sent++; return { sent: true, message: 'QA: test sent' }; };
          test.disabled = false;
          test.click();
          for (let i = 0; i < 30 && status.textContent !== 'QA: test sent'; i++) await new Promise(r => setTimeout(r, 20));
          return [sent, status.textContent, test.textContent.trim()];
        } finally { HabitArc.sendTestReminder = send; }
      })()`), [1, 'QA: test sent', 'Send Test Notification'], 'The relocated test action reports its result without sending a real notification in QA');
    }
    assert.ok(await ev(`(async () => {
      const dock = document.querySelector('body > nav.ha-bottom-nav').getBoundingClientRect();
      if (!dock.height) return true;
      const tail = document.getElementById('settings-sign-out-btn');
      window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' });
      await new Promise(requestAnimationFrame);
      const rect = tail.getBoundingClientRect();
      return rect.bottom <= dock.top - 16 &&
        tail.contains(document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2));
    })()`), `Last Settings control scrolls clear of the dock at ${width}px`);
  }

  for (const [width, height, mobile] of [[320, 700, true], [390, 844, true], [600, 390, true], [768, 1024, true], [1366, 900, false]]) {
    await cdp('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });
    await expectProfileSettingsStyles(width);
  }
  assert.ok(await ev('Boolean(navigator.serviceWorker.controller)'), 'PWA worker controls the pre-cached app shell');
  await cdp('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  try {
    await cdp('Network.emulateNetworkConditions', { offline: true, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
    await expectProfileSettingsStyles(390, true);
  } finally {
    await cdp('Network.emulateNetworkConditions', { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
  }

  // Approved Privacy and Insights screens: actual collapsible policy and live range control.
  for (const [width, height, mobile] of [[320, 700, true], [390, 844, true], [1366, 900, false]]) {
    await cdp('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });
    await go(`${base}/privacy.html`);
    assert.deepEqual(await ev(`[document.querySelector('h1').textContent.trim(),
      document.querySelector('.privacy-details').open,
      document.querySelector('.privacy-delete').getAttribute('href')]`), ['Privacy Policy', false, 'Settings.html#delete-account-btn']);
    await ev(`document.querySelector('.privacy-details summary').click()`);
    assert.ok(await ev(`document.documentElement.scrollWidth <= innerWidth && document.querySelector('.privacy-details').open
      && document.querySelectorAll('.privacy-details tbody tr').length === 6`), `Privacy expands without overflow at ${width}px`);
    await ev(`document.querySelector('.privacy-details summary').click()`);
    await saveShot(`approved-privacy-${width}.png`);

    await go(`${base}/Insights.html`);
    await ev(`(async () => {
      for (let i = 0; i < 60 && !document.querySelector('#ha-insights-7d-bars .ha-insights-v1-col'); i++) await new Promise(r => setTimeout(r, 25));
    })()`);
    const plotState = `[document.querySelectorAll('#ha-insights-7d-bars .ha-insights-v1-col').length,
      document.getElementById('insights-chart-title').textContent,
      document.getElementById('insights-range-30').getAttribute('aria-pressed'),
      document.documentElement.scrollWidth <= innerWidth]`;
    assert.deepEqual(await ev(plotState), [7, 'Weekly activity', 'false', true]);
    await ev(`document.getElementById('insights-range-30').click()`);
    assert.deepEqual(await ev(plotState), [30, '30-day activity', 'true', true]);
    await ev(`document.getElementById('insights-range-7').click()`);
    assert.deepEqual(await ev(plotState), [7, 'Weekly activity', 'false', true]);
    assert.equal(await ev(`document.getElementById('ha-insights-7d-card').dataset.emptyPlot`), 'true');
    assert.equal(await ev(`document.getElementById('insights-chart-empty-note').hidden`), false);
    await saveShot(`approved-insights-${width}.png`);
  }
  await cdp('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });

  // Clean Rail: real Habits renderer, controls and offline icon sprite.
  const railSource = await ev("localStorage.getItem('habitarc_data')");
  await ev(`(() => {
    const source = JSON.parse(localStorage.getItem('habitarc_data'));
    const today = HabitArc.today();
    source.habits = [
      ['journal', 'Journal', '22:00', 'edit_note', 'Mindfulness'],
      ['hydrate', 'Hydrate', '08:00', 'water_drop', 'Health'],
      ['reflection', 'Daily Meditation & Mindful Reflection', '07:30', 'stars', 'Mindfulness'],
      ['workout', 'Workout', '06:30', 'fitness_center', 'Health'],
      ['meditation', 'Meditation', '07:00', 'self_improvement', 'Mindfulness'],
      ['reading', 'Reading', '21:00', 'menu_book', 'Learning'],
      ['social', 'No Social Media', '09:00', 'phone_disabled', 'Focus'],
      ['untimed', 'No set time', '', 'book', 'Learning']
    ].map(([id, name, reminder, icon, category]) => ({
      id, name, reminder, icon, category, createdAt: today, completions: id === 'workout' ? {} : { [today]: true },
      repeat: ['mon','tue','wed','thu','fri','sat','sun']
    }));
    source.completionHistory = {};
    localStorage.setItem('habitarc_data', JSON.stringify(source));
  })()`);
  try {
    for (const [width, height, mobile] of [[320, 700, true], [390, 844, true], [1366, 900, false]]) {
      await cdp('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });
      await go(`${base}/Habits.html?section=habits`);
      await ev(`(async () => {
        for (let i = 0; i < 60 && !document.querySelector('.ha-plan-rail-icon use')?.getBBox().width; i++) await new Promise(r => setTimeout(r, 25));
      })()`);
      assert.deepEqual(await ev(`[...document.querySelectorAll('.ha-plan-rail-group')].map(g => [g.dataset.railGroup, [...g.querySelectorAll('time')].map(t => t.dateTime)])`),
        [['morning', ['06:30', '07:00', '07:30', '08:00', '09:00']], ['evening', ['21:00', '22:00']], ['unscheduled', []]]);
      const railLayout = await ev(`(() => {
        const root = document.querySelector('.ha-plan-clean-rail');
        return {
          rows: root.querySelectorAll('.ha-plan-rail-row').length,
          icon: root.querySelector('.ha-plan-rail-icon use').getBBox().width > 0,
          noStreak: !/streak|🔥/i.test(root.textContent),
          fits: document.documentElement.scrollWidth <= innerWidth,
          hitTargets: [...root.querySelectorAll('.habit-toggle')].every(button => button.getBoundingClientRect().width >= 44),
        };
      })()`);
      assert.deepEqual(railLayout, { rows: 8, icon: true, noStreak: true, fits: true, hitTargets: true },
        `Clean Rail at ${width}px: ${JSON.stringify(railLayout)}`);
      assert.equal(await ev(`document.querySelector('.ha-plan-rail-link[href$="id=reflection"] h4').textContent`), 'Daily Meditation & Mindful Reflection');
      if (width === 390) {
        await saveShot('clean-rail-390-live-layout.png');
        assert.deepEqual(await ev(`(() => {
          const select = () => document.querySelector('.habit-toggle[data-id=workout]');
          select().click();
          const complete = select().getAttribute('aria-pressed');
          const focusKept = document.activeElement === select();
          select().click();
          return [complete, focusKept, select().getAttribute('aria-pressed')];
        })()`), ['true', true, 'false'], 'Check-off and undo keep the same keyboard target after grouping');
        await ev(`document.querySelector('#haSrCtaBtn')?.click()`);
      }
      const railGlyph = await ev(`document.querySelector('.ha-plan-rail-link[href$="id=reading"] use').getAttribute('href')`);
      await go(`${base}/Habit_Detail.html?id=reading`);
      const detailLog = await ev(`(async () => {
        const art = document.getElementById('habit-scene');
        await art.decode();
        const days = [...document.querySelectorAll('#habit-week button')];
        const history = document.getElementById('habit-history');
        const result = {
          scene: art.dataset.scene, loaded: art.naturalWidth > 0,
          days: days.length,
          sameRow: new Set(days.map(d => Math.round(d.getBoundingClientRect().top))).size === 1,
          selected: days.filter(d => d.getAttribute('aria-pressed') === 'true' && d.getAttribute('aria-current') === 'date').length,
          cueText: document.getElementById('habit-schedule').textContent.trim(),
          noOverflow: document.documentElement.scrollWidth <= innerWidth,
          initiallyClosed: !history.open
        };
        document.getElementById('open-history').click();
        result.hasHistory = history.open && history.scrollWidth <= history.clientWidth &&
          history.querySelectorAll('.ha-cal-cell').length >= 28;
        history.close();
        return result;
      })()`);
      assert.equal(detailLog.scene, 'reading-library');
      assert.ok(detailLog.loaded, 'Reading art renders');
      assert.equal(detailLog.days, 7);
      assert.equal(detailLog.sameRow, true, 'All seven days fit on one horizontal row');
      assert.equal(detailLog.selected, 1, 'Selected day starts on today');
      assert.match(detailLog.cueText, /every day|mon|week/i);
      assert.ok(detailLog.initiallyClosed && detailLog.hasHistory, 'History opens with a full calendar that fits');
      assert.ok(detailLog.noOverflow, 'Habit Detail fits the viewport');
      assert.equal(await ev(`document.querySelector('#habit-icon use').getAttribute('href')`), railGlyph, 'Detail uses the Plan glyph');
      await go(`${base}/Add_Habit.html?edit=reading`);
      assert.equal(await ev(`document.querySelector('#habit-preview-icon-box use').getAttribute('href')`), railGlyph, 'Edit preview uses the Plan glyph');
      await ev(`document.querySelector('.icon-btn[data-icon="local_drink"]').click()`);
      assert.deepEqual(await ev(`[document.querySelector('#habit-preview-icon-box use').getAttribute('href'),
        document.querySelector('.icon-btn[aria-pressed=true] use').getAttribute('href')]`),
        ['icons/plan-habits.svg#water_drop', 'icons/plan-habits.svg#water_drop']);
      assert.ok(await ev(`document.documentElement.scrollWidth <= innerWidth`), `Habit editor fits at ${width}px`);
      if (mobile) {
        await go(`${base}/Dashboard.html`);
        const fold = await ev(`(async () => {
          localStorage.removeItem('habitarc_pwa_banner_dismissed_at');
          const prompt = new Event('beforeinstallprompt', { cancelable: true });
          window.dispatchEvent(prompt);
          await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
          const habits = document.querySelector('[data-dashboard-install]');
          const banner = document.getElementById('ha-pwa-install-banner');
          const nav = document.querySelector('nav.ha-bottom-nav').getBoundingClientRect();
          return {
            bannerAfterHabits: habits.nextElementSibling === banner,
            firstCheckVisible: habits.querySelector('.habit-toggle').getBoundingClientRect().bottom < nav.top,
            heroHeight: document.querySelector('.ha-dashboard-hero').getBoundingClientRect().height,
            trainWidth: document.querySelector('#ha-s1-sky-canvas').getBoundingClientRect().width,
          };
        })()`);
        // Keep the train full width without pushing the first check-in behind the dock.
        assert.deepEqual({ ...fold, heroHeight: fold.heroHeight <= 365, trainWidth: fold.trainWidth >= width - 48 },
          { bannerAfterHabits: true, firstCheckVisible: true, heroHeight: true, trainWidth: true }, `Today at ${width}px: ${JSON.stringify(fold)}`);
        await saveShot(`today-compact-${width}.png`);
      }
    }
    assert.ok(await ev("caches.match('/icons/plan-habits.svg').then(Boolean)"), 'Matched icon sprite is in the offline shell');
    await go(`${base}/Habits.html?section=habits`);
    await cdp('Network.emulateNetworkConditions', { offline: true, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
    await go(`${base}/Habits.html?section=habits`);
    assert.ok(await ev(`(async () => {
      for (let i = 0; i < 60; i++) {
        if (document.querySelector('.ha-plan-rail-icon use')?.getBBox().width > 0) return true;
        await new Promise(r => setTimeout(r, 25));
      }
      return false;
    })()`), 'The Clean Rail icons are drawable while offline');
  } finally {
    await cdp('Network.emulateNetworkConditions', { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
    await ev(`localStorage.setItem('habitarc_data', ${JSON.stringify(railSource)})`);
    await cdp('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await go(`${base}/Dashboard.html`);
  }

  // Notes writing tools and save status stay reachable when the Android layout viewport resizes.
  for (const [width, height, typingHeight] of [[320, 700, 290], [390, 844, 375]]) {
    await cdp('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: true });
    await go(`${base}/Notes.html`);
    await ev(`document.getElementById('new-note').click();
      document.getElementById('np-back-label').textContent = 'A very long collection name used to check the save status';
      document.getElementById('np-editor').focus();`);
    await cdp('Emulation.setDeviceMetricsOverride', { width, height: typingHeight, deviceScaleFactor: 1, mobile: true });
    const writingLayout = await ev(`(async () => {
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      document.getElementById('np-format-btn').click();
      const q = selector => document.querySelector(selector);
      const onScreen = el => {
        const b = el.getBoundingClientRect();
        return b.top >= 0 && b.left >= 0 && b.right <= innerWidth
          && b.bottom <= visualViewport.height && b.height >= 44;
      };
      const toolbar = q('#np-toolbar');
      return {
        keyboardLayout: q('#notes-pad-workspace').classList.contains('is-kb-open'),
        writingArea: q('.notes-pad-body-wrap').clientHeight >= 70,
        saveAndTools: ['#np-save-btn','#rt-insert-todo','#np-photo-btn','#np-format-btn'].every(s => onScreen(q(s))),
        formatScrolls: !toolbar.hidden && toolbar.scrollHeight > toolbar.clientHeight,
        saveStatus: q('#np-save-status').textContent,
      };
    })()`);
    assert.deepEqual(writingLayout, { keyboardLayout: true, writingArea: true, saveAndTools: true, formatScrolls: true, saveStatus: 'New note' }, `Notes with a keyboard at ${width}px`);
    await ev(`document.getElementById('np-format-btn').click();
      document.getElementById('rt-insert-todo').click();`);
    assert.equal(await ev(`document.querySelectorAll('#np-editor .np-todo-line').length`), 1, 'The checklist inserts into the editor');
    await cdp('Input.insertText', { text: 'Review my plan' });
    assert.ok(await ev(`(() => {
      let opened = false;
      document.getElementById('note-image').addEventListener('click', e => { e.preventDefault(); opened = true; }, { once: true });
      document.getElementById('np-photo-btn').click();
      return opened;
    })()`), 'The photo action reaches the file picker');
    await ev(`document.getElementById('np-save-btn').click()`);
    assert.ok(await ev(`(async () => {
      for (let i = 0; i < 60; i++) {
        if (/Saved/.test(document.getElementById('np-save-status').textContent)) return true;
        await new Promise(r => setTimeout(r, 25));
      }
      return false;
    })()`), 'The save status confirms local save');
    await saveShot(`notes-keyboard-${width}.png`);
    await cdp('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: true });
    assert.ok(await ev(`(async () => {
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      return !document.getElementById('notes-pad-workspace').classList.contains('is-kb-open')
        && getComputedStyle(document.querySelector('.notes-accessory button')).flexDirection === 'column';
    })()`), 'The original toolbar returns when the keyboard closes');
  }
  await cdp('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await go(`${base}/Dashboard.html`);

  // Tasks Due-Date Rail uses real saved task records and keeps the editor and date actions wired.
  await go(`${base}/Habits.html?section=tasks`);
  const taskFixture = await ev(`(async () => {
    for (let i=0; i<48 && !document.querySelector('.ha-task-empty,.ha-task-rail'); i++) await new Promise(r=>setTimeout(r,25));
    const {taskStore, normalizeTask, localDay} = await import('./task-store.js');
    const key = 'habitarc_tasks_data:' + taskStore.getStatus().owner;
    const pendingKey = 'habitarc_tasks_pending:' + taskStore.getStatus().owner;
    const snapshot = [key, pendingKey].map(k => [k,localStorage.getItem(k)]);
    const baseDay = new Date();
    const day = relative => { const d = new Date(baseDay); d.setDate(d.getDate()+relative); return localDay(d); };
    const today = day(0), yesterday = day(-1), tomorrow = day(1);
    localStorage.setItem(key, JSON.stringify([
      ['rail-overdue','Submit project abstract',yesterday,'h1',false],
      ['rail-slides','Draft presentation slides',today,'h1',false],
      ['rail-gym','Pack gym bag',today,'h2',false],
      ['rail-email','Email the synopsis',today,'',true],
      ['rail-study','Review DBMS notes',tomorrow,'h1',false],
      ['rail-week','Plan the week',tomorrow,'',false]
    ].map(([id,title,dueDate,habitId,completed], index) =>
      normalizeTask({id,title,dueDate,habitId,completed,createdAt: '2026-05-01T10:0'+(9-index)+':00.000Z'}))));
    return {snapshot,today,yesterday,tomorrow};
  })()`);
  try {
    for (const [width,height,mobile] of [[320,700,true],[390,844,true],[1366,900,false]]) {
      await cdp('Emulation.setDeviceMetricsOverride', {width,height,deviceScaleFactor:1,mobile});
      await go(`${base}/Habits.html?section=tasks`);
      const rail = await ev(`(async () => {
        for (let i=0; i<48 && document.querySelectorAll('.ha-task-card').length !== 6; i++) await new Promise(r=>setTimeout(r,25));
        await Promise.race([document.fonts.ready, new Promise(r=>setTimeout(r,1500))]);
        return {
          groupDates:[...document.querySelectorAll('.ha-task-date-tile')].map(b=>b.dataset.dueDate),
          headings:[...document.querySelectorAll('.ha-task-group-head h3')].map(h=>h.textContent),
          count:document.getElementById('ha-task-focus-count').textContent,
          rows:document.querySelectorAll('.ha-task-card').length,
          filled:document.querySelectorAll('#ha-task-progress-track .is-filled').length,
          noOverflow:document.documentElement.scrollWidth <= innerWidth,
          icon:document.querySelector('.ha-task-rail-icon use')?.getBBox().width > 0,
          checkTargets:[...document.querySelectorAll('.ha-task-toggle')].every(b=>b.offsetWidth>=44 && b.offsetHeight>=44),
          firstVisible:document.querySelector('.ha-task-toggle')?.getBoundingClientRect().bottom <
            (window.innerWidth < 768 ? document.querySelector('nav.ha-bottom-nav').getBoundingClientRect().top : innerHeight),
          add:document.getElementById('ha-plan-v1-add').textContent
        };
      })()`);
      assert.deepEqual(rail, {groupDates:[taskFixture.yesterday,taskFixture.today,taskFixture.tomorrow],
        headings:['Overdue','Today','Tomorrow'],count:'1 of 3 done',rows:6,filled:1,noOverflow:true,icon:true,checkTargets:true,firstVisible:true,add:'+ Task'}, `Tasks rail at ${width}px`);
      if (width === 390) {
        await saveShot('tasks-due-date-rail-390.png');
        assert.deepEqual(await ev(`(() => {
          const button = () => document.querySelector('.ha-task-toggle[data-task-id=rail-slides]');
          button().focus();
          button().click();
          const done = button().getAttribute('aria-pressed');
          const meter = document.getElementById('ha-task-focus-count').textContent;
          const focused = document.activeElement === button();
          button().click();
          return [done,meter,focused,button().getAttribute('aria-pressed')];
        })()`), ['true','2 of 3 done',true,'false'], 'Checking a row updates the saved task and progress without dropping button focus');
        await ev(`document.querySelector('.ha-task-edit[data-task-id=rail-slides]').click()`);
        assert.deepEqual(await ev(`[document.getElementById('ha-task-dialog').open,document.getElementById('ha-task-title').value]`), [true,'Draft presentation slides']);
        await ev(`document.getElementById('ha-task-close').click();
          document.getElementById('ha-plan-v1-add').click();
          document.getElementById('ha-task-title').value = 'Unscheduled test task';
          document.getElementById('ha-task-date').value = '';
          document.getElementById('ha-task-form').requestSubmit();`);
        assert.equal(await ev(`document.querySelector('[data-rail-type="undated"] .ha-task-edit').textContent`), 'Unscheduled test task');
        await ev(`(() => {
          document.querySelector('[data-rail-type="undated"] .ha-task-edit').click();
          const confirm = window.confirm;
          window.confirm = () => true;
          try { document.getElementById('ha-task-delete').click(); } finally { window.confirm = confirm; }
          document.getElementById('ha-rescue-open').click();
        })()`);
        assert.equal(await ev(`document.getElementById('ha-rescue-dialog').open`),true,'Inline Reschedule opens existing approval flow');
        await ev(`document.getElementById('ha-rescue-close').click(); document.querySelector('[data-rail-type="today"] button').click();`);
        assert.equal(await ev(`document.getElementById('ha-day-date').value`),taskFixture.today,'Date tile opens the existing daily planner');
      }
    }
    await cdp('Network.emulateNetworkConditions', {offline:true,latency:0,downloadThroughput:-1,uploadThroughput:-1});
    await go(`${base}/Habits.html?section=tasks`);
    assert.equal(await ev(`document.querySelectorAll('.ha-task-rail .ha-task-card').length`),6,'Saved tasks still render offline');
  } finally {
    await cdp('Network.emulateNetworkConditions', {offline:false,latency:0,downloadThroughput:-1,uploadThroughput:-1});
    await ev(`${JSON.stringify(taskFixture.snapshot)}.forEach(([key,value]) => value === null ? localStorage.removeItem(key) : localStorage.setItem(key,value))`);
    await cdp('Emulation.setDeviceMetricsOverride', {width:390,height:844,deviceScaleFactor:2,mobile:true});
    await go(`${base}/Dashboard.html`);
  }

  // Approved Notes library: the cover and indexed rows open existing notes.
  await go(`${base}/Notes.html`);
  const libraryFixture = await ev(`(async () => {
    const owner = HabitArc.getAuthUser?.()?.uid || localStorage.getItem('habitarc_active_uid') || 'local';
    const keys = ['habitarc_note_base_overrides:', 'habitarc_note_colmap:', 'habitarc_note_collections:'].map(prefix=>prefix+owner);
    const previous = keys.map(key=>[key,localStorage.getItem(key)]);
    localStorage.setItem(keys[0],JSON.stringify({
      unsorted:{title:'Learning',icon:'book',hex:'#fcd34d'},
      watch:{title:'Projects',icon:'folder',hex:'#c4a8ec'},
      learning:{title:'Journal',icon:'heart',hex:'#75d6a1'},
    }));
    localStorage.setItem(keys[2],JSON.stringify([{id:'library-vault',title:'Vault',icon:'lock',locked:true,hex:'#fdde70'}]));
    const rows = [
      ['cover','Project presentation','Demo flow, talking points, and what to show first.','watch',true],
      ['study','DBMS revision','Review normalization forms.','unsorted',false],
      ['journal','Weekly reset','Pick one thing to stop doing.','learning',false],
      ['feedback','UI feedback','Simplify the planner.','watch',false],
      ['checklist','Demo checklist','- [x] Rehearse demo','watch',false],
      ['release','Release notes','Document the changes.','watch',false],
      ['private','Sentinel hidden by Vault','Private sample.','library-vault',true]
    ];
    const ids=rows.map(([id])=>'notes-library-test-'+id);
    localStorage.setItem(keys[1],JSON.stringify(Object.fromEntries(rows.map(([id,,,col],i)=>[ids[i],col]))));
    const db=await new Promise((resolve,reject)=>{
      const req=indexedDB.open('habitarc-notes-studio',1);
      req.onupgradeneeded=()=>req.result.createObjectStore('notes',{keyPath:'id'});
      req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);
    });
    await new Promise((resolve,reject)=>{
      const tx=db.transaction('notes','readwrite');
      rows.forEach(([,title,body,,pinned],i)=>{
        const stamp=new Date(Date.now()-i*1000).toISOString();
        tx.objectStore('notes').put({id:ids[i],owner,title,body,pinned,date:stamp.slice(0,10),createdAt:stamp,updatedAt:stamp});
      });
      tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);
    });
    db.close();
    return {previous,ids};
  })()`);
  try {
    for(const [width,height,mobile] of [[320,700,true],[390,844,true],[1366,900,false]]) {
      await cdp('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:width===390?2:1,mobile});
      await go(`${base}/Notes.html`);
      const layout=await ev(`(async()=>{
        for(let i=0;i<48 && !document.querySelector('.notes-library-cover');i++)await new Promise(r=>setTimeout(r,25));
        const get=s=>document.querySelector(s);
        const cover=get('.notes-library-cover'), folders=get('#notes-folders-grid'), recent=get('#notes-list-heading');
        return {
          cover:cover?.querySelector('h3').textContent,
          stitched:!!cover?.querySelector('.notes-cover-stitch'),
          order:cover.getBoundingClientRect().top < folders.getBoundingClientRect().top && folders.getBoundingClientRect().top < recent.getBoundingClientRect().top,
          search:get('#notes-search').getBoundingClientRect().width>0,
          nativeFolders:folders.querySelectorAll('button.neo-manila-stage').length>=4,
          recent:!!get('.notes-library-row-icon'),
          vaultHidden:!get('main').textContent.includes('Sentinel hidden by Vault'),
          noOverflow:document.documentElement.scrollWidth<=innerWidth
        };
      })()`);
      assert.deepEqual(layout,{cover:'Project presentation',stitched:true,order:true,search:true,nativeFolders:true,recent:true,vaultHidden:true,noOverflow:true},`Notebook library at ${width}px`);
      if(width===390) {
        await saveShot('approved-notes-library-390.png');
        await ev(`document.getElementById('notes-filter-toggle').click()`);
        assert.equal(await ev(`document.getElementById('notes-filter-toggle').getAttribute('aria-expanded')`),'true');
        assert.ok(await ev(`document.querySelector('[data-filter="image"]').getBoundingClientRect().width>0`),'Type filters remain usable');
        await ev(`(() => {
          const input=document.getElementById('notes-search');
          input.value='DBMS';input.dispatchEvent(new Event('input',{bubbles:true}));
        })()`);
        assert.deepEqual(await ev(`[...document.querySelectorAll('#notes-grid h3')].map(h=>h.textContent)`),['DBMS revision']);
        await ev(`(() => {
          const input=document.getElementById('notes-search');
          input.value='';input.dispatchEvent(new Event('input',{bubbles:true}));
          document.querySelector('.notes-library-cover').click();
        })()`);
        assert.deepEqual(await ev(`[document.getElementById('notes-pad-workspace').hidden,document.getElementById('note-title').value]`),[false,'Project presentation']);
        await ev(`document.getElementById('np-back-btn').click();document.querySelector('[data-col-id="unsorted"] button').click()`);
        assert.deepEqual(await ev(`[document.getElementById('notes-folder-workspace').hidden,document.getElementById('fw-hero-title').textContent]`),[false,'Learning']);
        await ev(`document.getElementById('fw-back-btn').click()`);
      }
      await ev(`document.querySelector('[data-col-id="watch"] button').click()`);
      assert.deepEqual(await ev(`(() => {
        const q = id => document.getElementById(id);
        return {
          title:q('fw-hero-title').textContent, count:q('fw-hero-count').textContent,
          search:q('fw-search-input').getBoundingClientRect().width > 0,
          rows:[...q('fw-notes-grid').querySelectorAll('button strong')].map(el => el.textContent).sort(),
          overflow:document.documentElement.scrollWidth > innerWidth
        };
      })()`), {
        title:'Projects', count:'4 notes', search:true, overflow:false,
        rows:['Demo checklist','Project presentation','Release notes','UI feedback']
      }, `Projects collection at ${width}px`);
      if (width === 390) {
        await sleep(280);
        await saveShot('approved-projects-collection-390.png');
        await ev(`(() => {
          const field = document.getElementById('fw-search-input');
          field.value = 'rehearse'; field.dispatchEvent(new Event('input', { bubbles:true }));
        })()`);
        assert.equal(await ev(`document.querySelector('#fw-notes-grid button strong').textContent`), 'Demo checklist');
        assert.equal(await ev(`document.querySelector('#fw-notes-grid button small').textContent.split(' · ')[0]`), 'Checklist');
        assert.equal(await ev(`document.getElementById('fw-hero-count').textContent`), '4 notes');
        await cdp('Emulation.setDeviceMetricsOverride',{width:390,height:490,deviceScaleFactor:2,mobile:true});
        const beforeOpenScroll = await ev(`(() => {
          window.scrollTo({top:132,behavior:'instant'});
          return window.scrollY;
        })()`);
        assert.ok(beforeOpenScroll > 0, 'Short viewport can scroll the collection');
        await ev(`document.querySelector('#fw-notes-grid button').click()`);
        assert.equal(await ev(`document.getElementById('note-title').value`), 'Demo checklist');
        await ev(`document.getElementById('np-back-btn').click()`);
        assert.deepEqual(await ev(`[
          document.getElementById('fw-search-input').value,
          document.querySelectorAll('#fw-notes-grid button').length,
          document.activeElement.dataset.noteId,
          document.getElementById('fw-clear-search').hidden
        ]`),['rehearse',1,'notes-library-test-checklist',false], 'Back restores the query, matching note, and focus');
        assert.ok(Math.abs(await ev('window.scrollY') - beforeOpenScroll) <= 1,'Back restores the prior scroll offset');
        await cdp('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:2,mobile:true});
        await ev(`document.getElementById('fw-clear-search').click()`);
        assert.deepEqual(await ev(`[
          document.getElementById('fw-search-input').value,
          document.querySelectorAll('#fw-notes-grid button').length,
          document.activeElement.id
        ]`),['',4,'fw-search-input'], 'Clear collection search restores every note');
        await ev(`document.getElementById('fw-new-note-btn').click()`);
        assert.equal(await ev(`document.getElementById('note-collection').value`), 'watch', 'New note targets the open collection');
        await ev(`document.getElementById('np-back-btn').click();document.getElementById('fw-edit-folder-btn').click()`);
        const selected = await ev(`(() => {
          const option = document.querySelector('#collection-icons [data-icon="bolt"]');
          option.click();
          return [option.querySelector('use').getAttribute('href'), option.getAttribute('aria-pressed')];
        })()`);
        assert.deepEqual(selected,['icons/plan-habits.svg#bolt','true']);
        await ev(`document.getElementById('collection-form').requestSubmit()`);
        await sleep(250);
        assert.equal(await ev(`document.querySelector('#fw-hero-icon use').getAttribute('href')`),selected[0]);
        assert.equal(await ev(`document.querySelector('[data-col-id="watch"] button use').getAttribute('href')`),selected[0]);
      }
      await ev(`document.getElementById('fw-back-btn').click()`);
    }
    await cdp('Network.emulateNetworkConditions',{offline:true,latency:0,downloadThroughput:-1,uploadThroughput:-1});
    await go(`${base}/Notes.html`);
    assert.equal(await ev(`document.querySelector('.notes-library-cover h3')?.textContent`),'Project presentation','Library cover and Notes work offline');
  } finally {
    await cdp('Network.emulateNetworkConditions',{offline:false,latency:0,downloadThroughput:-1,uploadThroughput:-1});
    await ev(`(async()=>{
      const f=${JSON.stringify(libraryFixture)};
      f.previous.forEach(([key,value])=>value===null?localStorage.removeItem(key):localStorage.setItem(key,value));
      const db=await new Promise((resolve,reject)=>{
        const req=indexedDB.open('habitarc-notes-studio',1);
        req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);
      });
      await new Promise((resolve,reject)=>{
        const tx=db.transaction('notes','readwrite');
        f.ids.forEach(id=>tx.objectStore('notes').delete(id));
        tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);
      });
      db.close();
    })()`);
    await cdp('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:2,mobile:true});
    await go(`${base}/Dashboard.html`);
  }

  // Selecting a Notes-pack glyph in Edit Habit keeps the same asset on all habit surfaces.
  const previousHabits = await ev(`localStorage.getItem('habitarc_data')`);
  try {
    await go(`${base}/Add_Habit.html?edit=h1`);
    assert.deepEqual(await ev(`(() => {
      const time = document.getElementById('reminder-time-input');
      const remove = document.getElementById('reminder-clear-btn');
      const toggle = document.getElementById('reminder-toggle');
      if (!toggle.checked) toggle.click();
      time.value = '09:00';
      time.dispatchEvent(new Event('input', {bubbles:true}));
      const before = [remove.textContent.trim(),remove.hidden,remove.getBoundingClientRect().height >= 44];
      remove.click();
      return [...before,time.value,remove.hidden,document.activeElement.id,document.getElementById('reminder-status-hint').textContent];
    })()`),['Remove reminder',false,true,'',true,'reminder-toggle','No reminder time set for this habit.']);
    const glyph = await ev(`(() => {
      document.getElementById('more-icons-btn').click();
      const option = document.querySelector('#habit-icon-grid [data-icon="bolt"]');
      const href = option.querySelector('use').getAttribute('href');
      option.click();
      return [href, document.querySelector('#habit-preview-icon-box use').getAttribute('href')];
    })()`);
    assert.deepEqual(glyph,['icons/plan-habits.svg#bolt','icons/plan-habits.svg#bolt']);
    await ev(`document.getElementById('add-habit-form').requestSubmit()`);
    await go(`${base}/Habit_Detail.html?id=h1`);
    assert.equal(await ev(`HabitArc.getHabitById('h1').icon`),'bolt');
    assert.ok(await ev(`!HabitArc.getHabitById('h1').reminder`),'Saving keeps the reminder removed');
    assert.equal(await ev(`document.querySelector('#habit-icon use').getAttribute('href')`),glyph[0]);
    await go(`${base}/Dashboard.html`);
    assert.ok(await ev(`!!document.querySelector('.ha-dashboard-habit-icon use[href="icons/plan-habits.svg#bolt"]')`));
    await go(`${base}/Habits.html`);
    assert.ok(await ev(`!!document.querySelector('.ha-plan-rail-icon use[href="icons/plan-habits.svg#bolt"]')`));
    await go(`${base}/Add_Habit.html?edit=h1`);
    assert.equal(await ev(`document.querySelector('.icon-btn[aria-pressed="true"] use').getAttribute('href')`),glyph[0]);
  } finally {
    await ev(`localStorage.setItem('habitarc_data',${JSON.stringify(previousHabits)})`);
    await go(`${base}/Dashboard.html`);
  }

  // 7) Rewards Chests (default tab) Quest Fill Pill + Open now + Unlocked cards at mobile 390px
  await go(`${base}/Leaderboard.html`);
  await ev(`(() => {
    const d = JSON.parse(localStorage.getItem('habitarc_data'));
    const h = d.habits[0];
    d.completionHistory = d.completionHistory || {};
    for (let i = 1; i <= 14; i++) {
      const dt = new Date(); dt.setDate(dt.getDate() - i);
      const key = dt.getFullYear() + '-' + String(dt.getMonth()+1).padStart(2,'0') + '-' + String(dt.getDate()).padStart(2,'0');
      h.completions[key] = true;
      d.completionHistory[h.id + '_' + key] = { id: h.id + '_' + key, habitId: h.id, date: key, status: 'completed', completedAt: key + 'T10:00:00.000Z', updatedAt: key + 'T10:00:00.000Z' };
    }
    d.habits = [h];
    d.settings.theme = 'light';
    d.settings.treasureRoom = { version: 2, opened: ['wood', 'iron'], opens: { wood: 1, iron: 1 }, resetAt: { wood: 14, iron: 14 }, equipped: 'iron' };
    localStorage.setItem('habitarc_data', JSON.stringify(d));
    window.dispatchEvent(new CustomEvent('habitarc:data-changed', { detail: { source: 'storage' } }));
  })()`);
  await go(`${base}/Leaderboard.html`);
  const leagueDefaultCheck = await ev(`({
    overflow: document.documentElement.scrollWidth > innerWidth,
    leaguePressed: document.querySelector('#show-league')?.getAttribute('aria-pressed'),
    leagueHidden: document.querySelector('#league-view')?.hidden,
    treasuresHidden: document.querySelector('#treasures')?.hidden,
    podiumTop: document.getElementById('podium')?.getBoundingClientRect().top || 999
  })`);
  assert.equal(leagueDefaultCheck.overflow, false, 'League default view renders cleanly at 390px without overflow');
  assert.equal(leagueDefaultCheck.leaguePressed, 'true', 'Leaderboard opens to League view first');
  assert.equal(leagueDefaultCheck.leagueHidden, false, 'League standings visible by default');
  assert.equal(leagueDefaultCheck.treasuresHidden, true, 'Chests hidden until Chests tab is selected');
  assert.ok(leagueDefaultCheck.podiumTop < 380, `Expected Podium above the fold on mobile, got top=${leagueDefaultCheck.podiumTop}`);

  await ev(`document.querySelector('#show-treasures')?.click()`);
  await sleep(120);
  const vaultCheck = await ev(`(() => {
    const tiles = [...document.querySelectorAll('.lb-milestone')];
    const spot = document.querySelector('.lb-chest-spotlight');
    const link = document.getElementById('treasure-today');
    const dock = document.querySelector('nav.ha-bottom-nav');
    return {
      overflow: document.documentElement.scrollWidth > innerWidth,
      clearsAboveDock: link.getBoundingClientRect().bottom < dock.getBoundingClientRect().top,
      active: document.getElementById('show-treasures').getAttribute('aria-pressed'),
      leagueHidden: document.getElementById('league-view').hidden,
      tier: spot.dataset.tier,
      dayCount: document.getElementById('treasure-clears').textContent.trim(),
      collected: document.getElementById('treasure-opened-count').textContent.trim(),
      tiles: tiles.map(tile => tile.dataset.tier),
      spriteWidths: tiles.map(tile => tile.querySelector('img').naturalWidth),
      selected: tiles.find(tile => tile.getAttribute('aria-pressed') === 'true')?.dataset.tier,
      progress: spot.querySelector('[role=progressbar]').getAttribute('aria-valuenow'),
      opens: spot.querySelector('button.lb-spot-stage') !== null
    };
  })()`);
  await saveShot('rewards-trail-ready-390.png');
  assert.equal(vaultCheck.overflow, false);
  assert.equal(vaultCheck.clearsAboveDock, true, 'Milestone trail and Today CTA clear the mobile dock');
  assert.equal(vaultCheck.active, 'true');
  assert.equal(vaultCheck.leagueHidden, true);
  assert.equal(vaultCheck.dayCount, '14 clear days');
  assert.equal(vaultCheck.collected, '2 of 4 collected');
  assert.deepEqual(vaultCheck.tiles, ['wood','iron','gold','ruby']);
  assert.ok(vaultCheck.spriteWidths.every(width => width === 256), 'Each milestone shows the original pixel sprite');
  assert.equal(vaultCheck.tier, 'gold');
  assert.equal(vaultCheck.selected, 'gold');
  assert.equal(vaultCheck.progress, '14');
  assert.equal(vaultCheck.opens, true);

  // A locked milestone exposes progress and a separate, non-claiming preview.
  await ev(`document.querySelector('.lb-milestone[data-tier="iron"]').click()`);
  const pulse = await ev(`(() => {
    const spot = document.querySelector('.lb-chest-spotlight');
    return { tier: spot.dataset.tier, state:spot.dataset.state,
      days:spot.querySelector('[role=progressbar]').getAttribute('aria-valuenow'),
      claim: Boolean(spot.querySelector('button.lb-spot-stage')) };
  })()`);
  assert.deepEqual(pulse, { tier:'iron',state:'locked',days:'0',claim:false });
  await saveShot('rewards-trail-locked-390.png');
  const saved = await ev(`JSON.stringify(HabitArc.getSettings().treasureRoom)`);
  await ev(`document.querySelector('.lb-spot-preview').click()`);
  assert.equal(await ev(`document.querySelector('dialog.lb-reveal .lb-reveal-badge').textContent`), 'Chest preview');
  await ev(`document.querySelector('dialog.lb-reveal .lb-reveal-stage').click()`);
  await sleep(680);
  assert.equal(await ev(`document.querySelector('.ha-reveal-hero').dataset.phase`), 'burst', 'Pulse Chamber expands after charging');
  await saveShot('pulse-chamber-open-390.png');
  await sleep(860);
  assert.match(await ev(`document.querySelector('.lb-reveal-detail').textContent`), /No XP awarded/);
  assert.equal(await ev(`JSON.stringify(HabitArc.getSettings().treasureRoom)`), saved, 'Replay cannot claim a reward');
  await ev(`document.querySelector('.lb-reveal-done').click()`);
  await sleep(100);
  assert.equal(await ev(`document.activeElement?.classList.contains('lb-spot-preview')`), true, 'Preview returns keyboard focus');

  // Claim a ready chest. A second tap while it opens must not claim again.
  await ev(`document.querySelector('.lb-milestone[data-tier="gold"]').click(); document.querySelector('button.lb-spot-stage').click()`);
  assert.equal(await ev(`document.querySelector('dialog.lb-reveal').dataset.phase`), 'sealed');
  assert.equal(await ev(`JSON.stringify(HabitArc.getSettings().treasureRoom)`), saved, 'Simply entering the chamber cannot claim XP');
  await ev(`(() => { const dialog = document.querySelector('dialog.lb-reveal'); dialog.click(); dialog.click(); })()`);
  await sleep(1500);
  assert.equal(await ev(`HabitArc.getSettings().treasureRoom.opens.gold`), 1);
  assert.equal(await ev(`document.querySelector('dialog.lb-reveal').dataset.phase`), 'revealed');
  await ev(`document.querySelector('.lb-reveal-done').click()`);
  await sleep(130);
  assert.equal(await ev(`document.querySelector('.lb-chest-spotlight').dataset.state`), 'locked');
  assert.equal(await ev(`document.querySelector('.lb-spot-days').textContent.trim()`), '0 / 14 clear days');
  assert.equal(await ev(`document.getElementById('treasure-opened-count').textContent.trim()`), '3 of 4 collected');

  // Narrow and short layouts may scroll vertically; never horizontally.
  await cdp('Emulation.setDeviceMetricsOverride', { width: 320, height: 568, deviceScaleFactor: 1, mobile: true });
  assert.ok(await ev(`document.documentElement.scrollWidth <= innerWidth`));
  await cdp('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });

  // 8) Dashboard unified progress+day strip above the fold + bottom dock fade scrim at 390px
  await go(`${base}/Dashboard.html`);
  const dashCheck = await ev(`(() => {
    const hero = document.querySelector('.ha-progress-card');
    const peek = document.getElementById('ha-day-dashboard-peek');
    const firstHabit = document.querySelector('.ha-dashboard-habit');
    const dock = document.querySelector('.ha-bottom-nav');
    const scrimBg = getComputedStyle(document.body, '::after').backgroundImage;
    const hRect = firstHabit ? firstHabit.getBoundingClientRect() : null;
    const dRect = dock ? dock.getBoundingClientRect() : null;
    return {
      unified: Boolean(hero && peek && hero.contains(peek)),
      noDuplicateHabitsChip: !document.getElementById('ha-day-dashboard-stats')?.textContent.includes('habits'),
      firstPaintOpacity: getComputedStyle(document.querySelector('.fade-up')).opacity,
      firstHabitVisibleAboveDock: Boolean(hRect && dRect && hRect.top < dRect.top - 40),
      hasBottomScrim: Boolean(scrimBg && scrimBg.includes('linear-gradient'))
    };
  })()`);
  assert.equal(dashCheck.unified, true, 'Dashboard merges Day at a Glance inside main progress card');
  assert.equal(dashCheck.noDuplicateHabitsChip, true, 'Dashboard summary strip omits redundant habits chip');
  assert.equal(dashCheck.firstPaintOpacity, '1', 'Dashboard cards render immediately without fade-up lag');
  assert.equal(dashCheck.firstHabitVisibleAboveDock, true, 'First habit lifts cleanly above bottom dock on 390px phone');
  assert.equal(dashCheck.hasBottomScrim, true, 'Mobile bottom dock renders smooth gradient fade scrim');

  // Verify completing Today's final scheduled habit on Dashboard rises the chest from the bottom with simple rays!
  await ev(`(() => {
    HabitArc.uncompleteHabit('h1');
    const hs = HabitArc.getTodayHabits();
    hs.forEach(h => { if (h.id !== 'h1') HabitArc.completeHabit(h.id); });
    const s = HabitArc.getSettings();
    HabitArc.updateSettings({ treasureRoom: { version: 2, opened: [], opens: {}, resetAt: {}, equipped: null } });
  })()`);
  await go(`${base}/Dashboard.html`);
  await sleep(160);
  await ev(`document.querySelector('.habit-toggle[data-id="h1"]')?.click()`);
  // On Today the train reaches the far bank and fireworks finish before the earned chest rises.
  for (let waited = 0; waited < 6000; waited += 100) {
    if (await ev(`Boolean(document.querySelector('dialog.ha-day-chest-modal[open]'))`)) break;
    await sleep(100);
  }
  await sleep(150);
  const riseModalCheck = await ev(`(() => {
    const dlg = document.querySelector('dialog.ha-day-chest-modal[open]');
    const scrim = dlg?.querySelector('.ha-day-chest-scrim')?.getBoundingClientRect();
    const kicker = dlg?.querySelector('.ha-day-chest-kicker')?.getBoundingClientRect();
    return {
      open: !!dlg,
      phase: dlg?.dataset.phase,
      hasRays: !!dlg?.querySelector('.ha-day-chest-rays'),
      cta: dlg?.querySelector('.ha-day-chest-cta')?.textContent.trim(),
      scrollY: Math.round(window.scrollY),
      scrimCoversFullHeight: Boolean(scrim && scrim.top <= 1 && scrim.bottom >= window.innerHeight - 1),
      kickerInsideViewport: Boolean(kicker && kicker.top >= 0 && kicker.bottom < window.innerHeight)
    };
  })()`);
  assert.equal(riseModalCheck.open, true, 'Completing Today on Dashboard automatically rises chest modal from bottom');
  assert.equal(riseModalCheck.phase, 'ready', 'Rising chest starts in ready phase');
  assert.equal(riseModalCheck.hasRays, true, 'Rising chest displays simple rays behind it');
  assert.equal(riseModalCheck.cta, 'Open', 'Rising chest shows clean Open CTA');
  assert.equal(riseModalCheck.scrollY, 0, 'Rising chest modal does not scroll the underlying page');
  assert.equal(riseModalCheck.scrimCoversFullHeight, true, 'Rising chest scrim covers 100% of phone viewport including bottom dock');
  assert.equal(riseModalCheck.kickerInsideViewport, true, 'Day complete badge and chest title stay inside top viewport');
  await ev(`document.querySelector('dialog.ha-day-chest-modal .ha-day-chest-cta')?.click()`);
  for (let waited = 0; waited < 3000; waited += 100) {
    if (await ev(`document.querySelector('dialog.ha-day-chest-modal')?.dataset.phase === 'opened'`)) break;
    await sleep(100);
  }
  const riseOpenedCheck = await ev(`({
    phase: document.querySelector('dialog.ha-day-chest-modal')?.dataset.phase,
    rewardText: document.querySelector('dialog.ha-day-chest-modal .ha-day-chest-reward')?.textContent.trim()
  })`);
  assert.equal(riseOpenedCheck.phase, 'opened', 'Tapping Open opens the risen chest right on Dashboard');
  assert.match(riseOpenedCheck.rewardText || '', /\+\d+ XP/, 'Opened risen chest awards milestone XP');
  await ev(`document.querySelector('dialog.ha-day-chest-modal')?.close()`);

  // 9) Custom AI Name + Pixel Level 1->2 UI across Onboarding Step 5, Settings, Dashboard & ARC AI at 390px
  await go(`${base}/privacy.html`);
  await ev(`localStorage.removeItem('habitarc_data')`);
  await go(`${base}/Onboarding.html`);
  for (let w = 0; w < 40 && !(await ev(`document.readyState === 'complete' && Boolean(document.getElementById('ai-name-input'))`)); w++) {
    await sleep(50);
  }
  await sleep(150);
  for (let i = 0; i < 4; i++) {
    if (i === 2) {
      assert.ok(await ev(`(() => {
        const [first, second] = document.querySelectorAll('#challenge-options button');
        const top = second.offsetTop;
        first.click();
        second.click();
        return second.offsetTop === top && document.querySelectorAll('.challenge-opt[aria-pressed="true"]').length === 2;
      })()`), 'Picking more than one challenge leaves the checklist stable');
    }
    if (i === 3) {
      assert.equal(await ev(`document.querySelectorAll('#theme-grid .theme-btn').length`), 8);
      await ev(`document.querySelector('#theme-grid [data-theme="dark"]').click()`);
      assert.equal(await ev(`document.querySelector('#theme-grid [aria-pressed="true"]').dataset.theme`), 'dark');
    }
    await ev(`document.getElementById('next-step-btn')?.click()`);
    await sleep(180);
  }
  const obAi = await ev(`(() => {
    const winkyBtn = document.querySelector('#ai-avatar-grid .ai-face-opt[data-avatar="winky"]');
    winkyBtn?.click();
    const novaChip = Array.from(document.querySelectorAll('#ai-name-chips .chip')).find(c => c.textContent.trim() === 'NOVA');
    novaChip?.click();
    const focusedAfterChipTap = document.activeElement === document.getElementById('ai-name-input');
    const inp = document.getElementById('ai-name-input');
    inp.value = 'NOVA';
    inp.dispatchEvent(new Event('input', { bubbles: true }));
    return {
      step5Active: document.getElementById('step-5')?.classList.contains('active'),
      focusedAfterChipTap,
      indicator: document.getElementById('step-indicator')?.textContent.trim(),
      preview: document.getElementById('ob-ai-preview-name')?.textContent.trim(),
      inline: document.getElementById('ob-ai-preview-inline')?.textContent.trim(),
      faceCount: document.querySelectorAll('#ai-avatar-grid .ai-face-opt').length,
      renderedBases: Array.from(document.querySelectorAll('#ai-avatar-grid .ha-live-buddy .is-base')).map(img => ({
        w: Math.round(img.getBoundingClientRect().width),
        nw: img.naturalWidth
      })),
      selectedFace: document.querySelector('#ai-avatar-grid .ai-face-opt.selected')?.dataset.avatar,
      hasOldLvlCard: /LVL\\s*1/i.test(document.getElementById('step-5')?.innerText || ''),
      overflow: document.documentElement.scrollWidth > innerWidth
    };
  })()`);
  await saveShot('onboarding-ai-name-390.png');
  assert.equal(obAi.step5Active, true, 'Onboarding advances cleanly to Step 5 Name your AI');
  assert.equal(obAi.focusedAfterChipTap, false, 'Tapping an AI name preset chip must not auto-focus the text input or pop up keyboard');
  assert.equal(obAi.indicator, '5 / 8');
  assert.equal(obAi.preview, 'NOVA');
  assert.equal(obAi.inline, 'NOVA');
  assert.equal(obAi.faceCount, 6, 'Onboarding Step 5 renders all 6 Pack 2 pixel buddies');
  assert.equal(obAi.renderedBases.length, 6, 'All 6 Onboarding live buddy base layers mount');
  assert.equal(obAi.renderedBases.every(b => b.w >= 48 && b.nw === 256), true, 'All 6 Onboarding live buddy layers render at >=48px with 256px crisp textures');
  assert.equal(obAi.selectedFace, 'winky', 'Tapping a pixel buddy selects it cleanly');
  assert.equal(obAi.hasOldLvlCard, false, 'LVL 1 card is completely removed from Onboarding Step 5');
  assert.equal(obAi.overflow, false, 'Onboarding Step 5 fits 390px without horizontal overflow');

  // Verify Step 6 is now Wake-Up Time (Gentle reminders removed)
  await ev(`document.getElementById('next-step-btn')?.click()`);
  await sleep(160);
  const obWake = await ev(`(() => {
    const earlyBtn = document.querySelector('#wake-time-options .wake-opt[data-val="06:00"]');
    earlyBtn?.click();
    return {
      step6Active: document.getElementById('step-6')?.classList.contains('active'),
      indicator: document.getElementById('step-indicator')?.textContent.trim(),
      wakeInputVal: document.getElementById('wake-time-input')?.value,
      hasGentleReminders: /Gentle reminders/i.test(document.getElementById('step-6')?.innerText || ''),
      overflow: document.documentElement.scrollWidth > innerWidth
    };
  })()`);
  assert.equal(obWake.step6Active, true, 'Onboarding Step 6 Wake-Up Time activates cleanly');
  assert.equal(obWake.indicator, '6 / 8');
  assert.equal(obWake.wakeInputVal, '06:00', 'Wake-up time preset syncs custom time input');
  assert.equal(await ev(`document.getElementById('wake-sky').dataset.sky`), 'morning');
  assert.match(await ev(`document.getElementById('ob-lock-hdr').textContent`), /6:30 AM/);
  assert.equal(obWake.hasGentleReminders, false, 'Gentle reminders step is removed from Onboarding');
  assert.equal(obWake.overflow, false, 'Onboarding Step 6 fits 390px without horizontal overflow');

  const beforePractice = await ev(`JSON.stringify(HabitArc.getHabits())`);
  await ev(`document.getElementById('next-step-btn').click(); document.getElementById('ob-d1-check-btn').click();`);
  assert.equal(await ev(`JSON.stringify(HabitArc.getHabits())`), beforePractice, 'Practice must not change real habits');
  assert.equal(await ev(`document.getElementById('ob-d1-check-btn').getAttribute('aria-pressed')`), 'true');
  assert.match(await ev(`document.getElementById('ob-d1-habit-sub').textContent`), /No XP awarded/);
  await ev(`document.getElementById('next-step-btn').click()`);
  assert.equal(await ev(`document.getElementById('ob-s8-practice').hidden`), false, 'Step 8 labels the check-in as practice');
  assert.match(await ev(`document.getElementById('guest-note').textContent`), /Internet is needed to start/);
  assert.equal(await ev(`getComputedStyle(document.getElementById('ob-ready-summary')).display`), 'grid', 'The recap keeps its two-column visual layout');
  assert.equal(await ev(`document.querySelectorAll('.ob-xp-pop,.ob-spark-px').length`), 0, 'Practice particles do not carry onto the sign-in step');
  await sleep(850);
  assert.ok(await ev(`(async () => {
    const runner = document.getElementById('ob-s8-runner');
    await runner.decode();
    return runner.naturalWidth === 56 && runner.getBoundingClientRect().height >= 80;
  })()`), 'Onboarding recap shows the pixel runner independently of the chat avatar');
  assert.match(await ev(`document.getElementById('ob-s8-sub').textContent`), /6:30 AM/);
  const authKeycaps = await ev(`['google-signin-btn','email-toggle-btn','guest-signin-btn'].every(id => { const css = getComputedStyle(document.getElementById(id)); return css.borderTopWidth === '2px' && css.borderTopLeftRadius === '18px' && css.boxShadow !== 'none'; })`);
  assert.equal(authKeycaps, true, 'Onboarding auth buttons share the original border, radius, and shadow');
  assert.ok(await ev(`parseFloat(getComputedStyle(document.getElementById('auth-tabs')).paddingLeft) > 0 && getComputedStyle(document.getElementById('tab-register')).borderTopLeftRadius !== '0px'`), 'Auth tabs keep their inset keycap styling');
  await saveShot('v173-onboarding-buttons-390.png');
  await saveShot('v171-onboarding-390.png');

  await go(`${base}/Settings.html`);
  await ev(`(() => {
    const today = HabitArc.today();
    const d = {
      habits: [{ id: 'h1', name: 'Stretch', category: 'Health', reminder: '08:00', repeat: ['mon','tue','wed','thu','fri','sat','sun'], createdAt: today, completions: {} }],
      completionHistory: {},
      settings: { userName: 'Alex', theme: 'light', aiName: 'ARC' },
      onboardingComplete: true
    };
    localStorage.setItem('habitarc_data', JSON.stringify(d));
    window.dispatchEvent(new CustomEvent('habitarc:data-changed', { detail: { source: 'storage' } }));
  })()`);
  await go(`${base}/Settings.html`);
  await ev(`(() => {
    const inp = document.getElementById('settings-ai-name-input');
    inp.value = 'NOVA';
    document.getElementById('settings-ai-save-btn').click();
  })()`);
  await sleep(150);
  const settingsAi = await ev(`({
    levelPill: document.getElementById('settings-ai-level-pill')?.textContent.trim(),
    summary: document.getElementById('settings-ai-power-summary')?.textContent.trim(),
    status: document.getElementById('settings-ai-status')?.textContent.trim(),
    savedName: HabitArc.getSettings().aiName,
    overflow: document.documentElement.scrollWidth > innerWidth
  })`);
  await ev(`document.getElementById('settings-ai-save-btn')?.scrollIntoView({ block: 'center' })`);
  await sleep(100);
  await saveShot('settings-ai-390.png');
  assert.equal(settingsAi.savedName, 'NOVA');
  assert.equal(settingsAi.levelPill, 'LVL 1 · HABIT BUILDER');
  assert.match(settingsAi.summary, /Right now NOVA can make habits for you/);
  assert.match(settingsAi.status, /Saved AI name as NOVA/);
  assert.equal(settingsAi.overflow, false, 'Settings HabitArc AI section fits 390px cleanly');

  await go(`${base}/Dashboard.html`);
  // Verify Post-Onboarding Phone Notification Permission Sheet opens cleanly right after onboarding
  const postObSheet = await ev(`(() => {
    const d = JSON.parse(localStorage.getItem('habitarc_data') || '{}');
    d.settings = { ...(d.settings || {}), aiName: 'NOVA', aiAvatar: 'winky', wakeUpTime: '06:30', defaultReminderTime: '07:00' };
    localStorage.setItem('habitarc_data', JSON.stringify(d));
    localStorage.setItem('habitarc_post_onboarding_notif_prompt', '1');
    localStorage.removeItem('habitarc_notif_prompt_dismissed');
    window.dispatchEvent(new CustomEvent('habitarc:data-changed', { detail: { source: 'storage' } }));
    const backdrop = document.getElementById('ha-post-ob-notif-backdrop');
    const isOpen = backdrop && !backdrop.hidden;
    const title = document.getElementById('ha-notif-perm-title')?.textContent.trim();
    const liveBuddy = backdrop?.querySelector('.ha-notif-perm-avatar .ha-live-buddy')?.getAttribute('data-buddy');
    const heroPillSrOnly = Boolean(document.getElementById('dash-ai-pill')?.classList.contains('sr-only'));
    const dockBuddy = document.querySelector('.ha-dock-arc .ha-live-buddy')?.getAttribute('data-buddy');
    const dockW = Math.round(document.querySelector('.ha-dock-arc .ha-live-buddy .is-base')?.getBoundingClientRect().width || 0);
    const notifW = Math.round(backdrop?.querySelector('.ha-notif-perm-avatar .ha-live-buddy .is-base')?.getBoundingClientRect().width || 0);
    return { isOpen, title, liveBuddy, heroPillSrOnly, dockBuddy, dockW, notifW };
  })()`);
  await sleep(120);
  await saveShot('dashboard-post-ob-notif-390.png');
  const closedAfterTap = await ev(`(() => {
    document.getElementById('ha-notif-later-btn')?.click();
    return Boolean(document.getElementById('ha-post-ob-notif-backdrop')?.hidden);
  })()`);
  assert.equal(postObSheet.isOpen, true, 'Post-onboarding notification permission sheet opens on Dashboard');
  assert.equal(postObSheet.title, 'Allow NOVA to send reminders?');
  assert.equal(postObSheet.liveBuddy, 'winky', 'Dashboard notification sheet renders unified live buddy');
  assert.equal(postObSheet.heroPillSrOnly, true, 'Daily Progress card hides AI pill visually cleanly');
  assert.equal(postObSheet.dockBuddy, 'winky', 'Dashboard ARC tab renders identical unified live buddy');
  assert.equal(postObSheet.dockW >= 20 && postObSheet.notifW >= 40, true, 'Dashboard live buddy layers render non-zero visible boxes');
  assert.equal(closedAfterTap, true, 'Dismissing notification sheet hides it cleanly');
  const dashBottomScrollGap = await ev(`(async () => {
    const addedIds = [
      HabitArc.addHabit({ name: 'Hydrate', category: 'Health', reminder: '07:30', repeat: ['mon','tue','wed','thu','fri','sat','sun'] })?.habit?.id,
      HabitArc.addHabit({ name: 'Meditation', category: 'Mindfulness', reminder: '08:00', repeat: ['mon','tue','wed','thu','fri','sat','sun'] })?.habit?.id,
      HabitArc.addHabit({ name: 'Journal', category: 'Mindfulness', reminder: '20:00', repeat: ['mon','tue','wed','thu','fri','sat','sun'] })?.habit?.id,
      HabitArc.addHabit({ name: 'Daily Meditation & Mindful Reflection', category: 'Mindfulness', reminder: '21:00', repeat: ['mon','tue','wed','thu','fri','sat','sun'] })?.habit?.id
    ].filter(Boolean);
    window.dispatchEvent(new CustomEvent('habitarc:data-changed', { detail: { source: 'storage' } }));
    await new Promise(r => setTimeout(r, 80));
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' });
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
    const docEnd = document.documentElement.scrollHeight;
    // Dead scroll space = everything the document reserves under the LAST visible content block in <main>
    // (the Today card, or the install banner when shown). It must clear the dock + Ask ARC button (>=100px)
    // without stacking body + main padding (was 300px+).
    const flow = [...document.querySelector('main').children].filter((el) => {
      const cs = getComputedStyle(el);
      return cs.position !== 'absolute' && cs.display !== 'none' && el.getBoundingClientRect().height > 4;
    });
    const last = flow[flow.length - 1]?.getBoundingClientRect();
    const deadBelowCard = last ? Math.round(docEnd - (last.bottom + window.scrollY)) : null;
    const habitRows = document.querySelectorAll('.ha-dashboard-habit').length;
    window.scrollTo({ top: 0, behavior: 'instant' });
    for (const id of addedIds) HabitArc.deleteHabit(id);
    window.dispatchEvent(new CustomEvent('habitarc:data-changed', { detail: { source: 'storage' } }));
    await new Promise(r => setTimeout(r, 50));
    return { deadBelowCard, docEnd, habitRows };
  })()`);
  assert.ok(dashBottomScrollGap.deadBelowCard !== null && dashBottomScrollGap.deadBelowCard >= 100 && dashBottomScrollGap.deadBelowCard <= 190,
    `Dashboard bottom scroll reserves one clean dock/ARC clearance, not stacked padding: ${JSON.stringify(dashBottomScrollGap)}`);

  const dashLvl1 = await ev(`(() => {
    const firstHabit = document.querySelector('.ha-dashboard-habit');
    const dock = document.querySelector('.ha-bottom-nav');
    const hRect = firstHabit ? firstHabit.getBoundingClientRect() : null;
    const dRect = dock ? dock.getBoundingClientRect() : null;
    return {
      pill: document.getElementById('dash-ai-pill-label')?.textContent.trim(),
      bannerName: document.getElementById('dash-ai-name')?.textContent.trim(),
      bannerRank: document.getElementById('dash-ai-rank')?.textContent.trim(),
      bannerLvl: document.getElementById('dash-ai-level-badge')?.textContent.trim(),
      copy: document.getElementById('dash-ai-power-copy')?.textContent.trim(),
      firstHabitVisibleAboveDock: Boolean(hRect && dRect && hRect.top < dRect.top - 40),
      overflow: document.documentElement.scrollWidth > innerWidth
    };
  })()`);
  await saveShot('dashboard-ai-lvl1-390.png');
  assert.equal(dashLvl1.pill, 'NOVA · LVL 1');
  assert.equal(dashLvl1.bannerName, 'NOVA');
  assert.equal(dashLvl1.bannerRank, 'HABIT BUILDER');
  assert.equal(dashLvl1.bannerLvl, 'LVL 1');
  assert.match(dashLvl1.copy, /Right now NOVA can make habits for you/);
  assert.equal(dashLvl1.firstHabitVisibleAboveDock, true, 'Dashboard keeps first habit above dock with AI pill + banner');
  assert.equal(dashLvl1.overflow, false, 'Dashboard with AI pill & pixel banner fits 390px without overflow');

  await go(`${base}/Arc_AI.html`);
  await saveShot('arc-ai-lvl1-light-390.png');
  const arcLvl1 = await ev(`(() => {
    const comp = document.getElementById('ai-coach-form')?.getBoundingClientRect();
    const dock = document.querySelector('nav.ha-bottom-nav')?.getBoundingClientRect();
    const hasTopLevelCard = Boolean(document.getElementById('arc-level-card'));
    const hasChatJourney = Boolean(document.getElementById('arc-thread-journey'));
    document.getElementById('arc-open-hub-btn')?.click();
    const hubOpen = Boolean(document.getElementById('arc-hub-dialog')?.hasAttribute('open'));
    document.getElementById('arc-lvl1-try-btn')?.click();
    const hubClosedAfterTry = !document.getElementById('arc-hub-dialog')?.hasAttribute('open');
    return {
      hasTopLevelCard,
      hasChatJourney,
      hubOpen,
      hubClosedAfterTry,
      buddy: document.getElementById('arc-ai-buddy-name')?.textContent.trim(),
      lvl: document.getElementById('arc-ai-lvl-badge')?.textContent.trim(),
      nextTxt: document.getElementById('arc-ai-next-txt')?.textContent.trim(),
      t1: document.getElementById('arc-tier-state-1')?.textContent.trim(),
      t2: document.getElementById('arc-tier-state-2')?.textContent.trim(),
      t4: document.getElementById('arc-tier-state-4')?.textContent.trim(),
      powerCopy: document.getElementById('arc-ai-power-copy')?.textContent.trim(),
      prefill: document.getElementById('ai-coach-question')?.value,
      composerClear: Boolean(comp && dock && comp.bottom <= dock.top - 4),
      overflow: document.documentElement.scrollWidth > innerWidth
    };
  })()`);
  assert.equal(arcLvl1.hasTopLevelCard, false, 'Top Zen level card must stay removed cleanly');
  assert.equal(arcLvl1.hasChatJourney, false, 'Top chat journey card must stay removed cleanly');
  assert.equal(arcLvl1.hubOpen, true, 'Compact pill opens #arc-hub-dialog');
  assert.equal(arcLvl1.hubClosedAfterTry, true, 'Try button closes hub modal and prefills prompt');
  assert.equal(arcLvl1.buddy, 'NOVA');
  assert.equal(arcLvl1.lvl, 'LVL 1');
  assert.equal(arcLvl1.nextTxt, '0/3 QUESTS');
  assert.equal(arcLvl1.t1, 'ACTIVE');
  assert.equal(arcLvl1.t2, 'LOCKED');
  assert.equal(arcLvl1.t4, 'LOCKED');
  assert.match(arcLvl1.powerCopy, /Right now at Level 1 you can use NOVA to create habits for you/);
  assert.equal(arcLvl1.prefill, 'Create a 10-min stretching habit at 08:00');
  assert.equal(arcLvl1.composerClear, true, 'ARC AI Zen composer sits cleanly above bottom dock with zero overlap');
  assert.equal(arcLvl1.overflow, false, 'ARC AI Zen top pill bar fits 390px without overflow');

  await ev(`(() => {
    HabitArc.completeHabit('h1');
    const h2 = HabitArc.addHabit({ name: 'Read 10m' }).habit;
    const h3 = HabitArc.addHabit({ name: 'Walk 15m' }).habit;
    HabitArc.completeHabit(h2.id);
    HabitArc.completeHabit(h3.id);
    HabitArc.recordAiAction('create');
    HabitArc.setTheme('dark');
  })()`);
  await go(`${base}/Arc_AI.html`);
  const arcLvl2 = await ev(`({
    lvl: document.getElementById('arc-ai-lvl-badge')?.textContent.trim(),
    rank: document.getElementById('arc-ai-rank')?.textContent.trim(),
    t1: document.getElementById('arc-tier-state-1')?.textContent.trim(),
    t2: document.getElementById('arc-tier-state-2')?.textContent.trim(),
    questTitle: document.getElementById('arc-quest-hdr-title')?.textContent.trim(),
    theme: document.documentElement.dataset.theme,
    overflow: document.documentElement.scrollWidth > innerWidth
  })`);
  await saveShot('arc-ai-lvl2-dark-390.png');
  assert.equal(arcLvl2.lvl, 'LVL 2');
  assert.equal(arcLvl2.rank, 'ROUTINE MANAGER');
  assert.equal(arcLvl2.t1, 'ON ✓');
  assert.equal(arcLvl2.t2, 'ACTIVE');
  assert.equal(arcLvl2.questTitle, 'QUESTS TO LVL 3');
  assert.equal(arcLvl2.theme, 'dark');
  assert.equal(arcLvl2.overflow, false, 'ARC AI dark theme LVL 2 fits 390px without overflow');

  await ev(`(() => {
    const uid = localStorage.getItem('habitarc_active_uid') || 'local';
    const now = Date.now();
    const chats = [
      {
        id: 'chat_seed_1',
        title: 'Delete Stretch habit and add review task',
        createdAt: now - 120000,
        updatedAt: now - 60000,
        deleted: false,
        turns: [
          { question: 'How can I stay steady this week?', answer: 'Pick one morning anchor habit.', timestamp: now - 110000 },
          { question: 'Should I schedule reminders?', answer: 'Yes, anchor at 08:00 after breakfast.', timestamp: now - 100000 },
          { question: 'What if a day is busy?', answer: 'Drop to a 2-minute Plan B fallback.', timestamp: now - 90000 },
          { question: 'And weekends?', answer: 'Keep the same cue so the streak holds.', timestamp: now - 80000 },
          {
            question: 'Delete Stretch habit and add review task',
            answer: 'With LVL 2 powers unlocked, I can now edit, delete, complete habits, or add tasks directly with 1-tap Undo.',
            timestamp: now - 60000
          }
        ],
        lastEvidence: 'Window: 28d · Guidance only.'
      },
      {
        id: 'chat_seed_2',
        title: 'Morning water habit check-in',
        createdAt: now - 86400000 - 5000,
        updatedAt: now - 86400000 - 5000,
        deleted: false,
        turns: [{ question: 'Morning water habit check-in', answer: 'Keep a glass right beside your alarm clock.', timestamp: now - 86400000 - 5000 }],
        lastEvidence: ''
      }
    ];
    localStorage.setItem('habitarc_arc_chats:' + uid, JSON.stringify(chats));
    localStorage.setItem('habitarc_arc_active_chat:' + uid, 'chat_seed_1');
  })()`);
  await go(`${base}/Arc_AI.html`);
  const reloadedChat = await ev(`(() => {
    window.dispatchEvent(new CustomEvent('habitarc:ai-level-up', { detail: { fromLevel: 1, toLevel: 2, prog: HabitArc.getAiProgression() } }));
    const sc = document.getElementById('arc-scroll-area');
    if (sc) sc.scrollTop = sc.scrollHeight;
    const hdrBtn = document.getElementById('arc-thread-history-btn')?.getBoundingClientRect();
    const newBtn = document.getElementById('ai-coach-clear')?.getBoundingClientRect();
    const topHdr = document.querySelector('header.md\\\\:hidden')?.getBoundingClientRect();
    return {
      inThread: !document.getElementById('arc-thread-view')?.classList.contains('hidden'),
      asked: document.getElementById('ai-coach-asked')?.textContent.trim(),
      threadLvl: document.getElementById('arc-thread-lvl-badge')?.textContent.trim(),
      respLvl: document.getElementById('ai-coach-resp-lvl')?.textContent.trim(),
      lvlUpShown: !document.getElementById('arc-lvlup-banner')?.classList.contains('hidden'),
      lvlUpText: document.getElementById('arc-lvlup-text')?.textContent.trim(),
      histCount: document.getElementById('arc-zen-hist-count')?.textContent.trim(),
      stickyThreadHistVisible: Boolean(hdrBtn && topHdr && hdrBtn.top >= topHdr.bottom - 2 && hdrBtn.bottom <= innerHeight - 80),
      stickyNewVisible: Boolean(newBtn && topHdr && newBtn.top >= topHdr.bottom - 2),
      overflow: document.documentElement.scrollWidth > innerWidth
    };
  })()`);
  await saveShot('arc-ai-thread-clean-390.png');
  assert.equal(reloadedChat.inThread, true, 'Active conversation restores automatically on page reload');
  assert.equal(reloadedChat.asked, 'Delete Stretch habit and add review task');
  assert.equal(reloadedChat.threadLvl, 'LVL 2');
  assert.equal(reloadedChat.respLvl, 'LVL 2');
  assert.equal(reloadedChat.lvlUpShown, true);
  assert.match(reloadedChat.lvlUpText, /LEVEL UP! NOVA LVL 1 → LVL 2/);
  assert.equal(reloadedChat.histCount, '2');
  assert.equal(reloadedChat.stickyThreadHistVisible, true, 'History button stays sticky visible while scrolled in a multi-turn thread');
  assert.equal(reloadedChat.stickyNewVisible, true, '+ NEW stays sticky visible while scrolled in thread');
  assert.equal(reloadedChat.overflow, false, 'Clean active thread fits 390px without overflow');

  const histDrawer = await ev(`(() => {
    document.getElementById('arc-thread-history-btn')?.click();
    const dlg = document.getElementById('arc-history-dialog');
    return {
      isOpen: Boolean(dlg?.hasAttribute('open')),
      groups: [...document.querySelectorAll('#arc-hist-list .ha-ai-hist-group-lbl')].map(el => el.textContent.trim()),
      items: document.querySelectorAll('#arc-hist-list .ha-ai-hist-item').length,
      overflow: document.documentElement.scrollWidth > innerWidth
    };
  })()`);
  await saveShot('arc-ai-history-drawer-390.png');
  assert.equal(histDrawer.isOpen, true, 'History button opens ChatGPT-style drawer');
  assert.deepEqual(histDrawer.groups, ['Today', 'Yesterday']);
  assert.equal(histDrawer.items, 2);
  assert.equal(histDrawer.overflow, false, 'Chat history drawer fits 390px without overflow');

  const afterSwitchAndNew = await ev(`(() => {
    document.querySelector('#arc-hist-list [data-chat-open="chat_seed_2"]')?.click();
    const switchedAsked = document.getElementById('ai-coach-asked')?.textContent.trim();
    document.getElementById('ai-coach-clear')?.click();
    return {
      switchedAsked,
      backOnZen: !document.getElementById('arc-zen-home')?.classList.contains('hidden'),
      histCountAfterNew: document.getElementById('arc-zen-hist-count')?.textContent.trim()
    };
  })()`);
  assert.equal(afterSwitchAndNew.switchedAsked, 'Morning water habit check-in');
  assert.equal(afterSwitchAndNew.backOnZen, true, '+ NEW returns cleanly to Zen Home');
  assert.equal(afterSwitchAndNew.histCountAfterNew, '2', '+ NEW keeps all archived chats in History');

  await cdp('Emulation.setDeviceMetricsOverride', { width: 390, height: 560, deviceScaleFactor: 2, mobile: true });
  const zenScrollSticky = await ev(`(() => {
    window.scrollTo(0, 240);
    const zenHist = document.getElementById('arc-zen-history-btn')?.getBoundingClientRect();
    const topHdr = document.querySelector('header.md\\\\:hidden')?.getBoundingClientRect();
    const bar = document.querySelector('.ha-arc-zen-bar')?.getBoundingClientRect();
    return {
      scrolledY: Math.round(window.scrollY),
      stickyVisible: Boolean(zenHist && topHdr && zenHist.top >= topHdr.bottom - 2 && zenHist.bottom <= innerHeight - 80),
      barGapOk: Boolean(bar && topHdr && bar.top >= topHdr.bottom - 3)
    };
  })()`);
  await cdp('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await ev(`window.scrollTo(0, 0)`);
  assert.ok(zenScrollSticky.scrolledY > 0, 'Short mobile Zen Home can scroll');
  assert.equal(zenScrollSticky.stickyVisible, true, 'Chats history button stays sticky visible when scrolling down Zen Home');
  assert.equal(zenScrollSticky.barGapOk, true, 'Sticky Zen control bar does not collide with mobile header');

  const hubDrawer = await ev(`(() => {
    document.getElementById('arc-open-hub-btn')?.click();
    const dlg = document.getElementById('arc-hub-dialog');
    const visibleQuests = [...document.querySelectorAll('#arc-hub-dialog .ha-arc-quest-row:not(.hidden) .ha-arc-q-lbl')];
    const anyEllipsis = visibleQuests.some(el => el.textContent.includes('...') || el.scrollWidth > el.clientWidth + 2);
    return {
      isOpen: Boolean(dlg?.hasAttribute('open')),
      questCount: visibleQuests.length,
      anyEllipsis,
      toneLock: document.getElementById('arc-tone-lock')?.textContent.trim(),
      overflow: document.documentElement.scrollWidth > innerWidth
    };
  })()`);
  await saveShot('arc-ai-hub-drawer-390.png');
  assert.equal(hubDrawer.isOpen, true, 'Clicking Zen pill opens #arc-hub-dialog');
  assert.equal(hubDrawer.questCount, 3, 'Quest hub dialog shows all 3 quests');
  assert.equal(hubDrawer.anyEllipsis, false, 'Quest labels inside hub drawer render untruncated');
  assert.equal(hubDrawer.toneLock, 'LOCKED · LVL 4');
  assert.equal(hubDrawer.overflow, false, 'Quest hub drawer fits 390px without horizontal overflow');

  // 6) Switching from another tab to ARC AI renders active chat in-place with zero Zen Home flash
  await ev(`(() => {
    const uid = HabitArc.getAuthUser?.()?.uid || localStorage.getItem('habitarc_active_uid') || 'local';
    localStorage.setItem('habitarc_arc_active_chat:' + uid, 'chat_seed_1');
  })()`);
  await go(`${base}/Dashboard.html`);
  await ev(`(async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    window.__haSpaDocMarker = 'same-doc';
    window.__haZenFlashSeen = false;
    const dockBefore = document.querySelector('nav.ha-bottom-nav')?.getBoundingClientRect();
    window.__haDockBefore = dockBefore ? { top: Math.round(dockBefore.top), height: Math.round(dockBefore.height) } : null;
    window.__haObs = new MutationObserver(() => {
      const z = document.getElementById('arc-zen-home');
      if (z && getComputedStyle(z).display !== 'none' && !document.documentElement.classList.contains('ha-arc-restoring-thread')) {
        window.__haZenFlashSeen = true;
      }
    });
    window.__haObs.observe(document.body, { childList: true, subtree: true, attributes: true });
    document.querySelector('.ha-dock-arc').click();
    window.__haSheetOpened = Boolean(document.getElementById('ha-arc-sheet')?.hasAttribute('open'));
    window.__haInputFocusedOnOpen = document.activeElement?.id === 'ha-arc-sheet-input';
    await wait(260);
    const comp1 = document.querySelector('.ha-arc-sheet-composer-wrap')?.getBoundingClientRect();
    window.__haCompVisible1 = Boolean(comp1 && comp1.height >= 44 && comp1.top >= 0 && comp1.bottom <= window.innerHeight + 1);
    // Verify in-sheet Saved Chats & Quests/Tones drawers open right inside #ha-arc-sheet WITHOUT navigating away!
    document.getElementById('ha-arc-sheet-history-btn')?.click();
    window.__haInSheetHistOpen = !document.getElementById('ha-arc-sheet-hist-drawer')?.hidden
      && location.pathname.endsWith('Dashboard.html')
      && document.querySelectorAll('#ha-sheet-hist-list .ha-sheet-hist-item').length === 2;
    document.querySelector('#ha-sheet-hist-list [data-sheet-chat-open="chat_seed_1"]')?.click();
    window.__haInSheetThreadLoaded = !document.getElementById('ha-arc-sheet-body')?.hidden
      && document.getElementById('ha-arc-sheet-body')?.textContent.includes('Delete Stretch habit and add review task');
    document.querySelector('[data-open-sheet-hub]')?.click();
    window.__haInSheetHubOpen = !document.getElementById('ha-arc-sheet-hub-drawer')?.hidden
      && document.querySelectorAll('#ha-arc-sheet-hub-drawer .ha-sheet-quest-row').length === 3;
    document.getElementById('ha-sheet-hub-close')?.click();
    document.getElementById('ha-arc-sheet-new')?.click();
    // Re-seed active chat id for step 6 SPA check below, then test close + reopen
    const uid = HabitArc.getAuthUser?.()?.uid || localStorage.getItem('habitarc_active_uid') || 'local';
    localStorage.setItem('habitarc_arc_active_chat:' + uid, 'chat_seed_1');
    const arcInput = document.getElementById('ha-arc-sheet-input');
    arcInput?.focus();
    arcInput?.blur();
    document.getElementById('ha-arc-sheet-close')?.click();
    await wait(60);
    document.querySelector('.ha-dock-arc').click();
    window.__haSheetReopened = Boolean(document.getElementById('ha-arc-sheet')?.hasAttribute('open'));
    window.__haInputFocusedOnReopen = document.activeElement?.id === 'ha-arc-sheet-input';
    await wait(260);
    const comp2 = document.querySelector('.ha-arc-sheet-composer-wrap')?.getBoundingClientRect();
    const inp2 = document.getElementById('ha-arc-sheet-input')?.getBoundingClientRect();
    window.__haCompVisible2 = Boolean(
      comp2 && inp2 &&
      comp2.height >= 44 &&
      inp2.height >= 30 &&
      comp2.top >= 0 &&
      comp2.bottom <= window.innerHeight + 1 &&
      getComputedStyle(document.querySelector('.ha-arc-sheet-composer-wrap')).display !== 'none'
    );
    document.getElementById('ha-arc-sheet-close')?.click();
    document.querySelector('header a[href="Arc_AI.html"]')?.click();
  })()`);
  await sleep(350);
  const spaSwitch = await ev(`(() => {
    try { window.__haObs?.disconnect?.(); } catch {}
    const dockAfter = document.querySelector('nav.ha-bottom-nav')?.getBoundingClientRect();
    const compAfter = document.getElementById('arc-composer-wrap')?.getBoundingClientRect();
    document.getElementById('arc-thread-history-btn')?.click();
    const histOpened = Boolean(document.getElementById('arc-history-dialog')?.hasAttribute('open'));
    document.getElementById('arc-hist-close-btn')?.click();
    document.getElementById('arc-thread-lvl-badge')?.click();
    const hubOpened = Boolean(document.getElementById('arc-hub-dialog')?.hasAttribute('open'));
    document.getElementById('arc-hub-close')?.click();
    return {
      path: location.pathname.split('/').pop(),
      sameDoc: window.__haSpaDocMarker === 'same-doc',
      sheetOpened: Boolean(window.__haSheetOpened),
      sheetReopened: Boolean(window.__haSheetReopened),
      inputFocusedOnOpen: Boolean(window.__haInputFocusedOnOpen),
      inputFocusedOnReopen: Boolean(window.__haInputFocusedOnReopen),
      compVisible1: Boolean(window.__haCompVisible1),
      compVisible2: Boolean(window.__haCompVisible2),
      inSheetHistOpen: Boolean(window.__haInSheetHistOpen),
      inSheetThreadLoaded: Boolean(window.__haInSheetThreadLoaded),
      inSheetHubOpen: Boolean(window.__haInSheetHubOpen),
      fabHiddenOnArc: Boolean(document.getElementById('ha-arc-fab')?.hidden),
      zenFlashSeen: Boolean(window.__haZenFlashSeen),
      dockStable: Boolean(window.__haDockBefore && dockAfter && Math.abs(window.__haDockBefore.top - dockAfter.top) <= 1.5 && Math.abs(window.__haDockBefore.height - dockAfter.height) <= 1.5),
      compClearOfDock: Boolean(compAfter && dockAfter && compAfter.bottom <= dockAfter.top - 2),
      zenHidden: Boolean(document.getElementById('arc-zen-home')?.classList.contains('hidden')),
      threadVisible: !document.getElementById('arc-thread-view')?.classList.contains('hidden'),
      bodyActive: document.body.classList.contains('is-arc-thread-active'),
      restoringCleared: !document.documentElement.classList.contains('ha-arc-restoring-thread'),
      asked: document.getElementById('ai-coach-asked')?.textContent.trim(),
      histOpened,
      hubOpened
    };
  })()`);
  assert.equal(spaSwitch.sheetOpened, true, 'Floating Ask ARC pill opens contextual slide-up ARC sheet');
  assert.equal(spaSwitch.inputFocusedOnOpen, false, 'Opening Ask ARC does NOT auto-focus input or pop phone keyboard');
  assert.equal(spaSwitch.compVisible1, true, 'Ask ARC prompt composer bar is 100% visible inside viewport on first open');
  assert.equal(spaSwitch.inSheetHistOpen, true, 'History icon opens Saved Chats drawer right inside Ask ARC without leaving page');
  assert.equal(spaSwitch.inSheetThreadLoaded, true, 'Selecting a saved chat loads conversation directly inside Ask ARC');
  assert.equal(spaSwitch.inSheetHubOpen, true, 'LVL badge opens Quests, Powers & AI Tones drawer directly inside Ask ARC');
  assert.equal(spaSwitch.sheetReopened, true, 'Ask ARC sheet reopens cleanly after keyboard dismiss & close');
  assert.equal(spaSwitch.inputFocusedOnReopen, false, 'Reopening Ask ARC does NOT auto-focus input');
  assert.equal(spaSwitch.compVisible2, true, 'Ask ARC prompt composer bar stays 100% visible inside viewport on reopen');
  assert.equal(spaSwitch.path, 'Arc_AI.html', 'ARC sheet History link SPA-navigated to Arc_AI.html');
  assert.equal(spaSwitch.fabHiddenOnArc, true, 'Floating Ask ARC pill hides automatically on full Arc_AI.html');
  assert.equal(spaSwitch.sameDoc, true, 'Dashboard -> ARC AI tab switch runs in-place without triggering a full-page fallback reload');
  assert.equal(spaSwitch.zenFlashSeen, false, 'Switching to ARC AI never flashes Zen Home before showing active thread');
  assert.equal(spaSwitch.dockStable, true, 'Mobile bottom dock keeps uniform size and position on Dashboard -> ARC AI switch');
  assert.equal(spaSwitch.compClearOfDock, true, 'Composer clears mobile bottom dock cleanly after SPA tab switch');
  assert.equal(spaSwitch.zenHidden, true);
  assert.equal(spaSwitch.threadVisible, true);
  assert.equal(spaSwitch.bodyActive, true);
  assert.equal(spaSwitch.restoringCleared, true);
  assert.equal(spaSwitch.asked, 'Delete Stretch habit and add review task');
  assert.equal(spaSwitch.histOpened, true, 'History drawer works cleanly after SPA navigation to Arc_AI.html');
  assert.equal(spaSwitch.hubOpened, true, 'Quest hub drawer works cleanly after SPA navigation to Arc_AI.html');

  // 14) Compact Today, reminders in time order, and Plan/Settings accordions
  await cdp('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await go(`${base}/Dashboard.html`);
  await ev(`localStorage.removeItem('habitarc_pinned_habits'); localStorage.removeItem('habitarc_collapsed_sections'); HabitArc.setTheme('light');`);
  await go(`${base}/Dashboard.html`);
  const feToday = await ev(`(() => {
    const ids = HabitArc.getTodayHabits().slice()
      .sort((a,b) => Number(HabitArc.isCompletedToday(a.id)) - Number(HabitArc.isCompletedToday(b.id))
        || (a.reminder || '99:99').localeCompare(b.reminder || '99:99'))
      .map(h => String(h.id));
    localStorage.setItem('habitarc_pinned_habits', JSON.stringify(ids.slice(-1)));
    return {
      quoteH: document.getElementById('ha-today-quote').offsetHeight,
      cardH: document.querySelector('.ha-s1-card').offsetHeight,
      collapsed: !document.getElementById('agenda-completed').open,
      ids,
      shown: [...document.querySelectorAll('.ha-dashboard-habit .habit-toggle')].map(el => el.dataset.id),
      pins: document.querySelectorAll('.ha-dashboard-pin').length,
      overflow: document.documentElement.scrollWidth > innerWidth
    };
  })()`);
  assert.equal(feToday.quoteH, 0, 'Mobile greeting leads straight into the train');
  assert.ok(feToday.cardH > 100 && feToday.cardH <= 190, 'Mobile progress stays compact');
  assert.equal(feToday.collapsed, true, 'Completed habits start collapsed');
  assert.ok(feToday.ids.length >= 2);
  assert.deepEqual(feToday.shown, feToday.ids);
  assert.equal(feToday.pins, 0);
  assert.equal(feToday.overflow, false);
  await saveShot('fe-today-light.png');

  await ev(`HabitArc.setTheme('dark')`);
  await go(`${base}/Dashboard.html`);
  const feTodayReload = await ev(`({
    shown: [...document.querySelectorAll('.ha-dashboard-habit .habit-toggle')].map(el => el.dataset.id),
    quoteH: document.getElementById('ha-today-quote').offsetHeight
  })`);
  assert.equal(feTodayReload.quoteH, 0);
  assert.deepEqual(feTodayReload.shown, feToday.ids, 'Legacy pins no longer reorder Today on reload');
  await saveShot('fe-today-dark.png');
  await ev(`localStorage.removeItem('habitarc_pinned_habits'); HabitArc.setTheme('light');`);

  await go(`${base}/Habits.html`);
  const fePlan = await ev(`(() => {
    document.getElementById('ha-plan-habits-tab')?.click();
    const groups = [...document.querySelectorAll('.ha-plan-rail-group')];
    const first = groups[0];
    const btn = first?.querySelector('.ha-acc-btn');
    btn?.click();
    const row = first?.querySelector('.ha-plan-rail-row');
    return {
      groups: groups.length,
      collapsed: Boolean(first?.classList.contains('is-acc-collapsed')),
      expandedAttr: btn?.getAttribute('aria-expanded'),
      rowHidden: Boolean(row && getComputedStyle(row).display === 'none')
    };
  })()`);
  assert.ok(fePlan.groups >= 1 && fePlan.collapsed && fePlan.expandedAttr === 'false' && fePlan.rowHidden, JSON.stringify(fePlan));
  await saveShot('fe-plan-acc.png');
  await go(`${base}/Habits.html`);
  assert.equal(await ev(`Boolean(document.querySelector('.ha-plan-rail-group')?.classList.contains('is-acc-collapsed'))`), true, 'Plan accordion state persists across navigation');

  await go(`${base}/Settings.html`);
  const feSettings = await ev(`(() => {
    const sec = document.querySelectorAll('.hs-section')[1];
    const ledger = document.querySelectorAll('.hs-ledger-block')[0];
    sec?.querySelector('.ha-acc-btn')?.click();
    ledger?.querySelector('.ha-acc-btn')?.click();
    return {
      secCollapsed: Boolean(sec?.classList.contains('is-acc-collapsed')),
      secPanelHidden: Boolean(sec?.querySelector('.hs-notifications') && getComputedStyle(sec.querySelector('.hs-notifications')).display === 'none'),
      ledgerCollapsed: Boolean(ledger?.classList.contains('is-acc-collapsed')),
      ledgerItemHidden: Boolean(ledger?.querySelector('.hs-ledger-item') && getComputedStyle(ledger.querySelector('.hs-ledger-item')).display === 'none'),
      h2s: [...document.querySelectorAll('.hs-section h2')].map(e => e.textContent.trim()),
      h3s: [...document.querySelectorAll('.hs-ledger-block .hs-ledger-hdr h3')].map(e => e.textContent.trim())
    };
  })()`);
  assert.equal(feSettings.secCollapsed, true);
  assert.equal(feSettings.secPanelHidden, true);
  assert.equal(feSettings.ledgerCollapsed, true);
  assert.equal(feSettings.ledgerItemHidden, true);
  assert.deepEqual(feSettings.h2s, ['Theme & Appearance', 'Notifications', 'HabitArc AI']);
  assert.deepEqual(feSettings.h3s, ['01 · App & Device Health', '02 · Routine Defaults', '03 · Personal Data Vault', '04 · Safety & Danger Zone']);
  await saveShot('fe-settings-acc.png');
  await ev(`HabitArc.setTheme('dark')`);
  await sleep(150);
  await saveShot('fe-settings-dark-acc.png');
  await ev(`window.HabitArcAccordion?.clear?.(); HabitArc.setTheme('light');`);

  assert.equal(errors.length, 0, `Unexpected browser runtime errors: ${errors.join('; ')}`);

  console.log(JSON.stringify({
    status: 'PASS',
    blockedFontReqs,
    audioStats,
    recoveryMs: elapsed,
    badgeRect,
    themesVerified: ALL_THEMES.length,
    distinctBackgrounds: new Set(Object.values(themeColors)).size
  }));
} finally {
  try { ws?.close(); } catch {}
  try { proc?.kill(); } catch {}
  server.close();
  try { fs.rmSync(userDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 150 }); } catch {}
}

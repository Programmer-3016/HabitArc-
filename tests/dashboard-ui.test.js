import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { computeSkyWeights, solarHour, classifyWmoWeather, stormIsComing } from '../dashboard-scenery.js';
import { createJourney } from '../sunset-express.js';

const html = readFileSync(new URL('../Dashboard.html', import.meta.url), 'utf8');
const script = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)].at(-1)[1];

// Small DOM harness for the page's rendering contract; layout is checked in a browser.
function dashboard({ count = 4, completed = 3, aiName = undefined, progression = null } = {}) {
    const elements = new Map();
    const events = new Map();
    let focused;
    const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
    function element() {
        let markup = '';
        return {
            textContent: '', children: [], attrs: {}, handlers: {}, dataset: {}, open: true,
            style: { setProperty() {} }, classList: { add() {}, remove() {} },
            setAttribute(name, value) { this.attrs[name] = String(value); },
            getAttribute(name) { return this.attrs[name]; },
            removeAttribute(name) { delete this.attrs[name]; },
            appendChild(child) { this.children.push(child); },
            addEventListener(name, callback) { this.handlers[name] = callback; },
            focus() { focused = this; },
            get innerHTML() { return markup; },
            set innerHTML(value) {
                markup = value;
                this.children = [];
                this.toggle = undefined;
                const button = value.match(/<button[^>]*class="habit-toggle"[^>]*data-id="([^"]+)"[^>]*>/);
                if (button) {
                    this.toggle = element();
                    this.toggle.dataset.id = button[1];
                    this.toggle.setAttribute('aria-pressed', button[0].match(/aria-pressed="(true|false)"/)[1]);
                    this.toggle.matches = selector => selector === '.ha-dashboard-habit .habit-toggle';
                    this.toggle.click = () => this.toggle.handlers.click.call(this.toggle, { detail: 0, stopPropagation() {} });
                }
            },
        };
    }
    for (const [, id] of html.matchAll(/\bid="([^"]+)"/g)) elements.set(id, element());
    const summary = element();
    elements.get('agenda-completed').querySelector = selector => selector === 'summary' ? summary : null;
    const habits = Array.from({ length: count }, (_, index) => ({ id: `habit-${index}`, name: index === 0 ? 'Read <20> pages' : `Habit ${index}`, category: 'Learning', icon: 'book', completed: index < completed }));
    const toggles = () => ['habits-container', 'completed-habits'].flatMap(id => elements.get(id).children)
        .flatMap(card => card.toggle ? [card.toggle] : []);
    const app = {
        getAuthUser: () => null,
        getSettings: () => ({ userName: 'Sarthak Chauhan', ...(aiName ? { aiName } : {}) }),
        ...(progression ? { getAiProgression: () => progression } : {}),
        getGreeting: () => 'Good morning', getFormattedToday: () => 'Sunday, November 15',
        getOverallCurrentStreak: () => 12, getOverallLongestStreak: () => 28,
        getTodayProgress: () => ({ total: habits.length, completed: habits.filter(h => h.completed).length, percentage: habits.length ? Math.round(habits.filter(h => h.completed).length / habits.length * 100) : 0 }),
        getTodayHabits: () => habits, getHabits: () => habits,
        getHabitById: id => habits.find(h => h.id === id),
        isCompletedToday: id => habits.find(h => h.id === id).completed,
        completeHabit: id => { habits.find(h => h.id === id).completed = true; },
        uncompleteHabit: id => { habits.find(h => h.id === id).completed = false; },
        getCurrentStreak: () => 5, getCategoryStyle: () => ({ iconFill: false }),
        getHabitAccentColor: () => '#3988d4',
        getLast7Days: () => Array.from({ length: 7 }, (_, index) => ({ date: `2026-11-${9 + index}`, label: 'MTWTFSS'[index], isToday: index === 6, completed: index !== 2, isScheduled: true })),
        escapeHTML, whenAuthReady: () => Promise.resolve(null),
    };
    vm.runInNewContext(script, {
        HabitArc: app, queueMicrotask, setTimeout() {},
        window: { addEventListener: (name, handler) => events.set(name, handler) },
        document: {
            get activeElement() { return focused; },
            getElementById: id => elements.get(id), createElement: element,
            querySelectorAll: selector => selector === '.habit-toggle' ? toggles()
                : selector === '#completed-habits .habit-toggle' ? elements.get('completed-habits').children.map(card => card.toggle) : [],
        },
    });
    return { app, elements, habits, events, toggles, get focused() { return focused; } };
}

test('focused dashboard reads real progress, streaks and escaped habit content', () => {
    const page = dashboard();
    assert.equal(page.elements.get('progress-completed').textContent, 3);
    assert.equal(page.elements.get('progress-total').textContent, 4);
    assert.equal(page.elements.get('progress-ring').attrs['aria-valuenow'], '75');
    assert.equal(page.elements.get('current-streak').textContent, 12);
    assert.equal(page.elements.get('habits-remaining').textContent, '1 remaining');
    assert.equal(page.toggles()[0].dataset.id, 'habit-3');
    assert.equal(page.elements.get('done-habit-count').textContent, '3 habits');
    const card = page.elements.get('completed-habits').children[0].innerHTML;
    assert.match(card, /Read &lt;20&gt; pages/);
    assert.match(card, /Habit_Detail.html\?id=habit-0/);
    assert.equal((card.match(/role="img"/g) || []).length, 7);
    assert.doesNotMatch(card, /line-through/);
});

test('focused dashboard completion and undo update counts and retain keyboard focus', () => {
    const page = dashboard();
    const complete = page.toggles()[0];
    complete.handlers.click.call(complete, { stopPropagation() {} });
    assert.equal(page.elements.get('progress-ring').attrs['aria-valuenow'], '100');
    assert.equal(page.elements.get('habits-remaining').textContent, 'All done today');
    assert.equal(page.focused, page.toggles()[3]);
    const undo = page.toggles()[3];
    undo.handlers.click.call(undo, { stopPropagation() {} });
    assert.equal(page.elements.get('progress-pct').textContent, '75%');
    assert.equal(page.focused, page.toggles()[0]);
    assert.equal(page.focused.dataset.id, 'habit-3');
});

test('keyboard check-in and Quick Undo announce the habit and focus its new row', () => {
    const page = dashboard({ count: 2, completed: 0 });
    const completed = page.elements.get('agenda-completed');
    const status = page.elements.get('today-done-pill');
    completed.open = false;
    page.toggles()[0].click();
    assert.equal(completed.open, true);
    assert.equal(page.focused, page.toggles()[1]);
    assert.equal(status.textContent, 'Read <20> pages completed. 1 of 2 habits completed');
    const undo = page.elements.get('quick-undo');
    undo.focus();
    undo.onclick();
    assert.equal(undo.hidden, true);
    assert.equal(page.focused, page.toggles()[0]);
    assert.equal(status.textContent, 'Read <20> pages incomplete. 0 of 2 habits completed');
});

test('background changes restore the focused habit without opening Completed or stealing focus', () => {
    const page = dashboard();
    const refresh = () => page.events.get('habitarc:data-changed')({ detail: { source: 'cloud' } });
    const completed = page.elements.get('agenda-completed');
    completed.open = false;
    page.toggles()[0].focus();
    refresh();
    assert.equal(page.focused, page.toggles()[0]);
    page.habits[3].completed = true;
    refresh();
    assert.equal(completed.open, false);
    assert.equal(page.focused, completed.querySelector('summary'));
    refresh();
    assert.equal(page.focused, completed.querySelector('summary'));
});

test('expired Quick Undo restores focus without modifying another day', () => {
    const page = dashboard({ count: 2, completed: 0 });
    page.toggles()[0].click();
    const undo = page.elements.get('quick-undo');
    undo.focus();
    page.app.today = () => '2026-11-16';
    undo.onclick();
    assert.equal(undo.hidden, true);
    assert.equal(page.habits[0].completed, true);
    assert.equal(page.focused, page.toggles()[1]);
    assert.match(page.elements.get('today-done-pill').textContent, /Undo is no longer available/);
});

test('stale keyboard check-in focuses an already completed habit without offering undo', () => {
    const page = dashboard({ count: 2, completed: 0 });
    page.elements.get('agenda-completed').open = false;
    page.habits[0].completed = true;
    page.toggles()[0].click();
    assert.equal(page.elements.get('agenda-completed').open, true);
    assert.equal(page.focused, page.toggles()[1]);
    assert.equal(page.elements.get('quick-undo').hidden, true);
});

test('focused dashboard handles empty schedules without inventing progress', () => {
    const page = dashboard({ count: 0 });
    assert.equal(page.elements.get('progress-pct').textContent, '0%');
    assert.equal(page.elements.get('progress-ring').attrs['aria-valuetext'], 'Nothing scheduled today');
    assert.equal(page.elements.get('progress-count').hidden, true);
    assert.equal(page.elements.get('progress-empty').hidden, false);
    assert.equal(page.elements.get('progress-pct').hidden, true);
    assert.equal(page.elements.get('progress-ring').hidden, true);
    assert.equal(page.elements.get('habits-remaining').textContent, 'Nothing scheduled');
    assert.equal(page.elements.get('today-ribbon').hidden, true);
    assert.equal(page.elements.get('agenda-habits').hidden, true);
    assert.match(page.elements.get('progress-empty').innerHTML, /Add_Habit.html/);
});

test('a local change outside the Today list updates the ticket without echoing a button render', async () => {
    const page = dashboard({ count: 1, completed: 0 });
    const local = () => page.events.get('habitarc:data-changed')({ detail: { source: 'local' } });
    page.habits[0].completed = true;
    local();
    await Promise.resolve();
    assert.equal(page.elements.get('progress-title').textContent, 'Day complete');
    assert.equal(page.elements.get('today-done-pill').textContent, '1 of 1 habit completed');
    local();
    const undo = page.toggles()[0];
    undo.handlers.click.call(undo, { stopPropagation() {} });
    await Promise.resolve();
    assert.equal(page.elements.get('progress-pct').textContent, '0%');
    assert.equal(page.focused, page.toggles()[0]);
});

test('rounding cannot complete a journey with an outstanding habit', () => {
    const page = dashboard({ count: 201, completed: 200 });
    assert.equal(page.elements.get('progress-pct').textContent, '99%');
    assert.equal(page.elements.get('progress-ring').dataset.complete, 'false');
    assert.equal(page.elements.get('ha-s1-seg-bar').innerHTML, '<i class="ha-s1-seg"></i>');
});

test('compact Today progress follows real schedule totals, completion and undo', () => {
    const page = dashboard({ count: 6, completed: 5 });
    const count = page.elements.get('today-ribbon-count');
    const ribbon = page.elements.get('today-ribbon');
    assert.equal(ribbon.hidden, false);
    assert.equal(count.textContent, '5 / 6');
    const tapLast = () => {
        const btn = page.toggles().find(toggle => toggle.dataset.id === 'habit-5');
        btn.handlers.click.call(btn, { stopPropagation() {} });
    };
    tapLast();
    assert.equal(count.textContent, '6 / 6');
    assert.equal(ribbon.dataset.done, 'true');
    tapLast();
    assert.equal(count.textContent, '5 / 6');
    assert.equal(ribbon.dataset.done, 'false');
});

test('focused dashboard still responds to cloud data and authentication updates', () => {
    const page = dashboard();
    page.habits[3].completed = true;
    page.events.get('habitarc:data-changed')({ detail: { source: 'cloud' } });
    assert.equal(page.elements.get('progress-pct').textContent, '100%');
    page.events.get('habitarc-auth-state-changed')({ detail: { user: { displayName: 'New Name' } } });
    assert.equal(page.elements.get('greeting-name').textContent, 'New.');
});

test('focused dashboard retains the four mobile navigation destinations and top-bar profile shortcut', () => {
    const nav = html.match(/<nav\b[^>]*aria-label="Mobile navigation"[^>]*>[\s\S]*?<\/nav>/)?.[0];
    assert.ok(nav, 'mobile navigation landmark missing');
    assert.deepEqual([...nav.matchAll(/href="([^"]+)"/g)].map(match => match[1]), ['Dashboard.html', 'Habits.html', 'Notes.html', 'Insights.html']);
    const mobileHeader = html.match(/<header class="[^"]*md:hidden[\s\S]*?<\/header>/)[0];
    assert.ok(mobileHeader.includes('href="Profile.html"'));
    assert.ok(!mobileHeader.includes('href="Settings.html"'));
    assert.ok(mobileHeader.includes('>HabitArc<'));
    assert.match(html, /href="Habits.html" id="all-habits-link"/);
    assert.ok(html.indexOf('id="habits-container"') < html.indexOf('id="ha-today-tasks-slot"'));
    assert.ok(html.indexOf('id="agenda-completed"') > html.indexOf('id="ha-today-tasks-slot"'));
    assert.doesNotMatch(html, /DAY AT A GLANCE|fadeUp|animation-delay/, 'duplicate Day At A Glance card and fade lag removed');
    const heroMatch = html.match(/<section class="ha-progress-card[\s\S]*?<\/section>/);
    assert.ok(heroMatch && heroMatch[0].includes('id="ha-day-dashboard-peek"'), 'Day summary strip lives inside unified hero card');
});

test('focused dashboard renders custom AI name pill, level badge, and pixel banner safely', () => {
    const minimal = dashboard();
    assert.equal(minimal.elements.get('dash-ai-pill-label').textContent, 'ARC · LVL 1');
    assert.equal(minimal.elements.get('dash-ai-name').textContent, 'ARC');
    assert.equal(minimal.elements.get('dash-ai-level-badge').textContent, 'LVL 1');
    assert.match(minimal.elements.get('dash-ai-power-copy').textContent, /Right now ARC can make habits for you/);
    assert.match(minimal.elements.get('dash-ai-quest-line').textContent, /Quests to LVL 2: 0\/3 done/);

    const custom = dashboard({
        aiName: 'NOVA',
        progression: {
            aiName: 'NOVA',
            level: 2,
            rank: 'Routine Manager',
            remainingDays: 6,
            nextLevel: 3,
            nextPower: 'Streak Shield & Plan-B',
            questsDoneCount: 1,
            questsTotalCount: 3,
            summary: 'Delete or edit habits, mark completions, and add tasks in chat.'
        }
    });
    assert.equal(custom.elements.get('dash-ai-pill-label').textContent, 'NOVA · LVL 2');
    assert.equal(custom.elements.get('dash-ai-pill').attrs['aria-label'], 'NOVA Level 2 · Open AI');
    assert.equal(custom.elements.get('dash-ai-name').textContent, 'NOVA');
    assert.equal(custom.elements.get('dash-ai-rank').textContent, 'ROUTINE MANAGER');
    assert.equal(custom.elements.get('dash-ai-level-badge').textContent, 'LVL 2');
    assert.match(custom.elements.get('dash-ai-power-copy').textContent, /Delete or edit habits.*6d to LVL 3/);
    assert.match(custom.elements.get('dash-ai-quest-line').textContent, /Quests to LVL 3: 1\/3 done/);
});

test('Sunset Express follows the exact schedule, even beyond eight habits', () => {
    const page = dashboard({ count: 12, completed: 11 });
    assert.equal(page.elements.get('progress-pct').textContent, '92%');
    assert.equal(page.elements.get('progress-ring').dataset.complete, 'false');
    assert.equal((page.elements.get('ha-s1-seg-bar').innerHTML.match(/class="ha-s1-seg/g) || []).length, 12);
    const toggle = page.toggles().find(button => button.dataset.id === 'habit-11');
    toggle.handlers.click.call(toggle, { stopPropagation() {} });
    assert.equal(page.elements.get('progress-title').textContent, 'Day complete');
    assert.equal(page.elements.get('progress-ring').dataset.complete, 'true');
    assert.equal(dashboard({ count: 0 }).elements.get('progress-ring').dataset.complete, 'false');
});

test('train loads at saved progress, retargets smoothly, and celebrates only a real arrival', () => {
    const train = createJourney();
    const go = (completed, now, animate = true) => train.update({completed, total: 7}, now, animate);
    go(5, 0, false);
    assert.equal(train.position(0), 5 / 7);
    go(6, 100);
    const halfway = train.position(1300);
    assert.ok(halfway > 5 / 7 && halfway < 6 / 7);
    go(7, 1300);
    go(7, 1500, false); // a duplicate cloud render shouldn't restart the journey
    assert.equal(train.position(1300), halfway);
    assert.ok(train.effects(3699) < 0);
    assert.equal(train.position(3700), 1);
    assert.equal(train.effects(3700), 0);
    assert.equal(train.rewardDelay(3700), 2000);
    go(6, 3800);
    assert.equal(train.effects(3800), -1);
    assert.equal(train.position(5100), 6 / 7);
    go(7, 5200);
    train.settle();
    assert.equal(train.position(5200), 1);
    assert.equal(train.rewardDelay(5200), 0);
    train.update({completed: 0, total: 0}, 5300, false);
    assert.equal(train.position(5300), 0);
});

test('the entire train exits only on a clear day and reverses smoothly on undo', () => {
    const train = createJourney();
    const set = (completed, now, animate = true) => train.update({completed, total: 5}, now, animate);
    set(4, 0, false);
    assert.equal(train.exitProgress(0), 0);
    set(5, 100);
    const passing = train.exitProgress(1700);
    assert.ok(passing > 0 && passing < 1);
    set(4, 1700);
    assert.equal(train.exitProgress(1700), passing);
    assert.equal(train.rewardDelay(1700), 0);
    assert.equal(train.exitProgress(3000), 0);
    set(5, 3100);
    set(5, 3300, false);
    assert.equal(train.exitProgress(5500), 1);
    const reload = createJourney();
    reload.update({completed: 5, total: 5}, 0, false);
    assert.equal(reload.exitProgress(0), 1);
    assert.equal(reload.effects(0), -1);
    reload.update({completed: 0, total: 0}, 1, false);
    assert.equal(reload.exitProgress(1), 0);
});

test('Sunset Express follows local sunset and falls back to device time offline', () => {
    const sun = {rise: 7 * 3600, set: 17.5 * 3600};
    assert.equal(computeSkyWeights(solarHour(sun.set, sun, 17.5)).sunset, 1);
    assert.equal(computeSkyWeights(solarHour(21 * 3600, sun, 21)).night, 1);
    assert.equal(solarHour(sun.set, null, 17.5), 17.5);
});

test('Sunset Express uses the local clock and weather conditions', () => {

    assert.equal(computeSkyWeights(7).morning, 1);
    assert.equal(computeSkyWeights(13).day, 1);
    assert.equal(computeSkyWeights(18.8).sunset, 1);
    assert.equal(computeSkyWeights(23).night, 1);
    assert.equal(classifyWmoWeather(61, 0.5), 'rain');
    for (const code of [95, 96, 97, 99]) assert.equal(classifyWmoWeather(code, 2), 'storm');
    for (const code of [71, 73, 75, 77, 85, 86]) assert.equal(classifyWmoWeather(code, 1), 'snow');
    for (const code of [45, 48]) assert.equal(classifyWmoWeather(code), 'fog');
    assert.equal(classifyWmoWeather(3), 'cloudy');
    assert.equal(classifyWmoWeather(2), 'clear');
    assert.equal(classifyWmoWeather(0, 0), 'clear');
});

test('Today weather shows snow, rain and storms, including a storm on its way', () => {
    // Snowfall wins over a vague code, and over the precipitation total.
    assert.equal(classifyWmoWeather(3, 0.3, { snowfall: 0.2 }), 'snow');
    assert.equal(classifyWmoWeather(45, 0, { snowfall: 0.1 }), 'snow');
    // Measured rain or showers count even when the code says only clouds.
    assert.equal(classifyWmoWeather(3, 0, { rain: 0.2 }), 'rain');
    assert.equal(classifyWmoWeather(2, 0, { showers: 0.4 }), 'rain');
    // Thunder now, thunder within the next hour, or gale-force gusts are a storm.
    assert.equal(classifyWmoWeather(61, 1, {}, { code: 95 }), 'storm');
    assert.equal(classifyWmoWeather(3, 0, { gusts: 70 }), 'storm');
    assert.equal(classifyWmoWeather(3, 0, { gusts: 40 }), 'cloudy');
    assert.equal(stormIsComing(3, {}, { code: 96 }), true);
    assert.equal(stormIsComing(95, {}, { code: 95 }), false);
    assert.equal(stormIsComing(3, { gusts: 80 }, { code: 95 }), false);
    // Bad or missing numbers never invent weather.
    assert.equal(classifyWmoWeather(1, 0, { rain: null, snowfall: 'x', gusts: undefined }, {}), 'clear');
});

test('Today weather prefers the device location, keeps the last weather on failure, and stores no coordinates', () => {
    const src = readFileSync(new URL('../dashboard-scenery.js', import.meta.url), 'utf8');
    assert.match(src, /navigator\.permissions\?\.query\?\.\(\{ name: 'geolocation' \}\)/);
    assert.match(src, /state\.state === 'granted' \? read\(\)/, 'never asks for location without a tap');
    assert.match(src, /lat\.toFixed\(1\)/, 'coordinates are rounded before they leave the device');
    assert.match(src, /if \(result && !destroyed/, 'a failed refresh keeps the scene');
    assert.match(src, /WEATHER_STALE_MS = 3 \* 60 \* 60 \* 1000/);
    assert.doesNotMatch(src, /JSON\.stringify\(\{[^}]*\blat\b/, 'coordinates are not stored');
});

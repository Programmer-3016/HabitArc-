import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { buildHabitCoachContext } from '../habit-analytics.js';

const html = readFileSync(new URL('../Insights.html', import.meta.url), 'utf8');
const source = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)].at(-1)[1]
    .replace(/^import\s+\{[^}]+\}\s+from\s+['"].+?['"];?\s*/m, '');
const now = Date.parse('2026-11-15T12:00:00Z');
test('Insights focuses on analytics without duplicating the ARC AI chat widget', () => {
    assert.ok(html.indexOf('aria-label="Progress overview"') < html.indexOf('class="ha-insights-main'));
    assert.ok(!html.includes('id="ai-coach-form"'));
    assert.ok(!html.includes('id="ai-coach-title"'));
});
class Clock extends Date {
    constructor(...args) { super(...(args.length ? args : [now])); }
    static now() { return now; }
}
const dateKey = date => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
function insights({ empty = false, unlogged = false, signedIn = false } = {}) {
    const elements = new Map();
    const events = new Map();
    const requests = [];
    function element() {
        const classes = new Set();
        let htmlMarkup = '';
        let plainText = '';
        return {
            get textContent() { return plainText; },
            set textContent(v) { plainText = String(v ?? ''); },
            get innerHTML() { return htmlMarkup; },
            set innerHTML(v) { htmlMarkup = String(v ?? ''); plainText = htmlMarkup.replace(/<[^>]+>/g, ''); },
            value: '', disabled: false, hidden: false, dataset: {}, attrs: {}, handlers: {},
            nextElementSibling: { textContent: '' }, style: { setProperty() {} },
            classList: { add: value => classes.add(value), remove: value => classes.delete(value), contains: value => classes.has(value), toggle: (value, on) => on ? classes.add(value) : classes.delete(value) },
            setAttribute(name, value) { this.attrs[name] = String(value); },
            addEventListener(name, handler) { this.handlers[name] = handler; },
            focus() {},
        };
    }
    for (const [, id] of html.matchAll(/\bid="([^"]+)"/g)) elements.set(id, element());
    const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
    const habits = empty ? [] : ['Read <20> pages', 'Walk'].map((name, index) => {
        const completions = {};
        for (let i = 1; i <= 21; i++) {
            const date = new Clock(); date.setDate(date.getDate() - i);
            if (!unlogged && (i <= 5 || (i >= 8 && i <= 10))) completions[dateKey(date)] = true;
        }
        return { id: `habit-${index}`, name, icon: 'book', completions, createdAt: '2026-10-01' };
    });
    const heatmap = Array.from({ length: 365 }, (_, index) => {
        const day = new Clock(); day.setDate(day.getDate() - 364 + index);
        return { date: dateKey(day), count: !empty && index > 350 ? 2 : 0, level: !empty && index > 350 ? 4 : 0 };
    });
    const app = {
        getSettings: () => ({ userName: 'Sarthak Chauhan' }),
        getOverallCompletionRate: () => empty ? 0 : 85,
        getConsistencyScore: () => empty ? 'F' : 'A-',
        getOverallLongestStreak: () => empty ? 0 : 12,
        getHabits: () => habits, getCompletionHistory: () => [], escapeHTML,
        getCloudSyncStatus: () => ({ signedIn, connected: true, pendingChanges: false }),
        getBestHabit: () => habits[0] ? { habit: habits[0], rate: 90 } : null,
        getWeakestHabit: () => habits[1] ? { habit: habits[1], rate: 70 } : null,
        getCurrentStreak: () => 5,
        getTodayHabits: () => habits, isCompletedToday: id => id === 'habit-0',
        getBestDay: () => ({ day: 'Monday', rate: empty ? 0 : 90 }),
        get365DayHeatmap: () => heatmap,
        getBadges: () => [{ title: 'First <Arc>', description: 'Completed your first habit', icon: 'auto_awesome', unlocked: !empty }, { title: '7-Day Streak', description: 'Seven days', icon: 'local_fire_department', unlocked: false }],
        whenAuthReady: async () => signedIn ? { uid: 'qa-user' } : null,
        getAuthUser: () => signedIn ? { uid: 'qa-user' } : null,
        getAuthToken: async () => 'qa-token',
        flushCloudSync: async () => {},
    };
    vm.runInNewContext(source, {
        HabitArc: app, buildHabitCoachContext, Date: Clock, Intl,
        console: { warn() {} },
        document: { getElementById: id => elements.get(id) || null, addEventListener: () => {}, hidden: false },
        window: {
            addEventListener: (name, handler) => events.set(name, handler),
            HabitArcIcons: { habitSvg: icon => `<svg data-glyph="${escapeHTML(icon)}"></svg>` },
        },
    });
    return { elements, events, requests };
}

test('Insights switches between real 7 and 30 day metrics and shows the applicable comparison', () => {
    const page = insights();
    assert.equal(page.elements.get('week-view').hidden, false);
    assert.equal(page.elements.get('week-title').textContent, 'Five clear days in a row.');
    assert.equal(page.elements.get('week-count').textContent, '10 / 14 check-ins');
    const matrix = page.elements.get('week-matrix').innerHTML;
    assert.equal((matrix.match(/data-state="Logged"/g) || []).length, 10);
    assert.equal((matrix.match(/data-state="Unlogged"/g) || []).length, 4);
    assert.match(matrix, /Read &lt;20&gt; pages/);
    assert.equal(page.elements.get('metric-progress').textContent, '71%');
    assert.equal(page.elements.get('insights-active-count').textContent, '5 / 7');
    assert.equal(page.elements.get('insights-habit-count').textContent, '2');
    assert.match(page.elements.get('insights-habit-results').innerHTML, /Read &lt;20&gt; pages/);
    assert.equal((page.elements.get('ha-insights-7d-bars').innerHTML.match(/role="img"/g) || []).length, 7);
    assert.equal(page.elements.get('metric-consistency').textContent, 'F');
    assert.equal(page.elements.get('metric-streak').textContent, '12d');
    assert.equal(page.elements.get('metric-trend').textContent, '+28 pp');
    assert.equal(page.elements.get('metric-trend-pill').hidden, false);
    assert.equal(page.elements.get('ha-insights-first-checkin').hidden, true);
    assert.equal(page.elements.get('ha-insights-7d-card').dataset.emptyPlot, 'false');
    assert.equal(page.elements.get('insights-chart-empty-note').hidden, true);
    // Equal completion rates do not fabricate an arbitrary "strongest" habit.
    assert.match(page.elements.get('todays-story-list').innerHTML, /scheduled habits completed today/);
    page.elements.get('insights-range-30').handlers.click();
    assert.equal(page.elements.get('week-view').hidden, true);
    assert.equal(page.elements.get('period-overview').hidden, false);
    assert.equal(page.elements.get('metric-progress').textContent, '27%');
    assert.equal(page.elements.get('insights-active-count').textContent, '8 / 30');
    assert.equal(page.elements.get('insights-range-30').attrs['aria-pressed'], 'true');
    assert.equal(page.elements.get('metric-trend-pill').hidden, true);
    assert.equal((page.elements.get('ha-insights-7d-bars').innerHTML.match(/role="img"/g) || []).length, 30);
    page.events.get('habitarc:data-changed')({ detail: { source: 'cloud' } });
    assert.equal(page.elements.get('metric-progress').textContent, '27%');
    page.elements.get('insights-range-7').handlers.click();
    assert.equal(page.elements.get('metric-progress').textContent, '71%');
});

test('Insights calendar preserves all 365 dates and exposes month and date labels', () => {
    const page = insights();
    const calendar = page.elements.get('heatmap-grid-365').innerHTML;
    assert.equal((calendar.match(/role="img"/g) || []).length, 365);
    assert.match(calendar, /2025-11-16: 0 completions/);
    assert.match(calendar, /2026-11-15: 2 completions/);
    assert.match(page.elements.get('heatmap-month-labels').innerHTML, />Jan</);
    assert.match(page.elements.get('heatmap-date-range').textContent, /Nov 16, 2025.*Nov 15, 2026/);
    const badges = page.elements.get('badges-grid').innerHTML;
    assert.match(badges, /First &lt;Arc&gt;/);
    assert.match(badges, /aria-label="Unlocked"/);
    assert.match(badges, /aria-label="Locked"/);
    assert.doesNotMatch(badges, /truncate/);
});

test('Insights empty history retains honest insufficient-data and empty spotlight states', () => {
    const page = insights({ empty: true });
    assert.equal(page.elements.get('metric-trend').textContent, 'Not enough data');
    assert.equal(page.elements.get('metric-trend').classList.contains('ha-insights-metric-empty'), true);
    assert.equal(page.elements.get('strongest-name').textContent, 'No habits yet');
    assert.match(page.elements.get('coach-note-text').textContent, /Complete habits for a few days/);
});

test('Insights does not grade scheduled habits when no check-ins are logged', () => {
    const { elements } = insights({ unlogged: true });
    assert.equal(elements.get('metric-progress').textContent, '0%');
    assert.match(elements.get('ha-insights-v1-summary').textContent, /No check-ins logged/);
    assert.equal(elements.get('metric-trend-pill').hidden, true);
    assert.equal(elements.get('ha-insights-first-checkin').hidden, false);
    assert.equal(elements.get('ha-insights-7d-card').dataset.emptyPlot, 'true');
    assert.equal(elements.get('insights-chart-empty-note').hidden, false);
    assert.match(elements.get('insights-chart-empty-note').textContent, /finished days appear here/i);
    assert.equal(elements.get('opportunity-name').textContent, 'Building history');
});

test('30-day Insights respects schedule changes and undo without changing the Coach snapshot', () => {
    const data = {
        now: new Date('2026-11-15T12:00:00Z'),
        timeZone: 'UTC',
        habits: [{
            id: 'reading', name: 'Read', createdAt: '2026-10-01', repeat: ['mon'],
            scheduleHistory: [{ from: '2026-10-01', days: ['fri', 'sat'] }, { from: '2026-10-18', days: ['mon'] }],
            completions: { '2026-10-16': true, '2026-10-17': true, '2026-11-09': true, '2026-11-15': true },
        }],
        completionHistory: [{ habitId: 'reading', date: '2026-10-17', status: 'not_completed', updatedAt: '2026-10-17T14:00:00Z' }],
    };
    const baseline = buildHabitCoachContext(data);
    const overview = buildHabitCoachContext({ ...data, includeInsights: true });
    assert.equal(overview.contextText, baseline.contextText);
    assert.equal(overview.insightPeriods[30].days[0].date, '2026-10-16');
    assert.equal(overview.insightPeriods[30].days.at(-1).date, '2026-11-14');
    assert.equal(overview.insightPeriods[30].completed, 2);
    assert.equal(overview.insightPeriods[30].scheduled, 6);
    assert.equal(overview.insightPeriods[30].activeDays, 2);
    assert.equal(overview.insightPeriods[7].completed, 1);
    assert.deepEqual(overview.insightPeriods[7].rows, [[null, true, null, null, null, null, null]]);
    assert.equal(overview.insightPeriods[30].rows, undefined);
    assert.deepEqual(overview.insightPeriods[30].habits[0], { id: 'reading', name: 'Read', completed: 2, scheduled: 6, rate: 33 });
});

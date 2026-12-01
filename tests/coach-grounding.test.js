import test from 'node:test';
import assert from 'node:assert/strict';
import { buildHabitCoachContext, isCoachStarterHabit } from '../habit-analytics.js';
import { groundCoachAnswer } from '../api/_coach-grounding.js';
import { createCoachHandler, validateRequestedCoachAction } from '../api/coach.js';

const now = new Date('2026-12-01T09:00:00Z');
const weekdays = ['mon', 'tue', 'wed', 'thu', 'fri'], weekend = ['sat', 'sun'], daily = [...weekdays, ...weekend];
const habit = { id: 'r', name: 'Read a chapter', createdAt: '2026-10-01', repeat: daily };
const walkHabit = { id: 'w', name: 'Morning Walk', createdAt: '2026-10-01', repeat: daily };
const rec = (date, time = '18:30:00.000Z', status = 'completed') => ({
    habitId: 'r', date, status, updatedAt: date + 'T' + time, completedAt: status === 'completed' ? date + 'T' + time : null
});
const snap = (h, records = []) => buildHabitCoachContext({ habits: [h], completionHistory: records, now, timeZone: 'UTC' }).snapshot;
const records = ['2026-11-07', '2026-11-22'].map(d => rec(d));
const bad = 'Read a chapter: you logged 6 of 8 weekend days. Your ideal duration is 45 minutes.';

async function runCoachMode(mode, { question, rawReply, habits = [habit], history = records, settings = {} }) {
    let reserves = 0, releases = 0;
    const handler = createCoachHandler({
        configured: () => true, now: () => now, logError() {},
        getAdmin: () => ({
            auth: { verifyIdToken: async () => ({ uid: 'fixture', firebase: { sign_in_provider: 'google.com' } }) },
            loadSnapshot: async () => ({ habits, completionHistory: history, settings }),
            reserveQuota: async () => { reserves++; return { leaseId: 'test', limit: 15, remaining: 14 }; },
            releaseQuota: async () => { releases++; }
        }),
        generate: async () => ({ text: rawReply }),
        streamGenerate: async ({ onDelta }) => {
            for (const char of rawReply) onDelta(char);
            if (mode === 'stream-fallback') throw new Error('simulated disconnect from provider');
        }
    });
    const res = {
        events: [],
        setHeader() {},
        flushHeaders() {},
        once() {},
        status(n) { this.statusCode = n; return this; },
        json(data) { this.body = data; },
        end() {},
        write(frame) {
            this.events.push({
                name: frame.match(/^event: (.+)$/m)[1],
                data: JSON.parse(frame.match(/^data: (.+)$/m)[1])
            });
        }
    };
    await handler({
        method: 'POST',
        headers: {
            authorization: 'Bearer dummy',
            'content-type': 'application/json',
            accept: mode === 'json' ? 'application/json' : 'text/event-stream'
        },
        body: { question, timeZone: 'UTC' }
    }, res);

    const result = mode === 'json' ? res.body : res.events.at(-1).data;
    assert.equal(res.statusCode, 200);
    assert.equal(reserves, 1);
    assert.equal(releases, 1);
    if (mode !== 'json') {
        let visible = '';
        for (const event of res.events) {
            if (event.name === 'reset') visible = '';
            if (event.name === 'delta') visible += event.data.text;
        }
        assert.equal(visible, result.answer);
    }
    return { res, result };
}

test('starter demo booleans and noon migration are not personal history, even after adoption', () => {
    const template = { ...habit, starterHabit: true, completions: { '2026-11-27': true, '2026-11-30': true } };
    const seeded = ['2026-11-27', '2026-11-30'].map(d => rec(d, '12:00:00.000Z'));
    const empty = snap(template, seeded);
    assert.deepEqual([empty.totalLogged, empty.totalScheduled, empty.fourWeekRate, empty.habits[0].starterExample], [0, 0, null, true]);
    const used = snap(template, [...seeded, rec('2026-11-28')]);
    assert.deepEqual([used.totalLogged, used.totalScheduled, used.habits[0].starterExample], [1, 3, false]);
    assert.equal(snap(template, [...seeded, rec('2026-11-28'), rec('2026-11-28', '20:00:00Z', 'not_completed')]).totalLogged, 0);
    assert.equal(snap({ ...template, starterAdoptedOn: '2026-10-11' }).totalScheduled, 28);
    assert.equal(snap(template, [rec('2026-10-11')]).totalScheduled, 28);
    assert.equal(snap({ ...template, starterHabit: false }, seeded).totalLogged, 2);
});

test('legacy starter recognition uses exact original fields, never a name alone', () => {
    const legacy = { name: 'Reading', why: 'Read 20 pages every day to grow intellectually', motivation: 'Knowledge compounds over time' };
    assert.equal(isCoachStarterHabit(legacy), true);
    assert.equal(isCoachStarterHabit({ ...legacy, starterHabit: false }), false);
    assert.equal(isCoachStarterHabit({ ...legacy, motivation: 'For my exam' }), false);
    assert.equal(isCoachStarterHabit({ name: 'Reading' }), false);
});

test('a schedule change applies on its effective date; today is not a missed day', () => {
    const switched = {
        ...habit, repeat: weekend, scheduleHistory: [
            { from: '2026-11-24', days: weekend }, { from: habit.createdAt, days: weekdays }
        ]
    };
    const result = snap(switched, ['03', '04', '05', '06', '09', '10', '11', '12', '13', '16', '28'].map(d => rec('2026-11-' + d)));
    assert.deepEqual(result.total, { scheduled: 17, completed: 11, rate: 65 });
    assert.deepEqual(result.habits[0].weekends, { scheduled: 2, completed: 1, rate: 50 });
    assert.equal(result.habits[0].recentDays.find(d => d.date === '2026-11-24').status, 'not_scheduled');
    assert.equal(result.habits[0].recentDays.at(-1).status, 'not_scheduled');
    assert.deepEqual(snap(habit, [...records, rec('2026-12-01')]).habits[0].weekends, { scheduled: 8, completed: 2, rate: 25 });
});

test('timing experiments, normal morning/evening tips and honest uncertainty are allowed, personal optima are not', () => {
    const snapshot = snap(habit, records);
    for (const answer of [
        'Try 5 minutes in the morning.',
        'I cannot tell your ideal duration. Try five minutes tomorrow.',
        'Try morning and evening to see which time works best for you.',
        'Starting your morning with 2 glasses of water is one of the best ways to wake up!',
        'I updated Read a chapter reminder to 20:00 so it fits best in your evening routine.',
        'Subah 5 minute stretching karna din ki sabse acchi shuruat ho sakti hai!'
    ]) {
        assert.deepEqual(groundCoachAnswer(answer, 'What works?', snapshot), { answer, replaced: false });
    }
    for (const answer of ['For you, 45 minutes is optimal.', 'Morning works best for you.', 'Tumhare liye 45 minute best hain.']) {
        const result = groundCoachAnswer(answer, 'Mujhe kitne minute dene chahiye?', snapshot);
        assert.equal(result.replaced, true);
        assert.doesNotMatch(result.answer, /45|morning works best/i);
    }
    const last = groundCoachAnswer('Read a chapter: you logged 6 of 8 weekend days.', 'How did Read a chapter go last weekend?', snapshot);
    assert.match(last.answer, /2026-11-28 – 2026-11-29/);
    assert.match(last.answer, /0\/2/);
});

test('action validation checks user intent, target habit and requested fields independently of reply wording', () => {
    const habits = [habit, walkHabit];
    // Requested evening reminder update on Read a chapter is allowed
    assert.ok(validateRequestedCoachAction(
        { type: 'update_habit', habitId: 'r', habitName: 'Read a chapter', reminder: '20:00' },
        { question: 'Reading reminder evening mein karo', habits }
    ));
    // Updating a different habit (Morning Walk) is rejected
    assert.equal(validateRequestedCoachAction(
        { type: 'update_habit', habitId: 'w', habitName: 'Morning Walk', reminder: '20:00' },
        { question: 'Reading reminder evening mein karo', habits }
    ), null);
    // Changing repeat days when user only asked for reminder time is rejected
    assert.equal(validateRequestedCoachAction(
        { type: 'update_habit', habitId: 'r', habitName: 'Read a chapter', reminder: '20:00', repeat: ['sat', 'sun'] },
        { question: 'Reading reminder evening mein karo', habits }
    ), null);
    // Unrelated habit creation when user asked for weekend stretching is rejected
    assert.equal(validateRequestedCoachAction(
        { type: 'create_habit', name: 'Meditation', category: 'Mindfulness', reminder: '08:00', repeat: ['sat', 'sun'], why: '' },
        { question: 'Weekend stretching habit banao', habits }
    ), null);
});

for (const mode of ['json', 'stream', 'stream-fallback']) {
    test(mode + ': no false counts or optimal minutes escape; duplicate/unrequested action blocked; no extra quota charge', async () => {
        const raw = (mode === 'json' ? '' : 'Let’s check your logs.\n') + bad +
            '\n<habitarc_action>{"type":"create_habit","name":"Read","category":"Learning"}</habitarc_action>';
        const { res, result } = await runCoachMode(mode, {
            question: 'Create a reading habit for me.',
            rawReply: raw
        });
        assert.match(result.answer, /Read a chapter: 2\/8/);
        assert.match(result.answer, /experiment/);
        assert.equal(result.suggestedAction, null);
        assert.equal(result.autoExecute, false);
        assert.doesNotMatch(JSON.stringify(res.events), /6 of 8|45 minutes|habitarc_action/);
    });
}

for (const mode of ['json', 'stream']) {
    test(mode + ': Case 1 — "Weekend stretching habit banao" preserves prose and creates requested weekend habit while blocking unrelated actions', async () => {
        const reply = 'Sure! Weekend stretching habit set up for Saturday and Sunday so you get 10 minutes of recovery.\n' +
            '<habitarc_action>{"type":"create_habit","name":"Weekend Stretching","category":"Fitness","reminder":"09:00","repeat":["sat","sun"]}</habitarc_action>';
        const { result } = await runCoachMode(mode, {
            question: 'Weekend stretching habit banao',
            rawReply: reply
        });
        assert.equal(result.answer, 'Sure! Weekend stretching habit set up for Saturday and Sunday so you get 10 minutes of recovery.');
        assert.equal(result.suggestedAction?.type, 'create_habit');
        assert.equal(result.suggestedAction?.name, 'Weekend Stretching');
        assert.deepEqual(result.suggestedAction?.repeat, ['sat', 'sun']);
        assert.equal(result.autoExecute, true);

        // Unrelated action on same prompt is stripped
        const unrelated = 'Sure! Weekend stretching habit set up.\n' +
            '<habitarc_action>{"type":"delete_habit","habitId":"r"}</habitarc_action>';
        const blocked = await runCoachMode(mode, {
            question: 'Weekend stretching habit banao',
            rawReply: unrelated
        });
        assert.equal(blocked.result.suggestedAction, null);
        assert.equal(blocked.result.autoExecute, false);
    });

    test(mode + ': Case 2 — "Reading reminder evening mein karo" preserves prose and updates only the requested habit reminder', async () => {
        const reply = 'Done! I updated Read a chapter reminder to 20:00 so it fits best in your evening routine.\n' +
            '<habitarc_action>{"type":"update_habit","habitId":"r","reminder":"20:00"}</habitarc_action>';
        const unlockedSettings = { aiQuestStats: { highestUnlockedLevel: 2 } };
        const { result } = await runCoachMode(mode, {
            question: 'Reading reminder evening mein karo',
            rawReply: reply,
            habits: [habit, walkHabit],
            settings: unlockedSettings
        });
        assert.equal(result.answer, 'Done! I updated Read a chapter reminder to 20:00 so it fits best in your evening routine.');
        assert.deepEqual(result.suggestedAction, {
            type: 'update_habit',
            habitId: 'r',
            habitName: 'Read a chapter',
            reminder: '20:00'
        });
        assert.equal(result.autoExecute, true);
    });

    test(mode + ': Case 3 — Accurate 2/8 weekend count AND accompanying tip are both preserved intact', async () => {
        const reply = 'On weekends, you logged 2 of 8 scheduled check-ins (25%) for Read a chapter. Try placing your book on your pillow Friday night so Saturday feels effortless.';
        const { result } = await runCoachMode(mode, {
            question: 'How did Read a chapter go on weekends?',
            rawReply: reply
        });
        assert.equal(result.answer, reply);
        assert.equal(result.suggestedAction, null);
    });

    test(mode + ': Case 4 — Wrong 6/8 weekend count is corrected to 2/8 while preserving the accompanying tip', async () => {
        const tip = 'Try placing your book on your pillow Friday night so Saturday feels effortless.';
        const reply = 'On weekends, you logged 6 of 8 scheduled check-ins for Read a chapter. ' + tip;
        const { res, result } = await runCoachMode(mode, {
            question: 'How did Read a chapter go on weekends?',
            rawReply: reply
        });
        assert.doesNotMatch(result.answer, /6 of 8/);
        assert.doesNotMatch(JSON.stringify(res.events), /6 of 8/);
        assert.match(result.answer, /Read a chapter: 2\/8 scheduled check-ins logged\./);
        assert.match(result.answer, /Try placing your book on your pillow Friday night so Saturday feels effortless\./);
    });
}

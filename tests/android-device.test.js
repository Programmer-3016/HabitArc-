import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import bridge, { checkNativePermission, requestNativePermission, syncFromHabitArc } from '../native-reminders.js';

function fixture() {
    const owner = 'guest-123';
    const storageKey = 'habitarc_data:' + owner;
    const data = { onboardingComplete: true, settings: { dailyReminder: false }, habits: [
        { id: 'read', name: 'Read', reminder: '20:00', repeat: ['mon','sun'], createdAt:'2026-11-01', completions: {} },
        { id: 'draft', starterHabit: true, name: 'Sample', repeat: ['mon'] }
    ] };
    const store = new Map([['habitarc_active_uid', owner], ['habitarc_auth_user_cache', JSON.stringify({uid: owner, isAnonymous:true})],
        [storageKey, JSON.stringify(data)]]);
    const win = { navigator: { onLine: false }, addEventListener(){}, dispatchEvent(){},
        location: {pathname:'/Dashboard.html'}, setTimeout(){}, setInterval(){} };
    const context = vm.createContext({ window: win, console: { error(){}, warn(){} }, navigator:{ onLine: false },
        document: { addEventListener(){} }, CustomEvent: class {
            constructor(type, {detail} = {}) { this.type = type; this.detail = detail; }
        }, setTimeout(){}, clearTimeout(){},
        localStorage: { getItem:k=>store.get(k)??null, setItem:(k,v)=>store.set(k,v), removeItem:k=>store.delete(k) }
    });
    new vm.Script(readFileSync(new URL('../app.js', import.meta.url),'utf8'), {
        importModuleDynamically: () => Promise.reject(new Error('offline')),
    }).runInContext(context);
    const event = { key:'e1', id:'read', day:'2026-12-20', at: Date.parse('2026-12-20T17:55:00Z') };
    const snapshots = [];
    const device = {
        devicePermission: async () => ({ display: 'denied', exact:false }),
        allowReminders: async () => ({ display:'granted', exact:false }),
        readActions: async (args) => { assert.equal(args.owner, owner); return {actions:[event]}; },
        syncTickets: async body => { snapshots.push(body); return {count:0}; }
    };
    const shell = { Capacitor: { isNativePlatform:()=>true, Plugins:{ HabitArcTicketNotifications:device } } };
    const app = win.HabitArc;
    return { app, device, event, snapshots, shell, context, storageKey, sync:()=>syncFromHabitArc(app, shell) };
}

test('Android widget: anonymous user, notifications denied, replay on the tap date, exactly once', async () => {
    const {app, snapshots, sync, event, context} = fixture();
    const sources = [];
    context.window.dispatchEvent = e => {
        if (e.type === 'habitarc:data-changed') sources.push(e.detail.source);
    };
    assert.equal((await sync()).applied, 1);
    assert.equal(app.isCompletedOn(event.id, event.day), true);
    assert.equal(app.getCompletionHistory('read')[0].completedAt, new Date(event.at).toISOString());
    assert.equal((await sync()).applied, 0);
    assert.deepEqual(sources, ['device']);
    assert.equal(app.getCompletionHistory('read').length,1);
    assert.deepEqual(snapshots[0].ack,['e1']);
    assert.equal(snapshots[0].enabled,false);
    assert.equal(snapshots[0].habits.length,1);
    assert.equal(snapshots[0].habits[0].days,3);
    assert.equal(snapshots[0].habits[0].time,'20:00');
    assert.equal('settings' in snapshots[0],false);
});

test('Android: failed storage write leaves the tap pending for retry', async () => {
    const {context, storageKey, snapshots, sync} = fixture();
    const write = context.localStorage.setItem;
    context.localStorage.setItem = (k,v) => {
        if (k === storageKey) throw new Error('full');
        write(k,v);
    };
    await sync();
    assert.deepEqual(snapshots[0].ack,[]);
    context.localStorage.setItem = write;
    await sync();
    assert.deepEqual(snapshots[1].ack,['e1']);
});

test('Android: a later undo wins over a stale tap; off-day taps cannot create completions', async () => {
    const {app,event,sync,snapshots} = fixture();
    event.at = 1;
    app.uncompleteHabit('read',event.day);
    await sync();
    assert.equal(app.isCompletedOn('read', event.day),false);
    event.day = '2026-12-19';
    await sync();
    assert.equal(app.isCompletedOn('read', event.day),false);
    assert.deepEqual(snapshots[1].ack,['e1']);
});

test('Android: account switch while reading actions never applies or acknowledges another owner', async () => {
    const {app,device,event,snapshots,sync} = fixture();
    device.readActions = async () => {
        app.getAuthUser = () => ({uid:'someone-else'});
        return {actions:[event]};
    };
    assert.equal((await sync()).synced,false);
    assert.equal(snapshots.length,0);
    assert.equal(app.isCompletedOn('read',event.day),false);
});

test('Android: clearing a session invalidates a pending widget refresh', async () => {
    const {device, event, sync, snapshots} = fixture();
    device.readActions = async () => {
        bridge.invalidateDevice();
        return {actions:[event]};
    };
    assert.equal((await sync()).synced,false);
    assert.equal(snapshots.length,0);
});

test('Android: notification consent and exact-alarm access are independent', async () => {
    const {shell} = fixture();
    assert.equal((await checkNativePermission(shell)).permission, 'denied');
    const result = await requestNativePermission(shell);
    assert.equal(result.granted, true);
    assert.equal(result.exact, false);
    assert.equal((await checkNativePermission({})).supported,false);
});

test('Android POSTs use only the authenticated app routes; browser streams remain untouched', async () => {
    const { app, context, shell } = fixture();
    const options = { method:'POST', headers:{ Authorization:'Bearer test', Accept:'text/event-stream' },
        body: JSON.stringify({question: 'test'}) };
    context.fetch = (path, init) => ({path, init});
    assert.deepEqual(await app.requestApi('/api/coach', options), {path:'/api/coach', init: options});
    Object.assign(context, { Response, DOMException });
    context.window.Capacitor = shell.Capacitor;
    shell.Capacitor.getPlatform = () => 'android';
    const calls = [];
    shell.Capacitor.Plugins.CapacitorHttp = { request: async spec => {
        calls.push(spec);
        return {status: 401, data:{error:'test'}};
    }};
    for (const path of ['/api/coach', '/api/league', '/api/account-delete']) {
        const res = await app.requestApi(path, options);
        assert.equal(res.status, 401);
        assert.deepEqual(await res.json(), {error:'test'});
        const call = calls.at(-1);
        assert.equal(call.url, 'https://habit-arc.vercel.app'+path);
        assert.equal(call.headers.Accept, 'application/json');
        assert.equal(call.headers.Authorization, options.headers.Authorization);
        assert.equal(call.disableRedirects, true);
        assert.equal(call.data.question,'test');
    }
    await assert.rejects(app.requestApi('/api/other', options), /Unsupported/);
    await assert.rejects(app.requestApi('/api/coach', {...options, signal:AbortSignal.abort()}), {name:'AbortError'});
    assert.equal(calls.length, 3);
});

test('Android backgrounding flushes the latest edit once even when timers are frozen', async () => {
    const {app, context, shell} = fixture();
    const lifecycle = {}, timers = new Map(), snapshots = [];
    let id = 0;
    context.window.Capacitor = shell.Capacitor;
    context.window.addEventListener = (type, fn) => { lifecycle[type] = fn; };
    context.window.setTimeout = (fn, ms) => { timers.set(++id, ms); return id; };
    context.window.clearTimeout = key => timers.delete(key);
    context.window.HabitArcNativeReminders = {
        checkNativePermission: async () => ({permission:'denied', exact:false}),
        syncFromHabitArc: async current => {
            snapshots.push(current.getHabitById('read')?.reminder);
            return {synced:true,mode:'android'};
        }
    };
    app.startReminderScheduler();
    await new Promise(resolve => setImmediate(resolve));
    snapshots.length = 0;
    app.updateHabit('read', {reminder:'22:15'});
    app.updateHabit('read', {reminder:'22:45'});
    assert.ok([...timers.values()].includes(60));
    context.document.hidden = true;
    lifecycle.pagehide();
    lifecycle.pagehide();
    await new Promise(resolve => setImmediate(resolve));
    assert.deepEqual(snapshots, ['22:45']);
    assert.ok(![...timers.values()].includes(60));
});

test('Android while-open weekly summary waits for permission, retries failure, records delivery once', async () => {
    const {app, device, context, shell} = fixture();
    const instant = new Date(2026,11,20,18,1).getTime();
    context.Date = class extends Date {
        constructor(...args) { super(...(args.length ? args : [instant])); }
        static now() { return instant; }
    };
    context.window.Capacitor = shell.Capacitor;
    context.window.HabitArcNativeReminders = {
        checkNativePermission: async () => ({permission:'granted', exact:false}),
        syncFromHabitArc: async () => ({synced:true,mode:'android'})
    };
    const sent = [];
    device.showSummary = async msg => { sent.push(msg); return {sent:sent.length>1}; };
    context.document.hidden = true;
    app.updateSettings({weeklySummary:true, taskAlerts:false, morningPlan:false});
    await app.syncNativeReminders();
    await app.checkReminderSchedule();
    assert.equal(sent.length,0);
    context.document.hidden = false;
    await app.checkReminderSchedule();
    await app.checkReminderSchedule();
    await app.checkReminderSchedule();
    assert.equal(sent.length,2);
    assert.equal(sent[0].owner, 'guest-123');
    assert.equal(sent[0].day,'2026-12-20');
    assert.equal(sent[0].kind,'weekly');
});

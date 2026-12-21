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
        document: { addEventListener(){} }, CustomEvent: class {}, setTimeout(){}, clearTimeout(){},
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
    const {app, snapshots, sync, event} = fixture();
    assert.equal((await sync()).synced, true);
    assert.equal(app.isCompletedOn(event.id, event.day), true);
    assert.equal(app.getCompletionHistory('read')[0].completedAt, new Date(event.at).toISOString());
    await sync();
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

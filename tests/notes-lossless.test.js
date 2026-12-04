import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createVault, encryptNoteRecord, decryptNoteRecord } from '../notes-vault.js';
import { createNotesSync } from '../notes-cloud.js';

const source = (file) => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const tick = () => new Promise((resolve) => setImmediate(resolve));

test('Long notes are never truncated: encrypted vault notes round-trip byte for byte', async () => {
  const { dekKey } = await createVault('2580');
  const body = '<p>' + 'Lecture line with <b>formatting</b> and unicode ✓ अ. '.repeat(1800) + '</p>';
  assert.ok(body.length > 60000);
  const enc = await encryptNoteRecord({ id: 'long', owner: 'u1', title: 'Lecture', body, date: '2026-12-02' }, 'vault', dekKey);
  const dec = await decryptNoteRecord(enc, dekKey);
  assert.equal(dec.body, body, 'Vault encryption must keep the whole body');
});

test('Notes editor never slices body text and flushes edits before backgrounding or locking', () => {
  const studio = source('notes-studio.js');
  const vault = source('notes-vault.js');
  assert.doesNotMatch(studio, /cleanRichBody\.slice\(/, 'rich body must not be sliced');
  assert.doesNotMatch(studio, /body:\s*[^\n]*\.slice\(0,\s*9500\)/);
  assert.doesNotMatch(vault, /bodyText\.slice\(0,\s*6800\)/, 'vault must not truncate text');
  assert.match(studio, /visibilitychange[\s\S]{0,400}flushNotepadIfDirty/, 'hidden tab flushes the open note');
  assert.match(studio, /pagehide[\s\S]{0,200}flushNotepadIfDirty/, 'pagehide flushes the open note');
  assert.match(studio, /dekOverride/, 'Vault lock encrypts the open draft with the live key before dropping it');
  assert.match(studio, /id="np-backup-status"|#np-backup-status/);
  assert.match(source('Notes.html'), /id="np-backup-status"/);
  assert.match(source('Notes.html'), /id="np-backup-banner"/);
});

test('Cloud backup limit is explicit: rules, client guard and honest status agree', async () => {
  assert.match(source('firestore.rules'), /body\.size\(\) <= 150000/);
  assert.match(source('firebase-auth.js'), /notes\/too-large/);
  assert.doesNotMatch(source('notes-cloud.js'), /Deploy Notes Firestore rules|rules need deployment/);

  const kv = new Map();
  const identity = { uid: 'owner' };
  const records = [
    { id: 'big', owner: 'owner', title: 'Huge lecture', body: 'x', updatedAt: '2026-12-02T08:00:00Z', createdAt: '2026-12-02T07:00:00Z' },
    { id: 'small', owner: 'owner', title: 'Small', body: 'y', updatedAt: '2026-12-02T08:01:00Z', createdAt: '2026-12-02T07:00:00Z' },
  ];
  const saved = [];
  const statuses = [];
  const cloud = {
    getCurrentUser: () => identity,
    subscribe: (cb) => { queueMicrotask(() => cb(identity)); return () => {}; },
    subscribeNotes: (cb) => { queueMicrotask(() => cb([], { fromCache: false })); return () => {}; },
    saveNoteCloud: async (note) => {
      if (note.id === 'big') throw Object.assign(new Error('too long'), { code: 'notes/too-large' });
      saved.push(note.id);
    },
    deleteNoteCloud: async () => {},
  };
  const old = { window: globalThis.window, localStorage: globalThis.localStorage, navigator: globalThis.navigator };
  globalThis.window = { HabitArc: { whenAuthReady: async () => identity }, HabitArcAuthReady: Promise.resolve(cloud), addEventListener() {} };
  globalThis.localStorage = { getItem: (k) => kv.get(k) || null, setItem: (k, v) => kv.set(k, String(v)) };
  Object.defineProperty(globalThis, 'navigator', { value: { onLine: true }, writable: true, configurable: true });
  const bridge = createNotesSync({
    list: async () => records.map((r) => ({ ...r })),
    get: async (id) => records.find((r) => r.id === id),
    save: async () => {},
    remove: async () => {},
    owner: () => identity.uid,
    onUpdate() {},
    onStatus: (s) => statuses.push(s),
  });
  try {
    await bridge.start();
    for (let i = 0; i < 15; i++) await tick();
    assert.deepEqual(saved, ['small'], 'an oversized note must not block or truncate other uploads');
    assert.equal(bridge.isDeviceOnly('big'), true);
    assert.equal(bridge.isDeviceOnly('small'), false);
    const last = statuses.at(-1);
    assert.equal(last.state, 'synced');
    assert.match(last.message, /too long for cloud backup · Saved on this device/);
    assert.equal(Object.keys(JSON.parse(kv.get('habitarc_notes_pending:owner') || '{}')).length, 0, 'oversized note is not retried forever');
  } finally {
    bridge.stop();
    globalThis.window = old.window;
    globalThis.localStorage = old.localStorage;
    Object.defineProperty(globalThis, 'navigator', { value: old.navigator, writable: true, configurable: true });
  }
});

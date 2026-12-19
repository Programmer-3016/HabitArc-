import test from 'node:test';
import assert from 'node:assert/strict';
import { buildPersonalArchive } from '../data-backup.js';
import { previewArchiveFile, restoreArchive } from '../data-restore.js';
import { createVault, encryptNoteRecord, decryptNoteRecord } from '../notes-vault.js';

// Exercise the real archive/merge code against a local, in-memory profile.
const storage = new Map([['habitarc_data', JSON.stringify({ habits: [] })]]);
const focusKey = 'habitarc_focus_v1:local';
const session = i => ({ id: 'session-' + i, date: '2026-12-01', minutes: 25 });
const setSessions = sessions => storage.set(focusKey, JSON.stringify({ sessions }));
const notes = [];
globalThis.localStorage = {
    getItem: key => storage.get(key) ?? null,
    setItem: (key, value) => storage.set(key, value)
};
function request(result) {
    const req = { result };
    queueMicrotask(() => req.onsuccess());
    return req;
}
globalThis.indexedDB = {
    open: () => request({
        close() {},
        transaction: () => ({ objectStore: () => ({ getAll: () => request([...notes]) }) })
    })
};
globalThis.window = {
    indexedDB, addEventListener() {}, dispatchEvent() {},
    HabitArc: { getHabits: () => [], restoreArchiveHabits: () => ({ habits: 0, completions: 0 }) }
};
const exportFile = async () => new Blob([JSON.stringify(await buildPersonalArchive())]);

test('exported long plain and encrypted notes survive the restore preview', async () => {
    const { dekKey } = await createVault('5218');
    const plain = { owner: 'local', title: 'Lecture', id: 'plain', body: 'ख'.repeat(10001) };
    const locked = await encryptNoteRecord({ ...plain, id: 'locked' }, 'private', dekKey);
    notes.push(plain, locked);
    const file = await exportFile();
    notes.length = 0;
    const { staged } = await previewArchiveFile(file);
    assert.equal(staged.notes[0].body, plain.body);
    assert.equal((await decryptNoteRecord(staged.notes[1], dekKey)).body, plain.body);
    await assert.rejects(previewArchiveFile({ size: 130 * 1024 * 1024 + 1 }), /130 MB/);
});

test('Focus merge skips duplicates, checks capacity again and never evicts local sessions', async () => {
    setSessions([session(0), session(500)]);
    const file = await exportFile();
    const local = Array.from({ length: 500 }, (_, i) => session(i));
    setSessions(local.slice(0, 499));
    const { staged, summary } = await previewArchiveFile(file);
    assert.equal(summary.focus, 1);
    setSessions(local);
    const before = storage.get(focusKey);
    await assert.rejects(restoreArchive(staged), /500-session/);
    await assert.rejects(previewArchiveFile(file), /500-session/);
    assert.equal(storage.get(focusKey), before);
    setSessions(local.slice(0, 499));
    assert.equal((await restoreArchive(staged)).focus, 1);
    const merged = JSON.parse(storage.get(focusKey)).sessions;
    assert.equal(merged.length, 500);
    assert.equal(merged[0].id, 'session-0');
    assert.equal(merged.at(-1).id, 'session-500');
});

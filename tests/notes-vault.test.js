import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  createVault,
  unlockVaultWithPin,
  resetPinWithRecoveryKey,
  changeVaultPin,
  isEncryptedNote,
  extractLockedFolderId,
  encryptNoteRecord,
  decryptNoteRecord,
  parseChecklistBody,
  toggleChecklistLine,
  appendChecklistItem
} from '../notes-vault.js';

const read = (name) => readFileSync(new URL('../' + name, import.meta.url), 'utf8');

test('Vault creates 4-6 digit Master PIN + Recovery Key, rejects wrong PIN, and encrypts text & media within Firestore/Storage rules', async () => {
  await assert.rejects(() => createVault('12'), /4 to 6 digits/);

  const { dekKey, recoveryKey, meta } = await createVault('2580');
  assert.match(recoveryKey, /^HARC-[A-Z2-9]{4}-[A-Z2-9]{4}-[A-Z2-9]{4}$/);
  assert.equal(meta.pinLen, 4);
  assert.ok(!JSON.stringify(meta).includes('2580'), 'Vault metadata must never store plaintext PIN');

  await assert.rejects(() => unlockVaultWithPin(meta, '9999'), /Incorrect PIN/);
  const unlockedDek = await unlockVaultWithPin(meta, '2580');

  const rawPhotoBytes = new Uint8Array([137, 80, 78, 71, 1, 2, 3, 4, 5, 6]);
  const rawAudioBytes = new Uint8Array([26, 69, 223, 163, 9, 8, 7]);
  const plainNote = {
    id: 'note-secret-1',
    owner: 'u1',
    title: 'Private Journal Entry',
    body: 'My confidential goals\n- [ ] File taxes\n- [x] Backup keys',
    date: '2026-12-02',
    pinned: true,
    color: 'lavender',
    photo: new Blob([rawPhotoBytes], { type: 'image/png' }),
    audio: new Blob([rawAudioBytes], { type: 'audio/webm' }),
    createdAt: '2026-12-02T00:00:00Z',
    updatedAt: '2026-12-02T00:00:00Z'
  };

  const encrypted = await encryptNoteRecord(plainNote, 'col-vault', dekKey);
  assert.equal(isEncryptedNote(encrypted), true);
  assert.equal(extractLockedFolderId(encrypted), 'col-vault');
  assert.ok(encrypted.title.length <= 100, 'Firestore rules require title <= 100 chars');
  assert.ok(encrypted.body.length <= 10000, 'Firestore rules require body <= 10000 chars');
  assert.ok(!encrypted.title.includes('Journal'), 'Encrypted title must not leak plaintext');
  assert.ok(!encrypted.body.includes('taxes'), 'Encrypted body must not leak plaintext');
  assert.equal(encrypted.photo.type, 'image/png', 'Storage rules require image/* contentType preserved');
  assert.equal(encrypted.audio.type, 'audio/webm', 'Storage rules require audio/* contentType preserved');

  const storedPhotoBytes = new Uint8Array(await encrypted.photo.arrayBuffer());
  assert.notDeepEqual(storedPhotoBytes, rawPhotoBytes, 'Stored photo bytes must be AES-GCM ciphertext');

  const decrypted = await decryptNoteRecord(encrypted, unlockedDek);
  assert.equal(decrypted.title, 'Private Journal Entry');
  assert.equal(decrypted.body, plainNote.body);
  assert.equal(decrypted.collectionId, 'col-vault');
  assert.deepEqual(new Uint8Array(await decrypted.photo.arrayBuffer()), rawPhotoBytes);
  assert.deepEqual(new Uint8Array(await decrypted.audio.arrayBuffer()), rawAudioBytes);
});

test('Recovery Key resets forgotten Master PIN and Change PIN rotates wrapper without losing encrypted notes', async () => {
  const { dekKey, recoveryKey, meta } = await createVault('147258');
  const secret = await encryptNoteRecord({
    id: 'n2',
    owner: 'u1',
    title: 'Seed Phrase Reminder',
    body: 'Stored in safe #3',
    date: '2026-12-02'
  }, 'sparks', dekKey);

  await assert.rejects(() => resetPinWithRecoveryKey(meta, 'HARC-AAAA-BBBB-CCCC', '4321'), /Recovery Key/);

  // Works even if user types lowercase without hyphens
  const compactRec = recoveryKey.toLowerCase().replace(/-/g, '');
  const recovered = await resetPinWithRecoveryKey(meta, compactRec, '4321');
  assert.equal(recovered.meta.pinLen, 4);
  await assert.rejects(() => unlockVaultWithPin(recovered.meta, '147258'), /Incorrect PIN/);

  const decAfterRecovery = await decryptNoteRecord(secret, recovered.dekKey);
  assert.equal(decAfterRecovery.title, 'Seed Phrase Reminder');
  assert.equal(decAfterRecovery.body, 'Stored in safe #3');

  const rotated = await changeVaultPin(recovered.meta, '4321', '908070');
  await assert.rejects(() => unlockVaultWithPin(rotated.meta, '4321'), /Incorrect PIN/);
  const decAfterRotate = await decryptNoteRecord(secret, await unlockVaultWithPin(rotated.meta, '908070'));
  assert.equal(decAfterRotate.title, 'Seed Phrase Reminder');
});

test('Interactive checklist parser, adder, and line toggler preserve plain notes and to-do states', () => {
  let body = 'Packing notes';
  body = appendChecklistItem(body, 'Passport');
  body = appendChecklistItem(body, 'Charger');
  let parsed = parseChecklistBody(body);
  assert.equal(parsed.total, 2);
  assert.equal(parsed.done, 0);
  assert.equal(parsed.plainPreview, 'Packing notes');

  body = toggleChecklistLine(body, parsed.items[0].lineIndex);
  parsed = parseChecklistBody(body);
  assert.equal(parsed.done, 1);
  assert.equal(parsed.items[0].checked, true);
  assert.equal(parsed.items[1].checked, false);
});

test('Locked notes stay shielded from Ask ARC AI, global Ctrl+K search is disabled, and PWA precaches notes-vault.js', () => {
  const arcCtx = read('arc-context.js');
  const hub = read('productivity-hub.js');
  const sw = read('sw.js');
  const notesHtml = read('Notes.html');
  const studioJs = read('notes-studio.js');

  assert.match(arcCtx, /!String\(n\.title\|\|''\)\.startsWith\('🔒HARC1:'\)/);
  assert.match(hub, /!String\(n\.title\|\|''\)\.startsWith\('🔒HARC1:'\)/);
  assert.doesNotMatch(hub, /e\.key\.toLowerCase\(\)==='k'/);
  assert.match(sw, /'\/notes-vault\.js'/);
  assert.match(notesHtml, /id="notes-folder-workspace"/);
  assert.match(notesHtml, /id="notes-pinned-section"/);
  assert.match(notesHtml, /id="notes-pinned-grid"/);
  assert.match(notesHtml, /id="notes-pad-workspace"/);
  assert.match(notesHtml, /id="np-editor"\s+class="notes-pad-editor"\s+contenteditable="true"/);
  assert.match(notesHtml, /id="np-format-btn"/);
  assert.match(notesHtml, /class="notes-accessory"/);
  assert.match(notesHtml, /id="rt-font-size"/);
  assert.match(notesHtml, /data-rt-cmd="bold"/);
  assert.match(notesHtml, /data-rt-cmd="underline"/);
  assert.doesNotMatch(notesHtml, /Your thoughts/);
  assert.match(notesHtml, /id="vault-pin-dialog"/);
  assert.match(studioJs, /neo-manila-folder/);
  assert.match(studioJs, /formatNoteTimestamp/);
  assert.match(studioJs, /openFolderWorkspace/);
  assert.match(studioJs, /applyFontSizePx/);
  assert.match(studioJs, /sanitizeRichHtml/);
  assert.match(studioJs, /sealVaultSession/);
});

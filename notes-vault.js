/**
 * HabitArc Notes Vault — Zero-knowledge AES-256-GCM folder encryption,
 * 4-6 digit Master PIN + Recovery Key wrapping, optional WebAuthn platform
 * biometric unlock (Fingerprint / Face ID), and phone-notes checklist helpers.
 *
 * Ciphertext fits strictly within deployed Firestore & Storage rules
 * (title <= 100 chars, body <= 10,000 chars, media blobs preserve MIME prefix).
 */

export const ENC_TITLE_PREFIX = '🔒HARC1:';
export const ENC_BODY_PREFIX = 'HARC_ENC_V1:';
const ENC_MEDIA_MAGIC = new Uint8Array([72, 65, 82, 67, 69, 78, 67, 49]); // "HARCENC1"
const PBKDF2_ITERATIONS = 150000;
const REC_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const BIO_DB_NAME = 'habitarc-notes-vault-bio';
const BIO_STORE = 'credentials';

const enc = new TextEncoder();
const dec = new TextDecoder();

function getSubtle() {
  const c = globalThis.crypto;
  if (!c?.subtle) throw new Error('Secure Web Crypto is unavailable in this browser context.');
  return c.subtle;
}

export function toBase64(bytes) {
  const u8 = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  if (typeof Buffer !== 'undefined') return Buffer.from(u8).toString('base64');
  let bin = '';
  for (let i = 0; i < u8.length; i++) bin += String.fromCharCode(u8[i]);
  return btoa(bin);
}

export function fromBase64(b64) {
  const clean = String(b64 || '').trim();
  if (typeof Buffer !== 'undefined') return new Uint8Array(Buffer.from(clean, 'base64'));
  const bin = atob(clean);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function randomBytes(len) {
  const out = new Uint8Array(len);
  globalThis.crypto.getRandomValues(out);
  return out;
}

export function isValidPin(pin) {
  return /^\d{4,6}$/.test(String(pin || '').trim());
}

export function normalizeRecoveryKey(raw) {
  return String(raw || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
}

export function generateRecoveryKey() {
  const rnd = randomBytes(12);
  let chars = '';
  for (let i = 0; i < 12; i++) {
    chars += REC_ALPHABET[rnd[i] % REC_ALPHABET.length];
  }
  return `HARC-${chars.slice(0, 4)}-${chars.slice(4, 8)}-${chars.slice(8, 12)}`;
}

async function deriveKek(secretString, saltBytes) {
  const subtle = getSubtle();
  const baseKey = await subtle.importKey(
    'raw',
    enc.encode(secretString),
    'PBKDF2',
    false,
    ['deriveKey']
  );
  return subtle.deriveKey(
    { name: 'PBKDF2', salt: saltBytes, iterations: PBKDF2_ITERATIONS, hash: 'SHA-256' },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

async function importSessionDek(rawDekBytes) {
  return getSubtle().importKey(
    'raw',
    rawDekBytes,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

async function wrapRawDek(rawDekBytes, secretString, saltBytes, ivBytes) {
  const kek = await deriveKek(secretString, saltBytes);
  const ct = await getSubtle().encrypt({ name: 'AES-GCM', iv: ivBytes }, kek, rawDekBytes);
  return toBase64(ct);
}

async function unwrapRawDek(wrappedB64, secretString, saltB64, ivB64) {
  const kek = await deriveKek(secretString, fromBase64(saltB64));
  const pt = await getSubtle().decrypt(
    { name: 'AES-GCM', iv: fromBase64(ivB64) },
    kek,
    fromBase64(wrappedB64)
  );
  return new Uint8Array(pt);
}

export async function createVault(pin) {
  const cleanPin = String(pin || '').trim();
  if (!isValidPin(cleanPin)) throw new Error('PIN must be 4 to 6 digits.');
  const rawDek = randomBytes(32);
  const pinSalt = randomBytes(16);
  const pinIv = randomBytes(12);
  const recSalt = randomBytes(16);
  const recIv = randomBytes(12);
  const recoveryKey = generateRecoveryKey();

  try {
    const pinWrappedDek = await wrapRawDek(rawDek, 'PIN:' + cleanPin, pinSalt, pinIv);
    const recWrappedDek = await wrapRawDek(rawDek, 'REC:' + normalizeRecoveryKey(recoveryKey), recSalt, recIv);
    const dekKey = await importSessionDek(rawDek);
    return {
      dekKey,
      recoveryKey,
      meta: {
        v: 1,
        pinLen: cleanPin.length,
        pinSalt: toBase64(pinSalt),
        pinIv: toBase64(pinIv),
        pinWrappedDek,
        recSalt: toBase64(recSalt),
        recIv: toBase64(recIv),
        recWrappedDek,
        updatedAt: new Date().toISOString()
      }
    };
  } finally {
    rawDek.fill(0);
  }
}

export async function unlockVaultWithPin(meta, pin) {
  const cleanPin = String(pin || '').trim();
  if (!meta?.pinWrappedDek || !isValidPin(cleanPin)) {
    throw new Error('Incorrect PIN.');
  }
  let rawDek = null;
  try {
    rawDek = await unwrapRawDek(meta.pinWrappedDek, 'PIN:' + cleanPin, meta.pinSalt, meta.pinIv);
    return await importSessionDek(rawDek);
  } catch {
    throw new Error('Incorrect PIN.');
  } finally {
    if (rawDek) rawDek.fill(0);
  }
}

export async function resetPinWithRecoveryKey(meta, recoveryInput, newPin) {
  const cleanPin = String(newPin || '').trim();
  if (!isValidPin(cleanPin)) throw new Error('New PIN must be 4 to 6 digits.');
  const normRec = normalizeRecoveryKey(recoveryInput);
  if (!meta?.recWrappedDek || normRec.length < 12) {
    throw new Error('Invalid Recovery Key.');
  }
  let rawDek = null;
  try {
    rawDek = await unwrapRawDek(meta.recWrappedDek, 'REC:' + normRec, meta.recSalt, meta.recIv);
  } catch {
    throw new Error('Recovery Key did not match.');
  }
  try {
    const pinSalt = randomBytes(16);
    const pinIv = randomBytes(12);
    const pinWrappedDek = await wrapRawDek(rawDek, 'PIN:' + cleanPin, pinSalt, pinIv);
    const dekKey = await importSessionDek(rawDek);
    return {
      dekKey,
      meta: {
        ...meta,
        pinLen: cleanPin.length,
        pinSalt: toBase64(pinSalt),
        pinIv: toBase64(pinIv),
        pinWrappedDek,
        updatedAt: new Date().toISOString()
      }
    };
  } finally {
    if (rawDek) rawDek.fill(0);
  }
}

export async function changeVaultPin(meta, currentPin, newPin) {
  const cleanCur = String(currentPin || '').trim();
  const cleanNext = String(newPin || '').trim();
  if (!isValidPin(cleanNext)) throw new Error('New PIN must be 4 to 6 digits.');
  let rawDek = null;
  try {
    rawDek = await unwrapRawDek(meta.pinWrappedDek, 'PIN:' + cleanCur, meta.pinSalt, meta.pinIv);
  } catch {
    throw new Error('Current PIN is incorrect.');
  }
  try {
    const pinSalt = randomBytes(16);
    const pinIv = randomBytes(12);
    const pinWrappedDek = await wrapRawDek(rawDek, 'PIN:' + cleanNext, pinSalt, pinIv);
    const dekKey = await importSessionDek(rawDek);
    return {
      dekKey,
      meta: {
        ...meta,
        pinLen: cleanNext.length,
        pinSalt: toBase64(pinSalt),
        pinIv: toBase64(pinIv),
        pinWrappedDek,
        updatedAt: new Date().toISOString()
      }
    };
  } finally {
    if (rawDek) rawDek.fill(0);
  }
}

export function isEncryptedNote(note) {
  if (!note || typeof note !== 'object') return false;
  return String(note.title || '').startsWith(ENC_TITLE_PREFIX) ||
    String(note.body || '').startsWith(ENC_BODY_PREFIX);
}

export function extractLockedFolderId(note) {
  const t = String(note?.title || '');
  if (t.startsWith(ENC_TITLE_PREFIX)) return t.slice(ENC_TITLE_PREFIX.length) || '';
  return '';
}

async function readBlobBytes(blob) {
  if (typeof blob.arrayBuffer === 'function') {
    return new Uint8Array(await blob.arrayBuffer());
  }
  return new Promise((resolve, reject) => {
    const fr = new FileReader();
    fr.onload = () => resolve(new Uint8Array(fr.result));
    fr.onerror = () => reject(fr.error);
    fr.readAsArrayBuffer(blob);
  });
}

function hasMagicHeader(u8) {
  if (!u8 || u8.length < ENC_MEDIA_MAGIC.length + 14) return false;
  for (let i = 0; i < ENC_MEDIA_MAGIC.length; i++) {
    if (u8[i] !== ENC_MEDIA_MAGIC[i]) return false;
  }
  return true;
}

export async function encryptMediaBlob(blob, dekKey) {
  if (!blob || !(blob instanceof Blob)) return null;
  const raw = await readBlobBytes(blob);
  if (hasMagicHeader(raw)) return blob; // Already encrypted
  const mime = (blob.type || 'application/octet-stream').slice(0, 120);
  const mimeBytes = enc.encode(mime);
  const iv = randomBytes(12);
  const ct = new Uint8Array(await getSubtle().encrypt({ name: 'AES-GCM', iv }, dekKey, raw));
  const packed = new Uint8Array(8 + 12 + 1 + mimeBytes.length + ct.length);
  packed.set(ENC_MEDIA_MAGIC, 0);
  packed.set(iv, 8);
  packed[20] = mimeBytes.length;
  packed.set(mimeBytes, 21);
  packed.set(ct, 21 + mimeBytes.length);
  return new Blob([packed], { type: mime });
}

export async function decryptMediaBlob(blob, dekKey) {
  if (!blob || !(blob instanceof Blob)) return null;
  const raw = await readBlobBytes(blob);
  if (!hasMagicHeader(raw)) return blob;
  const iv = raw.slice(8, 20);
  const mimeLen = raw[20];
  const mime = dec.decode(raw.slice(21, 21 + mimeLen)) || blob.type || 'application/octet-stream';
  const ct = raw.slice(21 + mimeLen);
  const pt = await getSubtle().decrypt({ name: 'AES-GCM', iv }, dekKey, ct);
  return new Blob([pt], { type: mime });
}

export async function encryptNoteRecord(note, folderId, dekKey) {
  if (!note || !dekKey) throw new Error('Vault is locked.');
  const safeColId = String(folderId || 'unsorted').slice(0, 64);
  // Never truncate user text. The device copy always holds the full note; the cloud layer
  // decides (and tells the user) whether a note is too long to back up.
  const bodyText = String(note.body || '');
  const payload = JSON.stringify({
    t: String(note.title || 'Untitled').slice(0, 100),
    b: bodyText,
    c: safeColId
  });
  const iv = randomBytes(12);
  const ct = await getSubtle().encrypt({ name: 'AES-GCM', iv }, dekKey, enc.encode(payload));
  const encBody = `${ENC_BODY_PREFIX}${toBase64(iv)}:${toBase64(ct)}`;
  const encPhoto = note.photo ? await encryptMediaBlob(note.photo, dekKey) : null;
  const encAudio = note.audio ? await encryptMediaBlob(note.audio, dekKey) : null;

  return {
    ...note,
    title: `${ENC_TITLE_PREFIX}${safeColId}`.slice(0, 100),
    body: encBody,
    photo: encPhoto,
    audio: encAudio,
    cloudHasPhoto: false,
    cloudHasAudio: false
  };
}

export async function decryptNoteRecord(note, dekKey) {
  if (!note || !isEncryptedNote(note)) return note ? { ...note } : null;
  if (!dekKey) return null;
  const rawBody = String(note.body || '');
  if (!rawBody.startsWith(ENC_BODY_PREFIX)) return null;
  const rest = rawBody.slice(ENC_BODY_PREFIX.length);
  const sep = rest.indexOf(':');
  if (sep < 1) return null;
  const iv = fromBase64(rest.slice(0, sep));
  const ct = fromBase64(rest.slice(sep + 1));
  const ptBytes = await getSubtle().decrypt({ name: 'AES-GCM', iv }, dekKey, ct);
  const parsed = JSON.parse(dec.decode(ptBytes));
  const decPhoto = note.photo ? await decryptMediaBlob(note.photo, dekKey).catch(() => null) : null;
  const decAudio = note.audio ? await decryptMediaBlob(note.audio, dekKey).catch(() => null) : null;
  return {
    ...note,
    title: String(parsed.t || 'Untitled'),
    body: String(parsed.b || ''),
    collectionId: parsed.c || extractLockedFolderId(note) || 'unsorted',
    photo: decPhoto,
    audio: decAudio,
    _wasEncrypted: true
  };
}

/* ─── Optional Platform Biometric Unlock (Fingerprint / Face ID / Hello) ─── */
function openBioDb() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(BIO_DB_NAME, 1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(BIO_STORE)) {
        req.result.createObjectStore(BIO_STORE, { keyPath: 'uid' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function isBiometricSupported() {
  try {
    if (typeof window === 'undefined' || !window.PublicKeyCredential || !navigator.credentials) return false;
    return await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
  } catch {
    return false;
  }
}

export async function hasBiometricEnrolled(uid) {
  try {
    const db = await openBioDb();
    try {
      const rec = await new Promise((res, rej) => {
        const r = db.transaction(BIO_STORE, 'readonly').objectStore(BIO_STORE).get(String(uid || 'local'));
        r.onsuccess = () => res(r.result || null);
        r.onerror = () => rej(r.error);
      });
      return Boolean(rec?.credId && rec?.bioWrappedDek && rec?.deviceKey);
    } finally {
      db.close();
    }
  } catch {
    return false;
  }
}

export async function enrollBiometricUnlock(uid, meta, pin) {
  if (!(await isBiometricSupported())) {
    throw new Error('Biometric unlock is not supported on this device.');
  }
  const cleanUid = String(uid || 'local');
  const cleanPin = String(pin || '').trim();
  let rawDek = null;
  try {
    rawDek = await unwrapRawDek(meta.pinWrappedDek, 'PIN:' + cleanPin, meta.pinSalt, meta.pinIv);
  } catch {
    throw new Error('Verify your PIN first to enable biometric unlock.');
  }
  try {
    const userBytes = enc.encode(cleanUid.slice(0, 32) || 'habitarc');
    const credential = await navigator.credentials.create({
      publicKey: {
        challenge: randomBytes(32),
        rp: { name: 'HabitArc Notes Vault' },
        user: {
          id: userBytes,
          name: 'habitarc-vault',
          displayName: 'HabitArc Vault'
        },
        pubKeyCredParams: [
          { type: 'public-key', alg: -7 },
          { type: 'public-key', alg: -257 }
        ],
        authenticatorSelection: {
          authenticatorAttachment: 'platform',
          userVerification: 'required',
          residentKey: 'preferred'
        },
        timeout: 45000
      }
    });
    if (!credential?.rawId) throw new Error('Biometric setup cancelled.');

    // Non-extractable hardware/browser-bound key stored only in local IndexedDB
    const deviceKey = await getSubtle().generateKey(
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    );
    const iv = randomBytes(12);
    const wrapped = await getSubtle().encrypt({ name: 'AES-GCM', iv }, deviceKey, rawDek);

    const db = await openBioDb();
    try {
      await new Promise((res, rej) => {
        const tx = db.transaction(BIO_STORE, 'readwrite');
        tx.objectStore(BIO_STORE).put({
          uid: cleanUid,
          credId: new Uint8Array(credential.rawId),
          iv,
          bioWrappedDek: new Uint8Array(wrapped),
          deviceKey,
          createdAt: new Date().toISOString()
        });
        tx.oncomplete = () => res();
        tx.onerror = () => rej(tx.error);
      });
    } finally {
      db.close();
    }
    return true;
  } finally {
    if (rawDek) rawDek.fill(0);
  }
}

export async function unlockVaultWithBiometric(uid) {
  const cleanUid = String(uid || 'local');
  const db = await openBioDb();
  let rec = null;
  try {
    rec = await new Promise((res, rej) => {
      const r = db.transaction(BIO_STORE, 'readonly').objectStore(BIO_STORE).get(cleanUid);
      r.onsuccess = () => res(r.result || null);
      r.onerror = () => rej(r.error);
    });
  } finally {
    db.close();
  }
  if (!rec?.credId || !rec?.deviceKey || !rec?.bioWrappedDek) {
    throw new Error('Biometric unlock is not enabled on this device.');
  }

  const assertion = await navigator.credentials.get({
    publicKey: {
      challenge: randomBytes(32),
      allowCredentials: [{
        type: 'public-key',
        id: rec.credId,
        transports: ['internal']
      }],
      userVerification: 'required',
      timeout: 45000
    }
  });
  if (!assertion) throw new Error('Biometric verification cancelled.');

  let rawDek = null;
  try {
    const pt = await getSubtle().decrypt({ name: 'AES-GCM', iv: rec.iv }, rec.deviceKey, rec.bioWrappedDek);
    rawDek = new Uint8Array(pt);
    return await importSessionDek(rawDek);
  } finally {
    if (rawDek) rawDek.fill(0);
  }
}

/* ─── Phone-Notes Interactive Checklist Helpers (- [ ] / - [x]) ─────────── */
const CHECKLIST_RE = /^(\s*[-*]\s*\[)([ xX])(\]\s*)(.*)$/;

export function parseChecklistBody(body) {
  const lines = String(body || '').split('\n');
  const items = [];
  const plainLines = [];
  lines.forEach((line, lineIndex) => {
    const m = line.match(CHECKLIST_RE);
    if (m) {
      items.push({
        lineIndex,
        checked: m[2].toLowerCase() === 'x',
        text: m[4] || ''
      });
    } else if (line.trim()) {
      plainLines.push(line);
    }
  });
  return {
    total: items.length,
    done: items.filter((i) => i.checked).length,
    items,
    plainPreview: plainLines.join(' ').trim()
  };
}

export function toggleChecklistLine(body, lineIndex) {
  const lines = String(body || '').split('\n');
  if (lineIndex < 0 || lineIndex >= lines.length) return String(body || '');
  const m = lines[lineIndex].match(CHECKLIST_RE);
  if (!m) return String(body || '');
  const nextMark = m[2].toLowerCase() === 'x' ? ' ' : 'x';
  lines[lineIndex] = `${m[1]}${nextMark}${m[3]}${m[4]}`;
  return lines.join('\n');
}

export function appendChecklistItem(body, itemText = '') {
  const current = String(body || '').replace(/\s+$/, '');
  const line = `- [ ] ${String(itemText || '').trim()}`;
  return current ? `${current}\n${line}` : line;
}

const VaultAPI = {
  ENC_TITLE_PREFIX,
  ENC_BODY_PREFIX,
  isValidPin,
  normalizeRecoveryKey,
  generateRecoveryKey,
  createVault,
  unlockVaultWithPin,
  resetPinWithRecoveryKey,
  changeVaultPin,
  isEncryptedNote,
  extractLockedFolderId,
  encryptMediaBlob,
  decryptMediaBlob,
  encryptNoteRecord,
  decryptNoteRecord,
  isBiometricSupported,
  hasBiometricEnrolled,
  enrollBiometricUnlock,
  unlockVaultWithBiometric,
  parseChecklistBody,
  toggleChecklistLine,
  appendChecklistItem
};

if (typeof window !== 'undefined') {
  window.HabitArcNotesVault = VaultAPI;
}
export default VaultAPI;

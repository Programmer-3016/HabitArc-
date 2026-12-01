(() => {
  'use strict';

  const TAU = Math.PI * 2;
  const STEP = 1 / 240;
  const MAX_FOLDER_ITEMS = 6;
  const AUTO_LOCK_IDLE_MS = 2 * 60 * 1000; // 2 minutes inactivity auto-seal
  const ENC_TITLE_PREFIX = '🔒HARC1:';
  const ENC_BODY_PREFIX = 'HARC_ENC_V1:';

  const FLAP_REST = [
    { x: -0.18, rise: 0.04, r: -3.2 },
    { x: 0.02, rise: 0.08, r: 0.8 },
    { x: 0.19, rise: 0.03, r: 3.4 },
    { x: -0.09, rise: 0.10, r: -1.8 },
    { x: 0.11, rise: 0.09, r: 2.2 },
    { x: 0.0, rise: 0.11, r: -0.5 }
  ];
  const FLAP_ANGLES = { open: -64, receive: -32, peek: -16, rest: 0 };

  const ICON_SVGS = {
    folder: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/></svg>',
    bolt: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    book: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z"/></svg>',
    heart: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
    lock: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    idea: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.75c.64.54 1 1.33 1 2.17V18h6v-1.08c0-.84.36-1.63 1-2.17A7 7 0 0 0 12 2z"/></svg>',
    target: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
    work: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>'
  };

  const PADLOCK_CLOSED_SVG = '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>';
  const PADLOCK_OPEN_SVG = '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>';

  const BASE_COLLECTIONS = [
    {
      id: 'unsorted',
      title: 'Unsorted',
      short: 'Unsorted',
      tone: 'white',
      hex: '#94a3b8',
      icon: 'folder',
      isBase: true
    },
    {
      id: 'watch',
      title: 'Must Watch',
      short: 'Watch',
      tone: 'mint',
      hex: '#47e393',
      icon: 'bolt',
      isBase: true
    },
    {
      id: 'learning',
      title: 'Learning & Research',
      short: 'Learning',
      tone: 'peach',
      hex: '#fcd34d',
      icon: 'book',
      isBase: true
    },
    {
      id: 'sparks',
      title: 'Habit Sparks',
      short: 'Sparks',
      tone: 'lavender',
      hex: '#a78bfa',
      icon: 'heart',
      isBase: true
    }
  ];

  const TONE_TO_COL = { white: 'unsorted', mint: 'watch', peach: 'learning', lavender: 'sparks' };
  const CHECKLIST_RE = /^(\s*[-*]\s*\[)([ xX])(\]\s*)(.*)$/;
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

  function isEncRaw(note) {
    if (!note || typeof note !== 'object') return false;
    return String(note.title || '').startsWith(ENC_TITLE_PREFIX) ||
      String(note.body || '').startsWith(ENC_BODY_PREFIX);
  }

  function lockedColFromTitle(note) {
    const t = String(note?.title || '');
    return t.startsWith(ENC_TITLE_PREFIX) ? (t.slice(ENC_TITLE_PREFIX.length) || '') : '';
  }

  function isRichHtml(str) {
    return /<(?:div|p|span|b|strong|i|em|u|s|strike|mark|ul|ol|li|h[1-3]|blockquote|hr|br)\b/i.test(String(str || ''));
  }

  function sanitizeRichHtml(rawHtml, { forCardPreview = false } = {}) {
    const src = String(rawHtml || '').replace(/\u200B/g, '');
    if (!src.trim() || typeof DOMParser === 'undefined') return src.trim();
    const doc = new DOMParser().parseFromString(src, 'text/html');
    const ALLOWED_TAGS = new Set([
      'B', 'STRONG', 'I', 'EM', 'U', 'S', 'STRIKE', 'MARK', 'SPAN',
      'P', 'DIV', 'BR', 'UL', 'OL', 'LI', 'H1', 'H2', 'H3', 'BLOCKQUOTE', 'HR'
    ]);

    function cleanNode(node) {
      if (node.nodeType === 3) return document.createTextNode(node.nodeValue || '');
      if (node.nodeType !== 1) return null;
      let tag = node.tagName.toUpperCase();
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'IFRAME' || tag === 'OBJECT') return null;
      if (tag === 'FONT') tag = 'SPAN';
      if (!ALLOWED_TAGS.has(tag)) {
        const frag = document.createDocumentFragment();
        Array.from(node.childNodes).forEach((ch) => {
          const c = cleanNode(ch);
          if (c) frag.appendChild(c);
        });
        return frag;
      }

      if (node.classList?.contains('np-todo-line')) {
        if (forCardPreview) return null;
        const checked = node.getAttribute('data-checked') === 'true';
        const wrap = document.createElement('div');
        wrap.className = 'np-todo-line';
        wrap.setAttribute('data-checked', String(checked));
        const box = document.createElement('span');
        box.className = 'np-todo-box';
        box.setAttribute('contenteditable', 'false');
        box.textContent = checked ? '✓' : '';
        const txt = document.createElement('span');
        txt.className = 'np-todo-text';
        const srcTxt = node.querySelector('.np-todo-text') || node;
        Array.from(srcTxt.childNodes).forEach((ch) => {
          if (ch.nodeType === 1 && ch.classList?.contains('np-todo-box')) return;
          const c = cleanNode(ch);
          if (c) txt.appendChild(c);
        });
        wrap.append(box, txt);
        return wrap;
      }

      const out = document.createElement(tag.toLowerCase());
      const st = node.style;
      if (st) {
        if (st.fontSize && /^\d{1,2}(?:\.\d+)?px$/i.test(st.fontSize)) {
          const px = clamp( parseFloat(st.fontSize), 11, forCardPreview ? 15 : 46 );
          out.style.fontSize = `${px}px`;
        }
        if (st.fontWeight && /^(?:bold|normal|[4-9]00)$/i.test(st.fontWeight)) {
          out.style.fontWeight = st.fontWeight;
        }
        if (st.fontStyle && /^(?:italic|normal)$/i.test(st.fontStyle)) {
          out.style.fontStyle = st.fontStyle;
        }
        const td = st.textDecorationLine || st.textDecoration;
        if (td && /^(?:underline|line-through|underline line-through|line-through underline|none)$/i.test(td.trim())) {
          out.style.textDecoration = td.trim();
        }
        if (st.color && /^(?:#[0-9a-f]{3,6}|rgba?\([^)]+\))$/i.test(st.color.trim())) {
          out.style.color = st.color.trim();
        }
        if (st.backgroundColor && /^(?:#[0-9a-f]{3,6}|rgba?\([^)]+\)|transparent)$/i.test(st.backgroundColor.trim())) {
          out.style.backgroundColor = st.backgroundColor.trim();
        }
        if (st.textAlign && /^(?:left|center|right)$/i.test(st.textAlign.trim())) {
          out.style.textAlign = st.textAlign.trim();
        }
      }

      Array.from(node.childNodes).forEach((ch) => {
        const c = cleanNode(ch);
        if (c) out.appendChild(c);
      });
      return out;
    }

    const holder = document.createElement('div');
    Array.from(doc.body.childNodes).forEach((ch) => {
      const c = cleanNode(ch);
      if (c) holder.appendChild(c);
    });
    return holder.innerHTML.trim();
  }

  function htmlToPlainText(body) {
    const str = String(body || '');
    if (!isRichHtml(str) || typeof DOMParser === 'undefined') return str;
    const doc = new DOMParser().parseFromString(str, 'text/html');
    return (doc.body.textContent || '').replace(/\s+/g, ' ').trim();
  }

  function parseChecklists(body) {
    const raw = String(body || '');
    if (isRichHtml(raw) && typeof DOMParser !== 'undefined') {
      const doc = new DOMParser().parseFromString(raw, 'text/html');
      const items = [];
      doc.body.querySelectorAll('.np-todo-line').forEach((el, idx) => {
        const checked = el.getAttribute('data-checked') === 'true';
        const txtEl = el.querySelector('.np-todo-text');
        const text = (txtEl ? txtEl.textContent : el.textContent || '').replace(/^✓\s*/, '').trim();
        if (text) items.push({ todoIdx: idx, isRich: true, checked, text });
        el.remove();
      });
      const plainPreview = (doc.body.textContent || '').replace(/\s+/g, ' ').trim();
      return {
        total: items.length,
        done: items.filter((i) => i.checked).length,
        items,
        plainPreview,
        richPreviewHtml: sanitizeRichHtml(raw, { forCardPreview: true })
      };
    }

    const lines = raw.split('\n');
    const items = [];
    const plainLines = [];
    lines.forEach((line, lineIndex) => {
      const m = line.match(CHECKLIST_RE);
      if (m) {
        items.push({ lineIndex, isRich: false, checked: m[2].toLowerCase() === 'x', text: m[4] || '' });
      } else if (line.trim()) {
        plainLines.push(line);
      }
    });
    return {
      total: items.length,
      done: items.filter((i) => i.checked).length,
      items,
      plainPreview: plainLines.join(' ').trim(),
      richPreviewHtml: ''
    };
  }

  function toggleChecklistItemUniversal(body, item) {
    if (item?.isRich && typeof DOMParser !== 'undefined') {
      const doc = new DOMParser().parseFromString(String(body || ''), 'text/html');
      const all = doc.body.querySelectorAll('.np-todo-line');
      const target = all[item.todoIdx];
      if (!target) return String(body || '');
      const next = target.getAttribute('data-checked') !== 'true';
      target.setAttribute('data-checked', String(next));
      const box = target.querySelector('.np-todo-box');
      if (box) box.textContent = next ? '✓' : '';
      return sanitizeRichHtml(doc.body.innerHTML);
    }
    return toggleChecklistAt(body, item.lineIndex);
  }

  function bodyToEditorHtml(body, escFn) {
    const raw = String(body || '');
    if (!raw.trim()) return '';
    if (isRichHtml(raw)) return sanitizeRichHtml(raw);
    return raw.split('\n').map((line) => {
      const m = line.match(CHECKLIST_RE);
      if (m) {
        const checked = m[2].toLowerCase() === 'x';
        return `<div class="np-todo-line" data-checked="${checked}"><span class="np-todo-box" contenteditable="false">${checked ? '✓' : ''}</span><span class="np-todo-text">${escFn(m[4] || '') || '<br>'}</span></div>`;
      }
      return line.trim() ? `<div>${escFn(line)}</div>` : '<div><br></div>';
    }).join('');
  }

  function toggleChecklistAt(body, lineIndex) {
    const lines = String(body || '').split('\n');
    if (lineIndex < 0 || lineIndex >= lines.length) return String(body || '');
    const m = lines[lineIndex].match(CHECKLIST_RE);
    if (!m) return String(body || '');
    lines[lineIndex] = `${m[1]}${m[2].toLowerCase() === 'x' ? ' ' : 'x'}${m[3]}${m[4]}`;
    return lines.join('\n');
  }

  function removeChecklistAt(body, lineIndex) {
    const lines = String(body || '').split('\n');
    if (lineIndex < 0 || lineIndex >= lines.length) return String(body || '');
    lines.splice(lineIndex, 1);
    return lines.join('\n');
  }

  function appendChecklistLine(body, text) {
    const cur = String(body || '').replace(/\s+$/, '');
    const row = `- [ ] ${String(text || '').trim()}`;
    return cur ? `${cur}\n${row}` : row;
  }

  function hexToRgb(hex) {
    const clean = String(hex || '#47e393').replace('#', '');
    const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  const mixRgb = (rgb, target, amount) => rgb.map((ch, i) => Math.round(ch + (target[i] - ch) * amount));
  const rgbStr = (rgb) => `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;

  function multiply(a, b) {
    const out = new Array(16);
    for (let col = 0; col < 4; col++) {
      for (let row = 0; row < 4; row++) {
        out[col * 4 + row] =
          a[row] * b[col * 4] +
          a[4 + row] * b[col * 4 + 1] +
          a[8 + row] * b[col * 4 + 2] +
          a[12 + row] * b[col * 4 + 3];
      }
    }
    return out;
  }
  const chain = (...list) => list.reduce(multiply);
  const move = (x, y, z = 0) => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1];
  const stretch = (x, y) => [x, 0, 0, 0, 0, y, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
  function turnX(deg) {
    const r = (deg * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r);
    return [1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1];
  }
  function turnY(deg) {
    const r = (deg * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r);
    return [c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1];
  }
  function turnZ(deg) {
    const r = (deg * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r);
    return [c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
  }
  const toCss = (m) => `matrix3d(${m.map(v => (Math.abs(v) < 1e-6 ? 0 : Number(v.toFixed(5)))).join(',')})`;

  function measureFolder(widthPx) {
    const w = clamp(widthPx || 170, 136, 250);
    const scale = w / 170;
    const tabH = Math.round(16 * scale);
    const h = Math.round(112 * scale);
    const r = Math.round(14 * scale);
    const shoulder = Math.round(tabH * 0.68);
    const tabW = Math.round(w * 0.42);
    const tabX = Math.round(10 * scale + shoulder * 0.35);
    const frontTop = tabH + Math.round(10 * scale);
    const frontH = tabH + h - frontTop;
    const docW = Math.round(w * 0.56);
    const docH = Math.round(docW * 1.16);
    return { w, h, scale, tabH, r, shoulder, tabW, tabX, frontTop, frontH, docW, docH, totalH: tabH + h };
  }

  function backPath(g) {
    const { w, h, tabX, tabW, tabH, shoulder, r } = g;
    const top = tabH;
    const bottom = tabH + h;
    return [
      `M 0 ${top + r}`,
      `Q 0 ${top} ${r} ${top}`,
      `L ${Math.max(r, tabX - shoulder)} ${top}`,
      `C ${tabX - shoulder * 0.3} ${top} ${tabX - shoulder * 0.2} 1.5 ${tabX + shoulder * 0.45} 1.5`,
      `L ${tabX + tabW - shoulder * 0.45} 1.5`,
      `C ${tabX + tabW + shoulder * 0.2} 1.5 ${tabX + tabW + shoulder * 0.3} ${top} ${tabX + tabW + shoulder} ${top}`,
      `L ${w - r} ${top}`,
      `Q ${w} ${top} ${w} ${top + r}`,
      `L ${w} ${bottom - r}`,
      `Q ${w} ${bottom} ${w - r} ${bottom}`,
      `L ${r} ${bottom}`,
      `Q 0 ${bottom} 0 ${bottom - r}`,
      'Z'
    ].join(' ');
  }

  const spring = (value) => ({ value, velocity: 0 });
  function integrate(item, target, omega, zeta, dt) {
    const k = omega * omega;
    const d = 2 * zeta * omega;
    const steps = Math.max(1, Math.ceil(dt / STEP));
    const step = dt / steps;
    for (let i = 0; i < steps; i++) {
      item.velocity += (k * (target - item.value) - d * item.velocity) * step;
      item.value += item.velocity * step;
    }
    return Math.abs(target - item.value) > 0.01 || Math.abs(item.velocity) > 0.01;
  }

  let active = null;
  let vaultModPromise = null;
  function getVaultModule() {
    if (window.HabitArcNotesVault) return Promise.resolve(window.HabitArcNotesVault);
    if (!vaultModPromise) {
      vaultModPromise = import('./notes-vault.js').then((m) => m.default || m);
    }
    return vaultModPromise;
  }

  function mount() {
    const $ = (s) => document.querySelector(s);
    const grid = $('#notes-grid');
    const padWs = $('#notes-pad-workspace');
    const npEditor = $('#np-editor');
    if (!grid || !padWs || !npEditor) return;
    if (active?.grid === grid) return;
    active?.cleanup();

    const lifecycle = new AbortController();
    const sig = lifecycle.signal;
    const reducedMotion = Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches);
    let disposed = false;
    let dbPromise;
    let filter = 'all';
    let folderFilter = null;
    let activeWorkspaceColId = null;
    let returnToWorkspaceColId = null;
    let editing = null;
    let editingColId = null;
    let notePinned = false;
    let savedEditorRange = null;
    let mediaPreviewUrls = [];
    let photo = null;
    let audioBlob = null;
    let recorder = null;
    let stream = null;
    let urls = [];
    let sync = null;
    let rawNotes = [];
    let viewNotes = [];
    let quickTargetIdx = 2;
    let pendingDropCollectionId = null;

    // Pure in-memory session Vault state (wiped on auto-lock / tab hide / unmount)
    let sessionDek = null;
    let transientSetupPin = '';
    let vaultIdleTimer = 0;
    const decryptedCache = new Map();

    const owner = () => window.HabitArc?.getAuthUser?.()?.uid || localStorage.getItem('habitarc_active_uid') || 'local';
    const escape = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    /* ─── Cloud + Local Folder & Vault Metadata Store ─────────────────────── */
    const lsGet = (k, fb) => {
      try {
        const raw = localStorage.getItem(k);
        return raw ? JSON.parse(raw) : fb;
      } catch { return fb; }
    };
    const lsSet = (k, v) => {
      try { localStorage.setItem(k, JSON.stringify(v)); } catch {}
    };

    function customCollectionsKey() { return 'habitarc_note_collections:' + owner(); }
    function baseOverridesKey() { return 'habitarc_note_base_overrides:' + owner(); }
    function noteFolderMapKey() { return 'habitarc_note_colmap:' + owner(); }
    function vaultMetaKey() { return 'habitarc_note_vault:' + owner(); }

    function pushCloudFolderSettings(patch) {
      try {
        window.HabitArc?.updateSettings?.(patch);
      } catch {}
    }

    function readCustomCollections() {
      const localList = lsGet(customCollectionsKey(), []);
      const cloudList = window.HabitArc?.getSettings?.()?.noteCollections;
      if (!Array.isArray(cloudList)) return Array.isArray(localList) ? localList : [];
      if (!Array.isArray(localList) || !localList.length) return cloudList;
      const merged = new Map();
      [...localList, ...cloudList].forEach((c) => {
        if (!c?.id) return;
        const prev = merged.get(c.id);
        if (!prev || String(c.updatedAt || '') >= String(prev.updatedAt || '')) {
          merged.set(c.id, c);
        }
      });
      return [...merged.values()].filter((c) => !c.deleted);
    }

    function writeCustomCollections(list) {
      lsSet(customCollectionsKey(), list);
      pushCloudFolderSettings({ noteCollections: list });
    }

    function readBaseOverrides() {
      const localObj = lsGet(baseOverridesKey(), {});
      const cloudObj = window.HabitArc?.getSettings?.()?.noteFolderOverrides;
      return {
        ...(localObj && typeof localObj === 'object' ? localObj : {}),
        ...(cloudObj && typeof cloudObj === 'object' ? cloudObj : {})
      };
    }

    function writeBaseOverrides(obj) {
      lsSet(baseOverridesKey(), obj);
      pushCloudFolderSettings({ noteFolderOverrides: obj });
    }

    function readNoteFolderMap() {
      const localObj = lsGet(noteFolderMapKey(), {});
      const cloudObj = window.HabitArc?.getSettings?.()?.noteFolderMap;
      return {
        ...(localObj && typeof localObj === 'object' ? localObj : {}),
        ...(cloudObj && typeof cloudObj === 'object' ? cloudObj : {})
      };
    }

    function setNoteFolderMapping(noteId, colId) {
      const map = readNoteFolderMap();
      if (colId) map[noteId] = colId;
      else delete map[noteId];
      lsSet(noteFolderMapKey(), map);
      pushCloudFolderSettings({ noteFolderMap: map });
    }

    function readVaultMeta() {
      const localMeta = lsGet(vaultMetaKey(), null);
      const cloudMeta = window.HabitArc?.getSettings?.()?.noteVault || null;
      if (localMeta && cloudMeta) {
        return String(cloudMeta.updatedAt || '') >= String(localMeta.updatedAt || '') ? cloudMeta : localMeta;
      }
      return cloudMeta || localMeta || null;
    }

    function writeVaultMeta(meta) {
      lsSet(vaultMetaKey(), meta);
      pushCloudFolderSettings({ noteVault: meta });
    }

    function getAllCollections() {
      const overrides = readBaseOverrides();
      const bases = BASE_COLLECTIONS.map((b) => {
        const ov = overrides[b.id] || {};
        const title = ov.title || b.title;
        const iconName = ICON_SVGS[ov.icon] ? ov.icon : b.icon;
        return {
          ...b,
          title,
          short: String(title).split(/\s+/)[0].slice(0, 12),
          tone: ['lavender', 'mint', 'peach', 'white'].includes(ov.tone) ? ov.tone : b.tone,
          hex: ov.hex || b.hex,
          icon: iconName,
          iconSvg: ICON_SVGS[iconName] || ICON_SVGS.folder,
          locked: Boolean(ov.locked)
        };
      });
      const customs = readCustomCollections().map((c) => {
        const iconName = ICON_SVGS[c.icon] ? c.icon : (c.locked ? 'lock' : 'folder');
        return {
          id: c.id,
          title: c.title || 'Folder',
          short: String(c.title || 'Folder').split(/\s+/)[0].slice(0, 12),
          tone: ['lavender', 'mint', 'peach', 'white'].includes(c.tone) ? c.tone : 'mint',
          hex: c.hex || '#47e393',
          icon: iconName,
          iconSvg: ICON_SVGS[iconName] || ICON_SVGS.folder,
          locked: Boolean(c.locked),
          isBase: false
        };
      });
      return [...bases, ...customs];
    }

    function resolveCollectionForNote(note, cols, colMap) {
      const fromLockedTitle = lockedColFromTitle(note);
      if (fromLockedTitle && cols.some((c) => c.id === fromLockedTitle)) return fromLockedTitle;
      const mapped = colMap[note.id] || note.collectionId;
      if (mapped && cols.some((c) => c.id === mapped)) return mapped;
      return TONE_TO_COL[note.color] || 'unsorted';
    }

    function resetVaultIdleTimer() {
      clearTimeout(vaultIdleTimer);
      if (!sessionDek) return;
      vaultIdleTimer = setTimeout(() => {
        sealVaultSession('Vault auto-locked after inactivity');
      }, AUTO_LOCK_IDLE_MS);
    }

    function syncVaultButtons() {
      const anyLocked = getAllCollections().some((c) => c.locked);
      const openPill = $('#vault-lock-now-btn');
      const fwSealPill = $('#fw-lock-session-btn');
      const showSeal = Boolean(sessionDek && anyLocked);
      if (openPill) openPill.hidden = !showSeal;
      if (fwSealPill) fwSealPill.hidden = !showSeal;
    }

    function sealVaultSession(reasonText = '') {
      const wasUnlocked = Boolean(sessionDek);
      sessionDek = null;
      transientSetupPin = '';
      clearTimeout(vaultIdleTimer);
      decryptedCache.clear();
      const cols = getAllCollections();
      if (!padWs.hidden) {
        const padColId = $('#note-collection')?.value;
        const padCol = cols.find((c) => c.id === padColId);
        if (padCol?.locked || editing?._wasEncrypted) {
          closeNotepad(false);
        }
      }
      if (activeWorkspaceColId) {
        const activeCol = cols.find((c) => c.id === activeWorkspaceColId);
        if (activeCol?.locked) {
          closeFolderWorkspace(false);
        }
      }
      if (folderFilter) {
        const fCol = cols.find((c) => c.id === folderFilter);
        if (fCol?.locked) folderFilter = null;
      }
      syncVaultButtons();
      if (wasUnlocked) {
        const hint = $('#notes-collections-hint');
        if (hint && reasonText) hint.textContent = reasonText.toUpperCase();
        void render();
      }
    }

    function recordMutation(noteId, type) {
      const uid = owner();
      if (!uid || uid === 'local') return;
      const key = 'habitarc_notes_pending:' + uid;
      try {
        const ops = JSON.parse(localStorage.getItem(key) || '{}');
        ops[noteId] = { type, updatedAt: new Date().toISOString(), revision: Date.now() + Math.random() };
        localStorage.setItem(key, JSON.stringify(ops));
      } catch (error) {
        console.warn('HabitArc: Notes change cannot be queued locally.', error);
      }
      sync?.retry?.();
    }

    function db() {
      if (!dbPromise) {
        dbPromise = new Promise((resolve, reject) => {
          const req = indexedDB.open('habitarc-notes-studio', 1);
          req.onupgradeneeded = () => req.result.createObjectStore('notes', { keyPath: 'id' });
          req.onsuccess = () => resolve(req.result);
          req.onerror = () => reject(req.error);
        });
      }
      return dbPromise;
    }

    async function query(mode, note) {
      const d = await db();
      return new Promise((resolve, reject) => {
        const tx = d.transaction('notes', mode === 'list' ? 'readonly' : 'readwrite');
        const s = tx.objectStore('notes');
        const r = mode === 'list' ? s.getAll() : mode === 'get' ? s.get(note) : mode === 'delete' ? s.delete(note) : s.put(note);
        r.onsuccess = () => resolve(r.result);
        r.onerror = () => reject(r.error);
      });
    }

    async function savePlainOrEncryptedNote(plainNote, targetCol) {
      const cleanPlain = {
        id: plainNote.id,
        owner: plainNote.owner || owner(),
        title: String(plainNote.title || 'Untitled').slice(0, 100),
        body: String(plainNote.body || ''),
        date: plainNote.date || new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10),
        photo: plainNote.photo || null,
        audio: plainNote.audio || null,
        cloudHasPhoto: Boolean(plainNote.cloudHasPhoto),
        cloudHasAudio: Boolean(plainNote.cloudHasAudio),
        pinned: Boolean(plainNote.pinned),
        color: targetCol.tone || 'mint',
        createdAt: plainNote.createdAt || new Date().toISOString(),
        updatedAt: plainNote.updatedAt || new Date().toISOString()
      };
      setNoteFolderMapping(cleanPlain.id, targetCol.id);

      if (targetCol.locked) {
        const vault = await getVaultModule();
        if (!sessionDek) throw new Error('Unlock folder first.');
        const encrypted = await vault.encryptNoteRecord(cleanPlain, targetCol.id, sessionDek);
        decryptedCache.set(`${encrypted.id}:${encrypted.updatedAt}`, { ...cleanPlain, collectionId: targetCol.id, _wasEncrypted: true });
        await query('save', encrypted);
        recordMutation(encrypted.id, 'upsert');
        return encrypted;
      }

      decryptedCache.delete(`${cleanPlain.id}:${cleanPlain.updatedAt}`);
      await query('save', cleanPlain);
      recordMutation(cleanPlain.id, 'upsert');
      return cleanPlain;
    }

    function stopMedia() {
      if (recorder?.state === 'recording') recorder.stop();
      stream?.getTracks().forEach((t) => t.stop());
      stream = null;
    }

    /* ══════════ TACTILE 4–6 DIGIT MASTER PIN + BIOMETRIC VAULT DIALOG ══════════ */
    const vaultDialog = $('#vault-pin-dialog');
    let vaultState = {
      mode: 'unlock', // 'unlock' | 'setup-step1' | 'setup-step2' | 'verify' | 'change-cur' | 'change-new'
      digits: '',
      firstPin: '',
      currentVerifiedPin: '',
      onSuccess: null
    };

    function renderVaultDots() {
      const dotsHost = $('#vault-pin-dots');
      if (!dotsHost) return;
      const meta = readVaultMeta();
      const targetLen = (vaultState.mode === 'unlock' || vaultState.mode === 'verify' || vaultState.mode === 'change-cur')
        ? (meta?.pinLen || 4)
        : Math.max(4, vaultState.digits.length);
      const total = clamp(targetLen, 4, 6);
      let html = '';
      for (let i = 0; i < total; i++) {
        html += `<span class="notes-pin-dot${i < vaultState.digits.length ? ' is-filled' : ''}"></span>`;
      }
      dotsHost.innerHTML = html;
    }

    async function refreshBiometricUnlockButton() {
      const bioBtn = $('#vault-bio-unlock-btn');
      if (!bioBtn) return;
      if (vaultState.mode !== 'unlock' && vaultState.mode !== 'verify') {
        bioBtn.hidden = true;
        return;
      }
      try {
        const vault = await getVaultModule();
        const enrolled = await vault.hasBiometricEnrolled(owner());
        bioBtn.hidden = !enrolled;
      } catch {
        bioBtn.hidden = true;
      }
    }

    function openVaultPrompt({ mode = 'unlock', title = 'Unlock Folder', subtitle = '', onSuccess = null } = {}) {
      if (!vaultDialog) return;
      vaultState = { mode, digits: '', firstPin: '', currentVerifiedPin: '', onSuccess };
      $('#vault-pad-section').hidden = false;
      $('#vault-recovery-reveal').hidden = true;
      $('#vault-recover-form').hidden = true;
      $('#vault-error-msg').textContent = '';
      $('#vault-title').textContent = title;
      $('#vault-subtitle').textContent = subtitle || (
        mode === 'setup-step1'
          ? 'Create a 4–6 digit Master PIN to encrypt your locked folders.'
          : 'Enter your Master PIN to decrypt and open.'
      );
      const forgotBtn = $('#vault-forgot-btn');
      if (forgotBtn) forgotBtn.hidden = !(mode === 'unlock' || mode === 'verify');
      const submitBtn = $('#vault-submit-pin-btn');
      if (submitBtn) {
        submitBtn.textContent = mode === 'setup-step1' ? 'Next →' : 'Unlock →';
      }
      renderVaultDots();
      void refreshBiometricUnlockButton();
      if (!vaultDialog.open) vaultDialog.showModal();
    }

    async function handleVaultPinSubmit() {
      const errEl = $('#vault-error-msg');
      const pin = vaultState.digits;
      if (!/^\d{4,6}$/.test(pin)) {
        if (errEl) errEl.textContent = 'Enter 4 to 6 digits.';
        return;
      }
      const vault = await getVaultModule();
      const meta = readVaultMeta();

      if (vaultState.mode === 'setup-step1') {
        vaultState.firstPin = pin;
        vaultState.digits = '';
        vaultState.mode = 'setup-step2';
        $('#vault-title').textContent = 'Confirm Master PIN';
        $('#vault-subtitle').textContent = `Re-enter your ${pin.length}-digit Master PIN to confirm.`;
        $('#vault-submit-pin-btn').textContent = 'Create Vault →';
        if (errEl) errEl.textContent = '';
        renderVaultDots();
        return;
      }

      if (vaultState.mode === 'setup-step2') {
        if (pin !== vaultState.firstPin) {
          vaultState.digits = '';
          if (errEl) errEl.textContent = 'PINs did not match. Try again.';
          renderVaultDots();
          return;
        }
        try {
          const created = await vault.createVault(pin);
          writeVaultMeta(created.meta);
          sessionDek = created.dekKey;
          transientSetupPin = pin;
          resetVaultIdleTimer();
          syncVaultButtons();

          // Reveal One-Time Recovery Key card
          $('#vault-pad-section').hidden = true;
          $('#vault-recovery-reveal').hidden = false;
          $('#vault-title').textContent = 'Save Recovery Key';
          $('#vault-subtitle').textContent = 'Keep this code somewhere safe before locking your folder.';
          $('#vault-recovery-code').textContent = created.recoveryKey;
          $('#vault-rec-copied').textContent = '';
          const setupBioBtn = $('#vault-setup-bio-btn');
          if (setupBioBtn) {
            const sup = await vault.isBiometricSupported();
            setupBioBtn.hidden = !sup;
            setupBioBtn.disabled = false;
            setupBioBtn.textContent = 'Enable Fingerprint / Face';
          }
        } catch (err) {
          if (errEl) errEl.textContent = err.message || 'Could not create vault.';
        }
        return;
      }

      if (vaultState.mode === 'change-cur') {
        try {
          await vault.unlockVaultWithPin(meta, pin);
          vaultState.currentVerifiedPin = pin;
          vaultState.digits = '';
          vaultState.mode = 'change-new';
          $('#vault-title').textContent = 'New Master PIN';
          $('#vault-subtitle').textContent = 'Choose a new 4–6 digit Master PIN.';
          $('#vault-submit-pin-btn').textContent = 'Save PIN →';
          if (errEl) errEl.textContent = '';
          renderVaultDots();
        } catch {
          vaultState.digits = '';
          if (errEl) errEl.textContent = 'Incorrect current PIN.';
          renderVaultDots();
        }
        return;
      }

      if (vaultState.mode === 'change-new') {
        try {
          const updated = await vault.changeVaultPin(meta, vaultState.currentVerifiedPin, pin);
          writeVaultMeta(updated.meta);
          sessionDek = updated.dekKey;
          transientSetupPin = pin;
          resetVaultIdleTimer();
          syncVaultButtons();
          const cb = vaultState.onSuccess;
          vaultDialog.close();
          await cb?.();
        } catch (err) {
          if (errEl) errEl.textContent = err.message || 'Could not update PIN.';
        }
        return;
      }

      // 'unlock' or 'verify'
      try {
        const dek = await vault.unlockVaultWithPin(meta, pin);
        sessionDek = dek;
        transientSetupPin = pin;
        resetVaultIdleTimer();
        syncVaultButtons();
        const cb = vaultState.onSuccess;
        vaultDialog.close();
        await render();
        await cb?.();
      } catch {
        vaultState.digits = '';
        if (errEl) errEl.textContent = 'Incorrect Master PIN.';
        renderVaultDots();
      }
    }

    function pushPinDigit(d) {
      if (vaultState.digits.length >= 6) return;
      vaultState.digits += String(d);
      $('#vault-error-msg').textContent = '';
      renderVaultDots();
      const meta = readVaultMeta();
      const expectedLen = (vaultState.mode === 'unlock' || vaultState.mode === 'verify' || vaultState.mode === 'change-cur')
        ? (meta?.pinLen || 0)
        : (vaultState.mode === 'setup-step2' ? vaultState.firstPin.length : 0);
      if (expectedLen >= 4 && vaultState.digits.length === expectedLen) {
        void handleVaultPinSubmit();
      }
    }

    document.querySelectorAll('#vault-pin-dialog .pin-key[data-digit]').forEach((btn) => {
      btn.addEventListener('click', () => pushPinDigit(btn.dataset.digit), { signal: sig });
    });
    $('#pin-clear-btn')?.addEventListener('click', () => {
      vaultState.digits = '';
      renderVaultDots();
    }, { signal: sig });
    $('#pin-back-btn')?.addEventListener('click', () => {
      vaultState.digits = vaultState.digits.slice(0, -1);
      renderVaultDots();
    }, { signal: sig });
    $('#vault-submit-pin-btn')?.addEventListener('click', () => void handleVaultPinSubmit(), { signal: sig });
    $('#close-vault-dialog')?.addEventListener('click', () => {
      transientSetupPin = '';
      vaultDialog?.close();
    }, { signal: sig });

    // Physical keyboard support inside PIN dialog
    vaultDialog?.addEventListener('keydown', (e) => {
      if ($('#vault-pad-section')?.hidden) return;
      if (/^[0-9]$/.test(e.key)) {
        e.preventDefault();
        pushPinDigit(e.key);
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        vaultState.digits = vaultState.digits.slice(0, -1);
        renderVaultDots();
      } else if (e.key === 'Enter' && document.activeElement?.tagName !== 'BUTTON') {
        e.preventDefault();
        void handleVaultPinSubmit();
      }
    }, { signal: sig });

    $('#vault-bio-unlock-btn')?.addEventListener('click', async () => {
      try {
        const vault = await getVaultModule();
        const dek = await vault.unlockVaultWithBiometric(owner());
        sessionDek = dek;
        resetVaultIdleTimer();
        syncVaultButtons();
        const cb = vaultState.onSuccess;
        vaultDialog.close();
        await render();
        await cb?.();
      } catch (err) {
        $('#vault-error-msg').textContent = err.message || 'Biometric unlock failed; use PIN.';
      }
    }, { signal: sig });

    $('#vault-copy-rec-btn')?.addEventListener('click', async () => {
      const code = $('#vault-recovery-code')?.textContent || '';
      try {
        await navigator.clipboard.writeText(code);
        $('#vault-rec-copied').textContent = 'COPIED TO CLIPBOARD ✓';
      } catch {
        $('#vault-rec-copied').textContent = 'SELECT & COPY CODE ABOVE';
      }
    }, { signal: sig });

    $('#vault-dl-rec-btn')?.addEventListener('click', () => {
      const code = $('#vault-recovery-code')?.textContent || '';
      const blob = new Blob([
        `HabitArc Encrypted Notes Vault — Recovery Key\n\nRecovery Key: ${code}\nCreated: ${new Date().toISOString()}\n\nKeep this file private. Use it if you ever forget your Master PIN.\n`
      ], { type: 'text/plain' });
      const u = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = u;
      a.download = 'habitarc-vault-recovery-key.txt';
      a.click();
      setTimeout(() => URL.revokeObjectURL(u), 2000);
      $('#vault-rec-copied').textContent = 'RECOVERY FILE SAVED ✓';
    }, { signal: sig });

    $('#vault-setup-bio-btn')?.addEventListener('click', async () => {
      const btn = $('#vault-setup-bio-btn');
      const meta = readVaultMeta();
      if (!meta || !transientSetupPin) return;
      try {
        const vault = await getVaultModule();
        await vault.enrollBiometricUnlock(owner(), meta, transientSetupPin);
        if (btn) {
          btn.textContent = 'Fingerprint / Face Enabled ✓';
          btn.disabled = true;
        }
      } catch (err) {
        $('#vault-rec-copied').textContent = err.message || 'Biometric setup cancelled';
      }
    }, { signal: sig });

    $('#vault-finish-setup-btn')?.addEventListener('click', async () => {
      const cb = vaultState.onSuccess;
      transientSetupPin = '';
      vaultDialog.close();
      await render();
      await cb?.();
    }, { signal: sig });

    $('#vault-forgot-btn')?.addEventListener('click', () => {
      $('#vault-pad-section').hidden = true;
      $('#vault-recover-form').hidden = false;
      $('#vault-title').textContent = 'Reset Master PIN';
      $('#vault-subtitle').textContent = 'Enter your saved HARC Recovery Key and choose a new Master PIN.';
      $('#vault-rec-err').textContent = '';
      $('#vault-rec-input')?.focus();
    }, { signal: sig });

    $('#vault-rec-cancel-btn')?.addEventListener('click', () => {
      $('#vault-recover-form').hidden = true;
      $('#vault-pad-section').hidden = false;
      $('#vault-title').textContent = 'Unlock Folder';
      $('#vault-subtitle').textContent = 'Enter your Master PIN to decrypt this folder.';
    }, { signal: sig });

    $('#vault-recover-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const recKey = ($('#vault-rec-input')?.value || '').trim();
      const newPin = ($('#vault-rec-newpin')?.value || '').trim();
      const errEl = $('#vault-rec-err');
      try {
        const vault = await getVaultModule();
        const meta = readVaultMeta();
        const res = await vault.resetPinWithRecoveryKey(meta, recKey, newPin);
        writeVaultMeta(res.meta);
        sessionDek = res.dekKey;
        resetVaultIdleTimer();
        syncVaultButtons();
        const cb = vaultState.onSuccess;
        vaultDialog.close();
        await render();
        await cb?.();
      } catch (err) {
        if (errEl) errEl.textContent = err.message || 'Recovery Key did not match.';
      }
    }, { signal: sig });

    async function ensureVaultReadyAndUnlocked(onReady) {
      const meta = readVaultMeta();
      if (!meta?.pinWrappedDek) {
        openVaultPrompt({
          mode: 'setup-step1',
          title: 'Set Master PIN',
          subtitle: 'Create one 4–6 digit Master PIN for all your locked folders.',
          onSuccess: onReady
        });
        return;
      }
      if (sessionDek) {
        resetVaultIdleTimer();
        await onReady?.();
        return;
      }
      openVaultPrompt({
        mode: 'unlock',
        title: 'Unlock Folder',
        subtitle: 'Enter your Master PIN to decrypt and open.',
        onSuccess: onReady
      });
    }

    async function applyFolderLockState(colId, wantLocked) {
      const cols = getAllCollections();
      const col = cols.find((c) => c.id === colId);
      if (!col || Boolean(col.locked) === Boolean(wantLocked)) return;

      await ensureVaultReadyAndUnlocked(async () => {
        const vault = await getVaultModule();
        const freshCols = getAllCollections();
        const colMap = readNoteFolderMap();
        const allRaw = (await query('list')).filter((n) => n.owner === owner());
        const inFolder = allRaw.filter((n) => resolveCollectionForNote(n, freshCols, colMap) === colId);

        if (wantLocked) {
          for (const item of inFolder) {
            const plain = isEncRaw(item)
              ? (await vault.decryptNoteRecord(item, sessionDek)) || item
              : item;
            const encRec = await vault.encryptNoteRecord(plain, colId, sessionDek);
            await query('save', encRec);
            recordMutation(encRec.id, 'upsert');
          }
        } else {
          for (const item of inFolder) {
            if (isEncRaw(item)) {
              const decRec = await vault.decryptNoteRecord(item, sessionDek);
              if (decRec) {
                const { _wasEncrypted, collectionId, ...clean } = decRec;
                clean.cloudHasPhoto = false;
                clean.cloudHasAudio = false;
                await query('save', clean);
                recordMutation(clean.id, 'upsert');
              }
            }
          }
        }

        if (col.isBase) {
          const ov = readBaseOverrides();
          ov[colId] = { ...(ov[colId] || {}), locked: Boolean(wantLocked), updatedAt: new Date().toISOString() };
          writeBaseOverrides(ov);
        } else {
          const list = readCustomCollections().map((c) => (
            c.id === colId ? { ...c, locked: Boolean(wantLocked), updatedAt: new Date().toISOString() } : c
          ));
          writeCustomCollections(list);
        }

        syncVaultButtons();
        await render();
      });
    }

    /* ══════════ FULL PHONE-STYLE FOLDER WORKSPACE ══════════ */
    const homeView = $('#notes-home-view');
    const wsView = $('#notes-folder-workspace');

    function openFolderWorkspace(colId) {
      const cols = getAllCollections();
      const col = cols.find((c) => c.id === colId);
      if (!col) return;
      if (col.locked && !sessionDek) {
        void ensureVaultReadyAndUnlocked(() => openFolderWorkspace(colId));
        return;
      }
      activeWorkspaceColId = colId;
      folderFilter = colId;
      if (homeView) homeView.hidden = true;
      if (wsView) wsView.hidden = false;
      const fwSearch = $('#fw-search-input');
      if (fwSearch) fwSearch.value = '';
      renderFolderWorkspace();
      window.scrollTo?.({ top: 0, behavior: 'smooth' });
    }

    function closeFolderWorkspace(doRender = true) {
      activeWorkspaceColId = null;
      folderFilter = null;
      if (wsView) wsView.hidden = true;
      if (homeView) homeView.hidden = false;
      if (doRender) {
        renderFolders(viewNotes);
        renderNotesListOnly();
      }
    }

    $('#fw-back-btn')?.addEventListener('click', () => closeFolderWorkspace(true), { signal: sig });
    $('#vault-lock-now-btn')?.addEventListener('click', () => sealVaultSession('Vault sealed'), { signal: sig });
    $('#fw-lock-session-btn')?.addEventListener('click', () => sealVaultSession('Vault sealed'), { signal: sig });

    $('#fw-toggle-lock-btn')?.addEventListener('click', () => {
      if (!activeWorkspaceColId) return;
      const col = getAllCollections().find((c) => c.id === activeWorkspaceColId);
      if (!col) return;
      void applyFolderLockState(col.id, !col.locked);
    }, { signal: sig });

    $('#fw-edit-folder-btn')?.addEventListener('click', () => {
      if (!activeWorkspaceColId) return;
      openCollectionEditor(activeWorkspaceColId);
    }, { signal: sig });

    $('#fw-new-note-btn')?.addEventListener('click', () => {
      if (activeWorkspaceColId) open(null, activeWorkspaceColId);
    }, { signal: sig });

    $('#fw-new-checklist-btn')?.addEventListener('click', () => {
      if (activeWorkspaceColId) open(null, activeWorkspaceColId, '', '- [ ] ');
    }, { signal: sig });

    $('#fw-search-input')?.addEventListener('input', () => renderFolderWorkspace(), { signal: sig });

    $('#fw-quick-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!activeWorkspaceColId) return;
      const inp = $('#fw-quick-input');
      const raw = (inp?.value || '').trim();
      const col = getAllCollections().find((c) => c.id === activeWorkspaceColId);
      if (!col) return;
      if (!raw) {
        open(null, col.id);
        return;
      }
      const now = new Date().toISOString();
      const todayIso = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
      const isUrl = /^https?:\/\//i.test(raw);
      const plain = {
        id: crypto.randomUUID(),
        owner: owner(),
        title: isUrl ? raw.replace(/^https?:\/\/(www\.)?/i, '').slice(0, 64) : raw.slice(0, 100),
        body: isUrl ? raw : '',
        date: todayIso,
        pinned: false,
        color: col.tone,
        createdAt: now,
        updatedAt: now
      };
      if (inp) inp.value = '';
      await savePlainOrEncryptedNote(plain, col);
      await render();
    }, { signal: sig });

    /* ══════════ 240Hz MATRIX3D 3D SPRING FOLDER ENGINE ══════════ */
    const foldersGrid = $('#notes-folders-grid');
    const folderInstances = [];
    let folderRaf = 0;
    let lastRafNow = 0;

    function wakeFolders() {
      if (disposed || !foldersGrid) return;
      if (!folderRaf) folderRaf = requestAnimationFrame(stepFoldersFrame);
    }

    function stepFoldersFrame(now) {
      folderRaf = 0;
      if (disposed) return;
      const dt = lastRafNow ? Math.min(0.05, Math.max(0.001, (now - lastRafNow) / 1000)) : (1 / 60);
      lastRafNow = now;
      let anyBusy = false;
      for (let i = 0; i < folderInstances.length; i++) {
        if (folderInstances[i].step(dt)) anyBusy = true;
      }
      if (anyBusy) {
        folderRaf = requestAnimationFrame(stepFoldersFrame);
      } else {
        lastRafNow = 0;
      }
    }

    function createFolderWidget(slotEl, colDef, colNotes, totalRawCount, colIdx, totalCols) {
      const widthPx = Math.max(142, Math.min(230, slotEl.clientWidth || 168));
      const g = measureFolder(widthPx);
      const rgb = hexToRgb(colDef.hex);
      const tabTop = rgbStr(mixRgb(rgb, [255, 255, 255], 0.08));
      const pocketBot = rgbStr(mixRgb(rgb, [0, 0, 0], 0.16));
      const pathStr = backPath(g);
      const isSealed = Boolean(colDef.locked && !sessionDek);

      const displayItems = isSealed ? [] : colNotes.slice(0, MAX_FOLDER_ITEMS).map((n) => {
        const chk = parseChecklists(n.body);
        const plainTxt = chk.plainPreview || htmlToPlainText(n.body);
        const bodyPreview = chk.total > 0
          ? `${chk.done}/${chk.total} tasks · ${chk.items[0]?.text || ''}`
          : (plainTxt || (n.photo ? 'Attached photo' : n.audio ? 'Voice memo' : 'Tap to view'));
        return {
          id: n.id,
          title: n.title,
          body: bodyPreview,
          tag: n.pinned ? 'PINNED' : chk.total > 0 ? 'LIST' : n.audio ? 'VOICE' : n.photo ? 'PHOTO' : 'NOTE',
          realNote: n
        };
      });

      const host = document.createElement('div');
      host.className = 'neo-folder-root';
      host.dataset.colId = colDef.id;
      host.dataset.locked = String(Boolean(colDef.locked));
      host.style.cssText = `position:relative;width:${g.w}px;height:${g.totalH}px;user-select:none;-webkit-tap-highlight-color:transparent;z-index:5;`;

      const stage = document.createElement('div');
      stage.setAttribute('role', 'button');
      stage.setAttribute('tabindex', '0');
      stage.setAttribute('aria-expanded', 'false');
      stage.setAttribute('aria-label', `${colDef.title} folder (${totalRawCount} notes${colDef.locked ? ', encrypted' : ''})`);
      stage.style.cssText = `position:absolute;inset:0;perspective:${Math.round(Math.max(g.w, g.h) * 5.2)}px;perspective-origin:${g.w / 2}px ${g.tabH + g.h / 2}px;cursor:pointer;outline:none;`;

      const shadowEl = document.createElement('div');
      shadowEl.style.cssText = `position:absolute;left:3.5px;top:${g.tabH + 3.5}px;width:${g.w}px;height:${g.h}px;border-radius:${g.r}px;background:var(--rpg-shadow-ink,#121215);pointer-events:none;z-index:1;transform-origin:top left;`;

      const backEl = document.createElement('div');
      backEl.style.cssText = `position:absolute;left:0;top:0;width:${g.w}px;height:${g.totalH}px;transform-origin:top left;will-change:transform;z-index:4;pointer-events:none;`;
      const gradId = `nfgrad-${colDef.id}-${Math.random().toString(36).slice(2, 6)}`;
      const pocketLabel = isSealed
        ? 'ENCRYPTED VAULT'
        : (totalRawCount === 0 ? 'EMPTY FOLDER · TAP TO OPEN' : '');
      const pocketHintSvg = pocketLabel
        ? `<text x="${(g.w / 2).toFixed(1)}" y="${(g.tabH + g.h * 0.42).toFixed(1)}" text-anchor="middle" fill="rgba(18,18,21,0.45)" font-family="JetBrains Mono, monospace" font-size="8" font-weight="800" letter-spacing="0.06em">${pocketLabel}</text>`
        : '';
      backEl.innerHTML = `<svg width="${g.w}" height="${g.totalH}" viewBox="0 0 ${g.w} ${g.totalH}" style="overflow:visible;display:block;"><defs><linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${tabTop}"/><stop offset="34%" stop-color="${colDef.hex}"/><stop offset="100%" stop-color="${pocketBot}"/></linearGradient></defs><path d="${pathStr}" fill="url(#${gradId})" stroke="#121215" stroke-width="2.1" stroke-linejoin="round"/>${pocketHintSvg}</svg>`;

      const itemsHost = document.createElement('div');
      itemsHost.style.cssText = 'position:absolute;inset:0;z-index:12;pointer-events:none;';

      const frontEl = document.createElement('div');
      frontEl.style.cssText = `position:absolute;left:0;top:0;width:${g.w}px;height:${g.frontH}px;transform-origin:top left;will-change:transform;z-index:40;border-radius:${g.r}px;background:var(--paper,#ffffff);border:2.1px solid #121215;padding:10px 11px;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;box-shadow:inset 0 1px 0 rgba(255,255,255,0.5);`;
      const countLabel = `${totalRawCount} ${totalRawCount === 1 ? 'note' : 'notes'}`;
      const lockBadgeHtml = colDef.locked
        ? (isSealed
          ? `<span style="padding:2px 6px;border-radius:6px;background:#121215;color:#fde047;display:inline-flex;align-items:center;gap:3px;font-family:var(--mono);font-size:8px;font-weight:800;">${PADLOCK_CLOSED_SVG}LOCKED</span>`
          : `<span style="padding:2px 6px;border-radius:6px;background:#dcfce7;color:#14532d;border:1.2px solid #121215;display:inline-flex;align-items:center;gap:3px;font-family:var(--mono);font-size:8px;font-weight:800;">${PADLOCK_OPEN_SVG}OPEN</span>`)
        : '';

      frontEl.innerHTML = `
        <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:5px;position:relative;z-index:2;">
          <span style="width:34px;height:34px;border-radius:9px;background:${colDef.hex};border:1.9px solid #121215;box-shadow:2px 2px 0 #121215;display:grid;place-items:center;color:#121215;flex-shrink:0;">${colDef.iconSvg}</span>
          <div style="display:flex;flex-direction:column;align-items:flex-end;gap:3px;">
            <span class="nf-cnt" style="font-family:var(--head);font-size:11px;font-weight:700;color:var(--muted);white-space:nowrap;">${escape(countLabel)}</span>
            ${lockBadgeHtml}
          </div>
        </div>
        <div style="display:flex;align-items:flex-end;justify-content:space-between;gap:5px;position:relative;z-index:2;">
          <span style="font-family:var(--head);font-size:13.5px;font-weight:800;letter-spacing:-0.025em;line-height:1.15;color:var(--ink);">${escape(colDef.title)}</span>
          <span class="nf-open-chip" style="padding:2.5px 6.5px;border-radius:6px;background:#121215;color:#47e393;font-family:var(--mono);font-size:8px;font-weight:800;white-space:nowrap;opacity:0;transition:opacity 0.16s ease;">OPEN →</span>
        </div>
        <span class="nf-sheen" style="position:absolute;inset:0;pointer-events:none;z-index:1;"></span>
      `;
      const sheenEl = frontEl.querySelector('.nf-sheen');
      const openChipEl = frontEl.querySelector('.nf-open-chip');

      const itemNodes = [];
      const itemStates = [];
      const dropJustHappened = pendingDropCollectionId === colDef.id;
      if (dropJustHappened) pendingDropCollectionId = null;

      displayItems.forEach((entry, idx) => {
        const card = document.createElement('div');
        card.className = 'neo-folder-doc';
        card.dataset.docIdx = String(idx);
        card.style.cssText = `position:absolute;left:0;top:0;width:${g.docW}px;height:${g.docH}px;transform-origin:top left;will-change:transform;border-radius:8px;background:#ffffff;border:1.6px solid #121215;box-shadow:0 2px 6px rgba(18,18,21,0.14);padding:7px 8px;display:flex;flex-direction:column;gap:4px;overflow:hidden;pointer-events:none;touch-action:none;`;
        card.innerHTML = `
          <div style="display:flex;align-items:center;justify-content:space-between;gap:3px;">
            <span style="width:15px;height:4px;border-radius:99px;background:${colDef.hex};border:1px solid #121215;"></span>
            <span style="font-family:var(--mono);font-size:6.8px;font-weight:800;color:#71717a;">${escape(entry.tag)}</span>
          </div>
          <div style="font-family:var(--head);font-size:9.4px;font-weight:800;line-height:1.18;color:#121215;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${escape(entry.title)}</div>
          <div style="font-size:7.6px;line-height:1.25;color:#52525b;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${escape(entry.body)}</div>
          <div style="margin-top:auto;display:flex;flex-direction:column;gap:2.5px;opacity:0.42;">
            <span style="height:2.5px;width:88%;border-radius:99px;background:#cbd5e1;"></span>
            <span style="height:2.5px;width:62%;border-radius:99px;background:#cbd5e1;"></span>
          </div>
        `;
        itemsHost.appendChild(card);
        itemNodes.push(card);

        const isDroppedTop = dropJustHappened && idx === 0 && !reducedMotion;
        itemStates.push({
          x: spring(g.w / 2),
          y: spring(isDroppedTop ? -g.docH * 0.18 : g.frontTop + g.docH * 0.42),
          z: spring(isDroppedTop ? 16 : 0),
          r: spring(isDroppedTop ? -5 : (FLAP_REST[idx % 6]?.r || 0)),
          s: spring(isDroppedTop ? 0.96 : 0.90),
          hover: spring(isDroppedTop ? 0.8 : 0),
          mx: spring(0),
          my: spring(0),
          insertUntil: isDroppedTop ? 0.36 : 0,
          localX: 0,
          localY: 0
        });
      });

      stage.append(shadowEl, backEl, itemsHost, frontEl);
      host.appendChild(stage);
      slotEl.replaceChildren(host);

      const inst = {
        colDef,
        host,
        stage,
        g,
        displayItems,
        itemNodes,
        itemStates,
        isOpen: !isSealed && folderFilter === colDef.id && !activeWorkspaceColId,
        hovered: false,
        pressed: false,
        receiving: false,
        receiveUntil: dropJustHappened && !reducedMotion ? 0.52 : 0,
        simTime: 0,
        phase: 'rest',
        previous: 'rest',
        changedAt: 0,
        pointerX: 0,
        pointerY: 0,
        hoveredItem: -1,
        front: spring(dropJustHappened && !reducedMotion ? -32 : 0),
        rx: spring(0),
        ry: spring(0),
        lift: spring(0),
        squash: spring(1),
        drag: null,
        suppressClick: false,

        syncInteractivity() {
          itemNodes.forEach((n) => {
            n.style.pointerEvents = this.isOpen ? 'auto' : 'none';
            n.style.cursor = this.isOpen ? 'grab' : 'pointer';
          });
          host.style.zIndex = this.isOpen ? '65' : (this.receiving ? '45' : (this.hovered ? '25' : '5'));
          stage.setAttribute('aria-expanded', String(this.isOpen));
          if (openChipEl) openChipEl.style.opacity = this.isOpen ? '1' : '0';
        },

        setOpen(val) {
          const next = Boolean(val);
          if (next === this.isOpen) return;
          if (next) {
            folderInstances.forEach((other) => {
              if (other !== this && other.isOpen) {
                other.isOpen = false;
                other.syncInteractivity();
              }
            });
            folderFilter = colDef.id;
          } else if (folderFilter === colDef.id) {
            folderFilter = null;
          }
          this.isOpen = next;
          this.syncInteractivity();
          const hint = $('#notes-collections-hint');
          if (hint) {
            hint.textContent = next
              ? `${colDef.title.toUpperCase()} · TAP AGAIN TO OPEN FOLDER`
              : '1ST TAP PEEK · 2ND TAP OPEN';
          }
          renderNotesListOnly();
          wakeFolders();
        },

        placeFlap(rank, count, phase) {
          const rest = FLAP_REST[rank % 6] || FLAP_REST[0];
          const floor = g.frontTop + g.docH * 0.42;
          const mid = (count - 1) / 2;
          if (phase === 'open') {
            const shown = Math.max(1, count);
            const norm = shown <= 1 ? 0 : (rank - mid) / Math.max(1, mid);
            const maxAngle = shown <= 1 ? 0 : Math.min(48, 22 + (shown - 2) * 10);
            const angleDeg = norm * maxAngle;
            const rad = (angleDeg * Math.PI) / 180;
            const fit = shown >= 4 ? 0.78 : (shown === 3 ? 0.82 : 0.85);
            const isMobile2Col = window.innerWidth < 768 || totalCols <= 2;
            const colBias = (isMobile2Col && shown >= 3)
              ? ((colIdx % 2 === 0) ? 10 * g.scale : -10 * g.scale)
              : 0;
            const rx = g.w * (shown >= 4 ? 0.44 : 0.38);
            const ry = g.h * 0.46;
            const pivotX = g.w / 2 + colBias;
            const pivotY = g.tabH + g.h * 0.82;
            return {
              x: pivotX + Math.sin(rad) * rx,
              y: pivotY - Math.cos(rad) * ry,
              z: 10 + rank * 2.2,
              r: angleDeg * 0.74,
              s: fit
            };
          }
          const part = phase === 'receive' ? 1.45 : phase === 'peek' ? 1.25 : 1;
          const x = g.w / 2 + rest.x * g.w * part;
          if (phase === 'rest') return { x, y: floor - rest.rise * g.h * 0.75, z: 0, r: rest.r, s: 0.90 };
          const ptrPx = this.hovered ? ((this.pointerX + 1) / 2) * g.w : null;
          const near = phase === 'peek' && ptrPx != null ? Math.max(0, 1 - Math.abs(ptrPx - x) / (g.w * 0.38)) : 0;
          const rise = rest.rise * 0.75 + (phase === 'receive' ? 0.05 : 0.12);
          return { x, y: floor - rise * g.h - near * near * g.h * 0.08, z: 6, r: rest.r * 1.4, s: 0.93 };
        },

        step(dt) {
          this.simTime += dt;
          const zeta = reducedMotion ? 1 : 0.68;
          const frontOmega = TAU * 2.1;
          const itemOmega = TAU * 2.2;
          const soft = TAU * 1.65;

          let phase = 'rest';
          if (this.isOpen) phase = 'open';
          else if (!isSealed && (this.receiving || this.simTime < this.receiveUntil)) phase = 'receive';
          else if (!isSealed && this.hovered) phase = 'peek';

          if (phase !== this.phase) {
            this.previous = this.phase;
            this.phase = phase;
            this.changedAt = this.simTime;
          }
          const elapsed = this.simTime - this.changedAt;
          const count = itemStates.length;
          let busy = this.simTime < this.receiveUntil;

          const closing = this.previous === 'open' && phase !== 'open';
          const frontDelay = (closing && !reducedMotion) ? (0.06 + 0.03 * count) : 0;
          const frontPhase = elapsed < frontDelay ? this.previous : phase;
          if (elapsed < frontDelay) busy = true;

          busy = integrate(this.front, FLAP_ANGLES[frontPhase], frontOmega, zeta, dt) || busy;
          if (this.front.value > 0) {
            this.front.value = -this.front.value;
            this.front.velocity *= -0.35;
          }
          busy = integrate(this.rx, (this.hovered && !reducedMotion) ? -this.pointerY * 4 : 0, soft, 1, dt) || busy;
          busy = integrate(this.ry, (this.hovered && !reducedMotion) ? this.pointerX * 5 : 0, soft, 1, dt) || busy;
          busy = integrate(this.lift, (this.hovered && phase !== 'open') ? 1 : 0, soft, 1, dt) || busy;
          busy = integrate(this.squash, this.pressed ? 0.972 : 1, TAU * 3.2, 0.65, dt) || busy;

          const opening = phase === 'open' && this.previous !== 'open';
          const hIdx = this.hoveredItem;
          const leadSlot = (hIdx >= 0 && phase === 'open') ? this.placeFlap(hIdx, count, 'open') : null;

          itemStates.forEach((st, idx) => {
            let target;
            let omega = itemOmega;
            let damp = zeta;
            let liftVal = 0;
            let magnet = false;

            if (this.drag?.active && this.drag.idx === idx) {
              target = {
                x: this.drag.deskX + this.drag.grabX,
                y: this.drag.deskY + this.drag.grabY,
                z: 40,
                r: clamp(this.drag.vx * 0.012, -13, 13),
                s: 1.04
              };
              omega = TAU * 5.0;
              damp = 0.78;
              liftVal = 1.5;
              busy = true;
            } else {
              const delay = reducedMotion ? 0 : (opening ? (0.04 + idx * 0.042) : (idx * 0.026));
              if (elapsed < delay) busy = true;
              const actPhase = elapsed >= delay ? phase : this.previous;
              target = this.placeFlap(idx, count, actPhase);

              if (st.insertUntil > this.simTime) {
                busy = true;
                target = { ...target, y: Math.min(target.y, g.frontTop - g.docH * 0.12) };
                liftVal = 0.6;
              } else if (leadSlot && actPhase === 'open') {
                if (hIdx === idx) {
                  target = { ...target, y: target.y - 8 * g.scale, r: target.r * 0.25, s: target.s * 1.07 };
                  liftVal = 1.1;
                  magnet = true;
                } else {
                  const dist = target.x - leadSlot.x;
                  target = {
                    ...target,
                    x: target.x + Math.sign(dist) * 11 * g.scale * Math.max(0, 1 - Math.abs(dist) / (g.w * 1.2))
                  };
                  liftVal = 0.2;
                }
              } else if (actPhase === 'open') {
                liftVal = 0.25;
              }
            }

            busy = integrate(st.x, target.x, omega, damp, dt) || busy;
            busy = integrate(st.y, target.y, omega, damp, dt) || busy;
            busy = integrate(st.z, target.z || 0, itemOmega, zeta, dt) || busy;
            busy = integrate(st.r, target.r, omega, damp, dt) || busy;
            busy = integrate(st.s, target.s, omega, damp, dt) || busy;
            busy = integrate(st.hover, liftVal, itemOmega, zeta, dt) || busy;
            busy = integrate(st.mx, magnet ? st.localX * 6 * g.scale : 0, soft, 0.85, dt) || busy;
            busy = integrate(st.my, magnet ? st.localY * 6 * g.scale : 0, soft, 0.85, dt) || busy;
          });

          const pX = g.w / 2, pY = g.tabH + g.h / 2;
          const theta = this.front.value;
          const ang = (theta * Math.PI) / 180;
          const zm = (1 + this.lift.value * 0.015) * this.squash.value;
          const desk = chain(move(pX, pY), turnX(this.rx.value), turnY(this.ry.value), stretch(zm, zm), move(-pX, -pY));

          backEl.style.transform = toCss(desk);
          shadowEl.style.transform = toCss(desk);
          frontEl.style.transform = toCss(chain(desk, move(0, g.tabH + g.h, 2 * g.scale), turnX(theta), move(0, -g.frontH)));

          const facing = (Math.sin(ang) * 0.5 + Math.cos(ang) * 0.86) / 0.86;
          const glint = clamp((facing - 1) * 0.9, 0, 0.2);
          const dim = clamp((1 - facing) * 0.22, 0, 0.35);
          if (sheenEl) {
            sheenEl.style.background = glint > 0.01 ? `rgba(255,255,255,${glint.toFixed(3)})` : `rgba(0,0,0,${dim.toFixed(3)})`;
          }

          itemStates.forEach((st, idx) => {
            const node = itemNodes[idx];
            if (!node) return;
            const z = 3 * g.scale + st.z.value + st.hover.value * 22 * g.scale;
            node.style.transform = toCss(chain(desk, move(st.x.value + st.mx.value, st.y.value + st.my.value, z), turnZ(st.r.value), stretch(st.s.value, st.s.value), move(-g.docW / 2, -g.docH / 2)));
            let zIdx = this.phase === 'open' ? (14 + idx) : (12 + (MAX_FOLDER_ITEMS - idx));
            if (this.phase === 'open' && this.hoveredItem === idx) zIdx = 36;
            if (this.drag?.active && this.drag.idx === idx) zIdx = 90;
            node.style.zIndex = String(zIdx);
          });

          return busy;
        }
      };

      stage.addEventListener('pointermove', (e) => {
        if (e.pointerType === 'touch') return;
        const box = host.getBoundingClientRect();
        inst.pointerX = clamp(((e.clientX - box.left) / (box.width || 1)) * 2 - 1, -1.3, 1.3);
        inst.pointerY = clamp(((e.clientY - box.top) / (box.height || 1)) * 2 - 1, -1.3, 1.3);
        inst.hovered = true;
        const docEl = e.target.closest?.('.neo-folder-doc');
        if (docEl && itemsHost.contains(docEl) && !inst.drag?.active) {
          const idx = Number(docEl.dataset.docIdx);
          inst.hoveredItem = idx;
          const r = docEl.getBoundingClientRect();
          const st = itemStates[idx];
          if (st) {
            st.localX = clamp(((e.clientX - r.left) / (r.width || 1)) * 2 - 1, -1, 1);
            st.localY = clamp(((e.clientY - r.top) / (r.height || 1)) * 2 - 1, -1, 1);
          }
        } else if (!inst.drag?.active) {
          inst.hoveredItem = -1;
        }
        inst.syncInteractivity();
        wakeFolders();
      }, { signal: sig });

      stage.addEventListener('pointerleave', (e) => {
        if (e.pointerType === 'touch' || inst.drag?.active) return;
        inst.hovered = false;
        inst.pressed = false;
        inst.hoveredItem = -1;
        inst.syncInteractivity();
        wakeFolders();
      }, { signal: sig });

      stage.addEventListener('pointerdown', (e) => {
        if (e.button > 0) return;
        resetVaultIdleTimer();
        const docEl = e.target.closest?.('.neo-folder-doc');
        if (inst.isOpen && docEl && itemsHost.contains(docEl)) {
          const idx = Number(docEl.dataset.docIdx);
          const entry = displayItems[idx];
          const st = itemStates[idx];
          if (entry && st) {
            const box = host.getBoundingClientRect();
            const dX = e.clientX - box.left;
            const dY = e.clientY - box.top;
            inst.drag = {
              idx,
              id: e.pointerId,
              startX: e.clientX,
              startY: e.clientY,
              grabX: st.x.value - dX,
              grabY: st.y.value - dY,
              deskX: dX,
              deskY: dY,
              lastX: e.clientX,
              lastT: performance.now(),
              vx: 0,
              active: false,
              targetInst: null
            };
            try { docEl.setPointerCapture(e.pointerId); } catch {}
            e.stopPropagation();
            wakeFolders();
            return;
          }
        }
        inst.pressed = true;
        wakeFolders();
      }, { signal: sig });

      window.addEventListener('pointermove', (e) => {
        const d = inst.drag;
        if (!d || e.pointerId !== d.id) return;
        const box = host.getBoundingClientRect();
        d.deskX = e.clientX - box.left;
        d.deskY = e.clientY - box.top;
        const now = performance.now();
        const dt = Math.max(8, now - d.lastT) / 1000;
        d.vx = (e.clientX - d.lastX) / dt;
        d.lastX = e.clientX;
        d.lastT = now;

        if (!d.active && Math.hypot(e.clientX - d.startX, e.clientY - d.startY) > 7) {
          d.active = true;
          inst.suppressClick = true;
        }
        if (d.active) {
          let hit = null;
          folderInstances.forEach((other) => {
            if (other === inst) { other.receiving = false; return; }
            const r = other.host.getBoundingClientRect();
            const inside = e.clientX >= r.left - 6 && e.clientX <= r.right + 6 && e.clientY >= r.top - 6 && e.clientY <= r.bottom + 6;
            other.receiving = inside;
            other.syncInteractivity();
            if (inside) hit = other;
          });
          d.targetInst = hit;
        }
        wakeFolders();
      }, { signal: sig });

      const finishPointer = async (e) => {
        inst.pressed = false;
        const d = inst.drag;
        if (!d || e.pointerId !== d.id) { wakeFolders(); return; }
        inst.drag = null;
        folderInstances.forEach((other) => {
          other.receiving = false;
          other.syncInteractivity();
        });
        if (d.active && d.targetInst && d.targetInst !== inst) {
          const movedEntry = displayItems[d.idx];
          if (movedEntry?.realNote) {
            const targetCol = d.targetInst.colDef;
            const performMove = async () => {
              const updatedPlain = {
                ...movedEntry.realNote,
                color: targetCol.tone,
                updatedAt: new Date().toISOString()
              };
              pendingDropCollectionId = targetCol.id;
              folderFilter = null;
              await savePlainOrEncryptedNote(updatedPlain, targetCol);
              const hint = $('#notes-collections-hint');
              if (hint) hint.textContent = `MOVED TO ${targetCol.title.toUpperCase()} ✓`;
              await render();
            };
            if (targetCol.locked && !sessionDek) {
              await ensureVaultReadyAndUnlocked(performMove);
            } else {
              await performMove();
            }
            return;
          }
        }
        wakeFolders();
      };
      window.addEventListener('pointerup', finishPointer, { signal: sig });
      window.addEventListener('pointercancel', finishPointer, { signal: sig });

      stage.addEventListener('click', (e) => {
        if (inst.suppressClick) {
          inst.suppressClick = false;
          e.stopPropagation();
          return;
        }
        // Locked folder while vault is sealed -> immediate PIN / Biometric prompt, then open Full Folder Workspace
        if (isSealed) {
          e.stopPropagation();
          void ensureVaultReadyAndUnlocked(() => openFolderWorkspace(colDef.id));
          return;
        }
        const docEl = e.target.closest?.('.neo-folder-doc');
        if (inst.isOpen && docEl && itemsHost.contains(docEl)) {
          e.stopPropagation();
          const idx = Number(docEl.dataset.docIdx);
          const entry = displayItems[idx];
          if (entry?.realNote) open(entry.realNote);
          return;
        }
        // 2-Step Gesture: 1st tap = Semi-Circle Peek + OPEN chip, 2nd tap (or empty folder / OPEN chip) = Full Folder Workspace
        if (inst.isOpen || colNotes.length === 0 || e.target.closest?.('.nf-open-chip')) {
          inst.setOpen(false);
          openFolderWorkspace(colDef.id);
          return;
        }
        inst.setOpen(true);
      }, { signal: sig });

      stage.addEventListener('keydown', (e) => {
        if (e.target === stage && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          if (isSealed) {
            void ensureVaultReadyAndUnlocked(() => openFolderWorkspace(colDef.id));
          } else if (inst.isOpen || colNotes.length === 0) {
            inst.setOpen(false);
            openFolderWorkspace(colDef.id);
          } else {
            inst.setOpen(true);
          }
        }
      }, { signal: sig });

      inst.syncInteractivity();
      inst.step(1 / 60);
      return inst;
    }

    function syncCollectionSelectAndPill(cols) {
      const sel = $('#note-collection');
      if (sel) {
        const curVal = sel.value;
        sel.innerHTML = cols.map((c) => (
          `<option value="${escape(c.id)}">${c.locked ? '🔒 ' : ''}${escape(c.title)}</option>`
        )).join('');
        if (curVal && cols.some((c) => c.id === curVal)) sel.value = curVal;
      }
    }

    function renderFolders(unlockedNotes) {
      if (!foldersGrid) return;
      const cols = getAllCollections();
      const colMap = readNoteFolderMap();
      syncCollectionSelectAndPill(cols);

      folderInstances.length = 0;
      foldersGrid.replaceChildren();

      cols.forEach((colDef, idx) => {
        const slot = document.createElement('div');
        slot.className = 'notes-folder-slot';
        foldersGrid.appendChild(slot);
        const totalInCol = rawNotes.filter((n) => resolveCollectionForNote(n, cols, colMap) === colDef.id).length;
        const colNotes = unlockedNotes
          .filter((n) => resolveCollectionForNote(n, cols, colMap) === colDef.id)
          .sort((a, b) => Number(b.pinned) - Number(a.pinned) || String(b.updatedAt).localeCompare(String(a.updatedAt)));
        const inst = createFolderWidget(slot, colDef, colNotes, totalInCol, idx, cols.length);
        folderInstances.push(inst);
      });
      wakeFolders();
    }

    function buildNoteCardElement(n, idx, cols, colById, colMap, inWorkspace) {
      const card = document.createElement('article');
      card.className = n.pinned ? 'note-card is-pinned-card' : 'note-card';
      const colId = resolveCollectionForNote(n, cols, colMap);
      const colObj = colById.get(colId);
      const palette = ['lavender', 'mint', 'peach', 'white'];
      const tone = n.pinned ? 'lavender' : n.audio ? 'mint' : n.photo ? 'peach' : (n.color || palette[idx % palette.length]);
      card.dataset.color = tone;
      card.style.animationDelay = `${Math.min(idx * 24, 160)}ms`;
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', 'Edit ' + n.title);

      const chk = parseChecklists(n.body);
      const badgeLabel = n.pinned
        ? 'PINNED'
        : chk.total > 0
          ? `LIST ${chk.done}/${chk.total}`
          : n.audio
            ? 'VOICE'
            : n.photo
              ? 'PHOTO'
              : (colObj ? colObj.short.toUpperCase() : 'NOTE');
      const shortDate = new Date(n.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }).toUpperCase();

      let inner = `<div class="note-card-top"><span class="note-card-type">${colObj?.locked ? '🔒 ' : ''}${escape(badgeLabel)}</span><span class="note-card-date">${escape(shortDate)}</span></div><h3>${escape(n.title)}</h3>`;
      if (chk.richPreviewHtml) {
        inner += `<div class="note-card-rich-preview">${chk.richPreviewHtml}</div>`;
      } else if (chk.plainPreview) {
        inner += `<p>${escape(chk.plainPreview)}</p>`;
      }
      card.innerHTML = inner;

      if (chk.total > 0) {
        const listWrap = document.createElement('div');
        listWrap.className = 'note-card-checklist';
        chk.items.slice(0, inWorkspace ? 6 : 4).forEach((item) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'note-chk-row' + (item.checked ? ' is-done' : '');
          btn.innerHTML = `<span class="note-chk-box">${item.checked ? '✓' : ''}</span><span class="note-chk-txt">${escape(item.text)}</span>`;
          btn.addEventListener('click', async (ev) => {
            ev.stopPropagation();
            resetVaultIdleTimer();
            const nextBody = toggleChecklistItemUniversal(n.body, item);
            const targetCol = colObj || BASE_COLLECTIONS[0];
            await savePlainOrEncryptedNote({ ...n, body: nextBody, updatedAt: new Date().toISOString() }, targetCol);
            await render();
          });
          listWrap.appendChild(btn);
        });
        card.appendChild(listWrap);
      }

      if (n.photo) {
        const u = URL.createObjectURL(n.photo);
        urls.push(u);
        const img = document.createElement('img');
        img.src = u;
        img.alt = 'Attached photo';
        card.append(img);
      }
      if (n.audio) {
        const u = URL.createObjectURL(n.audio);
        urls.push(u);
        const audio = document.createElement('audio');
        audio.src = u;
        audio.controls = true;
        audio.addEventListener('click', (e) => e.stopPropagation());
        card.append(audio);
      }

      if (inWorkspace) {
        const foot = document.createElement('div');
        foot.className = 'note-card-foot-bar';
        const pinBtn = document.createElement('button');
        pinBtn.type = 'button';
        pinBtn.className = 'note-card-mini-btn';
        pinBtn.textContent = n.pinned ? 'UNPIN' : 'PIN';
        pinBtn.addEventListener('click', async (ev) => {
          ev.stopPropagation();
          const targetCol = colObj || BASE_COLLECTIONS[0];
          await savePlainOrEncryptedNote({ ...n, pinned: !n.pinned, updatedAt: new Date().toISOString() }, targetCol);
          await render();
        });
        const editLbl = document.createElement('span');
        editLbl.style.cssText = 'font-family:var(--mono);font-size:8.5px;font-weight:800;opacity:0.6;';
        editLbl.textContent = 'TAP TO EDIT';
        foot.append(pinBtn, editLbl);
        card.appendChild(foot);
      }

      card.addEventListener('click', () => open(n));
      card.addEventListener('keydown', (e) => {
        if (e.target === card && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          open(n);
        }
      });
      return card;
    }

    function renderFolderWorkspace() {
      if (!wsView || !activeWorkspaceColId) return;
      const cols = getAllCollections();
      const colMap = readNoteFolderMap();
      const colById = new Map(cols.map((c) => [c.id, c]));
      const col = colById.get(activeWorkspaceColId);
      if (!col) {
        closeFolderWorkspace(true);
        return;
      }

      const heroIcon = $('#fw-hero-icon');
      if (heroIcon) {
        heroIcon.style.background = col.hex;
        heroIcon.innerHTML = col.iconSvg;
      }
      const heroTitle = $('#fw-hero-title');
      if (heroTitle) heroTitle.textContent = col.title;

      const badge = $('#fw-hero-badge');
      if (badge) {
        badge.textContent = col.locked ? '🔒 AES-256 PROTECTED' : 'COLLECTION';
        badge.classList.toggle('is-encrypted', Boolean(col.locked));
      }

      const lockBtn = $('#fw-toggle-lock-btn');
      if (lockBtn) {
        lockBtn.classList.toggle('is-locked-active', Boolean(col.locked));
        lockBtn.title = col.locked ? 'Remove Master PIN lock from this folder' : 'Lock this folder with Master PIN';
        const rawSvg = col.locked ? PADLOCK_CLOSED_SVG : PADLOCK_OPEN_SVG;
        lockBtn.innerHTML = rawSvg.replace('width="11" height="11"', 'width="17" height="17"');
      }

      const qcInput = $('#fw-quick-input');
      if (qcInput) qcInput.placeholder = `Quick note inside ${col.title}…`;

      const term = ($('#fw-search-input')?.value || '').trim().toLowerCase();
      const folderNotes = viewNotes
        .filter((n) => resolveCollectionForNote(n, cols, colMap) === col.id)
        .filter((n) => !term || (n.title + ' ' + htmlToPlainText(n.body)).toLowerCase().includes(term))
        .sort((a, b) => Number(b.pinned) - Number(a.pinned) || String(b.updatedAt).localeCompare(String(a.updatedAt)));

      const countEl = $('#fw-hero-count');
      if (countEl) countEl.textContent = `${folderNotes.length} ${folderNotes.length === 1 ? 'note' : 'notes'}`;

      const fwGrid = $('#fw-notes-grid');
      if (!fwGrid) return;
      if (!folderNotes.length) {
        fwGrid.innerHTML = `<div class="notes-empty"><span class="material-symbols-outlined">${col.locked ? 'enhanced_encryption' : 'folder_open'}</span><h3>${term ? 'No matching notes' : 'Empty folder'}</h3><p>${col.locked ? 'Notes added here are encrypted end-to-end with your Master PIN.' : 'Drop a quick note above, start a checklist, or tap + Note.'}</p></div>`;
        return;
      }
      fwGrid.replaceChildren();
      folderNotes.forEach((n, idx) => {
        fwGrid.appendChild(buildNoteCardElement(n, idx, cols, colById, colMap, true));
      });
    }

    function renderNotesListOnly() {
      if (disposed || !grid.isConnected) return;
      urls.forEach((u) => URL.revokeObjectURL(u));
      urls = [];

      const cols = getAllCollections();
      const colMap = readNoteFolderMap();
      const colById = new Map(cols.map((c) => [c.id, c]));

      const clearChip = $('#notes-clear-folder-filter');
      const listHeading = $('#notes-list-heading');
      if (folderFilter && colById.has(folderFilter)) {
        if (listHeading) listHeading.textContent = colById.get(folderFilter).title;
        if (clearChip) clearChip.hidden = false;
      } else {
        if (listHeading) listHeading.textContent = 'Pinned & Recent';
        if (clearChip) clearChip.hidden = true;
      }

      const term = ($('#notes-search')?.value || '').trim().toLowerCase();
      const items = viewNotes
        .filter((n) => {
          const nColId = resolveCollectionForNote(n, cols, colMap);
          const nCol = colById.get(nColId);
          // Keep locked-folder notes tucked inside their folder unless that folder is actively peeked
          if (nCol?.locked && folderFilter !== nColId) return false;
          const matchesType = filter === 'all'
            || (filter === 'image' && n.photo)
            || (filter === 'audio' && n.audio)
            || (filter === 'text' && !n.photo && !n.audio);
          const matchesFolder = !folderFilter || nColId === folderFilter;
          const matchesTerm = !term || (n.title + ' ' + htmlToPlainText(n.body)).toLowerCase().includes(term);
          return matchesType && matchesFolder && matchesTerm;
        })
        .sort((a, b) => Number(b.pinned) - Number(a.pinned) || String(b.updatedAt).localeCompare(String(a.updatedAt)));

      if (!items.length) {
        grid.innerHTML = '<div class="notes-empty"><span class="material-symbols-outlined">sticky_note_2</span><h3>Nothing here yet</h3><p>Type a quick note above or tap a Collection folder to start.</p></div>';
      } else {
        grid.replaceChildren();
        items.forEach((n, idx) => {
          grid.appendChild(buildNoteCardElement(n, idx, cols, colById, colMap, false));
        });
      }

      if (activeWorkspaceColId) {
        renderFolderWorkspace();
      }
    }

    async function render() {
      if (disposed || !grid.isConnected) return;
      try {
        const all = (await query('list')).filter((n) => n.owner === owner());
        if (disposed || !grid.isConnected) return;
        rawNotes = all;
        const cols = getAllCollections();
        const colMap = readNoteFolderMap();
        const colById = new Map(cols.map((c) => [c.id, c]));

        const resolved = [];
        for (const n of all) {
          if (isEncRaw(n)) {
            if (!sessionDek) continue; // Hidden while vault is sealed
            const cacheKey = `${n.id}:${n.updatedAt}`;
            let decNote = decryptedCache.get(cacheKey);
            if (!decNote) {
              const vault = await getVaultModule();
              decNote = await vault.decryptNoteRecord(n, sessionDek).catch(() => null);
              if (decNote) decryptedCache.set(cacheKey, decNote);
            }
            if (decNote) resolved.push(decNote);
          } else {
            const cId = resolveCollectionForNote(n, cols, colMap);
            if (colById.get(cId)?.locked && !sessionDek) continue;
            resolved.push(n);
          }
        }
        viewNotes = resolved;
        syncVaultButtons();

        const countEl = $('#notes-count');
        if (countEl) countEl.textContent = String(all.length);
        const savedBadge = $('#notes-saved-badge');
        if (savedBadge) savedBadge.textContent = `${all.length} SAVED`;
        renderFolders(viewNotes);
        renderNotesListOnly();
      } catch (e) {
        grid.innerHTML = '<div class="notes-empty">Could not load notes: ' + escape(e.message) + '</div>';
      }
    }

    /* ══════════ FULL-PAGE RICH-TEXT NOTEPAD CONTROLLER ══════════ */
    const FONT_SIZE_STEPS = [13, 16, 19, 24, 30, 38];

    function clearMediaPreviews() {
      mediaPreviewUrls.forEach((u) => URL.revokeObjectURL(u));
      mediaPreviewUrls = [];
    }

    function syncNotepadMediaTray() {
      clearMediaPreviews();
      const tray = $('#np-media-tray');
      const pCard = $('#np-photo-card');
      const pImg = $('#np-photo-preview');
      const aCard = $('#np-audio-card');
      const aEl = $('#np-audio-preview');
      if (!tray) return;

      if (photo && pCard && pImg) {
        const u = URL.createObjectURL(photo);
        mediaPreviewUrls.push(u);
        pImg.src = u;
        pCard.hidden = false;
      } else if (pCard) {
        pCard.hidden = true;
        if (pImg) pImg.removeAttribute('src');
      }

      if (audioBlob && aCard && aEl) {
        const u = URL.createObjectURL(audioBlob);
        mediaPreviewUrls.push(u);
        aEl.src = u;
        aCard.hidden = false;
      } else if (aCard) {
        aCard.hidden = true;
        if (aEl) aEl.removeAttribute('src');
      }

      tray.hidden = !photo && !audioBlob;
    }

    function syncNotepadStatsAndVaultBadge() {
      const text = (npEditor.textContent || '').replace(/\u200B/g, '').trim();
      const words = text ? text.split(/\s+/).filter(Boolean).length : 0;
      const wcEl = $('#np-word-count');
      if (wcEl) wcEl.textContent = `${words} ${words === 1 ? 'word' : 'words'}`;

      const cols = getAllCollections();
      const chosenId = $('#note-collection')?.value;
      const col = cols.find((c) => c.id === chosenId);
      const vaultInd = $('#np-vault-indicator');
      if (vaultInd) vaultInd.hidden = !col?.locked;
    }

    function captureEditorSelection() {
      const sel = window.getSelection?.();
      if (!sel || !sel.rangeCount) return;
      const range = sel.getRangeAt(0);
      if (npEditor.contains(range.commonAncestorContainer)) {
        savedEditorRange = range.cloneRange();
      }
    }

    function restoreEditorSelection() {
      npEditor.focus();
      const sel = window.getSelection?.();
      if (!sel || !savedEditorRange) return sel;
      if (npEditor.contains(savedEditorRange.commonAncestorContainer)) {
        sel.removeAllRanges();
        sel.addRange(savedEditorRange);
      }
      return sel;
    }

    function syncToolbarActiveState() {
      if (padWs.hidden) return;
      captureEditorSelection();
      ['bold', 'italic', 'underline', 'strikeThrough'].forEach((cmd) => {
        const btn = document.querySelector(`#np-toolbar [data-rt-cmd="${cmd}"]`);
        if (!btn) return;
        let on = false;
        try { on = document.queryCommandState(cmd); } catch {}
        btn.classList.toggle('is-active', Boolean(on));
      });

      const sel = window.getSelection?.();
      if (sel && sel.rangeCount) {
        let node = sel.anchorNode;
        if (node?.nodeType === 3) node = node.parentElement;
        if (node && npEditor.contains(node)) {
          const px = Math.round(parseFloat(getComputedStyle(node).fontSize) || 16);
          const selEl = $('#rt-font-size');
          if (selEl) {
            let best = FONT_SIZE_STEPS[0];
            for (const step of FONT_SIZE_STEPS) {
              if (Math.abs(step - px) < Math.abs(best - px)) best = step;
            }
            selEl.value = String(best);
          }
        }
      }
    }

    function applyFontSizePx(rawPx) {
      const px = clamp(Math.round(Number(rawPx) || 16), 12, 44);
      const sel = restoreEditorSelection();
      if (!sel) return;

      if (!sel.rangeCount) {
        const r = document.createRange();
        r.selectNodeContents(npEditor);
        r.collapse(false);
        sel.addRange(r);
      }
      const range = sel.getRangeAt(0);

      if (!range.collapsed) {
        try { document.execCommand('styleWithCSS', false, false); } catch {}
        document.execCommand('fontSize', false, '7');
        const createdSpans = [];
        npEditor.querySelectorAll('font[size="7"]').forEach((fontEl) => {
          const span = document.createElement('span');
          span.style.fontSize = `${px}px`;
          while (fontEl.firstChild) {
            const child = fontEl.firstChild;
            if (child.nodeType === 1 && child.tagName === 'SPAN' && child.style.fontSize && child.style.length === 1) {
              while (child.firstChild) span.appendChild(child.firstChild);
              child.remove();
            } else {
              span.appendChild(child);
            }
          }
          fontEl.replaceWith(span);
          createdSpans.push(span);
        });
        if (createdSpans.length) {
          const nextRange = document.createRange();
          nextRange.setStartBefore(createdSpans[0]);
          nextRange.setEndAfter(createdSpans[createdSpans.length - 1]);
          sel.removeAllRanges();
          sel.addRange(nextRange);
          savedEditorRange = nextRange.cloneRange();
        }
      } else {
        const span = document.createElement('span');
        span.style.fontSize = `${px}px`;
        span.textContent = '\u200B';
        range.insertNode(span);
        const caret = document.createRange();
        caret.setStart(span.firstChild, 1);
        caret.collapse(true);
        sel.removeAllRanges();
        sel.addRange(caret);
        savedEditorRange = caret.cloneRange();
      }

      const selEl = $('#rt-font-size');
      if (selEl) {
        let best = FONT_SIZE_STEPS[0];
        for (const step of FONT_SIZE_STEPS) {
          if (Math.abs(step - px) < Math.abs(best - px)) best = step;
        }
        selEl.value = String(best);
      }
      markNotepadDirty();
    }

    function insertTodoRowAtCursor(initialText = '') {
      const sel = restoreEditorSelection();
      const row = document.createElement('div');
      row.className = 'np-todo-line';
      row.setAttribute('data-checked', 'false');
      const box = document.createElement('span');
      box.className = 'np-todo-box';
      box.setAttribute('contenteditable', 'false');
      const txt = document.createElement('span');
      txt.className = 'np-todo-text';
      if (initialText) txt.textContent = initialText;
      else txt.innerHTML = '<br>';
      row.append(box, txt);

      if (sel && sel.rangeCount) {
        const range = sel.getRangeAt(0);
        const curTodo = range.startContainer.nodeType === 1
          ? range.startContainer.closest?.('.np-todo-line')
          : range.startContainer.parentElement?.closest?.('.np-todo-line');
        if (curTodo && npEditor.contains(curTodo)) {
          curTodo.after(row);
        } else {
          range.deleteContents();
          range.insertNode(row);
        }
      } else {
        npEditor.appendChild(row);
      }

      const caret = document.createRange();
      caret.selectNodeContents(txt);
      caret.collapse(Boolean(initialText));
      sel?.removeAllRanges();
      sel?.addRange(caret);
      savedEditorRange = caret.cloneRange();
      markNotepadDirty();
      syncNotepadStatsAndVaultBadge();
    }

    function markNotepadDirty() {
      const st = $('#np-save-status');
      if (st) st.textContent = 'Unsaved ●';
      syncNotepadStatsAndVaultBadge();
    }

    // Keep text selection alive inside #np-editor when clicking toolbar buttons
    document.querySelectorAll('#np-toolbar button, #np-toolbar .rt-swatch, #np-toolbar .rt-ink-dot').forEach((el) => {
      el.addEventListener('mousedown', (e) => e.preventDefault(), { signal: sig });
    });

    document.querySelectorAll('#np-toolbar [data-rt-cmd]').forEach((btn) => {
      btn.addEventListener('click', () => {
        restoreEditorSelection();
        try { document.execCommand(btn.dataset.rtCmd, false, null); } catch {}
        captureEditorSelection();
        syncToolbarActiveState();
        markNotepadDirty();
      }, { signal: sig });
    });

    document.querySelectorAll('#np-toolbar [data-rt-hl]').forEach((sw) => {
      sw.addEventListener('click', () => {
        restoreEditorSelection();
        const col = sw.dataset.rtHl || 'transparent';
        try {
          if (!document.execCommand('hiliteColor', false, col)) {
            document.execCommand('backColor', false, col);
          }
        } catch {}
        captureEditorSelection();
        markNotepadDirty();
      }, { signal: sig });
    });

    document.querySelectorAll('#np-toolbar [data-rt-fg]').forEach((dot) => {
      dot.addEventListener('click', () => {
        restoreEditorSelection();
        try { document.execCommand('foreColor', false, dot.dataset.rtFg || '#121215'); } catch {}
        captureEditorSelection();
        markNotepadDirty();
      }, { signal: sig });
    });

    $('#rt-font-size')?.addEventListener('change', (e) => {
      applyFontSizePx(Number(e.target.value) || 16);
    }, { signal: sig });

    $('#rt-size-down')?.addEventListener('click', () => {
      const cur = Number($('#rt-font-size')?.value || 16);
      const idx = FONT_SIZE_STEPS.findIndex((s) => s >= cur);
      const next = FONT_SIZE_STEPS[Math.max(0, (idx === -1 ? 1 : idx) - 1)];
      applyFontSizePx(next);
    }, { signal: sig });

    $('#rt-size-up')?.addEventListener('click', () => {
      const cur = Number($('#rt-font-size')?.value || 16);
      const idx = FONT_SIZE_STEPS.findIndex((s) => s >= cur);
      const next = FONT_SIZE_STEPS[Math.min(FONT_SIZE_STEPS.length - 1, (idx === -1 ? 1 : idx) + 1)];
      applyFontSizePx(next);
    }, { signal: sig });

    $('#rt-insert-todo')?.addEventListener('click', () => insertTodoRowAtCursor(''), { signal: sig });

    $('#rt-insert-hr')?.addEventListener('click', () => {
      restoreEditorSelection();
      try { document.execCommand('insertHorizontalRule', false, null); } catch {}
      captureEditorSelection();
      markNotepadDirty();
    }, { signal: sig });

    // Interactive checkbox click & Enter continuation inside #np-editor
    npEditor.addEventListener('click', (e) => {
      const box = e.target.closest?.('.np-todo-box');
      if (!box || !npEditor.contains(box)) return;
      const line = box.closest('.np-todo-line');
      if (!line) return;
      const next = line.getAttribute('data-checked') !== 'true';
      line.setAttribute('data-checked', String(next));
      box.textContent = next ? '✓' : '';
      markNotepadDirty();
    }, { signal: sig });

    npEditor.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        const sel = window.getSelection?.();
        if (sel && sel.rangeCount) {
          const node = sel.anchorNode?.nodeType === 1 ? sel.anchorNode : sel.anchorNode?.parentElement;
          const todoLine = node?.closest?.('.np-todo-line');
          if (todoLine && npEditor.contains(todoLine)) {
            e.preventDefault();
            const txtEl = todoLine.querySelector('.np-todo-text');
            const curTxt = (txtEl?.textContent || '').replace(/\u200B/g, '').trim();
            if (!curTxt) {
              const p = document.createElement('div');
              p.innerHTML = '<br>';
              todoLine.replaceWith(p);
              const r = document.createRange();
              r.setStart(p, 0);
              r.collapse(true);
              sel.removeAllRanges();
              sel.addRange(r);
              savedEditorRange = r.cloneRange();
            } else {
              insertTodoRowAtCursor('');
            }
            markNotepadDirty();
          }
        }
      }
    }, { signal: sig });

    npEditor.addEventListener('input', () => {
      captureEditorSelection();
      markNotepadDirty();
    }, { signal: sig });
    npEditor.addEventListener('keyup', syncToolbarActiveState, { signal: sig });
    npEditor.addEventListener('mouseup', syncToolbarActiveState, { signal: sig });
    document.addEventListener('selectionchange', () => {
      if (!padWs.hidden && document.activeElement === npEditor) {
        syncToolbarActiveState();
      }
    }, { signal: sig });

    $('#note-title')?.addEventListener('input', markNotepadDirty, { signal: sig });
    $('#note-collection')?.addEventListener('change', () => {
      markNotepadDirty();
      syncNotepadStatsAndVaultBadge();
    }, { signal: sig });

    $('#np-pin-btn')?.addEventListener('click', () => {
      notePinned = !notePinned;
      $('#np-pin-btn')?.setAttribute('aria-pressed', String(notePinned));
      markNotepadDirty();
    }, { signal: sig });

    $('#np-remove-photo')?.addEventListener('click', () => {
      photo = null;
      const inp = $('#note-image');
      if (inp) inp.value = '';
      syncNotepadMediaTray();
      markNotepadDirty();
    }, { signal: sig });

    $('#np-remove-audio')?.addEventListener('click', () => {
      audioBlob = null;
      syncNotepadMediaTray();
      markNotepadDirty();
    }, { signal: sig });

    function extractDerivedTitle() {
      const explicit = ($('#note-title')?.value || '').trim();
      if (explicit) return explicit.slice(0, 100);
      const clone = npEditor.cloneNode(true);
      clone.querySelectorAll('.np-todo-box').forEach((b) => b.remove());
      const lines = (clone.innerText || clone.textContent || '')
        .replace(/\u200B/g, '')
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean);
      if (lines.length) return lines[0].slice(0, 80);
      if (photo) return 'Photo Note';
      if (audioBlob) return 'Voice Memo';
      return '';
    }

    function open(note = null, presetCollectionId = null, presetTitle = '', presetBody = '') {
      resetVaultIdleTimer();
      returnToWorkspaceColId = activeWorkspaceColId;
      editing = note;
      photo = note?.photo || null;
      audioBlob = note?.audio || null;
      notePinned = Boolean(note?.pinned);
      savedEditorRange = null;

      $('#np-pin-btn')?.setAttribute('aria-pressed', String(notePinned));
      $('#note-title').value = note?.title || presetTitle || '';

      if (presetBody === '- [ ] ') {
        npEditor.innerHTML = '<div class="np-todo-line" data-checked="false"><span class="np-todo-box" contenteditable="false"></span><span class="np-todo-text"><br></span></div>';
      } else {
        npEditor.innerHTML = bodyToEditorHtml(note?.body || presetBody || '', escape);
      }

      const cols = getAllCollections();
      syncCollectionSelectAndPill(cols);
      const colSel = $('#note-collection');
      if (colSel) {
        const colMap = readNoteFolderMap();
        const chosenCol = note
          ? resolveCollectionForNote(note, cols, colMap)
          : (presetCollectionId || activeWorkspaceColId || folderFilter || 'unsorted');
        if (cols.some((c) => c.id === chosenCol)) colSel.value = chosenCol;
      }

      $('#note-date').value =
        note?.date ||
        (note?.createdAt ? String(note.createdAt).slice(0, 10) : '') ||
        new URLSearchParams(location.search).get('date') ||
        new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);

      $('#delete-note').hidden = !note;
      $('#attachment-status').textContent = '';
      $('#np-save-status').textContent = note ? 'Saved ✓' : 'New note';
      const backSpan = $('#np-back-btn span');
      if (backSpan) {
        const backCol = returnToWorkspaceColId ? cols.find((c) => c.id === returnToWorkspaceColId) : null;
        backSpan.textContent = backCol ? backCol.title : 'Notes';
      }

      syncNotepadMediaTray();
      syncNotepadStatsAndVaultBadge();

      if (homeView) homeView.hidden = true;
      if (wsView) wsView.hidden = true;
      padWs.hidden = false;
      window.scrollTo?.({ top: 0, behavior: 'instant' });

      if (presetBody === '- [ ] ') {
        const firstTodoTxt = npEditor.querySelector('.np-todo-text');
        if (firstTodoTxt) {
          npEditor.focus();
          const r = document.createRange();
          r.selectNodeContents(firstTodoTxt);
          r.collapse(true);
          const s = window.getSelection?.();
          s?.removeAllRanges();
          s?.addRange(r);
          savedEditorRange = r.cloneRange();
        }
      } else if (!note?.title && !presetTitle) {
        npEditor.focus();
      } else {
        $('#note-title').focus();
      }
    }

    function closeNotepad(restorePrevView = true) {
      stopMedia();
      clearMediaPreviews();
      padWs.hidden = true;
      if (!restorePrevView) return;
      if (returnToWorkspaceColId) {
        openFolderWorkspace(returnToWorkspaceColId);
      } else {
        if (wsView) wsView.hidden = true;
        if (homeView) homeView.hidden = false;
        renderFolders(viewNotes);
        renderNotesListOnly();
      }
    }

    async function commitNotepadSave({ closeAfter = true } = {}) {
      if (recorder?.state === 'recording') {
        recorder.stop();
        $('#attachment-status').textContent = 'Recording stopped — tap Save again to store.';
        return;
      }
      const cleanRichBody = sanitizeRichHtml(npEditor.innerHTML);
      const plainCheck = htmlToPlainText(cleanRichBody);
      const derivedTitle = extractDerivedTitle();

      // If closing a brand-new completely blank note via Back, discard cleanly
      if (!editing && !derivedTitle && !plainCheck && !photo && !audioBlob) {
        if (closeAfter) closeNotepad(true);
        return;
      }

      const finalTitle = derivedTitle || 'Untitled note';
      const cols = getAllCollections();
      const chosenColId = $('#note-collection')?.value || 'unsorted';
      const chosenCol = cols.find((c) => c.id === chosenColId) || cols[0] || BASE_COLLECTIONS[0];
      const now = new Date().toISOString();

      const plain = {
        id: editing?.id || crypto.randomUUID(),
        owner: owner(),
        title: finalTitle,
        body: cleanRichBody.slice(0, 9500),
        date: $('#note-date')?.value || new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10),
        photo,
        audio: audioBlob,
        cloudHasPhoto: Boolean(editing?.cloudHasPhoto) && photo === editing?.photo && !chosenCol.locked,
        cloudHasAudio: Boolean(editing?.cloudHasAudio) && audioBlob === editing?.audio && !chosenCol.locked,
        pinned: notePinned,
        color: chosenCol.tone,
        createdAt: editing?.createdAt || now,
        updatedAt: now
      };

      const doSave = async () => {
        if (!editing) pendingDropCollectionId = chosenCol.id;
        try {
          await savePlainOrEncryptedNote(plain, chosenCol);
          editing = plain;
          $('#delete-note').hidden = false;
          $('#np-save-status').textContent = 'Saved ✓';
          await render();
          if (closeAfter) {
            closeNotepad(true);
          }
        } catch (err) {
          $('#attachment-status').textContent = 'Save failed: ' + err.message;
        }
      };

      if (chosenCol.locked && !sessionDek) {
        await ensureVaultReadyAndUnlocked(doSave);
      } else {
        await doSave();
      }
    }

    $('#new-note')?.addEventListener('click', () => open(null, activeWorkspaceColId || folderFilter || 'unsorted'), { signal: sig });
    $('#np-save-btn')?.addEventListener('click', () => void commitNotepadSave({ closeAfter: true }), { signal: sig });
    $('#np-back-btn')?.addEventListener('click', () => void commitNotepadSave({ closeAfter: true }), { signal: sig });

    padWs.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        void commitNotepadSave({ closeAfter: false });
      }
    }, { signal: sig });

    // Home Quick-Capture Bar
    $('#notes-quick-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const qcInp = $('#notes-quick-input');
      const raw = (qcInp?.value || '').trim();
      const cols = getAllCollections();
      const targetCol = (folderFilter && cols.find((c) => c.id === folderFilter)) || cols[0] || BASE_COLLECTIONS[0];
      if (!raw) {
        if (targetCol.locked && !sessionDek) {
          await ensureVaultReadyAndUnlocked(() => open(null, targetCol.id));
        } else {
          open(null, targetCol.id);
        }
        return;
      }
      const plusBtn = $('#notes-quick-add-btn');
      plusBtn?.classList.add('is-pressing');
      setTimeout(() => plusBtn?.classList.remove('is-pressing'), 160);

      const saveQuick = async () => {
        const now = new Date().toISOString();
        const todayIso = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
        const isUrl = /^https?:\/\//i.test(raw);
        const plain = {
          id: crypto.randomUUID(),
          owner: owner(),
          title: isUrl ? raw.replace(/^https?:\/\/(www\.)?/i, '').slice(0, 64) : raw.slice(0, 100),
          body: isUrl ? raw : '',
          date: todayIso,
          pinned: false,
          color: targetCol.tone,
          createdAt: now,
          updatedAt: now
        };
        pendingDropCollectionId = targetCol.id;
        folderFilter = null;
        if (qcInp) qcInp.value = '';
        await savePlainOrEncryptedNote(plain, targetCol);
        const hint = $('#notes-collections-hint');
        if (hint) hint.textContent = `SAVED INTO ${targetCol.title.toUpperCase()} ✓`;
        await render();
      };

      if (targetCol.locked && !sessionDek) {
        await ensureVaultReadyAndUnlocked(saveQuick);
      } else {
        await saveQuick();
      }
    }, { signal: sig });

    // Toggle Search Toolbar on Mobile
    const toggleSearchBtn = $('#toggle-search-btn');
    const toolbarEl = $('#notes-toolbar');
    toggleSearchBtn?.addEventListener('click', () => {
      if (!toolbarEl) return;
      const collapsed = toolbarEl.classList.toggle('is-collapsed-mobile');
      toggleSearchBtn.setAttribute('aria-expanded', String(!collapsed));
      if (!collapsed) $('#notes-search')?.focus();
    }, { signal: sig });

    $('#notes-clear-folder-filter')?.addEventListener('click', () => {
      folderFilter = null;
      folderInstances.forEach((f) => { f.isOpen = false; f.syncInteractivity(); });
      wakeFolders();
      renderNotesListOnly();
    }, { signal: sig });

    /* ══════════ CREATE & CUSTOMIZE COLLECTION FOLDER DIALOG ══════════ */
    const colDialog = $('#collection-dialog');
    const colForm = $('#collection-form');
    let pickedColTone = 'mint';
    let pickedColHex = '#47e393';
    let pickedColIcon = 'folder';

    function selectColSwatchesAndIcon(hex, tone, icon) {
      pickedColTone = tone || 'mint';
      pickedColHex = hex || '#47e393';
      pickedColIcon = ICON_SVGS[icon] ? icon : 'folder';
      document.querySelectorAll('#collection-swatches .col-swatch').forEach((sw) => {
        sw.classList.toggle('selected', (sw.dataset.hex || '').toLowerCase() === pickedColHex.toLowerCase());
      });
      document.querySelectorAll('#collection-icons .col-icon-btn').forEach((ib) => {
        ib.classList.toggle('selected', ib.dataset.icon === pickedColIcon);
      });
    }

    async function openCollectionEditor(colId = null) {
      if (!colDialog) return;
      const cols = getAllCollections();
      const target = colId ? cols.find((c) => c.id === colId) : null;
      editingColId = target ? target.id : null;
      colForm?.reset();

      $('#collection-dialog-title').textContent = target ? 'Customize Folder' : 'New Collection';
      $('#save-collection-btn').textContent = target ? 'Save Changes' : 'Create Folder';
      $('#collection-name-input').value = target ? target.title : '';
      const lockCheck = $('#collection-lock-check');
      if (lockCheck) lockCheck.checked = Boolean(target?.locked);

      selectColSwatchesAndIcon(
        target?.hex || '#47e393',
        target?.tone || 'mint',
        target?.icon || 'folder'
      );

      const delBtn = $('#delete-collection-btn');
      if (delBtn) delBtn.hidden = !target || Boolean(target.isBase);

      const vaultTools = $('#collection-vault-tools');
      const meta = readVaultMeta();
      if (vaultTools) {
        vaultTools.hidden = !meta?.pinWrappedDek;
        const bioBtn = $('#col-enroll-bio-btn');
        if (bioBtn && meta?.pinWrappedDek) {
          const vault = await getVaultModule();
          const sup = await vault.isBiometricSupported();
          const enrolled = sup ? await vault.hasBiometricEnrolled(owner()) : false;
          bioBtn.hidden = !sup;
          bioBtn.textContent = enrolled ? 'Fingerprint / Face Active ✓' : 'Enable Fingerprint / Face';
        }
      }

      colDialog.showModal();
      $('#collection-name-input')?.focus();
    }

    $('#new-folder-btn')?.addEventListener('click', () => void openCollectionEditor(null), { signal: sig });
    $('#close-collection')?.addEventListener('click', () => colDialog?.close(), { signal: sig });

    document.querySelectorAll('#collection-swatches .col-swatch').forEach((sw) => {
      sw.addEventListener('click', () => {
        document.querySelectorAll('#collection-swatches .col-swatch').forEach((x) => x.classList.remove('selected'));
        sw.classList.add('selected');
        pickedColTone = sw.dataset.tone || 'mint';
        pickedColHex = sw.dataset.hex || '#47e393';
      }, { signal: sig });
    });

    document.querySelectorAll('#collection-icons .col-icon-btn').forEach((ib) => {
      ib.addEventListener('click', () => {
        document.querySelectorAll('#collection-icons .col-icon-btn').forEach((x) => x.classList.remove('selected'));
        ib.classList.add('selected');
        pickedColIcon = ib.dataset.icon || 'folder';
      }, { signal: sig });
    });

    $('#col-change-pin-btn')?.addEventListener('click', () => {
      colDialog?.close();
      openVaultPrompt({
        mode: 'change-cur',
        title: 'Change Master PIN',
        subtitle: 'Enter your current Master PIN first.',
        onSuccess: () => {
          const hint = $('#notes-collections-hint');
          if (hint) hint.textContent = 'MASTER PIN UPDATED ✓';
        }
      });
    }, { signal: sig });

    $('#col-enroll-bio-btn')?.addEventListener('click', () => {
      colDialog?.close();
      openVaultPrompt({
        mode: 'verify',
        title: 'Enable Biometric Unlock',
        subtitle: 'Confirm your Master PIN to link Fingerprint / Face ID.',
        onSuccess: async () => {
          const meta = readVaultMeta();
          if (!meta || !transientSetupPin) return;
          try {
            const vault = await getVaultModule();
            await vault.enrollBiometricUnlock(owner(), meta, transientSetupPin);
          } catch {}
          transientSetupPin = '';
        }
      });
    }, { signal: sig });

    $('#delete-collection-btn')?.addEventListener('click', async () => {
      if (!editingColId) return;
      const col = getAllCollections().find((c) => c.id === editingColId);
      if (!col || col.isBase) return;
      if (!confirm(`Delete folder "${col.title}"? Notes inside will move safely to Unsorted.`)) return;

      const finishDelete = async () => {
        const cols = getAllCollections();
        const colMap = readNoteFolderMap();
        const unsorted = cols.find((c) => c.id === 'unsorted') || BASE_COLLECTIONS[0];
        const inFolder = viewNotes.filter((n) => resolveCollectionForNote(n, cols, colMap) === col.id);
        for (const item of inFolder) {
          await savePlainOrEncryptedNote({ ...item, updatedAt: new Date().toISOString() }, unsorted);
        }
        const nextList = readCustomCollections().filter((c) => c.id !== col.id);
        writeCustomCollections(nextList);
        colDialog?.close();
        if (activeWorkspaceColId === col.id) closeFolderWorkspace(false);
        await render();
      };

      if (col.locked && !sessionDek) {
        colDialog?.close();
        await ensureVaultReadyAndUnlocked(finishDelete);
      } else {
        await finishDelete();
      }
    }, { signal: sig });

    colForm?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const nameVal = ($('#collection-name-input')?.value || '').trim();
      if (!nameVal) return;
      const wantLock = Boolean($('#collection-lock-check')?.checked);
      const now = new Date().toISOString();

      if (editingColId) {
        const existing = getAllCollections().find((c) => c.id === editingColId);
        if (!existing) return;
        if (existing.isBase) {
          const ov = readBaseOverrides();
          ov[existing.id] = {
            ...(ov[existing.id] || {}),
            title: nameVal.slice(0, 28),
            tone: pickedColTone,
            hex: pickedColHex,
            icon: pickedColIcon,
            updatedAt: now
          };
          writeBaseOverrides(ov);
        } else {
          const list = readCustomCollections().map((c) => (
            c.id === existing.id
              ? { ...c, title: nameVal.slice(0, 28), tone: pickedColTone, hex: pickedColHex, icon: pickedColIcon, updatedAt: now }
              : c
          ));
          writeCustomCollections(list);
        }
        colDialog?.close();
        if (Boolean(existing.locked) !== wantLock) {
          await applyFolderLockState(existing.id, wantLock);
        } else {
          await render();
        }
        return;
      }

      const newId = 'col-' + Date.now().toString(36);
      const list = readCustomCollections();
      list.push({
        id: newId,
        title: nameVal.slice(0, 28),
        tone: pickedColTone,
        hex: pickedColHex,
        icon: pickedColIcon,
        locked: false,
        updatedAt: now
      });
      writeCustomCollections(list);
      colDialog?.close();

      const allCols = getAllCollections();
      quickTargetIdx = Math.max(0, allCols.length - 1);
      if (wantLock) {
        await applyFolderLockState(newId, true);
      } else {
        await render();
      }
    }, { signal: sig });

    // Close open 3D folder peek when clicking outside folders
    document.addEventListener('pointerdown', (e) => {
      resetVaultIdleTimer();
      const insideFolder = folderInstances.some((inst) => inst.host.contains(e.target));
      const insideUi = e.target.closest?.('.notes-dialog, .notes-quick-capture, #notes-clear-folder-filter');
      if (!insideFolder && !insideUi && folderInstances.some((inst) => inst.isOpen)) {
        folderInstances.forEach((inst) => { inst.isOpen = false; inst.syncInteractivity(); });
        wakeFolders();
      }
    }, { signal: sig });

    document.addEventListener('keydown', () => resetVaultIdleTimer(), { signal: sig });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) sealVaultSession();
    }, { signal: sig });

    // Photo & Voice Attachments in Rich Notepad
    $('#note-image')?.addEventListener('change', (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      if (!f.type.startsWith('image/') || f.size > 5 * 1024 * 1024) {
        $('#attachment-status').textContent = 'Please choose an image under 5 MB.';
        return;
      }
      photo = f;
      syncNotepadMediaTray();
      markNotepadDirty();
      $('#attachment-status').textContent = 'Photo attached: ' + f.name;
    }, { signal: sig });

    $('#record-audio')?.addEventListener('click', async () => {
      const recBtn = $('#record-audio');
      if (recorder?.state === 'recording') {
        recorder.stop();
        recBtn?.classList.remove('is-recording');
        $('#record-label').textContent = 'Voice';
        return;
      }
      if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
        $('#attachment-status').textContent = 'Recording requires a supported browser and HTTPS.';
        return;
      }
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const chunks = [];
        recorder = new MediaRecorder(stream);
        recorder.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
        recorder.onstop = () => {
          stream?.getTracks().forEach((t) => t.stop());
          stream = null;
          recBtn?.classList.remove('is-recording');
          if (disposed) return;
          const blob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' });
          if (blob.size > 8 * 1024 * 1024) {
            $('#attachment-status').textContent = 'Voice note too large (8 MB maximum).';
            return;
          }
          audioBlob = blob;
          syncNotepadMediaTray();
          markNotepadDirty();
          $('#attachment-status').textContent = 'Voice memo ready · Save to keep.';
          $('#record-label').textContent = 'Voice';
        };
        recorder.start();
        recBtn?.classList.add('is-recording');
        $('#record-label').textContent = 'Stop';
        $('#attachment-status').textContent = 'Recording voice… tap Stop when done.';
      } catch (e) {
        $('#attachment-status').textContent = 'Microphone unavailable: ' + e.message;
      }
    }, { signal: sig });

    $('#delete-note')?.addEventListener('click', async () => {
      if (!editing || !confirm('Delete this note?')) return;
      await query('delete', editing.id);
      setNoteFolderMapping(editing.id, null);
      recordMutation(editing.id, 'delete');
      closeNotepad(true);
      await render();
    }, { signal: sig });

    $('#notes-search')?.addEventListener('input', renderNotesListOnly, { signal: sig });
    document.querySelectorAll('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        filter = btn.dataset.filter;
        document.querySelectorAll('[data-filter]').forEach((x) => x.classList.toggle('selected', x === btn));
        renderNotesListOnly();
      }, { signal: sig });
    });
    window.addEventListener('habitarc-auth-state-changed', () => {
      sealVaultSession();
      void render();
    }, { signal: sig });
    window.addEventListener('habitarc:data-changed', () => void render(), { signal: sig });

    let resizeTimer = 0;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => renderFolders(viewNotes), 150);
    }, { signal: sig });

    function cleanup() {
      disposed = true;
      sessionDek = null;
      transientSetupPin = '';
      clearTimeout(vaultIdleTimer);
      decryptedCache.clear();
      cancelAnimationFrame(folderRaf);
      folderRaf = 0;
      clearTimeout(resizeTimer);
      sync?.stop?.();
      lifecycle.abort();
      stopMedia();
      clearMediaPreviews();
      urls.forEach((url) => URL.revokeObjectURL(url));
      urls = [];
      if (colDialog?.open) colDialog.close();
      if (vaultDialog?.open) vaultDialog.close();
    }
    active = { grid, cleanup };

    void import('./notes-cloud.js').then(({ createNotesSync }) => {
      if (disposed) return;
      sync = createNotesSync({
        list: () => query('list'),
        get: (id) => query('get', id),
        save: (note) => query('save', note),
        remove: (id) => query('delete', id),
        owner,
        onUpdate: () => void render(),
        onStatus: ({ message, state, pending }) => {
          const target = $('#notes-storage-label');
          if (target) {
            target.textContent = message;
            target.dataset.syncState = state;
            target.title = pending ? pending + ' pending change(s)' : message;
          }
        }
      });
      void sync.start();
    }).catch((error) => {
      console.warn('HabitArc: cloud Notes module unavailable:', error);
    });

    void render();

    const captureRequested = new URLSearchParams(location.search).get('capture') === '1';
    let capturedTitle = '';
    if (captureRequested) {
      try {
        const uid = owner(), key = 'habitarc_command_capture:' + uid;
        const draft = JSON.parse(sessionStorage.getItem(key) || 'null');
        sessionStorage.removeItem(key);
        if (draft?.owner === uid && Date.now() - draft.savedAt < 5 * 60000) capturedTitle = String(draft.title || '').slice(0, 100);
      } catch {}
    }
    if (captureRequested && capturedTitle) {
      open();
      $('#note-title').value = capturedTitle;
    }
    const linkedId = new URLSearchParams(location.search).get('note');
    if (!capturedTitle && linkedId) {
      void query('list').then((notes) => {
        if (disposed || !grid.isConnected) return;
        const matching = notes.find((note) => note.id === linkedId && note.owner === owner());
        if (matching && !isEncRaw(matching)) open(matching);
      }).catch(() => {});
    } else if (!capturedTitle && new URLSearchParams(location.search).has('date')) {
      open();
    }
  }

  window.HabitArcNotesStudio = {
    mount,
    unmount() { active?.cleanup(); active = null; }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, { once: true });
  else mount();
})();

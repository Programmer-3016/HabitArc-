(() => {
  'use strict';

  const TAU = Math.PI * 2;
  const STEP = 1 / 240;
  const MAX_FOLDER_ITEMS = 6;
  const FLAP_REST = [
    { x: -0.18, rise: 0.04, r: -3.2 },
    { x: 0.02, rise: 0.08, r: 0.8 },
    { x: 0.19, rise: 0.03, r: 3.4 },
    { x: -0.09, rise: 0.10, r: -1.8 },
    { x: 0.11, rise: 0.09, r: 2.2 },
    { x: 0.0, rise: 0.11, r: -0.5 }
  ];
  const SPREAD_TURN = [-5.5, -1.8, 2.2, 5.8, -3.5, 4.2];
  const SPREAD_DROP = [0.04, -0.02, -0.01, 0.045, 0.02, 0.03];
  const FLAP_ANGLES = { open: -64, receive: -32, peek: -16, rest: 0 };

  const BASE_COLLECTIONS = [
    {
      id: 'unsorted',
      title: 'Unsorted',
      short: 'Unsorted',
      tone: 'white',
      hex: '#94a3b8',
      iconSvg: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/></svg>',
      starter: { title: 'Quick Inbox Idea', body: 'Drop links, book quotes, or fleeting thoughts here.' }
    },
    {
      id: 'watch',
      title: 'Must Watch',
      short: 'Watch',
      tone: 'mint',
      hex: '#47e393',
      iconSvg: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
      starter: { title: 'Morning Sunlight Protocol', body: '10 mins outdoor light within 30m of waking.' }
    },
    {
      id: 'learning',
      title: 'Learning & Research',
      short: 'Learning',
      tone: 'peach',
      hex: '#fcd34d',
      iconSvg: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z"/></svg>',
      starter: { title: 'Deep Work Rituals', body: 'Phone in another room + 45m single-task sprint.' }
    },
    {
      id: 'sparks',
      title: 'Habit Sparks',
      short: 'Sparks',
      tone: 'lavender',
      hex: '#a78bfa',
      isNew: true,
      iconSvg: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
      starter: { title: '2-Minute Rescue Rule', body: 'Never miss twice: 1 page counts on hectic days.' }
    }
  ];

  const TONE_TO_COL = { white: 'unsorted', mint: 'watch', peach: 'learning', lavender: 'sparks' };
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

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
  function snap(item, val) {
    item.value = val;
    item.velocity = 0;
  }

  let active = null;

  function mount() {
    const $ = (s) => document.querySelector(s);
    const grid = $('#notes-grid');
    const dialog = $('#note-dialog');
    const form = $('#note-form');
    if (!grid || !dialog || !form) return;
    if (active?.grid === grid) return;
    active?.cleanup();

    const lifecycle = new AbortController();
    const sig = lifecycle.signal;
    const reducedMotion = Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches);
    let disposed = false;
    let dbPromise;
    let filter = 'all';
    let folderFilter = null;
    let editing = null;
    let photo = null;
    let audioBlob = null;
    let recorder = null;
    let stream = null;
    let urls = [];
    let sync = null;
    let cachedNotes = [];
    let quickTargetIdx = 2; // defaults to Learning & Research
    let pendingDropCollectionId = null;

    const owner = () => window.HabitArc?.getAuthUser?.()?.uid || localStorage.getItem('habitarc_active_uid') || 'local';
    const escape = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    function customCollectionsKey() { return 'habitarc_note_collections:' + owner(); }
    function noteFolderMapKey() { return 'habitarc_note_colmap:' + owner(); }

    function readCustomCollections() {
      try {
        const parsed = JSON.parse(localStorage.getItem(customCollectionsKey()) || '[]');
        return Array.isArray(parsed) ? parsed : [];
      } catch { return []; }
    }
    function writeCustomCollections(list) {
      try { localStorage.setItem(customCollectionsKey(), JSON.stringify(list)); } catch {}
    }
    function readNoteFolderMap() {
      try {
        const parsed = JSON.parse(localStorage.getItem(noteFolderMapKey()) || '{}');
        return parsed && typeof parsed === 'object' ? parsed : {};
      } catch { return {}; }
    }
    function setNoteFolderMapping(noteId, colId) {
      try {
        const map = readNoteFolderMap();
        if (colId) map[noteId] = colId;
        else delete map[noteId];
        localStorage.setItem(noteFolderMapKey(), JSON.stringify(map));
      } catch {}
    }

    function getAllCollections() {
      const customs = readCustomCollections().map((c) => ({
        id: c.id,
        title: c.title,
        short: String(c.title || 'Folder').split(/\s+/)[0].slice(0, 12),
        tone: ['lavender', 'mint', 'peach', 'white'].includes(c.tone) ? c.tone : 'mint',
        hex: c.hex || '#47e393',
        iconSvg: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/></svg>',
        starter: { title: `${c.title} Note`, body: 'Tap to capture your first note inside this collection.' }
      }));
      return [...BASE_COLLECTIONS, ...customs];
    }

    function resolveCollectionForNote(note, cols, colMap) {
      const mapped = colMap[note.id] || note.collectionId;
      if (mapped && cols.some((c) => c.id === mapped)) return mapped;
      return TONE_TO_COL[note.color] || 'unsorted';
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

    function stopMedia() {
      if (recorder?.state === 'recording') recorder.stop();
      stream?.getTracks().forEach((t) => t.stop());
      stream = null;
    }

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

    function createFolderWidget(slotEl, colDef, colNotes, colIdx, totalCols) {
      const widthPx = Math.max(142, Math.min(230, slotEl.clientWidth || 168));
      const g = measureFolder(widthPx);
      const rgb = hexToRgb(colDef.hex);
      const tabTop = rgbStr(mixRgb(rgb, [255, 255, 255], 0.08));
      const pocketBot = rgbStr(mixRgb(rgb, [0, 0, 0], 0.16));
      const pathStr = backPath(g);

      const displayItems = colNotes.slice(0, MAX_FOLDER_ITEMS).map((n) => ({
        id: n.id,
        title: n.title,
        body: n.body || (n.photo ? 'Attached photo' : n.audio ? 'Voice memo' : 'Tap to view or edit'),
        tag: n.pinned ? 'PINNED' : n.audio ? 'VOICE' : n.photo ? 'PHOTO' : 'NOTE',
        realNote: n,
        isStarter: false
      }));

      const host = document.createElement('div');
      host.className = 'neo-folder-root';
      host.dataset.colId = colDef.id;
      host.style.cssText = `position:relative;width:${g.w}px;height:${g.totalH}px;user-select:none;-webkit-tap-highlight-color:transparent;z-index:5;`;

      const stage = document.createElement('div');
      stage.setAttribute('role', 'button');
      stage.setAttribute('tabindex', '0');
      stage.setAttribute('aria-expanded', 'false');
      stage.setAttribute('aria-label', `${colDef.title} collection (${colNotes.length} notes)`);
      stage.style.cssText = `position:absolute;inset:0;perspective:${Math.round(Math.max(g.w, g.h) * 5.2)}px;perspective-origin:${g.w / 2}px ${g.tabH + g.h / 2}px;cursor:pointer;outline:none;`;

      const shadowEl = document.createElement('div');
      shadowEl.style.cssText = `position:absolute;left:3.5px;top:${g.tabH + 3.5}px;width:${g.w}px;height:${g.h}px;border-radius:${g.r}px;background:var(--rpg-shadow-ink,#121215);pointer-events:none;z-index:1;transform-origin:top left;`;

      const backEl = document.createElement('div');
      backEl.style.cssText = `position:absolute;left:0;top:0;width:${g.w}px;height:${g.totalH}px;transform-origin:top left;will-change:transform;z-index:4;pointer-events:none;`;
      const gradId = `nfgrad-${colDef.id}-${Math.random().toString(36).slice(2, 6)}`;
      const emptyPocketHint = colNotes.length === 0
        ? `<text x="${(g.w / 2).toFixed(1)}" y="${(g.tabH + g.h * 0.42).toFixed(1)}" text-anchor="middle" fill="rgba(18,18,21,0.42)" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="800" letter-spacing="0.06em">EMPTY FOLDER</text>`
        : '';
      backEl.innerHTML = `<svg width="${g.w}" height="${g.totalH}" viewBox="0 0 ${g.w} ${g.totalH}" style="overflow:visible;display:block;"><defs><linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${tabTop}"/><stop offset="34%" stop-color="${colDef.hex}"/><stop offset="100%" stop-color="${pocketBot}"/></linearGradient></defs><path d="${pathStr}" fill="url(#${gradId})" stroke="#121215" stroke-width="2.1" stroke-linejoin="round"/>${emptyPocketHint}</svg>`;

      const itemsHost = document.createElement('div');
      itemsHost.style.cssText = 'position:absolute;inset:0;z-index:12;pointer-events:none;';

      const frontEl = document.createElement('div');
      frontEl.style.cssText = `position:absolute;left:0;top:0;width:${g.w}px;height:${g.frontH}px;transform-origin:top left;will-change:transform;z-index:40;border-radius:${g.r}px;background:var(--paper,#ffffff);border:2.1px solid #121215;padding:10px 11px;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;box-shadow:inset 0 1px 0 rgba(255,255,255,0.5);`;
      const countLabel = `${colNotes.length} ${colNotes.length === 1 ? 'note' : 'notes'}`;
      frontEl.innerHTML = `
        <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:6px;position:relative;z-index:2;">
          <span style="width:34px;height:34px;border-radius:9px;background:${colDef.hex};border:1.9px solid #121215;box-shadow:2px 2px 0 #121215;display:grid;place-items:center;color:#121215;flex-shrink:0;">${colDef.iconSvg}</span>
          <div style="display:flex;align-items:center;gap:4px;">
            <span class="nf-cnt" style="font-family:var(--head);font-size:11px;font-weight:700;color:var(--muted);white-space:nowrap;">${escape(countLabel)}</span>
            ${colDef.isNew ? '<span style="padding:1.5px 5px;border-radius:5px;background:#f43f5e;color:#fff;font-family:var(--mono);font-size:8px;font-weight:800;">NEW</span>' : ''}
          </div>
        </div>
        <div style="display:flex;align-items:flex-end;justify-content:space-between;gap:4px;position:relative;z-index:2;">
          <span style="font-family:var(--head);font-size:13.5px;font-weight:800;letter-spacing:-0.025em;line-height:1.15;color:var(--ink);">${escape(colDef.title)}</span>
          <span class="nf-state-lbl" style="font-family:var(--mono);font-size:8px;font-weight:800;color:var(--muted);opacity:0;transition:opacity 0.16s ease;">CLOSE</span>
        </div>
        <span class="nf-sheen" style="position:absolute;inset:0;pointer-events:none;z-index:1;"></span>
      `;
      const sheenEl = frontEl.querySelector('.nf-sheen');
      const stateLblEl = frontEl.querySelector('.nf-state-lbl');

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
        isOpen: folderFilter === colDef.id,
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
          if (stateLblEl) stateLblEl.style.opacity = this.isOpen ? '1' : '0';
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
              ? `${colDef.title.toUpperCase()} · TAP NOTE OR DRAG`
              : 'TAP TO FAN · DRAG TO MOVE';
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
          else if (this.receiving || this.simTime < this.receiveUntil) phase = 'receive';
          else if (this.hovered) phase = 'peek';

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

          // Commit matrix3d transforms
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
        const docEl = e.target.closest?.('.neo-folder-doc');
        if (inst.isOpen && docEl && itemsHost.contains(docEl)) {
          const idx = Number(docEl.dataset.docIdx);
          const entry = displayItems[idx];
          const st = itemStates[idx];
          if (entry && !entry.isStarter && st) {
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
            const updatedNote = {
              ...movedEntry.realNote,
              color: targetCol.tone,
              updatedAt: new Date().toISOString()
            };
            setNoteFolderMapping(updatedNote.id, targetCol.id);
            pendingDropCollectionId = targetCol.id;
            folderFilter = null;
            await query('save', updatedNote);
            recordMutation(updatedNote.id, 'upsert');
            const hint = $('#notes-collections-hint');
            if (hint) hint.textContent = `MOVED TO ${targetCol.title.toUpperCase()} ✓`;
            await render();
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
        const docEl = e.target.closest?.('.neo-folder-doc');
        if (inst.isOpen && docEl && itemsHost.contains(docEl)) {
          e.stopPropagation();
          const idx = Number(docEl.dataset.docIdx);
          const entry = displayItems[idx];
          if (entry?.realNote) {
            open(entry.realNote);
          } else if (entry?.isStarter) {
            open(null, colDef.id, entry.title, entry.body);
          }
          return;
        }
        inst.setOpen(!inst.isOpen);
      }, { signal: sig });

      stage.addEventListener('keydown', (e) => {
        if (e.target === stage && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          inst.setOpen(!inst.isOpen);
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
        sel.innerHTML = cols.map((c) => `<option value="${escape(c.id)}">${escape(c.title)}</option>`).join('');
        if (curVal && cols.some((c) => c.id === curVal)) sel.value = curVal;
      }
      const qcPill = $('#notes-quick-folder-pill');
      if (qcPill && cols.length) {
        const activeCol = cols[quickTargetIdx % cols.length] || cols[0];
        qcPill.textContent = activeCol.short;
        qcPill.style.backgroundColor = activeCol.hex;
      }
    }

    function renderFolders(allNotes) {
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
        const colNotes = allNotes
          .filter((n) => resolveCollectionForNote(n, cols, colMap) === colDef.id)
          .sort((a, b) => Number(b.pinned) - Number(a.pinned) || String(b.updatedAt).localeCompare(String(a.updatedAt)));
        const inst = createFolderWidget(slot, colDef, colNotes, idx, cols.length);
        folderInstances.push(inst);
      });
      wakeFolders();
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
      const items = cachedNotes
        .filter((n) => {
          const matchesType = filter === 'all'
            || (filter === 'image' && n.photo)
            || (filter === 'audio' && n.audio)
            || (filter === 'text' && !n.photo && !n.audio);
          const matchesFolder = !folderFilter || resolveCollectionForNote(n, cols, colMap) === folderFilter;
          const matchesTerm = !term || (n.title + ' ' + n.body).toLowerCase().includes(term);
          return matchesType && matchesFolder && matchesTerm;
        })
        .sort((a, b) => Number(b.pinned) - Number(a.pinned) || String(b.updatedAt).localeCompare(String(a.updatedAt)));

      if (!items.length) {
        grid.innerHTML = '<div class="notes-empty"><span class="material-symbols-outlined">sticky_note_2</span><h3>Nothing here yet</h3><p>Type a quick note above or tap a Collection folder to start.</p></div>';
        return;
      }

      grid.replaceChildren();
      const palette = ['lavender', 'mint', 'peach', 'white'];
      items.forEach((n, idx) => {
        const card = document.createElement('article');
        card.className = n.pinned ? 'note-card is-pinned-card' : 'note-card';
        const colId = resolveCollectionForNote(n, cols, colMap);
        const colObj = colById.get(colId);
        const tone = n.pinned ? 'lavender' : n.audio ? 'mint' : n.photo ? 'peach' : (n.color || palette[idx % palette.length]);
        card.dataset.color = tone;
        card.style.animationDelay = `${Math.min(idx * 28, 180)}ms`;
        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', 'Edit ' + n.title);

        const badgeLabel = n.pinned ? 'PINNED' : n.audio ? 'VOICE' : n.photo ? 'PHOTO' : (colObj ? colObj.short.toUpperCase() : 'NOTE');
        const shortDate = new Date(n.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }).toUpperCase();
        card.innerHTML =
          '<div class="note-card-top"><span class="note-card-type">' + escape(badgeLabel) + '</span><span class="note-card-date">' + escape(shortDate) + '</span></div>' +
          '<h3>' + escape(n.title) + '</h3>' +
          (n.body ? '<p>' + escape(n.body) + '</p>' : '');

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
        card.addEventListener('click', () => open(n));
        card.addEventListener('keydown', (e) => {
          if (e.target === card && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            open(n);
          }
        });
        grid.append(card);
      });
    }

    async function render() {
      if (disposed || !grid.isConnected) return;
      try {
        const all = (await query('list')).filter((n) => n.owner === owner());
        if (disposed || !grid.isConnected) return;
        cachedNotes = all;
        const countEl = $('#notes-count');
        if (countEl) countEl.textContent = String(all.length);
        const savedBadge = $('#notes-saved-badge');
        if (savedBadge) savedBadge.textContent = `${all.length} SAVED`;
        renderFolders(all);
        renderNotesListOnly();
      } catch (e) {
        grid.innerHTML = '<div class="notes-empty">Could not load notes: ' + escape(e.message) + '</div>';
      }
    }

    function open(note = null, presetCollectionId = null, presetTitle = '', presetBody = '') {
      editing = note;
      photo = note?.photo || null;
      audioBlob = note?.audio || null;
      form.reset();
      $('#note-title').value = note?.title || presetTitle || '';
      $('#note-body').value = note?.body || presetBody || '';
      const pinBox = $('#note-pinned');
      if (pinBox) pinBox.checked = Boolean(note?.pinned);

      const cols = getAllCollections();
      syncCollectionSelectAndPill(cols);
      const colSel = $('#note-collection');
      if (colSel) {
        const colMap = readNoteFolderMap();
        const chosenCol = note
          ? resolveCollectionForNote(note, cols, colMap)
          : (presetCollectionId || folderFilter || (cols[quickTargetIdx % cols.length]?.id) || 'learning');
        if (cols.some((c) => c.id === chosenCol)) colSel.value = chosenCol;
      }

      $('#note-date').value =
        note?.date ||
        (note?.createdAt ? String(note.createdAt).slice(0, 10) : '') ||
        new URLSearchParams(location.search).get('date') ||
        new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
      $('#dialog-title').textContent = note ? 'Edit note' : 'Create a note';
      $('#delete-note').hidden = !note;
      $('#attachment-status').textContent = [photo ? 'Photo attached' : '', audioBlob ? 'Voice note attached' : ''].filter(Boolean).join(' · ');
      dialog.showModal();
      $('#note-title').focus();
    }

    $('#new-note')?.addEventListener('click', () => open(), { signal: sig });
    $('#close-note')?.addEventListener('click', () => { stopMedia(); dialog.close(); }, { signal: sig });

    // Tuckii Quick-Capture Bar (routes to open collection, or Unsorted by default)
    $('#notes-quick-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const qcInp = $('#notes-quick-input');
      const raw = (qcInp?.value || '').trim();
      const cols = getAllCollections();
      const targetCol = (folderFilter && cols.find((c) => c.id === folderFilter)) || BASE_COLLECTIONS[0];
      if (!raw) {
        open(null, targetCol.id);
        return;
      }
      const plusBtn = $('#notes-quick-add-btn');
      plusBtn?.classList.add('is-pressing');
      setTimeout(() => plusBtn?.classList.remove('is-pressing'), 160);

      const now = new Date().toISOString();
      const todayIso = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
      const isUrl = /^https?:\/\//i.test(raw);
      const title = isUrl ? raw.replace(/^https?:\/\/(www\.)?/i, '').slice(0, 64) : raw.slice(0, 100);
      const body = isUrl ? raw : '';
      const note = {
        id: crypto.randomUUID(),
        owner: owner(),
        title,
        body,
        date: todayIso,
        photo: null,
        audio: null,
        cloudHasPhoto: false,
        cloudHasAudio: false,
        pinned: false,
        color: targetCol.tone,
        createdAt: now,
        updatedAt: now
      };
      setNoteFolderMapping(note.id, targetCol.id);
      pendingDropCollectionId = targetCol.id;
      folderFilter = null;
      if (qcInp) qcInp.value = '';
      try {
        await query('save', note);
        recordMutation(note.id, 'upsert');
        const hint = $('#notes-collections-hint');
        if (hint) hint.textContent = `SAVED INTO ${targetCol.title.toUpperCase()} ✓`;
        await render();
      } catch (err) {
        console.warn('Quick note save failed:', err);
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

    // Create Custom Collection Dialog
    const colDialog = $('#collection-dialog');
    const colForm = $('#collection-form');
    let pickedColTone = 'mint';
    let pickedColHex = '#47e393';

    $('#new-folder-btn')?.addEventListener('click', () => {
      if (!colDialog) return;
      colForm?.reset();
      colDialog.showModal();
      $('#collection-name-input')?.focus();
    }, { signal: sig });

    $('#close-collection')?.addEventListener('click', () => colDialog?.close(), { signal: sig });

    document.querySelectorAll('#collection-swatches .col-swatch').forEach((sw) => {
      sw.addEventListener('click', () => {
        document.querySelectorAll('#collection-swatches .col-swatch').forEach((x) => x.classList.remove('selected'));
        sw.classList.add('selected');
        pickedColTone = sw.dataset.tone || 'mint';
        pickedColHex = sw.dataset.hex || '#47e393';
      }, { signal: sig });
    });

    colForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameVal = ($('#collection-name-input')?.value || '').trim();
      if (!nameVal) return;
      const list = readCustomCollections();
      const newCol = {
        id: 'col-' + Date.now().toString(36),
        title: nameVal.slice(0, 28),
        tone: pickedColTone,
        hex: pickedColHex
      };
      list.push(newCol);
      writeCustomCollections(list);
      colDialog?.close();
      const allCols = getAllCollections();
      quickTargetIdx = Math.max(0, allCols.length - 1);
      renderFolders(cachedNotes);
    }, { signal: sig });

    // Close open 3D folder when clicking outside folders
    document.addEventListener('pointerdown', (e) => {
      const insideFolder = folderInstances.some((inst) => inst.host.contains(e.target));
      const insideUi = e.target.closest?.('.notes-dialog, .notes-quick-capture, #notes-clear-folder-filter');
      if (!insideFolder && !insideUi && folderInstances.some((inst) => inst.isOpen)) {
        folderInstances.forEach((inst) => { inst.isOpen = false; inst.syncInteractivity(); });
        wakeFolders();
      }
    }, { signal: sig });

    // Photo & Voice Attachments + Note Dialog Submit
    $('#note-image')?.addEventListener('change', (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      if (!f.type.startsWith('image/') || f.size > 5 * 1024 * 1024) {
        $('#attachment-status').textContent = 'Please choose an image under 5 MB.';
        return;
      }
      photo = f;
      $('#attachment-status').textContent = 'Photo attached: ' + f.name;
    }, { signal: sig });

    $('#record-audio')?.addEventListener('click', async () => {
      if (recorder?.state === 'recording') {
        recorder.stop();
        $('#record-label').textContent = 'Record voice';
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
          if (disposed) return;
          const blob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' });
          if (blob.size > 8 * 1024 * 1024) {
            $('#attachment-status').textContent = 'Voice note too large (8 MB maximum).';
            return;
          }
          audioBlob = blob;
          $('#attachment-status').textContent = 'Voice note recorded. Save the note to keep it.';
          $('#record-label').textContent = 'Record voice';
        };
        recorder.start();
        $('#record-label').textContent = 'Stop recording';
        $('#attachment-status').textContent = 'Recording… tap Stop when finished.';
      } catch (e) {
        $('#attachment-status').textContent = 'Microphone unavailable: ' + e.message;
      }
    }, { signal: sig });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (recorder?.state === 'recording') {
        recorder.stop();
        $('#attachment-status').textContent = 'Wait for the recording to finish, then save.';
        return;
      }
      const title = $('#note-title').value.trim();
      if (!title) return;
      const cols = getAllCollections();
      const chosenColId = $('#note-collection')?.value || 'learning';
      const chosenCol = cols.find((c) => c.id === chosenColId) || BASE_COLLECTIONS[2];
      const now = new Date().toISOString();
      const note = {
        id: editing?.id || crypto.randomUUID(),
        owner: owner(),
        title,
        body: $('#note-body').value.trim(),
        date: $('#note-date').value,
        photo,
        audio: audioBlob,
        cloudHasPhoto: Boolean(editing?.cloudHasPhoto) && photo === editing?.photo,
        cloudHasAudio: Boolean(editing?.cloudHasAudio) && audioBlob === editing?.audio,
        pinned: Boolean($('#note-pinned')?.checked),
        color: chosenCol.tone,
        createdAt: editing?.createdAt || now,
        updatedAt: now
      };
      setNoteFolderMapping(note.id, chosenCol.id);
      if (!editing) pendingDropCollectionId = chosenCol.id;
      try {
        await query('save', note);
        recordMutation(note.id, 'upsert');
        dialog.close();
        await render();
      } catch (err) {
        $('#attachment-status').textContent = 'Save failed: ' + err.message;
      }
    }, { signal: sig });

    $('#delete-note')?.addEventListener('click', async () => {
      if (!editing || !confirm('Delete this note?')) return;
      await query('delete', editing.id);
      setNoteFolderMapping(editing.id, null);
      recordMutation(editing.id, 'delete');
      dialog.close();
      render();
    }, { signal: sig });

    $('#notes-search')?.addEventListener('input', renderNotesListOnly, { signal: sig });
    document.querySelectorAll('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        filter = btn.dataset.filter;
        document.querySelectorAll('[data-filter]').forEach((x) => x.classList.toggle('selected', x === btn));
        renderNotesListOnly();
      }, { signal: sig });
    });
    window.addEventListener('habitarc-auth-state-changed', render, { signal: sig });

    let resizeTimer = 0;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => renderFolders(cachedNotes), 150);
    }, { signal: sig });

    function cleanup() {
      disposed = true;
      cancelAnimationFrame(folderRaf);
      folderRaf = 0;
      clearTimeout(resizeTimer);
      sync?.stop?.();
      lifecycle.abort();
      stopMedia();
      urls.forEach((url) => URL.revokeObjectURL(url));
      urls = [];
      if (dialog.open) dialog.close();
      if (colDialog?.open) colDialog.close();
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
        if (matching) open(matching);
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

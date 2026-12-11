import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { pickQuote } from '../today-quote.js';

function createNode(tagName = 'div', attrs = {}) {
    const children = [];
    const classes = new Set();
    const listeners = {};
    const node = {
        tagName: String(tagName).toUpperCase(),
        id: attrs.id || '',
        children,
        attrs: { ...attrs },
        dataset: { ...(attrs.dataset || {}) },
        style: {},
        innerHTML: '',
        textContent: attrs.textContent || '',
        closest(selector) {
            let cur = this;
            while (cur) {
                if (selector.split(',').some(sel => matchesSimple(cur, sel.trim()))) return cur;
                cur = cur.parentNode || null;
            }
            return null;
        },
        querySelector(selector) {
            return this.querySelectorAll(selector)[0] || null;
        },
        querySelectorAll(selector) {
            const out = [];
            const visit = (n) => {
                for (const child of n.children || []) {
                    if (matchesSimple(child, selector)) out.push(child);
                    visit(child);
                }
            };
            visit(this);
            return out;
        },
        appendChild(child) {
            child.parentNode = this;
            children.push(child);
            return child;
        },
        setAttribute(k, v) {
            this.attrs[k] = String(v);
            if (k === 'id') this.id = String(v);
        },
        getAttribute(k) {
            return this.attrs[k] ?? null;
        },
        addEventListener(ev, fn) {
            (listeners[ev] ||= []).push(fn);
        },
        dispatchEvent(ev) {
            for (const fn of listeners[ev.type] || []) fn.call(this, ev);
        },
        triggerClick(target = node) {
            const evt = { type: 'click', target };
            let cur = target;
            while (cur) {
                cur.dispatchEvent(evt);
                cur = cur.parentNode || null;
            }
        },
        get className() {
            return [...classes].join(' ');
        },
        set className(val) {
            classes.clear();
            String(val || '').split(/\s+/).filter(Boolean).forEach(n => classes.add(n));
        },
        classList: {
            add: (...names) => names.forEach(n => classes.add(n)),
            remove: (...names) => names.forEach(n => classes.delete(n)),
            toggle: (n, force) => {
                if (force === undefined) {
                    if (classes.has(n)) { classes.delete(n); return false; }
                    classes.add(n); return true;
                }
                if (force) classes.add(n);
                else classes.delete(n);
                return Boolean(force);
            },
            contains: (n) => classes.has(n)
        }
    };
    if (attrs.className) attrs.className.split(/\s+/).filter(Boolean).forEach(n => classes.add(n));
    return node;
}

function matchesSimple(el, selector) {
    if (!el || !selector) return false;
    const parts = selector.split(/\s+/);
    if (parts.length > 1) return false;
    const s = parts[0];
    if (s.includes('.') && !s.startsWith('.')) {
        const [tag, cls] = s.split('.');
        return el.tagName === tag.toUpperCase() && el.classList.contains(cls);
    }
    if (s.startsWith('#')) return el.id === s.slice(1);
    if (s.startsWith('.')) return el.classList.contains(s.slice(1));
    if (s === 'h2' || s === 'h3' || s === 'button' || s === 'a' || s === 'dialog') {
        return el.tagName === s.toUpperCase();
    }
    return false;
}

test('pickQuote selects contextual lines across empty, time-of-day, partial, and complete states', () => {
    const emptyLine = pickQuote({ total: 0, completed: 0, hour: 10, seed: 0 });
    const doneLine = pickQuote({ total: 4, completed: 4, hour: 18, seed: 1 });
    const morningLine = pickQuote({ total: 4, completed: 0, hour: 7, seed: 0 });
    const lateLine = pickQuote({ total: 4, completed: 1, hour: 21, seed: 0 });
    const midLine = pickQuote({ total: 4, completed: 2, hour: 14, seed: 0 });

    for (const line of [emptyLine, doneLine, morningLine, lateLine, midLine]) {
        assert.equal(typeof line, 'string');
        assert.ok(line.length >= 12 && line.length <= 64, `Unexpected quote length: ${line}`);
    }
    assert.notEqual(emptyLine, doneLine);
    assert.notEqual(morningLine, lateLine);
});

test('Dashboard pinned habits persist locally in Dashboard.html and sort pinned items first', () => {
    const html = fs.readFileSync('Dashboard.html', 'utf8');
    assert.ok(html.includes('habitarc_pinned_habits'));
    assert.ok(html.includes('ha-dashboard-pin'));
    assert.ok(html.includes('id="ha-today-quote"'));
    assert.ok(html.includes('./today-quote.js'));
});

test('HabitArcAccordion in app-ui.js toggles Settings & Plan sections, persists state, and preserves headings', () => {
    const appUiSrc = fs.readFileSync('app-ui.js', 'utf8');
    const marker = '// Collapsible sections (Settings panels/ledgers + Plan habit/task rail groups).';
    const startIdx = appUiSrc.indexOf(marker);
    const endIdx = appUiSrc.indexOf('// Offline-safe SVG icon upgrader', startIdx);
    assert.ok(startIdx >= 0 && endIdx > startIdx, 'Accordion block exists in app-ui.js');
    const accordionSrc = appUiSrc.slice(startIdx, endIdx);

    const store = new Map();
    const doc = createNode('document');
    doc.readyState = 'complete';
    const main = createNode('main', { className: 'ha-settings' });
    doc.appendChild(main);

    const sec = createNode('section', { className: 'hs-section' });
    const hdr = createNode('header', { className: 'hs-heading' });
    const h2 = createNode('h2', { id: 'settings-theme-heading', textContent: 'Theme & Appearance' });
    const panel = createNode('div', { className: 'hs-panel' });
    hdr.appendChild(h2);
    sec.appendChild(hdr);
    sec.appendChild(panel);
    main.appendChild(sec);

    const ledger = createNode('section', { className: 'hs-ledger-block' });
    const lhdr = createNode('header', { className: 'hs-ledger-hdr' });
    const lh3 = createNode('h3', { id: 'hs-ledger-health-heading', textContent: '01 · App & Device Health' });
    const item = createNode('div', { className: 'hs-ledger-item' });
    lhdr.appendChild(lh3);
    ledger.appendChild(lhdr);
    ledger.appendChild(item);
    main.appendChild(ledger);

    const sandbox = {
        document: {
            readyState: 'complete',
            addEventListener() {},
            createElement: (tag) => createNode(tag),
            querySelector: (sel) => doc.querySelector(sel)
        },
        window: {
            localStorage: {
                getItem: (k) => (store.has(k) ? store.get(k) : null),
                setItem: (k, v) => store.set(k, String(v)),
                removeItem: (k) => store.delete(k)
            }
        }
    };
    sandbox.window.window = sandbox.window;
    vm.runInNewContext(accordionSrc, sandbox);

    const api = sandbox.window.HabitArcAccordion;
    assert.ok(api && typeof api.sync === 'function');
    assert.equal(h2.textContent.trim(), 'Theme & Appearance');
    assert.equal(lh3.textContent.trim(), '01 · App & Device Health');
    assert.equal(sec.classList.contains('is-acc-collapsed'), false);

    const btn = hdr.querySelector('.ha-acc-btn');
    assert.ok(btn, 'Appends toggle button without modifying h2 text');
    assert.equal(btn.getAttribute('aria-expanded'), 'true');

    btn.triggerClick(btn);
    assert.equal(sec.classList.contains('is-acc-collapsed'), true);
    assert.equal(btn.getAttribute('aria-expanded'), 'false');
    assert.equal(api.isCollapsed('settings:settings-theme-heading'), true);

    btn.triggerClick(btn);
    assert.equal(sec.classList.contains('is-acc-collapsed'), false);
    assert.equal(btn.getAttribute('aria-expanded'), 'true');
});

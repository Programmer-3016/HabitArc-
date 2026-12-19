// Presentation-only bridge: keep existing Tailwind token names and let the
// saved data-theme attribute supply their colors on every application page.
(() => {
    // Restore only the active account's theme before the body paints. Auth and
    // data hydration remain in app.js; this never restores another user's data.
    try {
        const uid = localStorage.getItem('habitarc_active_uid');
        const data = JSON.parse(localStorage.getItem(uid ? `habitarc_data:${uid}` : 'habitarc_data') || '{}');
        const s = data?.settings || {};
        const rawTheme = s.theme;
        const theme = (rawTheme && (s.cleanThemeChosen || !['light', 'dark'].includes(rawTheme)))
            ? rawTheme
            : (rawTheme === 'dark' && s.cleanThemeChosen ? 'dark' : 'light');
        if (['light', 'sage', 'dark', 'forest', 'midnight', 'purple', 'ocean', 'sunset'].includes(theme)) {
            const isLight = theme === 'light' || theme === 'sage';
            document.documentElement.setAttribute('data-theme', theme);
            document.documentElement.classList.toggle('dark', !isLight);
            document.documentElement.classList.toggle('light', isLight);
        }
    } catch { /* Storage can be unavailable or corrupt; Paper Light fallback applies below. */
        document.documentElement?.setAttribute?.('data-theme', 'light');
        document.documentElement?.classList?.add('light');
        document.documentElement?.classList?.remove('dark');
    }
    const config = window.tailwind?.config;
    const colors = config?.theme?.extend?.colors;
    if (colors) {
        const themedColors = Object.fromEntries(Object.entries(colors).map(([name, value]) => {
            if (typeof value !== 'string' || !/^#[0-9a-f]{6}$/i.test(value)) return [name, value];
            const rgb = value.slice(1).match(/../g).map(channel => parseInt(channel, 16)).join(' ');
            return [name, `rgb(var(--ha-${name}, ${rgb}) / <alpha-value>)`];
        }));
        window.tailwind.config = {
            ...config,
            theme: { ...config.theme, extend: { ...config.theme.extend, colors: themedColors } },
        };
    }

    const appPages = new Set(['Dashboard.html', 'Habits.html', 'Notes.html', 'Insights.html', 'Leaderboard.html', 'Arc_AI.html', 'Profile.html', 'Settings.html', 'Add_Habit.html', 'Habit_Detail.html']);
    function hasSavedActiveArcChat() {
        try {
            const storage = typeof localStorage !== 'undefined' ? localStorage : null;
            if (!storage) return false;
            const uid = storage.getItem('habitarc_active_uid') || 'local';
            const activeId = String(storage.getItem('habitarc_arc_active_chat:' + uid) || '').trim();
            if (activeId) {
                const rawChats = storage.getItem('habitarc_arc_chats:' + uid);
                if (rawChats) {
                    const list = JSON.parse(rawChats);
                    if (Array.isArray(list)) {
                        return list.some(c => c && c.id === activeId && !c.deleted && Array.isArray(c.turns) && c.turns.length > 0);
                    }
                }
            } else if (!storage.getItem('habitarc_arc_active_meta:' + uid)) {
                const legacyRaw = storage.getItem('habitarc_arc_thread:' + uid);
                if (legacyRaw) {
                    const legacy = JSON.parse(legacyRaw);
                    if (Array.isArray(legacy?.turns) && legacy.turns.length > 0) return true;
                }
            }
        } catch { /* Ignore corrupt storage */ }
        return false;
    }
    if (typeof location === 'object' && location.pathname?.endsWith?.('/Arc_AI.html') && hasSavedActiveArcChat()) {
        document.documentElement?.classList?.add?.('ha-arc-restoring-thread');
    }
    let pageAbortController = typeof AbortController !== 'undefined' ? new AbortController() : null;
    let capturingPageListeners = false;

    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function' && typeof document?.addEventListener === 'function' && pageAbortController) {
        const origWinAdd = window.addEventListener.bind(window);
        const origDocAdd = document.addEventListener.bind(document);
        const PAGE_SCOPED_EVENTS = new Set([
            'habitarc:data-changed',
            'habitarc-auth-state-changed',
            'habitarc:sync-status-changed',
            'habitarc:cloud-sync-error',
            'pagehide',
            'visibilitychange',
        ]);
        // Never attach pageAbortController to Firebase SDK's internal visibilitychange
        // token-refresh listeners or persistent shell ES modules (app.js, arc-sheet.js, stores).
        const PERSISTENT_MODULE_RE = /(?:firebase|gstatic\.com|\/(?:app|app-ui|arc-sheet|task-store|focus-store|notes-cloud|notes-studio|leaderboard|league-store|productivity-hub|push-subscriptions|native-reminders|treasure-art)\.js)/i;
        const shouldScopeToPage = (type) => {
            if (capturingPageListeners) return true;
            const scriptEl = document.currentScript;
            if (scriptEl) return !scriptEl.src;
            if (document.documentElement?.classList?.contains('ha-spa-navigated')) return false;
            if (!PAGE_SCOPED_EVENTS.has(type)) return false;
            const stack = typeof Error === 'function' ? (new Error().stack || '') : '';
            if (stack && PERSISTENT_MODULE_RE.test(stack)) return false;
            return true;
        };
        const withPageSignal = (options) => {
            if (!pageAbortController) return options;
            if (typeof options === 'boolean' || options === undefined) {
                return { capture: Boolean(options), signal: pageAbortController.signal };
            }
            if (typeof options === 'object' && options !== null && !options.signal) {
                return { ...options, signal: pageAbortController.signal };
            }
            return options;
        };
        window.addEventListener = function(type, listener, options) {
            return origWinAdd(type, listener, shouldScopeToPage(type) ? withPageSignal(options) : options);
        };
        document.addEventListener = function(type, listener, options) {
            return origDocAdd(type, listener, shouldScopeToPage(type) ? withPageSignal(options) : options);
        };
    }

    document.addEventListener('DOMContentLoaded', () => {
        const metaColors = {
            dark: '#121215', light: '#47e393', sage: '#47e393',
            forest: '#0b1a14', midnight: '#0c131e', ocean: '#091c24',
            purple: '#171026', sunset: '#231116'
        };
        const syncMetaTheme = () => {
            const active = document.documentElement?.getAttribute('data-theme') || 'light';
            document.querySelector?.('meta[name="theme-color"]')?.setAttribute('content', metaColors[active] || '#47e393');
        };
        syncMetaTheme();
        if (typeof MutationObserver !== 'undefined') {
            new MutationObserver(syncMetaTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
        }

        const DISMISS_KEY = 'habitarc_pwa_banner_dismissed_at';
        const DISMISS_TTL_MS = 7 * 24 * 60 * 60 * 1000;
        function isBannerDismissed() {
            try {
                const ts = Number(localStorage.getItem(DISMISS_KEY) || 0);
                return Number.isFinite(ts) && ts > 0 && (Date.now() - ts) < DISMISS_TTL_MS;
            } catch { return false; }
        }
        function renderInstallBanner() {
            const currentPage = location.pathname.split('/').pop() || 'Dashboard.html';
            const main = document.querySelector('main');
            const existing = document.getElementById('ha-pwa-install-banner');
            // Profile already has its own install row; only Today needs a banner.
            if (currentPage !== 'Dashboard.html' || !main) {
                existing?.remove();
                return;
            }
            const state = window.HabitArcUI?.getPWAInstallState?.();
            if (!state || state.installed || (!state.available && !state.isIOS) || isBannerDismissed()) {
                existing?.remove();
                return;
            }
            if (existing) return;
            const banner = document.createElement('section');
            banner.id = 'ha-pwa-install-banner';
            banner.className = 'ha-pwa-banner';
            if (!state.available && state.isIOS) banner.dataset.ios = 'true';
            banner.setAttribute('aria-label', 'Install HabitArc app');
            banner.innerHTML = `
                <div class="ha-pwa-banner-info">
                    <span class="ha-pwa-banner-badge" aria-hidden="true">
                        <svg width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges">
                            <path fill="#121215" d="M4 1h8v1h1v12h-1v1H4v-1H3V2h1V1zm0 2v9h8V3H4zm3 10h2v1H7v-1z"/>
                            <path fill="#ffffff" d="M4 3h8v9H4z"/>
                            <path fill="#47e393" d="M5 4h6v5H5z"/>
                            <path fill="#121215" d="M7 5h2v1h1v1H9v1H7V7H6V6h1V5zm-1 5h4v1H6z"/>
                        </svg>
                    </span>
                    <div class="min-w-0">
                        <div class="ha-pwa-banner-title">Get HabitArc App</div>
                        <div class="ha-pwa-banner-sub">${state.available ? 'Offline check-ins &amp; home launch' : state.instructions}</div>
                    </div>
                </div>
                <div class="ha-pwa-banner-actions">
                    ${state.available ? '<button type="button" class="ha-pwa-install-cta">Install</button>' : ''}
                    <button type="button" class="ha-pwa-dismiss-btn" aria-label="Dismiss install prompt">&times;</button>
                </div>
            `;
            banner.querySelector('.ha-pwa-install-cta')?.addEventListener('click', async () => {
                await window.HabitArcUI?.promptPWAInstall?.();
                renderInstallBanner();
            });
            banner.querySelector('.ha-pwa-dismiss-btn')?.addEventListener('click', () => {
                try { localStorage.setItem(DISMISS_KEY, String(Date.now())); } catch {}
                banner.remove();
            });
            const dashboardSlot = main.querySelector('[data-dashboard-install]');
            if (dashboardSlot) dashboardSlot.after(banner);
            else main.prepend(banner);
        }

        function syncOnlineBadge() {
            const pill = document.getElementById('ha-offline-pill');
            if (pill) pill.classList.toggle('hidden', navigator.onLine !== false);
        }

        const pageCache = new Map();
        const inFlightPages = new Map();
        const STYLE_ORDER = [
            'dashboard-pixel.css',
            'plan-tasks.css',
            'rescue-mode.css',
            'day-workspace.css',
            'consistency-shield.css',
            'leaderboard.css',
            'notes-studio.css',
            'productivity-hub.css',
            'arc-sheet.css',
        ];
        function appendOrderedStyle(link) {
            const href = link.getAttribute('href') || '';
            const idx = STYLE_ORDER.indexOf(href);
            if (idx !== -1 && document.head) {
                for (let i = idx + 1; i < STYLE_ORDER.length; i++) {
                    const anchor = document.head.querySelector(`link[href="${STYLE_ORDER[i]}"]`);
                    if (anchor) {
                        document.head.insertBefore(link, anchor);
                        return;
                    }
                }
            }
            document.head.appendChild(link);
        }
        function ensureOrderedLink(href, errMessage, getCache, setCache) {
            const existing = document.querySelector(`link[href="${href}"]`);
            if (existing) {
                // Keep canonical cascade order when navigating from pages (e.g. Dashboard -> Habits).
                const idx = STYLE_ORDER.indexOf(href);
                if (idx !== -1 && document.head) {
                    for (let i = idx + 1; i < STYLE_ORDER.length; i++) {
                        const anchor = document.head.querySelector(`link[href="${STYLE_ORDER[i]}"]`);
                        if (anchor && (existing.compareDocumentPosition(anchor) & Node.DOCUMENT_POSITION_PRECEDING)) {
                            document.head.insertBefore(existing, anchor);
                            break;
                        }
                    }
                }
                return Promise.resolve();
            }
            if (getCache()) return getCache();
            const pending = new Promise((resolve, reject) => {
                const link = document.createElement('link');
                link.rel = 'stylesheet';
                link.href = href;
                link.addEventListener('load', resolve, { once: true });
                link.addEventListener('error', () => {
                    link.remove();
                    setCache(null);
                    reject(new Error(errMessage));
                }, { once: true });
                appendOrderedStyle(link);
            });
            setCache(pending);
            return pending;
        }
        let analyticsModulePromise = null;
        let arcChatStoreModulePromise = null;
        let notesModulePromise = null;
        let notesStylesPromise = null;
        let leaderboardStylesPromise = null;
        let leaderboardModulePromise = null;
        let workspaceStylesPromise = null;
        function ensureWorkspaceStyles() {
            return ensureOrderedLink('day-workspace.css', 'Daily workspace stylesheet failed', () => workspaceStylesPromise, v => { workspaceStylesPromise = v; });
        }
        let dashboardPixelStylesPromise = null;
        function ensureDashboardPixelStyles() {
            return ensureOrderedLink('dashboard-pixel.css', 'Dashboard pixel stylesheet failed', () => dashboardPixelStylesPromise, v => { dashboardPixelStylesPromise = v; });
        }
        let shieldStylesPromise = null;
        function ensureShieldStyles() {
            return ensureOrderedLink('consistency-shield.css', 'Shield CSS unavailable', () => shieldStylesPromise, v => { shieldStylesPromise = v; });
        }
        let rescueStylesPromise = null;
        function ensureRescueStyles() {
            return ensureOrderedLink('rescue-mode.css', 'ARC Rescue stylesheet could not load', () => rescueStylesPromise, v => { rescueStylesPromise = v; });
        }

        let plannerStylesPromise = null;
        function ensurePlannerStyles() {
            return ensureOrderedLink('plan-tasks.css', 'Planner styles failed to load', () => plannerStylesPromise, v => { plannerStylesPromise = v; });
        }

        function ensureLeaderboardStyles() {
            return ensureOrderedLink('leaderboard.css', 'Leaderboard stylesheet failed', () => leaderboardStylesPromise, v => { leaderboardStylesPromise = v; });
        }

        function ensureLeaderboardModule() {
            if (window.__haLeaderboardModule) return Promise.resolve(window.__haLeaderboardModule);
            if (!leaderboardModulePromise) {
                leaderboardModulePromise = import('./leaderboard.js')
                    .then(mod => {
                        window.__haLeaderboardModule = mod;
                        return mod;
                    })
                    .catch(error => {
                        leaderboardModulePromise = null;
                        throw error;
                    });
            }
            return leaderboardModulePromise;
        }

        function ensureNotesStyles() {
            return ensureOrderedLink('notes-studio.css', 'Notes stylesheet could not load', () => notesStylesPromise, v => { notesStylesPromise = v; });
        }

        function removeNotesStyles() {
            document.querySelector('link[href="notes-studio.css"]')?.remove();
            notesStylesPromise = null;
        }

        function ensureNotesModule() {
            if (!notesModulePromise) {
                notesModulePromise = Promise.all([
                    import('./notes-vault.js'),
                    import('./notes-studio.js')
                ]).catch(error => {
                    notesModulePromise = null;
                    throw error;
                });
            }
            return notesModulePromise;
        }
        const STREAK_FLAME_MARKUP = '<span class="ha-streak-emblem" data-soul-flame="3" aria-hidden="true"><canvas class="ha-soul-crown-canvas" width="48" height="48"></canvas><svg class="ha-soul-crown-fallback" viewBox="0 0 24 24" width="16" height="16" fill="none"><path class="ha-streak-flame-outer" d="M12 2L16.8 9.2L20 7.6L18.6 15.2C18.2 19 15.4 21.8 12 21.8C8.6 21.8 5.8 19 5.4 15.2L4 7.6L7.2 9.2L12 2Z" fill="var(--ha-soul-outer, #A1A1AA)" stroke="#121215" stroke-width="2" stroke-linejoin="round"/><path class="ha-streak-flame-core" d="M12 8.2L14.8 13.2C15.1 15.8 13.8 18.2 12 18.2C10.2 18.2 8.9 15.8 9.2 13.2L12 8.2Z" fill="var(--ha-soul-inner, #E4E4E7)" stroke="#121215" stroke-width="1.3" stroke-linejoin="round"/><circle class="ha-streak-spark" cx="12" cy="15.2" r="1.7" fill="var(--ha-soul-core, transparent)"/></svg></span>';
        const LEADERBOARD_TROPHY_SVG = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3h10v6a5 5 0 0 1-10 0V3Z" fill="rgba(250,204,21,0.32)"/><path d="M17 5h3.5a2.5 2.5 0 0 1 0 5H17M7 5H3.5a2.5 2.5 0 0 0 0 5H7m5 4v5m-4 2h8"/></svg>';

        let soulRafId = 0;
        let soulBoostUntil = 0;
        let lastSyncedStreak = null;

        function drawSoulCrownFrame(ctx, size, stage, t, boost) {
            ctx.clearRect(0, 0, size, size);
            ctx.save();
            ctx.scale(size / 48, size / 48);

            const pulse = stage === 0 ? 1 : (1 + Math.sin(t * 5.6) * 0.055 + boost * 0.18);
            const sway = stage === 0 ? 0 : Math.sin(t * 4.3) * (1.3 + stage * 0.5);
            const outer = stage === 0 ? '#A1A1AA' : stage === 1 ? '#FF6B1A' : stage === 2 ? '#8B5CF6' : '#F43F5E';
            const inner = stage === 0 ? '#E4E4E7' : stage === 1 ? '#FFD60A' : stage === 2 ? '#38BDF8' : '#FACC15';
            const orb = stage === 0 ? 'transparent' : stage === 1 ? '#FFFBEB' : stage === 2 ? '#FEF08A' : '#FFFFFF';

            if (stage >= 2) {
                ctx.save();
                ctx.translate(24, 24);
                ctx.rotate(-t * 1.5);
                const g = ctx.createRadialGradient(0, 0, 2, 0, 0, stage >= 3 ? 22 : 18);
                g.addColorStop(0, stage >= 3 ? 'rgba(244,63,94,0.52)' : 'rgba(139,92,246,0.5)');
                g.addColorStop(1, 'rgba(139,92,246,0)');
                ctx.fillStyle = g;
                ctx.beginPath();
                ctx.arc(0, 0, 22, 0, Math.PI * 2);
                ctx.fill();
                if (stage >= 3) {
                    for (let k = 0; k < 3; k++) {
                        const a = (k * Math.PI * 2) / 3;
                        ctx.fillStyle = '#FDE047';
                        ctx.beginPath();
                        ctx.arc(Math.cos(a) * 19, Math.sin(a) * 19, 2.3 + boost, 0, Math.PI * 2);
                        ctx.fill();
                    }
                }
                ctx.restore();
            }

            ctx.save();
            ctx.translate(24, 38);
            ctx.scale(pulse, pulse);
            ctx.translate(-24, -38);

            ctx.beginPath();
            ctx.moveTo(24 + sway, 5.5);
            ctx.lineTo(32.8, 19.5);
            ctx.lineTo(39.5, 15.8 + sway * 0.4);
            ctx.lineTo(36.8, 30.8);
            ctx.bezierCurveTo(36, 37.8, 30.6, 42.5, 24, 42.5);
            ctx.bezierCurveTo(17.4, 42.5, 12, 37.8, 11.2, 30.8);
            ctx.lineTo(8.5, 15.8 - sway * 0.4);
            ctx.lineTo(15.2, 19.5);
            ctx.closePath();
            ctx.fillStyle = outer;
            ctx.fill();
            ctx.strokeStyle = '#121215';
            ctx.lineWidth = 2.4;
            ctx.lineJoin = 'round';
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(24 - sway * 0.5, 16.8);
            ctx.lineTo(29.8, 27);
            ctx.bezierCurveTo(30.2, 32, 27.6, 36.8, 24, 36.8);
            ctx.bezierCurveTo(20.4, 36.8, 17.8, 32, 18.2, 27);
            ctx.closePath();
            ctx.fillStyle = inner;
            ctx.fill();

            if (stage >= 1) {
                ctx.fillStyle = orb;
                ctx.beginPath();
                ctx.arc(24, 30.5 + Math.sin(t * 6.2) * 1.4, stage >= 3 ? 3.3 : 2.8, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.restore();
            ctx.restore();
        }

        function renderSoulCrownTick(now) {
            soulRafId = 0;
            const ts = typeof now === 'number' ? now : (typeof performance !== 'undefined' ? performance.now() : 0);
            const t = ts / 1000;
            const boost = Math.max(0, (soulBoostUntil - ts) / 750);
            const reduced = Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches);
            let needsLoop = false;

            document.querySelectorAll?.('body > header .ha-streak-emblem[data-soul-flame="3"]')?.forEach(emblem => {
                const canvas = emblem.querySelector('.ha-soul-crown-canvas');
                const ctx = canvas?.getContext?.('2d');
                if (!ctx) return;
                emblem.setAttribute('data-soul-live', '1');
                const pill = emblem.closest('.ha-streak-sign');
                const tier = pill?.getAttribute('data-streak-tier') || 'zero';
                const stage = tier === 'mythic' ? 3 : tier === 'soul' ? 2 : tier === 'ember' ? 1 : 0;
                drawSoulCrownFrame(ctx, canvas.width || 48, stage, reduced ? 0 : t, reduced ? 0 : boost);
                if (!reduced && !document.hidden && (stage > 0 || boost > 0)) {
                    needsLoop = true;
                }
            });

            if (needsLoop && typeof requestAnimationFrame === 'function') {
                soulRafId = requestAnimationFrame(renderSoulCrownTick);
            }
        }

        function ensureSoulCrownLoop(triggerBoost = false) {
            if (triggerBoost && typeof performance !== 'undefined') {
                soulBoostUntil = performance.now() + 750;
            }
            if (!soulRafId) {
                renderSoulCrownTick(typeof performance !== 'undefined' ? performance.now() : 0);
            }
        }

        function syncHeaderStreakBadges() {
            const liveStreak = window.HabitArc?.getOverallCurrentStreak?.();
            let resolvedStreak = null;
            for (const id of ['header-streak-count', 'header-streak-count-web']) {
                const countEl = document.getElementById(id);
                const pill = countEl?.parentElement;
                if (!countEl || !pill) continue;
                pill.classList.add('ha-streak-sign');
                if (!pill.getAttribute('title')) pill.setAttribute('title', 'Current daily streak');
                Array.from(pill.children || []).forEach(child => {
                    if (child !== countEl && !child.classList?.contains('ha-streak-emblem')) {
                        child.remove();
                    }
                });
                const existingEmblem = pill.querySelector('.ha-streak-emblem');
                if (!existingEmblem) {
                    pill.insertAdjacentHTML('afterbegin', STREAK_FLAME_MARKUP);
                } else if (existingEmblem.getAttribute('data-soul-flame') !== '3') {
                    existingEmblem.outerHTML = STREAK_FLAME_MARKUP;
                }
                if (!pill.dataset.soulTapBound) {
                    pill.dataset.soulTapBound = '1';
                    pill.addEventListener('click', () => ensureSoulCrownLoop(true));
                }
                const parsed = Number.isFinite(liveStreak)
                    ? liveStreak
                    : (Number.parseInt(String(countEl.textContent || '0'), 10) || 0);
                resolvedStreak = parsed;
                const tier = parsed >= 30 ? 'mythic' : parsed >= 7 ? 'soul' : parsed >= 1 ? 'ember' : 'zero';
                countEl.textContent = String(parsed);
                pill.setAttribute('data-streak-active', String(parsed > 0));
                pill.setAttribute('data-streak-hot', String(parsed >= 7));
                pill.setAttribute('data-streak-tier', tier);
            }
            const shouldIgnite = lastSyncedStreak !== null && resolvedStreak !== null && resolvedStreak > lastSyncedStreak;
            if (resolvedStreak !== null) lastSyncedStreak = resolvedStreak;
            ensureSoulCrownLoop(shouldIgnite);
        }
        window.__haSyncStreakBadges = syncHeaderStreakBadges;
        document.addEventListener?.('visibilitychange', () => {
            if (!document.hidden) ensureSoulCrownLoop(false);
        });

        function syncPageChrome() {
            const page = location.pathname.split('/').pop() || 'Dashboard.html';
            const main = document.querySelector('main');
            if (appPages.has(page)) {
                document.querySelectorAll('body > header nav').forEach(nav => {
                    if (nav.querySelector('a[href="Leaderboard.html"]')) return;
                    const tab = document.createElement('a');
                    tab.href = 'Leaderboard.html';
                    tab.textContent = 'Leaderboard';
                    tab.className = 'px-4 py-2 rounded-lg text-sm font-medium text-on-surface-variant hover:text-primary hover:bg-primary/[0.04] transition-colors';
                    nav.insertBefore(tab, nav.querySelector('a[href="Arc_AI.html"]'));
                });
                const profile = document.querySelector('body > header.md\\:hidden a[href="Profile.html"]');
                let leagueShortcut = profile?.parentNode.querySelector('a[href="Leaderboard.html"]');
                if (profile && !leagueShortcut) {
                    const trophy = document.createElement('a');
                    trophy.href = 'Leaderboard.html';
                    trophy.className = 'ha-hdr-profile flex items-center justify-center';
                    trophy.setAttribute('aria-label', 'Leaderboard');
                    trophy.innerHTML = LEADERBOARD_TROPHY_SVG;
                    profile.before(trophy);
                    leagueShortcut = trophy;
                } else if (leagueShortcut) {
                    leagueShortcut.classList.add('ha-hdr-profile');
                    leagueShortcut.classList.remove('ha-mobile-top-action');
                    if (!leagueShortcut.querySelector('svg')) leagueShortcut.innerHTML = LEADERBOARD_TROPHY_SVG;
                }
                if (leagueShortcut && page === 'Leaderboard.html') leagueShortcut.setAttribute('aria-current', 'page');
                else leagueShortcut?.removeAttribute('aria-current');
            }
            // Notes belongs to the same app navigation, not a detached dashboard card.
            document.querySelectorAll('body > header nav').forEach(nav => {
                if (nav.querySelector('a[href="Notes.html"]')) return;
                const link = document.createElement('a');
                link.href = 'Notes.html';
                link.textContent = 'Notes';
                link.className = 'px-4 py-2 rounded-lg text-sm font-medium text-on-surface-variant hover:text-primary hover:bg-primary/[0.04] transition-colors';
                nav.insertBefore(link, nav.querySelector('a[href="Insights.html"]'));
            });
            // Keep the same Plan destination and label across cached app pages.
            document.querySelectorAll('body > header nav a[href="Habits.html"]').forEach(link => { link.textContent = 'Plan'; });
            const DOCK_SVGS = {
                'Dashboard.html': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8.8 12.3 2.2 2.2 4.4-4.6"/></svg>',
                'Habits.html': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="16" rx="2.5"/><path d="M8 2.8v3.4M16 2.8v3.4M3.5 9.5h17"/></svg>',
                'Notes.html': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7z"/><path d="M14 2v5h5M9 13h6M9 17h4"/></svg>',
                'Insights.html': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 17l6-6 4 4 8-8"/><path d="M16 7h5v5"/></svg>'
            };
            const DOCK_LABELS = {
                'Dashboard.html': 'Today',
                'Habits.html': 'Plan',
                'Notes.html': 'Notes',
                'Insights.html': 'Insights'
            };
            document.querySelectorAll('body > nav.fixed').forEach(nav => {
                // Normalize cached four-link docks before enabling the fifth column.
                nav.classList.add('ha-bottom-nav');
                nav.style.removeProperty('grid-template-columns');
                nav.querySelector('a[href="Add_Habit.html"]')?.remove();
                if (!nav.querySelector('a[href="Notes.html"]')) {
                    const link = document.createElement('a');
                    link.href = 'Notes.html';
                    link.innerHTML = DOCK_SVGS['Notes.html'] + '<span class="ha-bottom-nav-label">Notes</span>';
                    nav.insertBefore(link, nav.querySelector('a[href="Insights.html"]'));
                }
                let arc = nav.querySelector('a[href="Arc_AI.html"]');
                if (!arc) {
                    arc = document.createElement('a');
                    arc.href = 'Arc_AI.html';
                }
                arc.className = 'ha-bottom-nav-link ha-dock-arc';
                arc.innerHTML = '<span class="ha-dock-buddy" aria-hidden="true"><img src="icons/habitarc-pixel-bot.svg" width="24" height="24" alt=""></span><span class="ha-bottom-nav-label">ARC</span>';
                window.HabitArc?.mountLiveBuddy?.(arc.firstElementChild, undefined, 28);
                nav.insertBefore(arc, nav.querySelector('a[href="Notes.html"]'));
                nav.classList.add('ha-dock-five');
                nav.querySelectorAll('a').forEach(link => {
                    const href = link.getAttribute('href') || '';
                    link.classList.add('ha-bottom-nav-link');
                    if (DOCK_SVGS[href]) {
                        const label = DOCK_LABELS[href];
                        const icon = page === 'Profile.html'
                            ? `<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><use href="icons/profile-badges.svg#dock-${label.toLowerCase()}"/></svg>`
                            : DOCK_SVGS[href];
                        link.innerHTML = `${icon}<span class="ha-bottom-nav-label">${label}</span>`;
                    } else {
                        const label = link.querySelector('span:last-child');
                        if (label) label.classList.add('ha-bottom-nav-label');
                    }
                });
            });
            if (main) {
                main.id ||= 'main-content';
                main.tabIndex = -1;
                let skip = document.querySelector('body > .ha-skip-link');
                if (!skip) {
                    skip = document.createElement('a');
                    skip.className = 'ha-skip-link';
                    skip.textContent = 'Skip to content';
                    document.body.prepend(skip);
                }
                skip.href = `#${main.id}`;
            }
            if (appPages.has(page)) document.documentElement.classList.add('ha-app-navigation');
            const activePage = (page === 'Habit_Detail.html' || page === 'Add_Habit.html') ? 'Habits.html'
                : page === 'Settings.html' ? 'Profile.html' : page;
            document.querySelectorAll('nav').forEach(nav => {
                nav.setAttribute('aria-label', nav.classList.contains('fixed') ? 'Mobile navigation' : 'Main navigation');
                nav.querySelectorAll('a').forEach(link => {
                    const href = link.getAttribute('href');
                    const isActive = href === activePage;
                    link.classList.remove('ha-nav-pending', 'bg-primary/[0.08]', 'bg-primary/[0.06]', 'text-primary', 'shadow-sm');
                    const icon = link.querySelector('.material-symbols-outlined');
                    if (icon && href !== 'Add_Habit.html') {
                        icon.classList.toggle('fill', isActive);
                    }
                    if (isActive) {
                        link.setAttribute('aria-current', 'page');
                    } else {
                        link.removeAttribute('aria-current');
                    }
                });
            });
            document.querySelectorAll('body > header a[href="Profile.html"]').forEach(link => {
                if (page === 'Profile.html' || page === 'Settings.html') {
                    link.setAttribute('aria-current', 'page');
                } else {
                    link.removeAttribute('aria-current');
                }
            });
            const labels = { 'Settings.html': 'Settings', 'Profile.html': 'Profile', 'Add_Habit.html': 'Add habit', 'Arc_AI.html': 'ARC AI' };
            document.querySelectorAll('body > header a, body > nav a').forEach(link => {
                const label = labels[link.getAttribute('href')];
                if (label && !link.hasAttribute('aria-label')) link.setAttribute('aria-label', label);
            });

            if (appPages.has(page) && main && page !== 'Arc_AI.html') {
                if (!document.getElementById('ha-offline-pill')) {
                    const offlinePill = document.createElement('div');
                    offlinePill.id = 'ha-offline-pill';
                    offlinePill.className = 'ha-offline-pill hidden';
                    offlinePill.setAttribute('role', 'status');
                    offlinePill.setAttribute('aria-live', 'polite');
                    offlinePill.textContent = 'OFFLINE MODE · HABITS SAVED ON DEVICE';
                    main.prepend(offlinePill);
                }
                syncOnlineBadge();
            }
            renderInstallBanner();
            syncHeaderStreakBadges();
            if (typeof _syncHeaderChrome === 'function') _syncHeaderChrome();
            if (page === 'Leaderboard.html' && main?.classList.contains('ha-leaderboard')) {
                void ensureLeaderboardStyles?.();
                const mountBoard = mod => mod?.mountLeaderboard?.(main);
                if (window.__haLeaderboardModule) {
                    void mountBoard(window.__haLeaderboardModule);
                } else {
                    ensureLeaderboardModule().then(mountBoard).catch(() => {
                        if (main.isConnected) main.querySelector('#announcement').textContent = 'Could not load standings. Please refresh to retry.';
                    });
                }
            }
        }

        syncPageChrome();
        window.addEventListener?.('habitarc:data-changed', syncHeaderStreakBadges);
        window.addEventListener?.('habitarc-auth-state-changed', syncHeaderStreakBadges);
        window.addEventListener?.('online', syncOnlineBadge);
        window.addEventListener?.('offline', syncOnlineBadge);
        window.addEventListener?.('habitarc:pwa-state-changed', renderInstallBanner);

        window.addEventListener?.('habitarc:sw-update-ready', () => {
            pageCache.clear();
            if (document.getElementById('ha-sw-update-toast')) return;
            const toast = document.createElement('div');
            toast.id = 'ha-sw-update-toast';
            toast.className = 'ha-sw-update-toast';
            toast.setAttribute('role', 'status');
            toast.innerHTML = '<span>UPDATE READY</span><button type="button">REFRESH</button>';
            toast.querySelector('button')?.addEventListener('click', () => {
                if (typeof window.__haTriggerSwRefresh === 'function') window.__haTriggerSwRefresh();
                else location.reload();
            });
            document.body?.append?.(toast);
        });

        // Instant in-place shell router: pre-caches app pages in memory and swaps
        // <header>/<main> without full browser page reloads or top loading bars.
        let navSequence = 0;
        let waitingForTab = false;
        function cancelPendingTab() {
            if (!waitingForTab) return;
            waitingForTab = false;
            navSequence++;
        }

        function ensureAnalyticsModule() {
            if (window.__haAnalyticsModule) return Promise.resolve(window.__haAnalyticsModule);
            if (!analyticsModulePromise && typeof location === 'object') {
                const modUrl = new URL('./habit-analytics.js', location.href).href;
                analyticsModulePromise = import(modUrl).then(mod => {
                    window.__haAnalyticsModule = mod;
                    return mod;
                }).catch(() => null);
            }
            return analyticsModulePromise || Promise.resolve(null);
        }

        function ensureArcChatStoreModule() {
            if (window.__haArcChatStoreModule) return Promise.resolve(window.__haArcChatStoreModule);
            if (!arcChatStoreModulePromise && typeof location === 'object') {
                const modUrl = new URL('./arc-chat-store.js', location.href).href;
                arcChatStoreModulePromise = import(modUrl).then(mod => {
                    window.__haArcChatStoreModule = mod;
                    return mod;
                }).catch(() => null);
            }
            return arcChatStoreModulePromise || Promise.resolve(null);
        }

        function fetchPageHtml(pathname) {
            if (pageCache.has(pathname)) return Promise.resolve(pageCache.get(pathname));
            if (inFlightPages.has(pathname)) return inFlightPages.get(pathname);
            if (typeof fetch !== 'function') return Promise.resolve(null);
            const url = new URL(pathname, location.origin).href;
            const request = fetch(url, { credentials: 'same-origin' })
                .then(res => res.ok ? res.text() : null)
                .then(html => {
                    if (html && html.includes('<main')) pageCache.set(pathname, html);
                    return html;
                })
                .catch(() => null)
                .finally(() => inFlightPages.delete(pathname));
            inFlightPages.set(pathname, request);
            return request;
        }

        function navigationLink(event) {
            const link = event.target?.closest?.('a[href]');
            if (!link || link.classList.contains('ha-skip-link') || link.hasAttribute('download') || (link.target && link.target !== '_self')) return null;
            let url;
            try { url = new URL(link.href, location.href); } catch { return null; }
            const targetPage = url.pathname.split('/').pop();
            if (url.origin !== location.origin || url.hash || !appPages.has(targetPage)) return null;
            return { link, url, targetPage };
        }

        function warmPage(event) {
            const target = navigationLink(event);
            if (!target || target.url.pathname === location.pathname) return;
            void fetchPageHtml(target.url.pathname);
            if (target.targetPage === 'Arc_AI.html') {
                void ensureAnalyticsModule();
                void ensureArcChatStoreModule();
            } else if (target.targetPage === 'Insights.html') {
                void ensureAnalyticsModule();
            } else if (target.targetPage === 'Leaderboard.html') {
                void ensureLeaderboardStyles();
                void ensureLeaderboardModule().catch(() => {});
            } else if (target.targetPage === 'Notes.html') {
                void ensureNotesStyles();
                void ensureNotesModule().catch(() => {});
            }
        }

        async function navigateInPlace(targetUrl, { pushState = true } = {}) {
            // A direct visit to the sample league does not require an account.
            // When leaving it without a session (nor a cached active UID), let the destination run its normal entry checks.
            const hasActiveSession = Boolean(
                window.HabitArc?.getAuthUser?.()
                || (() => { try { return localStorage.getItem('habitarc_active_uid'); } catch { return ''; } })()
            );
            if (document.querySelector('main.ha-leaderboard') && !hasActiveSession
                && !targetUrl.pathname.endsWith('/Leaderboard.html')) {
                if (pushState) location.assign(targetUrl.href);
                else location.replace(targetUrl.href);
                return;
            }
            if (typeof DOMParser !== 'undefined') {
                const seq = ++navSequence;
                waitingForTab = pushState;
                const targetPage = targetUrl.pathname.split('/').pop();
                const [html] = await Promise.all([
                    fetchPageHtml(targetUrl.pathname),
                    (targetPage === 'Insights.html' || targetPage === 'Arc_AI.html') ? ensureAnalyticsModule() : Promise.resolve(null),
                    targetPage === 'Arc_AI.html' ? ensureArcChatStoreModule() : Promise.resolve(null),
                ]);
                if (seq !== navSequence) return;
                if (!html) {
                    location.href = targetUrl.href;
                    return;
                }
                if (targetPage === 'Notes.html' || targetPage === 'Habits.html' || targetPage === 'Dashboard.html' || targetPage === 'Arc_AI.html' || targetPage === 'Insights.html' || targetPage === 'Leaderboard.html') {
                    try {
                        if (targetPage === 'Notes.html') {
                            const modReady = ensureNotesModule();
                            await ensureNotesStyles();
                            await modReady;
                        }
                        if (targetPage === 'Habits.html') await Promise.all([ensurePlannerStyles(),ensureWorkspaceStyles(),ensureRescueStyles()]);
                        if (targetPage === 'Dashboard.html') await Promise.all([ensureWorkspaceStyles(), ensureDashboardPixelStyles()]);
                        if (targetPage === 'Arc_AI.html') await ensureRescueStyles();
                        if (targetPage === 'Insights.html') await ensureShieldStyles();
                        if (targetPage === 'Leaderboard.html') await Promise.all([ensureLeaderboardStyles(), ensureLeaderboardModule()]);
                        if (seq !== navSequence) return;
                    } catch {
                        if (seq !== navSequence) return;
                        location.href = targetUrl.href;
                        return;
                    }
                }
                waitingForTab = false;
                try {
                    const nextDoc = new DOMParser().parseFromString(html, 'text/html');
                    const nextMain = nextDoc.querySelector('body > main');
                    if (!nextMain) {
                        location.href = targetUrl.href;
                        return;
                    }
                    if (document.querySelector('#ha-plan-overview') && targetPage !== 'Habits.html') {
                        window.HabitArcPlanner?.unmount?.();
                    }
                    const leavingNotes = document.querySelector('main.notes-shell') && targetPage !== 'Notes.html';
                    if (leavingNotes) window.HabitArcNotesStudio?.unmount?.();
                    if (document.getElementById('ha-shield') && targetPage !== 'Insights.html') window.HabitArcConsistencyShield?.unmount?.();
                    if (targetPage !== 'Leaderboard.html') {
                        document.querySelector('dialog.lb-reveal[open]')?.close?.();
                        document.documentElement?.classList?.remove('lb-reveal-active');
                    }
                    pageAbortController?.abort();
                    pageAbortController = typeof AbortController !== 'undefined' ? new AbortController() : null;

                    if (pushState && (targetUrl.pathname !== location.pathname || targetUrl.search !== location.search)) {
                        history.pushState({ haSpa: true }, '', targetUrl.href);
                    }
                    if (nextDoc.title) document.title = nextDoc.title;

                    // Reset scroll before locking body.ha-arc-body (height: 100dvh; overflow: hidden)
                    // so switching from a scrolled tab never traps an offset viewport.
                    window.scrollTo(0, 0);
                    document.documentElement.classList.add('ha-spa-navigated');
                    document.body.className = nextDoc.body.className;

                    const oldHeaders = [...document.querySelectorAll('body > header')];
                    const nextHeaders = [...nextDoc.querySelectorAll('body > header')].map(h => h.cloneNode(true));
                    const currentMain = document.querySelector('body > main');
                    oldHeaders.forEach(h => h.remove());
                    nextHeaders.forEach(h => document.body.insertBefore(h, currentMain));

                    const preparedMain = nextMain.cloneNode(true);
                    if (targetPage === 'Arc_AI.html') {
                        const restoring = hasSavedActiveArcChat();
                        document.documentElement?.classList?.toggle?.('ha-arc-restoring-thread', restoring);
                        if (restoring) {
                            document.body.classList.add('is-arc-thread-active');
                            preparedMain.querySelector('#arc-zen-home')?.classList.add('hidden');
                            preparedMain.querySelector('#arc-thread-view')?.classList.remove('hidden');
                        }
                    } else {
                        document.documentElement?.classList?.remove?.('ha-arc-restoring-thread');
                    }

                    currentMain.replaceWith(preparedMain);
                    if (leavingNotes) removeNotesStyles();

                    if (!document.querySelector('body > nav.fixed')) {
                        const nextNav = nextDoc.querySelector('body > nav.fixed');
                        if (nextNav) document.body.appendChild(nextNav.cloneNode(true));
                    }

                    window.scrollTo(0, 0);
                    window.HabitArc?.applyTheme?.();
                    syncPageChrome();
                    window.HabitArcCommandHub?.mount?.();
                    window.HabitArcSheet?.sync?.();
                    if (targetPage === 'Notes.html') {
                        await ensureNotesModule();
                        if (seq === navSequence) {
                            window.HabitArcNotesStudio?.mount?.();
                            window.HabitArcSheet?.sync?.();
                        }
                        return;
                    }

                    const inlineScript = [...nextDoc.querySelectorAll('body script:not([src])')].at(-1);
                    if (inlineScript?.textContent) {
                        let code = inlineScript.textContent;
                        if (inlineScript.type === 'module') {
                            if (!window.__haAnalyticsModule) await ensureAnalyticsModule();
                            if (targetPage === 'Arc_AI.html' && !window.__haArcChatStoreModule) await ensureArcChatStoreModule();
                            code = code.replace(
                                /^\s*import\s*\{([^}]+)\}\s*from\s*['"]\.\/habit-analytics\.js['"];?\s*/m,
                                'const {$1} = window.__haAnalyticsModule || {};\n'
                            );
                            code = code.replace(
                                /^\s*import\s*\{([\s\S]*?)\}\s*from\s*['"]\.\/arc-chat-store\.js['"];?\s*/m,
                                'const {$1} = window.__haArcChatStoreModule || {};\n'
                            );
                        }
                        capturingPageListeners = true;
                        try {
                            new Function(code)();
                        } finally {
                            capturingPageListeners = false;
                        }
                        syncHeaderStreakBadges();
                    }
                    window.HabitArcSheet?.sync?.();
                    window.HabitArcAccordion?.sync?.();
                    return;
                } catch (err) {
                    if (seq !== navSequence) return;
                    console.warn('In-place navigation fallback:', err);
                    location.href = targetUrl.href;
                    return;
                }
            }
            location.href = targetUrl.href;
        }

        document.addEventListener('pointerover', warmPage, { passive: true });
        document.addEventListener('touchstart', warmPage, { passive: true });
        document.addEventListener('focusin', warmPage);
        document.addEventListener('click', event => {
            if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            const target = navigationLink(event);
            if (!target) return;
            // Keep the current tab and any unsaved work behind the assistant.
            // The normal link still works before the sheet module has loaded.
            if (target.link.classList.contains('ha-dock-arc') && window.HabitArcSheet?.open) {
                event.preventDefault();
                cancelPendingTab();
                if (target.url.pathname !== location.pathname) window.HabitArcSheet.open();
                return;
            }
            event.preventDefault();
            if (target.url.pathname === location.pathname && target.url.search === location.search) {
                // Tapping Today while another page is loading means stay on Today.
                cancelPendingTab();
                return;
            }
            void navigateInPlace(target.url, { pushState: true });
        });
        window.addEventListener('popstate', () => {
            const targetPage = location.pathname.split('/').pop();
            if (appPages.has(targetPage)) {
                void navigateInPlace(new URL(location.href), { pushState: false });
            }
        });
        window.addEventListener('pageshow', () => {
            document.querySelectorAll('.ha-nav-pending').forEach(link => link.classList.remove('ha-nav-pending'));
        });

        // Preload on tap/hover/focus only. Fetching every page on startup
        // saturates mobile connections and delays the first tab switch.
    });
})();


// Collapsible sections (Settings panels/ledgers + Plan habit/task rail groups).
(() => {
    const STORAGE_KEY = 'habitarc_collapsed_sections';
    const CHEVRON_SVG = '<svg class="ha-acc-chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

    function readCollapsedSet() {
        try {
            const raw = window.localStorage?.getItem?.(STORAGE_KEY);
            if (!raw) return new Set();
            const list = JSON.parse(raw);
            return new Set(Array.isArray(list) ? list.map(String) : []);
        } catch {
            return new Set();
        }
    }

    function writeCollapsedSet(set) {
        try {
            window.localStorage?.setItem?.(STORAGE_KEY, JSON.stringify([...set]));
        } catch {
            // Optional UI preference only; ignore restricted storage.
        }
    }

    function slugify(value) {
        return String(value || '')
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '') || 'section';
    }

    function applyState(section, btn, label, collapsed) {
        section.classList.toggle('is-acc-collapsed', collapsed);
        section.dataset.accCollapsed = collapsed ? 'true' : 'false';
        btn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
        btn.setAttribute('aria-label', `${collapsed ? 'Expand' : 'Collapse'} ${label}`);
    }

    function enhanceSection(section, header, label, key, compact, collapsedSet) {
        if (!section || !header || section.closest('dialog')) return;
        const cleanLabel = String(label || 'section').trim() || 'section';
        section.classList.add('ha-acc-section');
        section.dataset.accKey = key;
        header.classList.add('ha-acc-head');

        let btn = [...header.children].find(el => el.classList?.contains('ha-acc-btn'));
        if (!btn) {
            btn = document.createElement('button');
            btn.type = 'button';
            btn.className = compact ? 'ha-acc-btn ha-acc-btn-compact' : 'ha-acc-btn';
            btn.innerHTML = CHEVRON_SVG;
            header.appendChild(btn);
        }

        if (header.dataset.haAccBound !== '1') {
            header.dataset.haAccBound = '1';
            header.addEventListener('click', (event) => {
                const interactive = event.target?.closest?.('a, button, input, select, textarea, label, [role="button"]');
                if (interactive && !interactive.classList.contains('ha-acc-btn')) return;
                const activeKey = section.dataset.accKey;
                const set = readCollapsedSet();
                const nextCollapsed = !section.classList.contains('is-acc-collapsed');
                if (nextCollapsed) set.add(activeKey);
                else set.delete(activeKey);
                writeCollapsedSet(set);
                applyState(section, btn, section.dataset.haAccLabel || cleanLabel, nextCollapsed);
            });
        }

        section.dataset.haAccLabel = cleanLabel;
        applyState(section, btn, cleanLabel, collapsedSet.has(key));
    }

    let syncScheduled = false;
    function scheduleSync() {
        if (syncScheduled) return;
        syncScheduled = true;
        const run = () => {
            syncScheduled = false;
            syncAccordions();
        };
        if (typeof requestAnimationFrame === 'function') requestAnimationFrame(run);
        else setTimeout(run, 0);
    }

    function observeDynamicContainer(el) {
        if (!el || el.dataset?.haAccObserved === '1' || typeof MutationObserver !== 'function') return;
        el.dataset.haAccObserved = '1';
        new MutationObserver(scheduleSync).observe(el, { childList: true });
    }

    function syncAccordions(root = document) {
        const collapsedSet = readCollapsedSet();

        const settingsMain = root.querySelector?.('main.ha-settings');
        if (settingsMain) {
            settingsMain.querySelectorAll('.hs-section').forEach((section) => {
                const header = [...section.children].find(el => el.classList?.contains('hs-heading'));
                const title = header?.querySelector('h2');
                if (!header || !title) return;
                const label = title.textContent.trim();
                enhanceSection(section, header, label, `settings:${title.id || slugify(label)}`, false, collapsedSet);
            });
            settingsMain.querySelectorAll('.hs-ledger-block').forEach((block) => {
                const header = [...block.children].find(el => el.classList?.contains('hs-ledger-hdr'));
                const title = header?.querySelector('h3');
                if (!header || !title) return;
                const label = title.textContent.trim();
                enhanceSection(block, header, label, `settings:${title.id || slugify(label)}`, false, collapsedSet);
            });
        }

        const habitsMain = root.querySelector?.('main.ha-habits');
        if (habitsMain) {
            observeDynamicContainer(habitsMain.querySelector('#habits-list'));
            observeDynamicContainer(habitsMain.querySelector('#ha-task-feed'));

            habitsMain.querySelectorAll('.ha-plan-rail-group').forEach((group) => {
                const header = [...group.children].find(el => el.tagName === 'H3');
                if (!header) return;
                const label = header.textContent.trim();
                const key = `plan:habit:${group.dataset.railGroup || header.id || slugify(label)}`;
                enhanceSection(group, header, label, key, true, collapsedSet);
            });

            habitsMain.querySelectorAll('.ha-task-rail-group').forEach((group) => {
                const body = [...group.children].find(el => el.classList?.contains('ha-task-rail-body'));
                const header = body ? [...body.children].find(el => el.classList?.contains('ha-task-group-head')) : null;
                const title = header?.querySelector('h3');
                if (!header || !title) return;
                const label = title.textContent.trim();
                const key = `plan:task:${group.dataset.railType || 'group'}:${slugify(label)}`;
                enhanceSection(group, header, label, key, true, collapsedSet);
            });
        }
    }

    window.HabitArcAccordion = {
        sync: syncAccordions,
        isCollapsed: (key) => readCollapsedSet().has(String(key || '')),
        clear: () => {
            try { window.localStorage?.removeItem?.(STORAGE_KEY); } catch {}
            syncAccordions();
        }
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => syncAccordions(), { once: true });
    } else {
        syncAccordions();
    }
})();

// Offline-safe SVG icon upgrader so slow/offline Google Fonts never flash clipped ligature letters.
(() => {
    const ICON_BODIES = {
        self_improvement: '<circle cx="12" cy="5.5" r="2.2"/><path d="M12 9.5v4.5M7 19c1.5-2 3.2-3 5-3s3.5 1 5 3M6.5 14.5c1.8-.9 3.6-1.3 5.5-1.3s3.7.4 5.5 1.3"/>',
        spa: '<path d="M12 3c2.8 3.2 4.2 6.4 4.2 9.5A4.2 4.2 0 0 1 12 16.7a4.2 4.2 0 0 1-4.2-4.2C7.8 9.4 9.2 6.2 12 3Z"/><path d="M5 13c2.5.4 4.8 1.7 7 3.8 2.2-2.1 4.5-3.4 7-3.8-.5 4.2-3.3 7-7 7s-6.5-2.8-7-7Z"/>',
        directions_run: '<circle cx="14.5" cy="4.5" r="2"/><path d="m7 21 3-6 2.5 2v4M10 15l2.5-5.5L9.5 8 7 10.5M12.5 9.5l3 2.5 2.5-.8"/>',
        directions_walk: '<circle cx="13" cy="4.5" r="2"/><path d="m9 21 2.5-6.5L14 17v4M11.5 14.5l1-5.5-3 1.5-1 3M12.5 9l3.5 3"/>',
        hiking: '<circle cx="13" cy="4" r="2"/><path d="M18 9v12M7.5 9.5l2-1 1 3.5-2 .8zM10 21l2-6.5 2.5 2.5v4M12 14.5l1-5.5 3 2.5"/>',
        pedal_bike: '<circle cx="6.5" cy="16.5" r="3.5"/><circle cx="17.5" cy="16.5" r="3.5"/><path d="M6.5 16.5 10 9h4l3.5 7.5M10 13h5.5M13 6.5h2.5"/>',
        pool: '<path d="M3 17c1.5 1 3 1 4.5 0s3-1 4.5 0 3 1 4.5 0 3-1 4.5 0M3 20.5c1.5 1 3 1 4.5 0s3-1 4.5 0 3 1 4.5 0 3-1 4.5 0"/><circle cx="15.5" cy="7.5" r="2"/><path d="m8 13.5 4.2-3.2 2.8 2.2"/>',
        fitness_center: '<path d="m6.5 6.5 11 11M4 9l5-5M15 20l5-5M2.5 7.5l3-3M18.5 21.5l3-3"/>',
        exercise: '<path d="m6.5 6.5 11 11M4 9l5-5M15 20l5-5M2.5 7.5l3-3M18.5 21.5l3-3"/>',
        menu_book: '<path d="M2 5h6.5a3.5 3.5 0 0 1 3.5 3.5V20a3 3 0 0 0-3-2.5H2z"/><path d="M22 5h-6.5A3.5 3.5 0 0 0 12 8.5V20a3 3 0 0 1 3-2.5h7z"/>',
        book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
        auto_stories: '<path d="M2 5h6.5a3.5 3.5 0 0 1 3.5 3.5V20a3 3 0 0 0-3-2.5H2z"/><path d="M22 5h-6.5A3.5 3.5 0 0 0 12 8.5V20a3 3 0 0 1 3-2.5h7z"/>',
        school: '<path d="m2 10 10-5 10 5-10 5z"/><path d="M6 12v5c2 1.8 4 2.7 6 2.7s4-.9 6-2.7v-5M22 10v6"/>',
        local_drink: '<path d="m6 3 1.4 16.2A2 2 0 0 0 9.4 21h5.2a2 2 0 0 0 2-1.8L18 3Z"/><path d="M6.7 9h10.6"/>',
        water_drop: '<path d="M12 2.8C8 7.6 6 11 6 14a6 6 0 0 0 12 0c0-3-2-6.4-6-11.2Z"/>',
        bolt: '<polygon points="13 2 4 14 12 14 11 22 20 10 12 10 13 2"/>',
        bedtime: '<path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z"/>',
        dark_mode: '<path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z"/>',
        wb_sunny: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M2 12h2.5M19.5 12H22M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>',
        code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
        laptop_mac: '<rect x="4" y="5" width="16" height="11" rx="2"/><path d="M2 19h20"/>',
        music_note: '<path d="M9 18V5l10-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
        headphones: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',
        edit_note: '<path d="M4 7h10M4 12h8M4 17h5M15.5 13.5l3-3a1.4 1.4 0 0 1 2 2l-3 3-2.5.5z"/>',
        favorite: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/>',
        psychology: '<path d="M12 4a6.5 6.5 0 0 0-6.5 6.5c0 2.1 1 3.9 2.5 5V20h7v-3h1.5a2 2 0 0 0 2-2v-2.2l1.2-.8-1.2-1.8A6.5 6.5 0 0 0 12 4Z"/>',
        psychiatry: '<path d="M12 21v-8M12 13C7.5 13 5 9.8 5 5c4.8 0 7 2.5 7 8Zm0 0c4.5 0 7-3.2 7-8-4.8 0-7 2.5-7 8Z"/>',
        timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9.5 2h5"/>',
        restaurant: '<path d="M4 3v7a3 3 0 0 0 6 0V3M7 3v18M16 3v18M16 3c2.5 0 4 2.5 4 6.5V13h-4"/>',
        savings: '<rect x="3" y="7" width="18" height="13" rx="3"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M12 11v5M9.5 13.5h5"/>',
        work: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>',
        brush: '<path d="m18.5 3.5 2 2L11 15l-2-2zM7 15a3 3 0 0 0-3 3c0 1.2-.6 2-1.5 2.5 1.2.4 2.5.5 3.5 0a3 3 0 0 0 1-5.5Z"/>',
        pets: '<circle cx="6.5" cy="9.5" r="1.8"/><circle cx="10" cy="6.5" r="1.8"/><circle cx="14" cy="6.5" r="1.8"/><circle cx="17.5" cy="9.5" r="1.8"/><path d="M12 12c-3 0-5.5 2.4-5.5 5 0 1.6 1.4 2.5 3 2.5 1 0 1.8-.4 2.5-.4s1.5.4 2.5.4c1.6 0 3-.9 3-2.5 0-2.6-2.5-5-5.5-5Z"/>',
        yard: '<path d="M12 21v-9M12 12C8 12 5.5 9 5.5 4.5 10 4.5 12 7 12 12Zm0 0c4 0 6.5-3 6.5-7.5-4.5 0-6.5 2.5-6.5 7.5Z"/>',
        language: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
        local_fire_department: '<path d="M12 22c4 0 7-2.8 7-7 0-3-1.6-5.4-3.5-7.5-.3 1.6-1.2 2.6-2.2 3C13.6 7.8 12.4 4.8 10 2c.2 3.2-1.5 5.3-3.200 7.400C5.300 11.300 5 13 5 15c0 4.200 3 7 7 7Z"/>',
        no_drinks: '<path d="m6 3 1.4 16.2A2 2 0 0 0 9.4 21h5.2a2 2 0 0 0 2-1.8L18 3H6Z"/><path d="M3 3l18 18"/>',
        phone_disabled: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M3 3l18 18M11 18h2"/>',
        podcasts: '<circle cx="12" cy="11" r="2"/><path d="M12 13v8M7.8 15.2a6 6 0 1 1 8.4 0M5 18a10 10 0 1 1 14 0"/>',
        cleaning_services: '<path d="M15 3l4 4-6.5 6.5-4-4zM8.5 9.5 4 20l10.5-4.5"/>',
        volunteer_activism: '<path d="M12 11c-2.2-1.6-3.5-2.7-3.5-4.2A2.1 2.1 0 0 1 12 5.4a2.1 2.1 0 0 1 3.5 1.4c0 1.5-1.3 2.6-3.5 4.2Z"/><path d="M3 14h3l4 2h5a1.8 1.8 0 0 0 0-3.6h-3M6 21H3v-7M15 21l6-3.5c1-.6 0-2.3-1.2-1.8L15 17"/>',
        military_tech: '<path d="M8 2h8l-2 6h-4z"/><circle cx="12" cy="16" r="5"/><path d="m12 13.500.8 1.600 1.700.3-1.200 1.200.3 1.700-1.600-.8-1.600.8.3-1.700-1.200-1.200 1.700-.3z"/>',
        verified: '<path d="M12 2.500l2.400 1.700 2.900-.1 1 2.800 2.300 1.800-.9 2.800.9 2.800-2.300 1.800-1 2.800-2.900-.1L12 21.500l-2.400-1.700-2.900.1-1-2.800-2.300-1.800.9-2.800-.9-2.800 2.300-1.800 1-2.800 2.900.1z"/><path d="m9 12 2 2 4-4"/>',
        repeat: '<path d="m17 2 4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3"/>',
        trending_flat: '<path d="M3 12h18m-5-5 5 5-5 5"/>',
        folder: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.690-.9L9.600 3.900A2 2 0 0 0 7.930 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
        heart: '<path d="M19 14c1.500-1.500 3-3.200 3-5.500A5.500 5.500 0 0 0 16.500 3c-1.800 0-3 .5-4.500 2-1.500-1.500-2.700-2-4.500-2A5.500 5.500 0 0 0 2 8.500c0 2.300 1.500 4 3 5.500l7 7Z"/>',
        stars: '<path d="m12 3 2.600 5.600 6 .8-4.400 4.200 1.100 6L12 16.700 6.700 19.600l1.100-6L3.400 9.400l6-.8z"/>',
        event: '<rect x="3.500" y="4.500" width="17" height="16" rx="2.500"/><path d="M8 2.800v3.400M16 2.800v3.400M3.500 9.500h17M8 14h3v3H8z"/>',
        more_horiz: '<circle cx="5" cy="12" r="1.400"/><circle cx="12" cy="12" r="1.400"/><circle cx="19" cy="12" r="1.400"/>',
        progress_activity: '<path d="M21 12a9 9 0 1 1-6.200-8.600"/>',
        notifications_active: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.700 21a2 2 0 0 1-3.400 0M2 8a10 10 0 0 1 3-6M22 8a10 10 0 0 0-3-6"/>',
        event_busy: '<rect x="3.500" y="4.500" width="17" height="16" rx="2.500"/><path d="M8 2.800v3.400M16 2.800v3.400M3.500 9.500h17M10 13l4 4M14 13l-4 4"/>',
        summarize: '<path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7z"/><path d="M14 2v5h5M9 11h6M9 15h6M9 19h3"/>',
        schedule: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
        backup: '<path d="M7 18a4.500 4.500 0 0 1-.6-8.960A6 6 0 0 1 18 10.500 3.800 3.800 0 0 1 17.500 18M12 12v8m0-8-3 3m3-3 3 3"/>',
        settings_backup_restore: '<path d="M3 12a9 9 0 1 0 3-6.700L3 8M3 3v5h5M12 8v4l3 2"/>',
        restart_alt: '<path d="M4 12a8 8 0 1 0 2.500-5.800M4 4v4h4"/>',
        person_remove: '<circle cx="9" cy="8" r="4"/><path d="M2 20a7 7 0 0 1 14 0M17 11h5"/>',
        policy: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
        warning: '<path d="M12 3 2 20h20zM12 10v5M12 18h.01"/>',
        check_circle: '<circle cx="12" cy="12" r="9"/><path d="m8.8 12.3 2.2 2.2 4.4-4.6"/>',
        check: '<path d="M20 6 9 17l-5-5"/>',
        chevron_right: '<path d="m9 18 6-6-6-6"/>',
        chevron_left: '<path d="m15 18-6-6 6-6"/>',
        expand_more: '<path d="m6 9 6 6 6-6"/>',
        add: '<path d="M12 5v14M5 12h14"/>',
        close: '<path d="M18 6 6 18M6 6l12 12"/>',
        edit: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
        flag: '<path d="M5 21V4h11l-1.5 4L16 12H5"/>',
        settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1.02 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/>',
        download: '<path d="M12 3v12m0 0-4-4m4 4 4-4M4 19h16"/>',
        export_notes: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M12 17v-6m0 0-2.5 2.5M12 11l2.5 2.5"/>',
        install_mobile: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M12 8v6m0 0-2.5-2.5M12 14l2.5-2.5M10 18h4"/>',
        logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
        workspace_premium: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-2.5 5 2.5-1.5-7"/>',
        auto_awesome: '<path d="m12 3 1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8Z"/><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9Z"/>',
        arrow_forward: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
        notifications: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
        checklist: '<path d="m4 7 2 2 3.5-3.5M4 15l2 2 3.5-3.5M13 7h7M13 15h7"/>',
        list_alt: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M8 9h8M8 13h8M8 17h5"/>',
        timeline: '<path d="M3 17l6-6 4 4 8-8"/><circle cx="9" cy="11" r="1.5"/><circle cx="13" cy="15" r="1.5"/>',
        calendar_month: '<rect x="3.5" y="4.5" width="17" height="16" rx="2.5"/><path d="M8 2.8v3.4M16 2.8v3.4M3.5 9.5h17"/>',
        calendar_today: '<rect x="3.5" y="4.5" width="17" height="16" rx="2.5"/><path d="M8 2.8v3.4M16 2.8v3.4M3.5 9.5h17"/>',
        description: '<path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7z"/><path d="M14 2v5h5M9 13h6M9 17h4"/>',
        insights: '<path d="M3 17l6-6 4 4 8-8"/><path d="M16 7h5v5"/>',
        grid_view: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
        query_stats: '<path d="M3 17l5-5 4 3 6-7"/><circle cx="18" cy="17" r="3"/><path d="m20.2 19.2 1.8 1.8"/>',
        refresh: '<path d="M21 12a9 9 0 1 1-2.6-6.4L21 8M21 3v5h-5"/>',
        target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
        event_repeat: '<rect x="3.5" y="4.5" width="17" height="16" rx="2.5"/><path d="M8 2.8v3.4M16 2.8v3.4M3.5 9.5h17"/>',
        info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
        smart_toy: '<rect x="4" y="7" width="16" height="12" rx="3"/><path d="M12 3v4M9 12h.01M15 12h.01M9.5 16h5"/>',
        person: '<circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/>',
        shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
        delete: '<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>',
        arrow_back: '<path d="M19 12H5m7 7-7-7 7-7"/>'
    };

    function svgFor(name, size = 20) {
        const key = String(name || '').trim().toLowerCase();
        if (key && !/^[a-z0-9_]+$/.test(key)) return key;
        const body = ICON_BODIES[key] || ICON_BODIES.check_circle;
        return `<svg class="ha-inline-ico" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:block;flex-shrink:0;">${body}</svg>`;
    }

    const habitPixels = new Set([
        'fitness_center', 'self_improvement', 'stars', 'water_drop', 'phone_disabled', 'menu_book', 'edit_note',
        'folder', 'shield', 'lightbulb', 'bolt', 'target', 'work', 'code', 'bedtime', 'directions_run', 'favorite'
    ]);
    const habitPixelAliases = new Map([
        ['exercise', 'fitness_center'], ['auto_stories', 'menu_book'], ['star', 'stars'], ['local_drink', 'water_drop'],
        ['track_changes', 'target'], ['heart', 'favorite'], ['book', 'menu_book']
    ]);

    function habitSvg(name, size = 23, fallbackSize = size) {
        const key = String(name || '').trim().toLowerCase();
        const pixel = habitPixelAliases.get(key) || key;
        if (habitPixels.has(pixel)) {
            return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"><use href="icons/plan-habits.svg#${pixel}"/></svg>`;
        }
        return svgFor(/^[a-z0-9_]+$/.test(key) ? key : 'check_circle', fallbackSize);
    }

    function upgradeIcons(root = document.body) {
        if (!root?.querySelectorAll) return;
        root.querySelectorAll('.material-symbols-outlined').forEach((el) => {
            if (el.querySelector('svg')) return;
            const raw = (el.textContent || '').trim().toLowerCase();
            if (!raw || !ICON_BODIES[raw]) return;
            el.dataset.iconName = raw;
            el.innerHTML = svgFor(raw, 19);
        });
    }

    window.HabitArcIcons = { svg: svgFor, habitSvg, upgrade: upgradeIcons, keys: () => Object.keys(ICON_BODIES) };

    let raf = 0;
    function scheduleUpgrade() {
        if (raf) return;
        raf = requestAnimationFrame(() => {
            raf = 0;
            upgradeIcons(document.body);
        });
    }

    function bootIcons() {
        upgradeIcons(document.body);
        if (typeof MutationObserver !== 'undefined' && document.body) {
            new MutationObserver(scheduleUpgrade).observe(document.body, {
                childList: true,
                subtree: true,
                characterData: true
            });
        }
        // Until the real icon font is confirmed loaded, un-upgraded glyph names stay invisible
        // (never flash clipped letters like "rsc" / "dir" on slow or offline networks).
        const root = document.documentElement;
        if (!root?.classList) return;
        const fontLoaded = () => {
            try {
                for (const face of document.fonts) {
                    if (/Material Symbols/i.test(face.family) && face.status === 'loaded') return true;
                }
            } catch {}
            return false;
        };
        const markReady = () => { if (fontLoaded()) root.classList.add('ha-icons-ready'); };
        markReady();
        if (!root.classList.contains('ha-icons-ready') && document.fonts) {
            document.fonts.load("24px 'Material Symbols Outlined'").then(markReady).catch(() => {});
            document.fonts.addEventListener?.('loadingdone', markReady);
            window.addEventListener('load', () => setTimeout(markReady, 300), { once: true });
        }
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootIcons, { once: true });
    else bootIcons();
})();

// Shared command center & Floating Ask ARC Sheet load once; SPA swaps re-sync triggers.
(() => {
    function loadCommandHub(){
        if (!document.body) return;
        if (!document.querySelector('link[href="productivity-hub.css"]')) {
            const css=document.createElement('link');
            css.rel='stylesheet';css.href='productivity-hub.css';
            document.head.append(css);
        }
        import('./productivity-hub.js').then(mod=>mod.mountCommandHub())
            .catch(error=>console.warn('HabitArc Command Center unavailable:',error));
        if (!document.querySelector('link[href="arc-sheet.css"]')) {
            const sheetCss=document.createElement('link');
            sheetCss.rel='stylesheet';sheetCss.href='arc-sheet.css';
            document.head.append(sheetCss);
        }
        import('./arc-sheet.js').then(mod=>mod.mountArcSheet())
            .catch(error=>console.warn('HabitArc ARC Sheet unavailable:',error));
        import('./treasure-art.js').then(mod=>mod.mountDayCompleteChestRise?.())
            .catch(error=>console.warn('HabitArc Chest Rise unavailable:',error));
    }
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',loadCommandHub,{once:true});
    else loadCommandHub();
})();

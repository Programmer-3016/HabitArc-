/**
 * Registers HabitArc's app-shell service worker, checks for fresh deploys on
 * startup / focus / foreground / reconnect, and refreshes cleanly when a new
 * shell claims control so installed PWAs never stay stuck on an old build.
 */
(() => {
  if (!('serviceWorker' in navigator) || !window.isSecureContext) {
    return;
  }

  const hadController = Boolean(navigator.serviceWorker.controller);
  let reloadingForUpdate = false;
  let activeRegistration = null;
  let lastUpdateCheckMs = 0;

  function isUserEditing() {
    const el = typeof document !== 'undefined' ? document.activeElement : null;
    if (!el) return false;
    const tag = String(el.tagName || '').toUpperCase();
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable) return true;
    return Boolean(typeof document.querySelector === 'function' && document.querySelector('dialog[open]'));
  }

  function notifyUpdateReady(worker) {
    if (!worker || typeof window.dispatchEvent !== 'function') return;
    window.dispatchEvent(new CustomEvent('habitarc:sw-update-ready', { detail: { worker } }));
  }

  function checkForWorkerUpdate(force = false) {
    if (!activeRegistration || typeof activeRegistration.update !== 'function') return;
    const now = Date.now();
    if (!force && now - lastUpdateCheckMs < 15000) return;
    lastUpdateCheckMs = now;
    try {
      const p = activeRegistration.update();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } catch { /* Ignore transient network errors */ }
  }

  window.__haTriggerSwRefresh = () => {
    const waiting = activeRegistration?.waiting;
    if (waiting && typeof waiting.postMessage === 'function') {
      try { waiting.postMessage({ type: 'SKIP_WAITING' }); } catch {}
    }
    window.location?.reload?.();
  };

  navigator.serviceWorker.addEventListener?.('controllerchange', () => {
    if (!hadController || reloadingForUpdate) return;
    if (isUserEditing()) {
      notifyUpdateReady(navigator.serviceWorker.controller || { state: 'activated' });
      return;
    }
    try {
      const lastReload = Number(sessionStorage.getItem('habitarc_sw_reload_ts') || 0);
      if (Date.now() - lastReload < 8000) return;
      sessionStorage.setItem('habitarc_sw_reload_ts', String(Date.now()));
    } catch { /* Ignore storage restrictions */ }
    reloadingForUpdate = true;
    window.location?.reload?.();
  });

  function registerWorker() {
    navigator.serviceWorker.register('/sw.js', { scope: '/', updateViaCache: 'none' })
      .then((registration) => {
        if (!registration || typeof registration.addEventListener !== 'function') return;
        activeRegistration = registration;
        checkForWorkerUpdate(true);
        if (registration.waiting && navigator.serviceWorker.controller) {
          notifyUpdateReady(registration.waiting);
        }
        registration.addEventListener('updatefound', () => {
          const installing = registration.installing;
          if (!installing || typeof installing.addEventListener !== 'function') return;
          installing.addEventListener('statechange', () => {
            if (installing.state === 'installed' && navigator.serviceWorker.controller) {
              notifyUpdateReady(installing);
            }
          });
        });
        document.addEventListener?.('visibilitychange', () => {
          if (document.visibilityState === 'visible') checkForWorkerUpdate(false);
        });
        window.addEventListener?.('focus', () => checkForWorkerUpdate(false));
        window.addEventListener?.('online', () => checkForWorkerUpdate(true));
      })
      .catch((error) => console.warn('HabitArc: offline fallback could not be enabled.', error));
  }

  if (document.readyState === 'complete') registerWorker();
  else window.addEventListener('load', registerWorker, { once: true });
})();

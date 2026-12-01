/**
 * Registers HabitArc's app-shell service worker, checks for fresh deploys on
 * foreground resume, and refreshes cleanly when a new shell claims control.
 * Kept separate from application logic so authentication and data flows remain untouched.
 */
(() => {
  if (!('serviceWorker' in navigator) || !window.isSecureContext) {
    return;
  }

  const hadController = Boolean(navigator.serviceWorker.controller);
  let reloadingForUpdate = false;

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
        registration.update?.()?.catch?.(() => {});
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
          if (document.visibilityState === 'visible') {
            registration.update?.()?.catch?.(() => {});
          }
        });
      })
      .catch((error) => console.warn('HabitArc: offline fallback could not be enabled.', error));
  }

  if (document.readyState === 'complete') registerWorker();
  else window.addEventListener('load', registerWorker, { once: true });
})();

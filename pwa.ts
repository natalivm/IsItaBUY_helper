// Service-worker registration, and whether a new build is waiting.
//
// The app used `registerType: 'autoUpdate'`, which reloads the page as soon as a new build
// is found — and it looked for one every hour and on every return to the tab. Prices deploy
// every trading day, so a reader coming back to an open row or the Prices & Rules dialog
// had the page reload under them. Now the new build waits and the app says so
// (RefreshPrompt); the reader decides when to take it. A new visit or a closed-and-reopened
// app picks it up on its own.
import { useSyncExternalStore } from 'react';
import { registerSW } from 'virtual:pwa-register';

let waiting = false;
const listeners = new Set<() => void>();

const applyUpdate = registerSW({
  immediate: true,
  onNeedRefresh() {
    waiting = true;
    listeners.forEach(l => l());
  },
  onRegisteredSW(_swUrl, registration) {
    if (!registration) return;
    // An installed app or a tab left open would otherwise only check at startup.
    const check = () => { registration.update().catch(() => { /* offline: try later */ }); };
    setInterval(check, 60 * 60 * 1000);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') check();
    });
  },
});

/** True once a new build has been downloaded and is waiting to take over. */
export function useUpdateWaiting(): boolean {
  return useSyncExternalStore(
    cb => { listeners.add(cb); return () => listeners.delete(cb); },
    () => waiting,
    () => false,
  );
}

/** Activate the waiting build and reload into it. */
export function reloadIntoUpdate(): void {
  applyUpdate(true);
}

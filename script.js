// Animate card on load
document.addEventListener('DOMContentLoaded', () => {
  requestAnimationFrame(() => {
    document.getElementById('card').classList.add('visible');
  });

  const btn  = document.getElementById('openAppBtn');
  const hint = document.getElementById('hint');

  // Change this to the URI scheme registered in AndroidManifest.xml / Info.plist
  // e.g. "fintrack" → fintrack://auth/confirm
  const APP_SCHEME = 'fintrack';

  // Build the deep-link URL, forwarding Supabase tokens if present
  function buildDeepLink() {
    const hash   = window.location.hash;   // #access_token=...&type=signup
    const search = window.location.search; // ?token=...
    const suffix = hash || search || '';
    return `${APP_SCHEME}://auth/confirm${suffix}`;
  }

  btn.addEventListener('click', () => {
    const deepLink = buildDeepLink();

    btn.classList.add('loading');

    // Try to open the native app
    window.location.href = deepLink;

    // After 2 s: if the app opened, the tab is in the background and
    // this timer never fires. If not, show a fallback message.
    setTimeout(() => {
      btn.classList.remove('loading');
      hint.textContent =
        "L'application ne s'est pas ouverte automatiquement. " +
        "Lancez FinTrack depuis votre écran d'accueil.";
      hint.classList.add('warn');
    }, 2000);
  });
});

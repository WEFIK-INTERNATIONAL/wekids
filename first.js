/* The front door. Someone opening WeKids in a browser for the first
   time meets it on the welcome page; everyone else goes straight in:
   anyone who has played here (or on the board before it was WeKids),
   an installed app, a shortcut (?screen=…), and "Play on the web"
   (?play), which also remembers the choice. Loaded first in the head,
   before the styles, so the app never flashes up on the way. */
(() => {
  try {
    const q = new URLSearchParams(location.search);
    if (q.has('play')) {
      localStorage.setItem('wekids-welcomed', '1');
      history.replaceState(history.state, '', location.pathname + location.hash);
      return;
    }
    if (q.has('screen') || q.has('lang')) return;
    if (!matchMedia('(display-mode: browser)').matches || navigator.standalone || document.referrer.startsWith('android-app://')) return;
    for (let i = 0; i < localStorage.length; i++) {
      if (/^(wekids-|magnet-board)/.test(localStorage.key(i))) return;
    }
    location.replace('welcome.html');
  } catch { /* no storage, or an old browser: stay on the app */ }
})();

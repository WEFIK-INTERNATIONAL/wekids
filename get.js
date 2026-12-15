/* get.html: mark the way that suits this device, and show a real
   Install button where the browser offers one (Chrome, Edge, Samsung
   Internet). The page reads fine without it. */
const ua = navigator.userAgent;
const tv = /SMART-TV|SmartTV|Tizen|Web0S|webOS|BRAVIA|CrKey|GoogleTV|Android TV|AFT[A-Z]/i.test(ua);
const apple = /iP(hone|ad|od)/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
const best = tv ? 'tv' : /Android/.test(ua) ? 'android' : apple ? 'apple' : 'pwa';
document.getElementById(`opt-${best}`).classList.add('is-best');

let offer = null;
const btn = document.getElementById('installNow');
addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  offer = e;
  btn.classList.remove('is-hidden');
});
btn.addEventListener('click', async () => {
  if (!offer) return;
  offer.prompt();
  await offer.userChoice;
  offer = null; // a prompt can only be used once
  btn.classList.add('is-hidden');
});
addEventListener('appinstalled', () => btn.classList.add('is-hidden'));

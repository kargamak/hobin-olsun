// Microsoft Clarity yalnızca kullanıcı açıkça izin verirse yüklenir.
const CLARITY_ID = 'zy9u2xmt8u';
const CONSENT_KEY = 'hobin-olsun.v5.clarityConsent';

let loaded = false;
let permitted = false;

export function trackClarityEvent(name) {
  if (!permitted || typeof window.clarity !== 'function') return;
  try { window.clarity('event', name); } catch { /* Analitik engellenmiş olabilir. */ }
}

function loadClarity() {
  permitted = true;
  if (loaded) return;
  loaded = true;
  (function (c, l, a, r, i, t, y) {
    c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
    t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
    y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
  })(window, document, 'clarity', 'script', CLARITY_ID);
}

function readConsent() {
  try { return localStorage.getItem(CONSENT_KEY); } catch { return null; }
}

function writeConsent(value) {
  try { localStorage.setItem(CONSENT_KEY, value); } catch { /* Depolama kapalıysa tercih yalnızca bu oturumda geçerli. */ }
}

function stopClarity() {
  permitted = false;
  if (!loaded) return;
  try { window.clarity?.('consent', false); } finally {
    // Yeniden yüklemede izin kaldırıldığı için izleme betiği çalışmayacak.
    window.location.reload();
  }
}

export function initClarityConsent() {
  const banner = document.getElementById('consent-banner');
  const accept = document.getElementById('consent-accept');
  const decline = document.getElementById('consent-decline');
  const reopen = document.getElementById('consent-settings-btn');
  if (!banner || !accept || !decline) return;

  const show = () => { banner.hidden = false; };
  const hide = () => { banner.hidden = true; };

  accept.addEventListener('click', () => { writeConsent('granted'); hide(); loadClarity(); });
  decline.addEventListener('click', () => { writeConsent('denied'); hide(); stopClarity(); });
  reopen?.addEventListener('click', show);

  window.addEventListener('storage', event => {
    if (event.key !== CONSENT_KEY && event.key !== null) return;
    if (readConsent() !== 'granted') stopClarity();
  });
  const stored = readConsent();
  if (stored === 'granted') loadClarity();
  else if (stored !== 'denied') show();
}

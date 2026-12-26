// Analytics with cookies, only with the reader's consent. Nothing is loaded and nothing is sent before a yes
// (for Google Analytics: Consent Mode v2, basic mode).
// The choice is kept in localStorage ('an-consent') for 12 months. When the list of tools changes in a way
// readers should know about, raise CONSENT_VERSION: everyone is asked again.
// Pages report events with track(); they reach the tools only when analytics is on.
const KEY = 'an-consent';
const CONSENT_VERSION = 1;
const YEAR = 365 * 24 * 60 * 60 * 1000;
const GA_ID = document.querySelector<HTMLElement>('[data-ga]')?.dataset.ga || '';

type Choice = 'yes' | 'no';
declare global { interface Window { dataLayer: unknown[]; gtag: (...a: unknown[]) => void } }

export function getConsent(): Choice | null {
  try {
    const c = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (!c || (c.v !== 'yes' && c.v !== 'no') || c.ver !== CONSENT_VERSION || Date.now() - c.t > YEAR) return null;
    return c.v;
  } catch { return null; }
}

// ---- The analytics tools. Each has start, stop (remove its cookies) and event. Add new tools here. ----
let gaStarted = false;
const tools = [
  {
    name: 'Google Analytics',
    start() {
      if (gaStarted || !GA_ID) return;
      gaStarted = true;
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
      window.gtag('js', new Date());
      window.gtag('config', GA_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
      const s = document.createElement('script');
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
      document.head.appendChild(s);
    },
    stop() {
      if (gaStarted) window.gtag('consent', 'update', { analytics_storage: 'denied' });
      deleteCookies(/^_ga(_|$)/);
    },
    event(name: string, params: Record<string, string | number>) {
      if (gaStarted) window.gtag('event', name, params);
    },
  },
];

// Removes this site's cookies whose names match
function deleteCookies(match: RegExp) {
  const host = location.hostname.replace(/^www\./, '');
  for (const part of document.cookie.split(';')) {
    const name = part.split('=')[0].trim();
    if (!match.test(name)) continue;
    for (const d of ['', `; domain=${host}`, `; domain=.${host}`]) document.cookie = `${name}=; Max-Age=0; path=/${d}`;
  }
}

export function setConsent(v: Choice) {
  try { localStorage.setItem(KEY, JSON.stringify({ v, ver: CONSENT_VERSION, t: Date.now() })); } catch {}
  tools.forEach((t) => (v === 'yes' ? t.start() : t.stop()));
  document.dispatchEvent(new CustomEvent('an:consent', { detail: v }));
}

export function track(name: string, params: Record<string, string | number> = {}) {
  if (getConsent() === 'yes') tools.forEach((t) => t.event(name, params));
}

if (getConsent() === 'yes') tools.forEach((t) => t.start());

// Subscribing: the form on the site and links to the Buttondown page
document.addEventListener('submit', (e) => {
  const f = e.target as HTMLFormElement;
  if (f.action?.includes('buttondown.com')) track('subscribe_submit', { form: 'site' });
});
document.addEventListener('click', (e) => {
  const a = (e.target as HTMLElement).closest?.('a[href*="buttondown.com/accessibility-notebook"]');
  if (a) track('subscribe_click', { place: a.getAttribute('data-place') ?? (a.closest('footer') ? 'footer' : 'page') });
});

// Counts page views in Vercel Web Analytics. Sends only the page path and the site
// the visitor came from. Sets no cookies and never touches browser storage.
// Vercel's own script reads localStorage, so it is not used here.
(() => {
  const host = location.hostname.replace(/^www\./, '');
  // Only public pages. Legal, support, booking, confirmation and private pages are not counted.
  const pages = {
    'kurzai.com': /^\/($|games\/|updates\/|crownx-waitlist$|waitlist\/[^/]+$)/,
    'atakancevik.com': /^\/(?!isabell|api\/)/,
    'ck-labs.de': /^\/(updates\/|(en|de|tr)(\/games\/[^/]+)?$)/,
  }[host];
  if (!pages || window.__visits) return;
  if (navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;
  window.__visits = true;

  let last = null;
  function count(first) {
    const path = location.pathname;
    if (path === last) return;
    last = path;
    if (!pages.test(path)) return;
    const view = { o: location.origin + path, sv: '0.1.3' };
    try {
      const from = first && document.referrer ? new URL(document.referrer) : null;
      if (from && from.host !== location.host) view.r = from.origin + '/';
    } catch {}
    fetch('/_vercel/insights/view', {
      method: 'POST',
      keepalive: true,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(view),
    }).catch(() => {});
  }
  count(true);

  const push = history.pushState;
  history.pushState = function (...args) {
    push.apply(this, args);
    count(false);
  };
  addEventListener('popstate', () => count(false));
})();

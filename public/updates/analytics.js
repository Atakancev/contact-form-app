(() => {
  const counter = document.createElement('script');
  counter.src = '/visits.js';
  document.head.append(counter);
})();
(() => {
  const key = 'updates-analytics-consent';
  const id = 'G-J65W5YD24W';
  function start() {
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag('js', new Date());
    gtag('config', id, { allow_google_signals: false, allow_ad_personalization_signals: false });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
  }
  const translations = {
    en: ['Allow audience analytics', 'Analytics is on. Turn off'],
    de: ['Besucherstatistik erlauben', 'Besucherstatistik ist an. Ausschalten'],
    tr: ['Ziyaretçi analizine izin ver', 'Ziyaretçi analizi açık. Kapat'],
  };
  const labels = translations[document.documentElement.lang] || translations.en;
  const allowed = localStorage.getItem(key) === 'yes';
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = labels[Number(allowed)];
  button.addEventListener('click', () => {
    localStorage.setItem(key, allowed ? 'no' : 'yes');
    if (allowed) {
      for (const name of ['_ga', '_ga_' + id.slice(2)]) {
        document.cookie = name + '=; Max-Age=0; Path=/';
        document.cookie = name + '=; Max-Age=0; Path=/; Domain=' + location.hostname.replace(/^www\./, '');
      }
    }
    location.reload();
  });
  (document.getElementById('analytics-slot') || document.querySelector('main')).append(button);
  if (allowed) start();
})();

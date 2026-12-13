(function () {
  const key = 'mp-cookie-preference-v1';
  let choice = null;
  try { choice = localStorage.getItem(key); } catch {}
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  function permissions(allowed) {
    return {
      analytics_storage: allowed ? 'granted' : 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    };
  }
  function loadContainer() {
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-5CDLZ6V3';
    window.dataLayer.push({'gtm.start': Date.now(), event: 'gtm.js'});
    document.head.appendChild(script);
  }
  function clearAnalyticsCookies() {
    for (const entry of document.cookie.split(';')) {
      const name = entry.trim().split('=')[0];
      if (!/^_ga($|_)/.test(name)) continue;
      for (const domain of ['', '; Domain=mpcenografia.com', '; Domain=' + location.hostname]) {
        document.cookie = name + '=; Path=/; Max-Age=0' + domain;
      }
    }
  }
  window.mpAnalyticsAllowed = choice === 'allow';
  gtag('consent', 'default', permissions(window.mpAnalyticsAllowed));
  gtag('set', 'allow_enhanced_conversions', false);
  if (window.mpAnalyticsAllowed) loadContainer();
  window.mpCookiePreferences = {
    get: () => choice,
    set(allow) {
      const wasAllowed = window.mpAnalyticsAllowed;
      choice = allow ? 'allow' : 'deny';
      try { localStorage.setItem(key, choice); } catch {}
      window.mpAnalyticsAllowed = allow;
      gtag('consent', 'update', permissions(allow));
      if (allow && !wasAllowed) loadContainer();
      if (!allow && wasAllowed) {
        clearAnalyticsCookies();
        location.reload();
      }
    }
  };
})();

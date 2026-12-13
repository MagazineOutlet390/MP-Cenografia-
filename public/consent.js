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
  // Observe only the gap between consent and execution of the container.
  // Once the container starts, GA4 enhanced measurement handles history changes.
  let pendingPage;
  function currentPage() {
    const locationUrl = new URL(location.href);
    const page = new URL(locationUrl.pathname, locationUrl.origin);
    for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_id', 'utm_content', 'utm_term', 'gclid']) {
      const value = locationUrl.searchParams.get(key);
      if (value && /^[a-zA-Z0-9_.~-]{1,150}$/.test(value)) page.searchParams.set(key, value);
    }
    return page.href;
  }
  window.mpObserveRoute = function () {
    if (!pendingPage || !window.mpAnalyticsAllowed) return;
    const next = currentPage();
    if (next === pendingPage) return;
    gtag('event', 'page_view', {
      send_to: 'G-XJ96CM268T',
      page_referrer: pendingPage,
      page_location: next
    });
    pendingPage = next;
  };
  function loadContainer() {
    pendingPage = currentPage();
    gtag('set', 'page_location', pendingPage);
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-5CDLZ6V3';
    window.dataLayer.push({'gtm.start': Date.now(), event: 'gtm.js'});
    window.dataLayer.push(function () {
      pendingPage = null;
      gtag('set', 'page_location', undefined);
    });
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

(() => {
  const root = '/policy/Blood-Ei-Oh-Den';
  const { hostname, pathname, protocol } = window.location;
  if (protocol !== 'https:' || hostname !== 'kouheiichikawa.github.io' ||
      !(pathname === root || pathname.startsWith(root + '/'))) return;

  const measurementId = 'G-R1QNH2E43Q';
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('js', new Date());
  gtag('config', measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  const loader = document.createElement('script');
  loader.async = true;
  loader.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
  document.head.append(loader);
})();

(() => {
  'use strict';

  const measurementId = 'G-RBG8HKXM8K';
  const cookiePath = '/policy/LeadProtectors/';
  const cookiePrefix = 'leadprotectors';
  const preference = cookiePrefix + '_analytics_consent';
  const disabled = 'ga-disable-' + measurementId;
  const maxAge = 180 * 24 * 60 * 60;
  const japanese = document.documentElement.lang === 'ja';
  const privacyUrl = 'privacy-policy.html#website-analytics';
  let started = false;

  function readChoice() {
    return document.cookie.split('; ').find(cookie => cookie.startsWith(preference + '='))?.split('=')[1];
  }

  function startAnalytics() {
    window[disabled] = false;
    if (started) return;
    started = true;
    const referrer = document.referrer ? new URL(document.referrer) : null;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    window.gtag('js', new Date());
    window.gtag('config', measurementId, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_domain: 'none',
      cookie_path: cookiePath,
      cookie_prefix: cookiePrefix,
      cookie_expires: maxAge,
      cookie_update: false,
      page_location: location.origin + location.pathname,
      page_referrer: referrer ? referrer.origin + referrer.pathname : ''
    });
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
    document.head.append(tag);
  }

  function clearAnalyticsCookies() {
    for (const cookie of document.cookie.split('; ')) {
      const name = cookie.split('=')[0];
      if (name === cookiePrefix + '_ga' || name.startsWith(cookiePrefix + '_ga_')) {
        document.cookie = name + '=; Max-Age=0; Path=' + cookiePath + '; SameSite=Lax; Secure';
      }
    }
  }

  // The production path also scopes consent and cookies away from other games.
  if (location.origin !== 'https://kouheiichikawa.github.io' || !location.pathname.startsWith(cookiePath)) return;
  const choice = readChoice();
  window[disabled] = choice !== 'granted';
  if (choice === 'granted') startAnalytics();
  else clearAnalyticsCookies();

  const settings = document.createElement('button');
  settings.type = 'button';
  settings.className = 'analytics-settings';
  settings.textContent = japanese ? 'Cookie設定' : 'Cookie settings';
  settings.setAttribute('aria-controls', 'analytics-consent');
  settings.setAttribute('aria-expanded', 'false');
  document.querySelector('.site-footer div').append(settings);

  const panel = document.createElement('section');
  panel.id = 'analytics-consent';
  panel.className = 'analytics-consent';
  panel.setAttribute('aria-labelledby', 'analytics-consent-title');
  panel.innerHTML = japanese
    ? `<h2 id="analytics-consent-title" tabindex="-1">アクセス解析の設定</h2>
      <p>許可すると、Google Analytics でページの閲覧を計測します。</p>
      <p><a href="${privacyUrl}">プライバシーポリシー</a></p>
      <div><button type="button" data-choice="denied">許可しない</button>
      <button type="button" data-choice="granted">許可する</button>
      <button type="button" data-close>閉じる</button></div>`
    : `<h2 id="analytics-consent-title" tabindex="-1">Analytics settings</h2>
      <p>If you allow it, we use Google Analytics to measure page views.</p>
      <p><a href="${privacyUrl}">Privacy policy</a></p>
      <div><button type="button" data-choice="denied">Do not allow</button>
      <button type="button" data-choice="granted">Allow analytics</button>
      <button type="button" data-close>Close</button></div>`;
  document.body.append(panel);

  const close = panel.querySelector('[data-close]');
  function showPanel(open, focus = false) {
    panel.hidden = !open;
    settings.setAttribute('aria-expanded', String(open));
    close.hidden = !['granted', 'denied'].includes(readChoice());
    if (focus) (open ? panel.querySelector('h2') : settings).focus();
  }

  settings.addEventListener('click', () => showPanel(panel.hidden, true));
  close.addEventListener('click', () => showPanel(false, true));
  panel.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !close.hidden) showPanel(false, true);
  });
  for (const button of panel.querySelectorAll('[data-choice]')) {
    button.addEventListener('click', () => {
      const next = button.dataset.choice;
      if (next === 'denied') {
        window[disabled] = true;
        clearAnalyticsCookies();
      }
      document.cookie = preference + '=' + next + '; Max-Age=' + maxAge + '; Path=' + cookiePath + '; SameSite=Lax; Secure';
      const saved = readChoice();
      showPanel(false, panel.contains(document.activeElement));
      if (started && next === 'denied' && saved === 'denied') location.reload();
      if (next === 'granted' && saved === 'granted') startAnalytics();
    });
  }
  showPanel(!['granted', 'denied'].includes(choice));

  // Recheck consent after a settings change in another tab or a cached back navigation.
  function checkCurrentChoice() {
    if (!window[disabled] && readChoice() !== 'granted') {
      window[disabled] = true;
      clearAnalyticsCookies();
      location.reload();
    }
  }

  window.addEventListener('pageshow', checkCurrentChoice);
  document.addEventListener('visibilitychange', checkCurrentChoice);
})();

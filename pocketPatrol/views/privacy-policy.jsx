import { SiteHeader1 as SiteHeader, SiteFooter2 as SiteFooter } from './layout.jsx'
function LegalIntroSection() {
  return (
    <section className="legal-intro">
      <div>
        <span className="kicker">POCKET PATROL</span>
        <h1 data-i18n="privacy.title">Privacy policy</h1>
        <p data-i18n="privacy.lead" className="lead">
          How POCKET PATROL handles information.
        </p>
      </div>
      <img src="assets/hero.webp" width="1536" height="750" alt="" className="legal-art" />
    </section>
  )
}
function PageContent() {
  return (
    <main>
      <LegalIntroSection />
      <div className="legal-grid">
        <aside className="contents">
          <span data-i18n="contents" className="kicker">
            On this page
          </span>
          <a data-i18n="policy.local.title" href="#local">
            On your device
          </a>
          <a data-i18n="policy.ranking.title" href="#ranking">
            Leaderboard data
          </a>
          <a data-i18n="policy.services.title" href="#services">
            Purpose and external services
          </a>
          <a data-i18n="policy.web.title" href="#website-analytics">
            Website analytics
          </a>
          <a data-i18n="policy.retention.title" href="#retention">
            Retention and deletion
          </a>
        </aside>
        <div className="legal-body">
          <p data-i18n="updated" className="muted update">
            Last updated: November 7, 2026
          </p>
          <section id="local" className="policy-section">
            <span className="section-number">01</span>
            <h2 data-i18n="policy.local.title">On your device</h2>
            <p data-i18n="policy.local.body">Game progress and settings are stored on your device.</p>
          </section>
          <section id="ranking" className="policy-section">
            <span className="section-number">02</span>
            <h2 data-i18n="policy.ranking.title">Leaderboard data</h2>
            <p data-i18n="policy.ranking.body">
              Leaderboards use Google Play Games or Game Center to process player identifiers, profiles, scores
              and gameplay records. Player names and scores are displayed according to each service’s visibility
              settings. Google Play Games also processes usage and diagnostic information to improve service
              quality.
            </p>
          </section>
          <section id="services" className="policy-section">
            <span className="section-number">03</span>
            <h2 data-i18n="policy.services.title">Purpose and external services</h2>
            <p data-i18n="policy.services.short">
              External services provide the game’s leaderboards, sign-in and advertising.
            </p>
            <details className="policy-details">
              <summary data-i18n="policy.services.details">Services and the information they receive</summary>
              <p data-i18n="policy.services.body">
                Google Play Games and Game Center provide leaderboards and authentication. Older versions use
                Firebase. These services process information to provide their features and maintain security.
              </p>
              <p>
                <a href="https://firebase.google.com/support/privacy/">Firebase Privacy and Security</a>
                {' · '}
                <a href="https://policies.google.com/privacy">Google Privacy Policy</a>
                {' · '}
                <a href="https://www.apple.com/legal/privacy/data/en/game-center/">{'Game Center & Privacy'}</a>
              </p>
              <p data-i18n="policy.services.sdk">
                Advertising uses Google AdMob. Its SDK collects and shares IP addresses (including approximate
                location), device and related identifiers, ad interactions, usage and diagnostics for advertising,
                analytics and fraud prevention. Consent is requested where required, and applicable choices can be
                changed in the app.
              </p>
            </details>
          </section>
          <section id="website-analytics" className="policy-section">
            <span className="section-number">04</span>
            <h2 data-i18n="policy.web.title">Website analytics</h2>
            <p data-i18n="policy.web.short">
              With your permission, we measure visits and clicks to improve this site. You can change your choice
              at any time using “Cookie settings” below.
            </p>
            <details className="policy-details">
              <summary data-i18n="policy.web.details">Data, cookies and withdrawing permission</summary>
              <p data-i18n="policy.web.body">
                This official website loads Google Analytics 4 (Google LLC) and uses analytics cookies only if you
                allow it. Page visits, link interactions, referrers, device/browser information and approximate
                region are sent to Google to understand and improve website use. Your IP address is provided to
                Google when connecting. Google signals and advertising personalization signals are disabled for
                this web measurement, and it does not send your in-game account information.
              </p>
              <p data-i18n="policy.web.choice">
                Before you allow analytics, or if you choose “Do not allow,” this site does not load its Google
                Analytics tag or create analytics cookies. Your language and cookie choice are stored in your
                browser. Cookie choices and analytics cookies last for up to 180 days. Withdrawing permission in
                the footer’s “Cookie settings” deletes the analytics cookies set by this site and stops subsequent
                measurement. Previously sent records remain subject to Google’s policies and this service’s
                retention settings.
              </p>
              <p>
                <a href="https://policies.google.com/privacy">Google Privacy Policy</a>
                {' · '}
                <a href="https://policies.google.com/technologies/partner-sites">
                  How Google uses information from sites that use its services
                </a>
              </p>
            </details>
          </section>
          <section id="retention" className="policy-section">
            <span className="section-number">05</span>
            <h2 data-i18n="policy.retention.title">Retention and deletion</h2>
            <p data-i18n="policy.retention.body">
              {
                'Information is retained for as long as needed to provide the service. Records held by external services are managed under their policies. For data deletion, check the relevant service’s settings or '
              }
              <a href="https://x.com/sio_sio_bull" target="_blank" rel="noopener noreferrer">
                contact us
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}
function CookieBannerSection() {
  return (
    <section
      id="cookie-banner"
      className="cookie-banner"
      role="region"
      aria-labelledby="cookie-title"
      aria-describedby="cookie-description"
      hidden
    >
      <div className="cookie-copy">
        <h2 id="cookie-title" data-i18n="cookie.title">
          Cookie settings
        </h2>
        <p id="cookie-description" data-i18n="cookie.body">
          May we use analytics cookies to improve this site? You can use it without allowing them.
        </p>
        <a href="privacy-policy.html#website-analytics" data-local-link="" data-i18n="nav.privacyFull">
          Privacy policy
        </a>
      </div>
      <div className="cookie-actions">
        <button type="button" data-cookie-choice="denied" data-i18n="cookie.deny">
          Do not allow
        </button>
        <button type="button" data-cookie-choice="granted" data-i18n="cookie.allow">
          Allow analytics
        </button>
        <button type="button" id="cookie-close" data-i18n="cookie.close" hidden>
          Close
        </button>
      </div>
    </section>
  )
}
export default function PocketPatrolPrivacyPolicyPage() {
  return (
    <>
      <SiteHeader />
      <PageContent />
      <SiteFooter />
      <CookieBannerSection />
    </>
  )
}

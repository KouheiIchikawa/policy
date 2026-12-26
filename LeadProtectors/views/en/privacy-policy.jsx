function SiteHeader() {
  return (
    <header className="site-header">
      <a className="wordmark" href="index.html">
        <img src="../assets/icon.png" width="38" height="38" alt="" />
        <span>
          LEAD
          <br />
          PROTECTORS
        </span>
      </a>
      <nav aria-label="Main">
        <a href="privacy-policy.html" aria-current="page">
          Privacy
        </a>
        <a href="terms.html">Terms</a>
        <a href="support.html">Support</a>
      </nav>
      <a className="language" href="../privacy-policy.html" lang="ja" hrefLang="ja">
        日本語
      </a>
    </header>
  )
}
function ContentSection() {
  return (
    <section>
      <h2>Scope and operator</h2>
      <p>
        {
          'This policy applies to LEAD PROTECTORS (リードプロテクターズ) and this official website, provided by Kohei Elimi Lab. Contact: '
        }
        <a href="https://x.com/sio_sio_bull">X @sio_sio_bull</a>.
      </p>
    </section>
  )
}
function ContentSection2() {
  return (
    <section>
      <h2>Information stored on your device</h2>
      <p>
        Game progress, character appearance and age choices, in-game funds, vehicles and gear, the game calendar
        and weather, delivery and school records, language/display/haptic settings and optional ride replays are
        saved locally. The age is a fictional character setting. The developer does not automatically upload these
        files. There is currently no account registration, cloud save or cross-device sync.
      </p>
    </section>
  )
}
function ContentSection3() {
  return (
    <section>
      <h2>Device sensors</h2>
      <p>
        Accelerometer, gravity and gyroscope readings control riding, and haptics provide feedback. Readings are
        processed in the game and are not sent to developer servers. The app does not collect or use GPS location,
        contacts, the camera or the microphone. Ride replays record game motion, not camera footage or microphone
        audio.
      </p>
    </section>
  )
}
function ContentSection4() {
  return (
    <section>
      <h2>Additional course downloads</h2>
      <p>
        Course listings and data are requested over HTTPS from Google Firebase Hosting at
        gd-leadprotectors.web.app. These requests do not include your name, email, local saves or sensor readings.
        Google Firebase Hosting uses IP addresses for abuse prevention and usage analysis and, according to
        Google, retains IP data for a few months. Standard connection information is also processed to operate the
        service. Downloaded courses are cached locally. See Google’s Privacy Policy for its processing.
      </p>
    </section>
  )
}
function ContentSection5() {
  return (
    <section>
      <h2>Advertising, analytics and tracking</h2>
      <p>
        There is no advertising SDK, advertising identifier, behavioural tracking, in-app analytics SDK or
        automatic crash upload to the developer. Apple and Google may process purchases or diagnostics under their
        own platform policies and your settings. Purchases within gameplay use fictional currency, not additional
        real-money payments.
      </p>
    </section>
  )
}
function WebsiteAnalyticsSection() {
  return (
    <section id="website-analytics">
      <h2>This website</h2>
      <p>
        This website is hosted on GitHub Pages. If you allow analytics, Google Analytics 4 uses cookies and
        processes information about page visits, referrers, browsers, and devices. We use this data to understand
        how the site is used. Ad personalization is disabled. Your choice and the analytics cookies expire up to
        180 days after they are set. You can withdraw permission at any time through Cookie settings at the bottom
        of the page. GitHub may process connection information to operate and protect its services. External
        websites have their own policies.
      </p>
      <p>
        Selecting a location in the cherry blossom atlas opens an embedded Google Map. Google may process
        connection information when the map is displayed.
      </p>
    </section>
  )
}
function ContentSection6() {
  return (
    <section>
      <h2>Support and retention</h2>
      <p>
        If you email us, we use your address, message and any information you choose to attach to answer and
        investigate. Game data is never attached automatically. We retain correspondence only as long as needed
        for support or legal obligations, then delete unnecessary information. Contact us to ask about access,
        correction or deletion.
      </p>
    </section>
  )
}
function ContentSection7() {
  return (
    <section>
      <h2>Deleting saves and changes</h2>
      <p>
        After starting from the title, Settings → Riding → Clear data resets game progress. To delete all local
        app data, including remaining course caches, clear app storage in Android settings or use Delete App on
        iOS. Offload App on iOS retains data. Deleted progress cannot be recovered by the developer, who cannot
        remotely access your save. We update this page when features or information practices change.
      </p>
    </section>
  )
}
function SourcesSection() {
  return (
    <section className="sources">
      <h2>Related links</h2>
      <ul>
        <li>
          <a href="https://firebase.google.com/support/privacy">Firebase Privacy and Security</a>
        </li>
        <li>
          <a href="https://policies.google.com/privacy">Google Privacy Policy</a>
        </li>
        <li>
          <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">
            GitHub Privacy Statement
          </a>
        </li>
        <li>
          <a href="https://www.apple.com/legal/privacy/">Apple Privacy Policy</a>
        </li>
        <li>
          <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors / ODbL</a>
        </li>
        <li>
          <a href="https://maps.gsi.go.jp/development/ichiran.html">Geospatial Information Authority of Japan</a>
        </li>
      </ul>
    </section>
  )
}
function PageContent() {
  return (
    <main id="main">
      <div className="document wrap">
        <p className="eyebrow">KOHEI ELIMI LAB / PRIVACY</p>
        <h1>Privacy</h1>
        <p className="date">Last updated: November 30, 2026</p>
        <ContentSection />
        <ContentSection2 />
        <ContentSection3 />
        <ContentSection4 />
        <ContentSection5 />
        <WebsiteAnalyticsSection />
        <ContentSection6 />
        <ContentSection7 />
        <SourcesSection />
      </div>
    </main>
  )
}
function SiteFooter() {
  return (
    <footer className="site-footer wrap">
      <div>
        <a href="privacy-policy.html" aria-current="page">
          Privacy
        </a>
        <a href="terms.html">Terms</a>
        <a href="support.html">Support</a>
        <a href="credits.html">Credits</a>
      </div>
      <p>
        <a href="https://x.com/sio_sio_bull">X @sio_sio_bull</a>
      </p>
      <small>© 2026 Kohei Elimi Lab</small>
    </footer>
  )
}
export default function LeadProtectorsEnPrivacyPolicyPage() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <PageContent />
      <SiteFooter />
      <a className="back-to-top" href="#page-top">
        <span aria-hidden="true">↑</span>
        {' Back to top'}
      </a>
    </>
  )
}

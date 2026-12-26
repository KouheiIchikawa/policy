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
        <a href="privacy-policy.html">Privacy</a>
        <a href="terms.html">Terms</a>
        <a href="support.html" aria-current="page">
          Support
        </a>
      </nav>
      <a className="language" href="../support.html" lang="ja" hrefLang="ja">
        日本語
      </a>
    </header>
  )
}
function ContentSection() {
  return (
    <section>
      <h2>Contact support</h2>
      <p>
        {'Contact us on '}
        <a href="https://x.com/sio_sio_bull">X @sio_sio_bull</a>
        {
          ' about bugs, controls or purchases. If possible, include the app version, device model, OS, what happened and steps to reproduce it. Never send passwords or payment-card details.'
        }
      </p>
    </section>
  )
}
function ContentSection2() {
  return (
    <section>
      <h2>Can I transfer my save?</h2>
      <p>
        Saves are currently local only. There is no account or cloud transfer. Take care before uninstalling the
        app or clearing device data.
      </p>
    </section>
  )
}
function ContentSection3() {
  return (
    <section>
      <h2>Do I need an internet connection?</h2>
      <p>
        Built-in courses do not require a permanent connection. Downloading extra courses and opening external
        policy pages require internet access.
      </p>
    </section>
  )
}
function ContentSection4() {
  return (
    <section>
      <h2>How do I stop riding?</h2>
      <p>
        Open the map with ≡ at the top right and choose to end the outing. Exit may be unavailable during falls or
        incidents. Unfinished deliveries do not earn pay.
      </p>
    </section>
  )
}
function ContentSection5() {
  return (
    <section>
      <h2>Motion, haptics and language</h2>
      <p>
        {
          'Adjust them under Settings → Display & Haptics. Riding modes are under Settings → Riding. Use Rest to advance a week when energy is low.'
        }
      </p>
    </section>
  )
}
function ContentSection6() {
  return (
    <section>
      <h2>Refunds</h2>
      <p>
        Use the refund procedure in the App Store or Google Play purchase history. If you send an order number to
        support, hide unrelated personal details.
      </p>
    </section>
  )
}
function PageContent() {
  return (
    <main id="main">
      <div className="document wrap">
        <p className="eyebrow">KOHEI ELIMI LAB / SUPPORT</p>
        <h1>Support</h1>
        <p className="date">Last updated: November 15, 2026</p>
        <ContentSection />
        <ContentSection2 />
        <ContentSection3 />
        <ContentSection4 />
        <ContentSection5 />
        <ContentSection6 />
      </div>
    </main>
  )
}
function SiteFooter() {
  return (
    <footer className="site-footer wrap">
      <div>
        <a href="privacy-policy.html">Privacy</a>
        <a href="terms.html">Terms</a>
        <a href="support.html" aria-current="page">
          Support
        </a>
        <a href="credits.html">Credits</a>
      </div>
      <p>
        <a href="https://x.com/sio_sio_bull">X @sio_sio_bull</a>
      </p>
      <small>© 2026 Kohei Elimi Lab</small>
    </footer>
  )
}
export default function LeadProtectorsEnSupportPage() {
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

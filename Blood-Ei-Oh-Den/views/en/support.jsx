import { SiteFooter4 as SiteFooter } from '../layout.jsx'
function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap">
        <a className="brand" href="index.html">
          {'影桜伝 '}
          <small>BLOOD BLOSSOM</small>
        </a>
        <nav className="site-nav" id="site-navigation" aria-label="Main navigation">
          <a href="index.html">About</a>
          <a href="privacy-policy.html">Privacy</a>
          <a href="support.html" aria-current="page">
            Support
          </a>
        </nav>
        <div className="header-actions">
          <a className="language" href="../support.html" lang="ja" hrefLang="ja">
            日本語
          </a>
          <a className="x-link" href="https://x.com/sio_sio_bull" aria-label="Official X">
            𝕏
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-label="Menu"
            aria-controls="site-navigation"
            aria-expanded="false"
            hidden
          >
            <span className="menu-bars" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  )
}
function ContentSection() {
  return (
    <section>
      <h2>Contact</h2>
      <p>
        <a href="https://x.com/sio_sio_bull">X (@sio_sio_bull)</a>
      </p>
      <p>
        Please include the app version, device model, OS version and what you were doing. A screenshot is
        optional; hide notifications and personal information. Never send passwords, purchase credentials or
        unrelated private information.
      </p>
    </section>
  )
}
function ContentSection2() {
  return (
    <section>
      <h2>Save data</h2>
      <p>
        Uninstalling or clearing storage can erase progress. Do not clear data as the first troubleshooting step.
        The developer cannot retrieve or restore your local save remotely.
      </p>
    </section>
  )
}
function PageContent() {
  return (
    <main id="main">
      <article className="wrap document">
        <p className="eyebrow">KOHEI ELIMI LAB / BLOOD BLOSSOM</p>
        <h1>Support</h1>
        <p className="date">Last updated: November 27, 2026</p>
        <ContentSection />
        <ContentSection2 />
      </article>
    </main>
  )
}
export default function BloodEiOhDenEnSupportPage() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <PageContent />
      <SiteFooter />
    </>
  )
}

import { SiteFooter2 as SiteFooter } from '../layout.jsx'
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
        <a href="support.html">Support</a>
      </nav>
      <a className="language" href="../touring.html" lang="ja" hrefLang="ja">
        日本語
      </a>
    </header>
  )
}
function GuideBannerSection() {
  return (
    <section className="guide-banner">
      <div>
        <p className="eyebrow">TOURING</p>
        <h1>Japan’s cherry blossoms by motorcycle</h1>
        <p>
          Explore all 100 sites in the Japan Cherry Blossom Association’s selection, across all 47 prefectures.
        </p>
      </div>
      <img
        src="../guide/art/touring.webp"
        width="764"
        height="508"
        alt="Illustration of a rider looking across cherry blossoms and mountains"
        fetchPriority="high"
      />
    </section>
  )
}
function PageContent() {
  return (
    <main id="main" className="guide-main wrap">
      <GuideBannerSection />
      <nav className="guide-jump" aria-label="Guides">
        <a href="index.html">Home</a>
        <a href="school.html">Driving School</a>
        <a href="dream-plaza.html">Dream Plaza</a>
        <a href="touring.html">Touring</a>
      </nav>
      <div className="atlas-layout">
        <aside className="atlas-sidebar">
          <h2>Choose a prefecture</h2>
          <div
            id="atlas"
            className="atlas-overview"
            data-source="../guide/sakura.json?v=spot-modal-20261130"
            data-costumes="../guide/art/prefectures/"
          />
          <div className="atlas-filters">
            <label>
              Prefecture
              <select id="prefecture" disabled />
            </label>
          </div>
        </aside>
        <div>
          <p id="atlas-status" className="atlas-status" role="status">
            Loading the atlas…
          </p>
          <section id="prefecture-detail" />
        </div>
      </div>
    </main>
  )
}
function PageDialog() {
  return (
    <dialog className="atlas-dialog" id="spot-dialog" aria-labelledby="spot-name">
      <header className="atlas-dialog-bar">
        <p className="atlas-dialog-label">Cherry blossom location</p>
        <form method="dialog">
          <button className="atlas-dialog-close" autoFocus>
            × Close
          </button>
        </form>
      </header>
      <div className="atlas-dialog-content">
        <p className="spot-kicker" id="spot-kicker" />
        <h2 lang="ja" id="spot-name" />
        <p className="spot-address" lang="ja" id="spot-address" />
        <div className="atlas-dialog-grid">
          <section className="atlas-console">
            <h3>Landscape radar</h3>
            <div id="spot-radar" />
            <p className="spot-score-note">Editorial landscape profile / out of 5</p>
            <p id="spot-description" />
          </section>
          <section className="atlas-console spot-map-panel">
            <h3>Google Maps</h3>
            <iframe id="spot-google-map" title="Google Maps" referrerPolicy="no-referrer" allowFullScreen />
          </section>
        </div>
      </div>
    </dialog>
  )
}
export default function LeadProtectorsEnTouringPage() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <PageContent />
      <PageDialog />
      <SiteFooter />
      <a className="back-to-top" href="#page-top">
        <span aria-hidden="true">↑</span>
        {' Back to top'}
      </a>
    </>
  )
}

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
      <a className="language" href="../credits.html" lang="ja" hrefLang="ja">
        日本語
      </a>
    </header>
  )
}
function ContentSection() {
  return (
    <section>
      <h2>Production</h2>
      <p>
        Kohei Elimi Lab. Character and vehicle names and the world are fictional. Screenshots and illustrations
        show development content and may change.
      </p>
    </section>
  )
}
function ContentSection2() {
  return (
    <section>
      <h2>Engine, fonts and sound</h2>
      <p>
        Godot Engine (MIT). Noto Sans JP / Dela Gothic One (SIL Open Font License). Sound uses edited CC0
        recordings and original material. See the licences bundled with the app for individual notices.
      </p>
    </section>
  )
}
function ContentSection3() {
  return (
    <section>
      <h2>Maps and terrain</h2>
      <p>
        Some touring courses use © OpenStreetMap contributors data (ODbL) and Geospatial Information Authority of
        Japan elevation data. Lane widths, buildings, signals, signs and terrain are adapted for the game. Riding
        school and delivery neighbourhoods are authored fictional courses. This app is not real-world navigation.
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
        <p className="eyebrow">KOHEI ELIMI LAB / CREDITS</p>
        <h1>Credits</h1>
        <p className="date">Last updated: November 15, 2026</p>
        <ContentSection />
        <ContentSection2 />
        <ContentSection3 />
        <p>
          {
            'Cherry blossom map data　Simplified from MLIT National Land Numerical Information administrative areas via Kyodo News japan-choropleth. '
          }
          <a href="https://nlftp.mlit.go.jp/ksj/gml/datalist/KsjTmplt-N03-2025.html">Administrative areas</a>
          {' · '}
          <a href="https://github.com/kyodo-official/japan-choropleth">japan-choropleth</a>
          {' · '}
          <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>
        </p>
        <SourcesSection />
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
        <a href="support.html">Support</a>
        <a href="credits.html" aria-current="page">
          Credits
        </a>
      </div>
      <p>
        <a href="https://x.com/sio_sio_bull">X @sio_sio_bull</a>
      </p>
      <small>© 2026 Kohei Elimi Lab</small>
    </footer>
  )
}
export default function LeadProtectorsEnCreditsPage() {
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

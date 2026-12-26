import { SiteFooter3 as SiteFooter } from '../layout.jsx'
function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap">
        <a className="brand" href="index.html">
          {'影桜伝 '}
          <small>BLOOD BLOSSOM</small>
        </a>
        <nav className="site-nav" id="site-navigation" aria-label="Main navigation">
          <a href="index.html#story">Story</a>
          <a href="index.html#movie">Movie</a>
          <a href="index.html#characters">Characters</a>
          <a href="index.html#goods">Goods</a>
          <a href="development.html">Dev Stories</a>
        </nav>
        <div className="header-actions">
          <a className="language" href="../theater.html" lang="ja" hrefLang="ja">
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
function PageContent() {
  return (
    <main id="main" className="wrap document">
      <h1>Theater</h1>
      <article className="feature-content">
        <h2>Curtain up on three stages.</h2>
        <ul className="venue-list" role="list">
          <li className="tile">
            <img src="../assets/theater-training.webp" alt="" width="1152" height="648" loading="lazy" />
            <div className="tile-body">
              <h3>Shadow Blossom Training Yard</h3>
              <p>Cherry trees ring this open-air theater. The show begins at the first clash of blades.</p>
            </div>
          </li>
          <li className="tile">
            <img src="../assets/theater-forest.webp" alt="" width="768" height="432" loading="lazy" />
            <div className="tile-body">
              <h3>The Sunlit Woods</h3>
              <p>The rustle of leaves is your cue that the show is about to start.</p>
            </div>
          </li>
          <li className="tile">
            <img src="../assets/theater-market.webp" alt="" width="768" height="432" loading="lazy" />
            <div className="tile-body">
              <h3>Fish Market Alley</h3>
              <p>When the storefront lanterns light up, the alley becomes a stage.</p>
            </div>
          </li>
        </ul>
      </article>
      <div className="folio-end">
        <a className="folio-close" href="index.html#extras">
          <svg
            className="folio-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
          >
            <path d="m8 8 8 8m0-8-8 8" />
          </svg>
          <span>Close</span>
        </a>
      </div>
    </main>
  )
}
export default function BloodEiOhDenEnTheaterPage() {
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

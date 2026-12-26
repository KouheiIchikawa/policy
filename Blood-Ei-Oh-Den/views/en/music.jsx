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
          <a className="language" href="../music.html" lang="ja" hrefLang="ja">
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
      <h1>Music</h1>
      <article className="feature-content">
        <img className="scene" src="../assets/town.webp" alt="" loading="lazy" />
        <h2>From the night blossoms to the road.</h2>
        <p>
          First comes the sound of a blade drawn beneath the blossoms. Voices rise inside the dining hall. Out on
          the road, all that remains is a pair of footsteps.
        </p>
        <dl>
          <dt>Track 1</dt>
          <dd>Night Blossoms, Drawn Blade</dd>
          <dt>Track 2</dt>
          <dd>The Light in the Dining Hall</dd>
          <dt>Track 3</dt>
          <dd>Even So, I Choose to Protect</dd>
        </dl>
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
export default function BloodEiOhDenEnMusicPage() {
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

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
          <a className="language" href="../book.html" lang="ja" hrefLang="ja">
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
      <h1>Book</h1>
      <div className="book-listing">
        <a className="book-cover" href="https://www.amazon.co.jp/dp/B0GT46TYHJ">
          <img
            src="../assets/kindle-eiouden.webp"
            alt="Cover of the Ei-Oh-DeN novel"
            width="326"
            height="522"
            loading="lazy"
          />
        </a>
        <div>
          <p className="kicker">KINDLE NOVEL</p>
          <h3>Ei-Oh-DeN</h3>
          <p>Explore the world of Ei-Oh-DeN in the illustrated novel. The book is in Japanese.</p>
          <a className="store-badge kindle-badge" href="https://www.amazon.co.jp/dp/B0GT46TYHJ">
            <img src="../../common/kindle-unlimited.svg" alt="Kindle Unlimited" width="78" height="49" />
            <span>View on Amazon</span>
          </a>
        </div>
      </div>
      <div className="folio-end">
        <a className="folio-close" href="index.html#series">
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
export default function BloodEiOhDenEnBookPage() {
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

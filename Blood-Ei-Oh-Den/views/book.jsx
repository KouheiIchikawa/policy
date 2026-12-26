import { SiteFooter1 as SiteFooter } from './layout.jsx'
function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap">
        <a className="brand" href="index.html">
          {'影桜伝 '}
          <small>BLOOD BLOSSOM</small>
        </a>
        <nav className="site-nav" id="site-navigation" aria-label="メインナビゲーション">
          <a href="index.html#story">あらすじ</a>
          <a href="index.html#movie">ムービー</a>
          <a href="index.html#characters">キャラクター</a>
          <a href="index.html#goods">グッズ</a>
          <a href="development.html">開発秘話</a>
        </nav>
        <div className="header-actions">
          <a className="language" href="en/book.html" lang="en" hrefLang="en">
            English
          </a>
          <a className="x-link" href="https://x.com/sio_sio_bull" aria-label="公式Xを見る">
            𝕏
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-label="メニュー"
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
      <h1>ブック</h1>
      <div className="book-listing">
        <a className="book-cover" href="https://www.amazon.co.jp/dp/B0GT46TYHJ">
          <img
            src="assets/kindle-eiouden.webp"
            alt="小説『影桜伝 Ei-Oh-DeN』の表紙"
            width="326"
            height="522"
            loading="lazy"
          />
        </a>
        <div>
          <p className="kicker">KINDLE NOVEL</p>
          <h3>影桜伝 Ei-Oh-DeN</h3>
          <p>影桜伝の世界を、挿絵入りの小説で。</p>
          <a className="store-badge kindle-badge" href="https://www.amazon.co.jp/dp/B0GT46TYHJ">
            <img src="../common/kindle-unlimited.svg" alt="Kindle Unlimited" width="78" height="49" />
            <span>Amazonで見る</span>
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
          <span>閉じる</span>
        </a>
      </div>
    </main>
  )
}
export default function BloodEiOhDenBookPage() {
  return (
    <>
      <a className="skip" href="#main">
        本文へ
      </a>
      <SiteHeader />
      <PageContent />
      <SiteFooter />
    </>
  )
}

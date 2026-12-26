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
          <a className="language" href="en/theater.html" lang="en" hrefLang="en">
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
      <h1>シアター</h1>
      <article className="feature-content">
        <h2>三つの舞台に、幕が上がる。</h2>
        <ul className="venue-list" role="list">
          <li className="tile">
            <img src="assets/theater-training.webp" alt="" width="1152" height="648" loading="lazy" />
            <div className="tile-body">
              <h3>影桜衆・稽古場</h3>
              <p>桜の木が客席を囲む野外劇場。刀が鳴ったら、開演。</p>
            </div>
          </li>
          <li className="tile">
            <img src="assets/theater-forest.webp" alt="" width="768" height="432" loading="lazy" />
            <div className="tile-body">
              <h3>木漏れ日の森</h3>
              <p>木々のざわめきが、開演の合図。</p>
            </div>
          </li>
          <li className="tile">
            <img src="assets/theater-market.webp" alt="" width="768" height="432" loading="lazy" />
            <div className="tile-body">
              <h3>魚市場の路地</h3>
              <p>店先に灯がともったら、そこが舞台。</p>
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
          <span>閉じる</span>
        </a>
      </div>
    </main>
  )
}
export default function BloodEiOhDenTheaterPage() {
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

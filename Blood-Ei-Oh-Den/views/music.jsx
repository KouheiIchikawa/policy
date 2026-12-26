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
          <a className="language" href="en/music.html" lang="en" hrefLang="en">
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
      <h1>ミュージック</h1>
      <article className="feature-content">
        <img className="scene" src="assets/town.webp" alt="" loading="lazy" />
        <h2>夜桜から、夜道へ。</h2>
        <p>
          最初に響くのは、夜桜の下で鞘を走る刀の音。食堂の戸をくぐると、人の声が重なる。最後は夜道をゆく足音だけが残る。
        </p>
        <dl>
          <dt>第一曲</dt>
          <dd>夜桜、抜刀</dd>
          <dt>第二曲</dt>
          <dd>食堂の灯</dd>
          <dt>第三曲</dt>
          <dd>それでも、守る</dd>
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
          <span>閉じる</span>
        </a>
      </div>
    </main>
  )
}
export default function BloodEiOhDenMusicPage() {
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

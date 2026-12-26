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
          <a className="language" href="en/staff-cast.html" lang="en" hrefLang="en">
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
      <h1>スタッフ＆キャスト</h1>
      <article className="feature-content">
        <div className="cast-feature">
          <div>
            <h2>稽古場に集う撮影隊。</h2>
            <p>
              日の出前、稽古場に撮影隊が集まる。最初に空へ出るのは鴉。監督の合図を待つかは、その日の機嫌しだい。
            </p>
          </div>
          <img src="assets/cast-karakuri.webp" alt="カラクリ武者" width="768" height="768" loading="lazy" />
        </div>
        <div className="credits">
          <div className="credit-group">
            <h3>スタッフ</h3>
            <dl>
              <dt>監督・主演</dt>
              <dd>
                <strong>カラクリ武者</strong>
                <p>立ち回りが決まるまで、何度でも撮り直す。</p>
              </dd>
              <dt>殺陣・スタント・忍び役</dt>
              <dd>
                <strong>カラクリ忍者</strong>
                <p>出番の合図より先に、だいたい屋根の上にいる。</p>
              </dd>
              <dt>空撮</dt>
              <dd>
                <strong>鴉</strong>
                <p>桜の上から舞台を撮る。降りてくるかどうかは気分次第。</p>
              </dd>
            </dl>
          </div>
          <div className="credit-group">
            <h3>キャスト</h3>
            <dl>
              <dt>稽古相手役</dt>
              <dd>
                <strong>案山子</strong>
                <p>斬られ役ひと筋。台詞は風に任せる。</p>
              </dd>
            </dl>
          </div>
        </div>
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
export default function BloodEiOhDenStaffCastPage() {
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

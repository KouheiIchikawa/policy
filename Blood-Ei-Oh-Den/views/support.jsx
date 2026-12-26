import { SiteFooter2 as SiteFooter } from './layout.jsx'
function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap">
        <a className="brand" href="index.html">
          {'影桜伝 '}
          <small>BLOOD BLOSSOM</small>
        </a>
        <nav className="site-nav" id="site-navigation" aria-label="メイン">
          <a href="index.html">ゲームについて</a>
          <a href="privacy-policy.html">プライバシー</a>
          <a href="support.html" aria-current="page">
            サポート
          </a>
        </nav>
        <div className="header-actions">
          <a className="language" href="en/support.html" lang="en" hrefLang="en">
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
function ContentSection() {
  return (
    <section>
      <h2>お問い合わせ</h2>
      <p>
        <a href="https://x.com/sio_sio_bull">X（@sio_sio_bull）</a>
      </p>
      <p>
        アプリのバージョン、端末名、OSのバージョン、問題が起きた操作をお知らせください。画像の添付は任意です。通知や個人情報は隠し、パスワード・決済情報・無関係な個人情報を送らないでください。
      </p>
    </section>
  )
}
function ContentSection2() {
  return (
    <section>
      <h2>セーブデータについて</h2>
      <p>
        アンインストールやストレージ消去は進行を失う場合があります。不具合調査のために、最初からデータを消去する必要はありません。開発者は端末内のセーブを遠隔で取得・復元できません。
      </p>
    </section>
  )
}
function PageContent() {
  return (
    <main id="main">
      <article className="wrap document">
        <p className="eyebrow">KOHEI ELIMI LAB / BLOOD BLOSSOM</p>
        <h1>サポート</h1>
        <p className="date">最終更新：2026年11月27日</p>
        <ContentSection />
        <ContentSection2 />
      </article>
    </main>
  )
}
export default function BloodEiOhDenSupportPage() {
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

import { SiteFooter1 as SiteFooter } from './layout.jsx'
function SiteHeader() {
  return (
    <header className="site-header">
      <a className="wordmark" href="index.html">
        <img src="assets/icon.png" width="38" height="38" alt="" />
        <span>
          LEAD
          <br />
          PROTECTORS
        </span>
      </a>
      <nav aria-label="メイン">
        <a href="privacy-policy.html">プライバシー</a>
        <a href="terms.html">利用規約</a>
        <a href="support.html">サポート</a>
      </nav>
      <a className="language" href="en/touring.html" lang="en" hrefLang="en">
        EN
      </a>
    </header>
  )
}
function GuideBannerSection() {
  return (
    <section className="guide-banner">
      <div>
        <p className="eyebrow">TOURING</p>
        <h1>バイクで巡る、全国桜マップ</h1>
        <p>日本さくらの会の「さくら名所100選」全100件。47都道府県から選び、立ち寄り先を探そう。</p>
      </div>
      <img
        src="guide/art/touring.webp"
        width="764"
        height="508"
        alt="春の峠から桜と山を眺めるライダーのイラスト"
        fetchPriority="high"
      />
    </section>
  )
}
function PageContent() {
  return (
    <main id="main" className="guide-main wrap">
      <GuideBannerSection />
      <nav className="guide-jump" aria-label="ガイド">
        <a href="index.html">トップ</a>
        <a href="school.html">教習所</a>
        <a href="dream-plaza.html">ドリームプラザ</a>
        <a href="touring.html">ツーリング</a>
      </nav>
      <div className="atlas-layout">
        <aside className="atlas-sidebar">
          <h2>都道府県を選ぶ</h2>
          <div
            id="atlas"
            className="atlas-overview"
            data-source="guide/sakura.json?v=spot-modal-20261130"
            data-costumes="guide/art/prefectures/"
          />
          <div className="atlas-filters">
            <label>
              都道府県
              <select id="prefecture" disabled />
            </label>
          </div>
        </aside>
        <div>
          <p id="atlas-status" className="atlas-status" role="status">
            桜の名所を読み込み中…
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
        <p className="atlas-dialog-label">桜名所</p>
        <form method="dialog">
          <button className="atlas-dialog-close" autoFocus>
            × 閉じる
          </button>
        </form>
      </header>
      <div className="atlas-dialog-content">
        <p className="spot-kicker" id="spot-kicker" />
        <h2 lang="ja" id="spot-name" />
        <p className="spot-address" lang="ja" id="spot-address" />
        <div className="atlas-dialog-grid">
          <section className="atlas-console">
            <h3>景観レーダー</h3>
            <div id="spot-radar" />
            <p className="spot-score-note">景観の編集評価 / 5段階</p>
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
export default function LeadProtectorsTouringPage() {
  return (
    <>
      <a className="skip" href="#main">
        本文へ
      </a>
      <SiteHeader />
      <PageContent />
      <PageDialog />
      <SiteFooter />
      <a className="back-to-top" href="#page-top">
        <span aria-hidden="true">↑</span>
        {' ページ上部へ'}
      </a>
    </>
  )
}

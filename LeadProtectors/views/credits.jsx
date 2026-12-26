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
      <a className="language" href="en/credits.html" lang="en" hrefLang="en">
        EN
      </a>
    </header>
  )
}
function ContentSection() {
  return (
    <section>
      <h2>制作</h2>
      <p>
        Kohei Elimi
        Lab。キャラクター・車両名・世界観は架空のものです。スクリーンショットやイラストは開発中の内容で、変更される場合があります。
      </p>
    </section>
  )
}
function ContentSection2() {
  return (
    <section>
      <h2>エンジン・書体・音</h2>
      <p>
        Godot Engine（MIT）。Noto Sans JP / Dela Gothic One（SIL Open Font
        License）。音源はCC0素材等を加工したものと独自制作素材を使用します。個別のライセンスはアプリ同梱の表記をご確認ください。
      </p>
    </section>
  )
}
function ContentSection3() {
  return (
    <section>
      <h2>地図・地形</h2>
      <p>
        一部のツーリングコースは © OpenStreetMap
        contributors（ODbL）と国土地理院の標高データを元に制作しています。車線幅、建物、信号、標識、高低差等はゲーム向けの再構成です。教習所と配達の街並みは創作コースです。実在の道路を案内するナビゲーションではありません。
      </p>
    </section>
  )
}
function SourcesSection() {
  return (
    <section className="sources">
      <h2>関連リンク</h2>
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
        <h1>クレジット</h1>
        <p className="date">最終更新：2026年11月15日</p>
        <ContentSection />
        <ContentSection2 />
        <ContentSection3 />
        <p>
          {
            '桜マップの地図データ　国土交通省「国土数値情報 行政区域データ」および共同通信社 japan-choropleth の境界データを簡略化して使用。 '
          }
          <a href="https://nlftp.mlit.go.jp/ksj/gml/datalist/KsjTmplt-N03-2025.html">行政区域データ</a>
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
        <a href="privacy-policy.html">プライバシー</a>
        <a href="terms.html">利用規約</a>
        <a href="support.html">サポート</a>
        <a href="credits.html" aria-current="page">
          クレジット
        </a>
      </div>
      <p>
        <a href="https://x.com/sio_sio_bull">X @sio_sio_bull</a>
      </p>
      <small>© 2026 Kohei Elimi Lab</small>
    </footer>
  )
}
export default function LeadProtectorsCreditsPage() {
  return (
    <>
      <a className="skip" href="#main">
        本文へ
      </a>
      <SiteHeader />
      <PageContent />
      <SiteFooter />
      <a className="back-to-top" href="#page-top">
        <span aria-hidden="true">↑</span>
        {' ページ上部へ'}
      </a>
    </>
  )
}

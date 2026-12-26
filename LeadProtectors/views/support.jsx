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
        <a href="support.html" aria-current="page">
          サポート
        </a>
      </nav>
      <a className="language" href="en/support.html" lang="en" hrefLang="en">
        EN
      </a>
    </header>
  )
}
function ContentSection() {
  return (
    <section>
      <h2>お問い合わせ</h2>
      <p>
        {'不具合・操作・ご購入に関する相談は公式 '}
        <a href="https://x.com/sio_sio_bull">X @sio_sio_bull</a>
        {
          ' へお寄せください。アプリのバージョン、端末の機種名、OS、発生した場面、再現手順を分かる範囲で記載すると確認しやすくなります。パスワードや決済カード情報は送らないでください。'
        }
      </p>
    </section>
  )
}
function ContentSection2() {
  return (
    <section>
      <h2>機種変更したらセーブを移せる？</h2>
      <p>
        現在は端末内セーブのみです。アカウントやクラウド経由の引き継ぎには対応していません。アンインストールや端末データの消去にはご注意ください。
      </p>
    </section>
  )
}
function ContentSection3() {
  return (
    <section>
      <h2>ネット接続は必要？</h2>
      <p>
        組み込みのコースで遊ぶための常時接続は必要ありません。追加コースの取得や外部のポリシーページの表示にはネット接続が必要です。
      </p>
    </section>
  )
}
function ContentSection4() {
  return (
    <section>
      <h2>運転中にやめるには？</h2>
      <p>
        右上の≡から地図を開き、終了を選びます。転倒・事故などの処理中は退出できない場合があります。未完了の配達には報酬が入りません。
      </p>
    </section>
  )
}
function ContentSection5() {
  return (
    <section>
      <h2>画面の動き・振動・言語を変えたい</h2>
      <p>
        「設定 → 表示・振動」で調整できます。走行モードは「設定 →
        走行」にあります。体力が不足する週は「休む」で次の週へ進めます。
      </p>
    </section>
  )
}
function ContentSection6() {
  return (
    <section>
      <h2>返金について</h2>
      <p>
        App StoreまたはGoogle
        Playの購入履歴から、それぞれの返金手続きをご確認ください。開発者のメールへ注文番号を送る場合は、不要な個人情報を隠してください。
      </p>
    </section>
  )
}
function PageContent() {
  return (
    <main id="main">
      <div className="document wrap">
        <p className="eyebrow">KOHEI ELIMI LAB / SUPPORT</p>
        <h1>サポート</h1>
        <p className="date">最終更新：2026年11月15日</p>
        <ContentSection />
        <ContentSection2 />
        <ContentSection3 />
        <ContentSection4 />
        <ContentSection5 />
        <ContentSection6 />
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
        <a href="support.html" aria-current="page">
          サポート
        </a>
        <a href="credits.html">クレジット</a>
      </div>
      <p>
        <a href="https://x.com/sio_sio_bull">X @sio_sio_bull</a>
      </p>
      <small>© 2026 Kohei Elimi Lab</small>
    </footer>
  )
}
export default function LeadProtectorsSupportPage() {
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

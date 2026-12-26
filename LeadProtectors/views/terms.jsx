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
        <a href="terms.html" aria-current="page">
          利用規約
        </a>
        <a href="support.html">サポート</a>
      </nav>
      <a className="language" href="en/terms.html" lang="en" hrefLang="en">
        EN
      </a>
    </header>
  )
}
function ContentSection() {
  return (
    <section>
      <h2>利用について</h2>
      <p>
        本作はフィクションのゲームです。実際の運転や道路状況、法律上の免許・試験基準を保証するものではありません。現実の運転中には操作しないでください。
      </p>
    </section>
  )
}
function ContentSection2() {
  return (
    <section>
      <h2>購入と支払い</h2>
      <p>
        価格と対応機種は各ストアの購入画面をご確認ください。広告、サブスクリプション、実際の金銭によるアプリ内課金はありません。ゲーム内通貨やアイテムは換金できません。
      </p>
    </section>
  )
}
function ContentSection3() {
  return (
    <section>
      <h2>ストアの条件と返金</h2>
      <p>
        ダウンロード・決済・再ダウンロード・返金には、購入先のApp StoreまたはGoogle
        Playの規約・手続きが適用されます。法令に基づく権利を制限しません。
      </p>
    </section>
  )
}
function ContentSection4() {
  return (
    <section>
      <h2>セーブと更新</h2>
      <p>
        セーブは端末内に保存されます。端末の紛失・故障・データ消去等により進行が失われる場合があります。現在、端末間の引き継ぎ機能はありません。更新時の互換性維持に努めますが、すべての端末・将来のOSでの動作を保証しません。
      </p>
    </section>
  )
}
function ContentSection5() {
  return (
    <section>
      <h2>権利と禁止事項</h2>
      <p>
        ゲームの独自コンテンツの権利はKohei Elimi
        Labまたは各権利者に帰属します。第三者素材は各ライセンスに従います。無断再配布や第三者の権利侵害を禁止します。法令で認められた利用を制限するものではありません。
      </p>
    </section>
  )
}
function ContentSection6() {
  return (
    <section>
      <h2>責任とお問い合わせ</h2>
      <p>
        適用法令で許される範囲で提供します。故意・重過失に関する責任や消費者保護法による権利を排除しません。利用上の問題はサポート窓口へご連絡ください。公開内容を変更する場合はこのページでお知らせします。
      </p>
    </section>
  )
}
function PageContent() {
  return (
    <main id="main">
      <div className="document wrap">
        <p className="eyebrow">KOHEI ELIMI LAB / TERMS</p>
        <h1>利用規約</h1>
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
        <a href="terms.html" aria-current="page">
          利用規約
        </a>
        <a href="support.html">サポート</a>
        <a href="credits.html">クレジット</a>
      </div>
      <p>
        <a href="https://x.com/sio_sio_bull">X @sio_sio_bull</a>
      </p>
      <small>© 2026 Kohei Elimi Lab</small>
    </footer>
  )
}
export default function LeadProtectorsTermsPage() {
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

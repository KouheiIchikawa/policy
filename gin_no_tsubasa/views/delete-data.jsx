import { SiteHeader1 as SiteHeader, SiteFooter2 as SiteFooter } from './layout.jsx'
function CardSection() {
  return (
    <section className="card">
      <p data-i18n="deleteLead">
        端末内の進行・装備・設定と、Google／Appleに登録したランキング成績は別々に管理されます。アプリを削除しても、登録済みのランキング成績は自動では消えません。
      </p>
      <p data-i18n="deleteAndroid">
        Androidの端末内データ：設定 → アプリ → 銀色の翼 → ストレージとキャッシュ →
        ストレージを消去。ランキング：Google Play Gamesの設定 → Play Gamesアカウントとデータの削除 →
        銀色の翼のゲームデータを削除。Googleのヘルプも確認してください。
      </p>
      <p data-i18n="deleteIos">
        iPhone／iPadの端末内データ：設定 → 一般 → iPhone／iPadストレージ → 銀色の翼 →
        アプリを削除。「Appを取り除く」はデータを保持する場合があります。登録済み成績はAppleのGame
        Center側で管理されます。Appleの案内をご確認いただき、不明点は下記のXからお問い合わせください。
      </p>
    </section>
  )
}
function PageContent() {
  return (
    <main>
      <h1 data-i18n="deleteTitle" className="section-title">
        ゲームデータの削除
      </h1>
      <CardSection />
    </main>
  )
}
export default function GinNoTsubasaDeleteDataPage() {
  return (
    <>
      <SiteHeader />
      <PageContent />
      <SiteFooter />
    </>
  )
}

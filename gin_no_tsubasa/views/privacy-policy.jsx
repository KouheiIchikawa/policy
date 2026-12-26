import { SiteHeader1 as SiteHeader, SiteFooter2 as SiteFooter } from './layout.jsx'
function CardSection() {
  return (
    <section className="card">
      <h2 data-i18n="p1">1. 情報の収集</h2>
      <p data-i18n="p1body">
        個人情報を開発者のサーバーへ収集・送信しません。通常プレイにアカウントは不要です。Android版のランキングはGoogle
        Play Games、iOS版はApple Game
        Centerを使用し、OS間で順位は共有しません。ログイン時のプラットフォーム識別子と成績をGoogleまたはAppleが処理し、プロフィールの公開設定に応じて表示名・順位・成績が他の利用者に見える場合があります。開発者独自のアカウントやランキングサーバーは使用しません。
      </p>
    </section>
  )
}
function CardSection2() {
  return (
    <section className="card">
      <h2 data-i18n="p2">2. 端末内の保存</h2>
      <p data-i18n="p2body">
        プレイヤー名・進行・装備・戦闘記録・設定・未送信の最高記録を端末に保存します。ランキングには能力値や戦闘・育成に関する成績を送信します。ゲーム内の入力名はランキング用に送信しません。
      </p>
    </section>
  )
}
function CardSection3() {
  return (
    <section className="card">
      <h2 data-i18n="p3">3. 広告・分析・外部リンク</h2>
      <p data-i18n="p3body">
        広告SDKやFirebase Analyticsは追加していません。Google Play Games
        SDKは、ゲーム用プロフィール、SDKの安定性向上に使う分析・診断情報を処理します。ゲーム音源・翻訳は同梱し、音声録音や外部翻訳への文章送信は行いません。
      </p>
    </section>
  )
}
function CardSection4() {
  return (
    <section className="card">
      <h2 data-i18n="p4">4. データの削除</h2>
      <p data-i18n="p4body">
        アプリ削除や端末設定で端末内の進行・設定・未送信記録を消去できますが、Google／Appleに登録済みの成績はアプリ削除だけでは消えません。Play
        GamesまたはGame
        Center側のゲームデータ・プロフィール管理方法をご利用ください。開発者のサーバーに保管するアカウントデータはありません。
      </p>
    </section>
  )
}
function CardSection5() {
  return (
    <section className="card">
      <h2 data-i18n="p5">5. お問い合わせ</h2>
      <p data-i18n="p5body">
        不具合やご質問は開発者のXへご連絡ください。パスワードや個人情報は投稿しないでください。
      </p>
      <a className="pill secondary" href="https://x.com/sio_sio_bull" data-i18n="contact">
        Xで問い合わせる
      </a>
    </section>
  )
}
function PageContent() {
  return (
    <main>
      <h1 data-i18n="privacy" className="section-title">
        プライバシーポリシー
      </h1>
      <p data-i18n="privacyLead">本ポリシーはKouhei Elimi Labが提供する「銀色の翼」に適用されます。</p>
      <p data-i18n="updated" className="note">
        更新日：2026年10月27日
      </p>
      <CardSection />
      <CardSection2 />
      <CardSection3 />
      <CardSection4 />
      <CardSection5 />
    </main>
  )
}
export default function GinNoTsubasaPrivacyPolicyPage() {
  return (
    <>
      <SiteHeader />
      <PageContent />
      <SiteFooter />
    </>
  )
}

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
        <a href="privacy-policy.html" aria-current="page">
          プライバシー
        </a>
        <a href="terms.html">利用規約</a>
        <a href="support.html">サポート</a>
      </nav>
      <a className="language" href="en/privacy-policy.html" lang="en" hrefLang="en">
        EN
      </a>
    </header>
  )
}
function ContentSection() {
  return (
    <section>
      <h2>対象と運営者</h2>
      <p>
        このポリシーは、Kohei Elimi
        Labが提供する「リードプロテクターズ」と本公式サイトに適用されます。お問い合わせ：
        <a href="https://x.com/sio_sio_bull">X @sio_sio_bull</a>。
      </p>
    </section>
  )
}
function ContentSection2() {
  return (
    <section>
      <h2>端末内に保存する情報</h2>
      <p>
        ゲームの進行、プレイヤーが選んだ外見・年齢、所持金、車両・装備、ゲーム内の日時と天気、配達や教習の記録、言語・表示・振動設定、任意の走行リプレイを端末内に保存します。ゲーム内の年齢はキャラクター設定です。開発者がこれらを自動でアップロードする機能はありません。アカウント登録・クラウドセーブ・端末間同期は現在ありません。
      </p>
    </section>
  )
}
function ContentSection3() {
  return (
    <section>
      <h2>端末のセンサー</h2>
      <p>
        操作には加速度・重力・ジャイロセンサーを、演出には振動機能を使用します。センサー値はゲーム内で処理し、開発者のサーバーへ送信しません。GPS位置情報、連絡先、カメラ、マイクをゲームのために収集・使用しません。走行リプレイはゲーム内の動きの記録で、カメラ映像やマイク音声の録音ではありません。
      </p>
    </section>
  )
}
function ContentSection4() {
  return (
    <section>
      <h2>追加コースの通信</h2>
      <p>
        追加コースの一覧・データをHTTPSでGoogle Firebase
        Hosting（gd-leadprotectors.web.app）から取得します。氏名、メール、端末内セーブ、センサー値をこのリクエストへ添付しません。Google
        Firebase
        HostingはIPアドレスを不正利用防止と配信利用状況の分析に使用し、Googleの案内では数か月間保持します。通常の通信情報もサービス運営のために処理されます。取得したコースは端末内へキャッシュされます。Googleでの取扱いはGoogleのプライバシーポリシーをご確認ください。
      </p>
    </section>
  )
}
function ContentSection5() {
  return (
    <section>
      <h2>広告・解析・トラッキング</h2>
      <p>
        広告SDK、広告ID、行動追跡、アプリ内解析SDK、開発者への自動クラッシュ送信は組み込んでいません。AppleやGoogleがOS・ストアの設定に応じて提供する診断・購入情報の取扱いは、それぞれのポリシーに従います。ゲーム内の購入はゲーム内通貨で行い、実際の追加決済ではありません。
      </p>
    </section>
  )
}
function WebsiteAnalyticsSection() {
  return (
    <section id="website-analytics">
      <h2>公式サイト</h2>
      <p>
        本サイトはGitHub Pagesで公開しています。アクセス解析を許可すると、Google Analytics
        4がCookieを使用し、閲覧したページや参照元、ブラウザ・端末に関する情報を処理します。サイトの利用状況の把握に使用し、広告目的でのパーソナライズは無効です。選択内容と解析用Cookieの有効期間は設定から最長180日です。ページ下部の「Cookie設定」からいつでも許可を取り消せます。GitHubがサービスの運用や保護のため通信情報を処理する場合があります。外部リンク先にはそれぞれのポリシーが適用されます。
      </p>
      <p>
        桜マップで名所を選ぶと、Google マップが表示されます。地図の表示に伴い、Google
        が接続情報を処理する場合があります。
      </p>
    </section>
  )
}
function ContentSection6() {
  return (
    <section>
      <h2>お問い合わせ・保持期間</h2>
      <p>
        メールで連絡した場合、メールアドレス・本文・自分で添付した情報を、回答と問題の確認に使用します。ゲームデータは自動添付しません。対応に必要な期間だけ保持し、法令等で必要な場合を除き不要になった情報は削除します。情報の確認・訂正・削除の相談は上記窓口へお送りください。
      </p>
    </section>
  )
}
function ContentSection7() {
  return (
    <section>
      <h2>セーブの削除と変更</h2>
      <p>
        タイトルからゲームを開始し、「設定 → 走行 →
        データクリア」でゲームの進行をリセットできます。アプリ内に残るコースキャッシュ等を含め全端末内データを削除するには、Androidではアプリ設定のストレージ消去、iOSでは「Appを削除」を使用してください。iOSの「Appを取り除く」ではデータが残ります。削除した進行は復元できず、開発者は端末内セーブを遠隔取得できません。機能や情報の取扱いを変更する場合は本ページを更新します。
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
        <p className="eyebrow">KOHEI ELIMI LAB / PRIVACY</p>
        <h1>プライバシー</h1>
        <p className="date">最終更新：2026年11月30日</p>
        <ContentSection />
        <ContentSection2 />
        <ContentSection3 />
        <ContentSection4 />
        <ContentSection5 />
        <WebsiteAnalyticsSection />
        <ContentSection6 />
        <ContentSection7 />
        <SourcesSection />
      </div>
    </main>
  )
}
function SiteFooter() {
  return (
    <footer className="site-footer wrap">
      <div>
        <a href="privacy-policy.html" aria-current="page">
          プライバシー
        </a>
        <a href="terms.html">利用規約</a>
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
export default function LeadProtectorsPrivacyPolicyPage() {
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

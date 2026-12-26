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
          <a href="privacy-policy.html" aria-current="page">
            プライバシー
          </a>
          <a href="support.html">サポート</a>
        </nav>
        <div className="header-actions">
          <a className="language" href="en/privacy-policy.html" lang="en" hrefLang="en">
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
      <h2>対象と運営者</h2>
      <p>
        {
          '本ポリシーは、Kohei Elimi Labが提供する「影桜伝 BLOOD BLOSSOM」（Android／iOS向け）と本公式サイトに適用されます。お問い合わせは '
        }
        <a href="https://x.com/sio_sio_bull">X（@sio_sio_bull）</a>
        {' までお送りください。'}
      </p>
    </section>
  )
}
function ContentSection2() {
  return (
    <section>
      <h2>端末内のゲームデータ</h2>
      <p>
        本編・サブ任務の進行、経験値や所持金、忍具・素材・食材、任務の記録、盟架で作成したステージとプレイ記録、言語・操作設定などを端末内に保存します。これらのセーブデータを開発者へ自動送信する機能は、現行版では有効にしていません。
      </p>
      <p>
        現行版の盟架はローカルのステージ作成・プレイが対象です。オンライン公開・他の利用者のステージ取得・クラウド同期・アカウント登録は現在提供していません。
      </p>
    </section>
  )
}
function ContentSection3() {
  return (
    <section>
      <h2>ゲームの配信と通信</h2>
      <p>
        現行の全動画同梱版（0.9.103／150）では、映像をアプリに含めて配信します。インストール後にゲーム内から追加映像をダウンロードしたり、映像の再生のためにGitHubや外部配信サーバーへ接続したりする必要はありません。ゲームの進行や端末内の映像は圏外でも利用できます。
      </p>
      <p>
        Google・Appleによるアプリの購入・ダウンロード・更新、OSのバックアップや診断などには各社のポリシーが適用されます。本公式サイトのGitHub
        Pagesによる提供については下記をご確認ください。
      </p>
    </section>
  )
}
function ContentSection4() {
  return (
    <section>
      <h2>広告・解析・端末の権限</h2>
      <p>
        現行のゲームに広告SDK、広告IDによる追跡、開発者独自の利用状況解析SDK、自動クラッシュ送信SDKは組み込んでいません。Apple・GoogleがOSやストアの設定に基づいて扱う購入・診断情報は、各社のポリシーに従います。
      </p>
      <p>
        ゲームのためにGPS位置情報、連絡先、カメラ、マイクの情報を収集しません。ゲーム内の所持金・素材を使う取引は、実際のお金を支払う追加課金ではありません。
      </p>
    </section>
  )
}
function ContentSection5() {
  return (
    <section>
      <h2>このサイトのアクセス</h2>
      <p>
        本サイトはページの閲覧数や訪問経路を把握するため、Google アナリティクス
        4を利用しています。Googleは参照元、ブラウザや端末などの情報を処理し、計測にCookieを使用することがあります。詳しくは
        <a href="https://policies.google.com/technologies/partner-sites?hl=ja">
          Googleのサービスを使用するサイトから収集した情報の利用について
        </a>
        をご覧ください。サイトの提供・保護に必要な通信情報をGitHubが処理する場合があります。YouTubeの埋め込みプレーヤーや外部リンク先には、各運営者のプライバシーポリシーが適用されます。
      </p>
    </section>
  )
}
function ContentSection6() {
  return (
    <section>
      <h2>お問い合わせの情報と保持期間</h2>
      <p>
        Xでご連絡いただいた際のアカウント名、メッセージ、任意で添付した画像などは、回答・不具合確認に必要な範囲で利用します。ゲームデータは自動添付されません。個人情報やセーブ全体を送信する必要はありません。
      </p>
      <p>
        対応・法令上の義務に必要な期間を超えて不要な情報を保持しません。確認・訂正・削除のご相談は上記窓口へご連絡ください。
      </p>
    </section>
  )
}
function ContentSection7() {
  return (
    <section>
      <h2>データを削除する方法</h2>
      <p>
        ゲーム内の「設定」からデータ初期化を選び、確認して実行すると、対象のゲーム進行・記録を初期化できます。操作・言語などを含む全端末内データを削除したい場合は、AndroidではOSのアプリ設定からストレージを消去するか、iOSでは「Appを削除」を利用してください。iOSの「Appを取り除く」ではデータが残る場合があります。
      </p>
      <p>
        削除した進行を開発者が遠隔で復元することはできません。バックアップ・復元の動作は端末とOSの設定にも依存します。
      </p>
    </section>
  )
}
function ContentSection8() {
  return (
    <section>
      <h2>ポリシーの変更と関連リンク</h2>
      <p>機能や情報の取扱いを変更した場合は、このページとストアの申告内容を更新します。</p>
      <ul>
        <li>
          <a href="https://policies.google.com/privacy">Google プライバシーポリシー</a>
        </li>
        <li>
          <a href="https://www.apple.com/legal/privacy/">Apple プライバシーポリシー</a>
        </li>
        <li>
          <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">
            GitHub プライバシーステートメント
          </a>
        </li>
      </ul>
    </section>
  )
}
function PageContent() {
  return (
    <main id="main">
      <article className="wrap document">
        <p className="eyebrow">KOHEI ELIMI LAB / BLOOD BLOSSOM</p>
        <h1>プライバシーポリシー</h1>
        <p className="date">最終更新：2026年11月28日</p>
        <ContentSection />
        <ContentSection2 />
        <ContentSection3 />
        <ContentSection4 />
        <ContentSection5 />
        <ContentSection6 />
        <ContentSection7 />
        <ContentSection8 />
      </article>
    </main>
  )
}
export default function BloodEiOhDenPrivacyPolicyPage() {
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

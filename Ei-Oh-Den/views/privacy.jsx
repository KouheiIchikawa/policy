function ContentSection() {
  return (
    <section>
      <h2 data-i18n="app.title">アプリ本体のデータの取り扱い</h2>
      <p data-i18n="app.collection">
        提供者：Kohei Elimi
        Lab。本アプリはアカウント登録やサインインを必要とせず、開発者はアプリから個人情報を収集・サーバー送信・第三者提供・販売しません。アプリ内に広告SDKやアクセス解析SDKは組み込んでいません。
      </p>
      <p data-i18n="app.storage">
        ゲームの進行、EXP・GOLD、所持品、設定、チュートリアルの完了状態は、プレイ継続のため端末内に保存します。これらは開発者のサーバーへ送信されません。
      </p>
      <p data-i18n="app.deletion">
        保存データは端末内で保持されます。削除にはOSのアプリデータ削除機能またはアプリ削除を使用してください。OSのバックアップを復元した場合、保存データが復元されることがあります。アプリ内アカウントや開発者側の保存データはないため、サーバー上のアカウント削除手続きはありません。
      </p>
      <p data-i18n="app.platform">
        購入・ダウンロード・ストア診断など、App StoreとGoogle
        Playが独自に扱う情報には各プラットフォームのポリシーが適用されます。以下のCookie・Google
        Analyticsに関する説明は公式Webサイトのもので、ゲームアプリ内での解析を意味しません。
      </p>
    </section>
  )
}
function ContentSection2() {
  return (
    <section>
      <h2 data-i18n="sections.0.title">1. 公式サイトで取得する情報</h2>
      <p data-i18n="sections.0.body">
        このサイトでは、ページの閲覧状況、リンクの利用状況、端末やブラウザの基本情報など、アクセス解析に必要な範囲の情報を取得することがあります。
      </p>
    </section>
  )
}
function ContentSection3() {
  return (
    <section>
      <h2 data-i18n="sections.1.title">2. Google Analytics について</h2>
      <p data-i18n="sections.1.body">
        公式サイトではGoogle Analytics 4を利用します。解析用Cookieは同意後に使用します。
      </p>
    </section>
  )
}
function ContentSection4() {
  return (
    <section>
      <h2 data-i18n="sections.2.title">3. Cookie の利用</h2>
      <p data-i18n="sections.2.body">
        言語設定と同意状況はブラウザ内に保存します。拒否を選択した場合は解析用Cookieを有効化しません。
      </p>
    </section>
  )
}
function ContentSection5() {
  return (
    <section>
      <h2 data-i18n="sections.3.title">4. 外部サービスへのリンク</h2>
      <p data-i18n="sections.3.body">
        リンク先の取り扱いについては、各サービスの規約やポリシーを確認してください。
      </p>
    </section>
  )
}
function ContentSection6() {
  return (
    <section>
      <h2 data-i18n="sections.4.title">5. お問い合わせ</h2>
      <p>
        <span data-i18n="sections.4.bodyPrefix">このポリシーおよびデータの取り扱いに関するお問い合わせは、</span>
        <a href="https://x.com/sio_sio_bull" target="_blank" rel="noopener noreferrer">
          X @sio_sio_bull
        </a>
        <span data-i18n="sections.4.bodySuffix">までご連絡ください。</span>
      </p>
      <div className="linkrow">
        <a
          className="pill"
          href="./index.html"
          data-i18n="links.top"
          aria-label="トップページへ戻る"
          title="トップページへ戻る"
        >
          トップページへ戻る
        </a>
        <a
          className="pill"
          href="https://apps.apple.com/jp/app/ei-oh-den/id6760655882"
          target="_blank"
          rel="noopener noreferrer"
        >
          App Store
        </a>
        <a
          className="pill"
          href="https://play.google.com/store/apps/details?id=com.koheielimi.eiohden"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google Play
        </a>
      </div>
    </section>
  )
}
function ContentSection7() {
  return (
    <section>
      <h2 data-i18n="sections.5.title">6. 最終更新日</h2>
      <p data-i18n="sections.5.body">2026年10月18日</p>
    </section>
  )
}
function PageContent() {
  return (
    <main>
      <div className="lang-switcher" role="group" aria-label="Language toggle">
        <button className="lang-pill" type="button" data-lang="ja">
          日本語
        </button>
        <button className="lang-pill" type="button" data-lang="en">
          English
        </button>
      </div>
      <a className="toplink" href="./index.html" aria-label="トップページへ戻る" title="トップページへ戻る">
        <img className="topicon" src="./images/icon_original.png" alt="" />
        <span data-i18n="topLink">トップページへ戻る</span>
      </a>
      <article className="panel">
        <p className="kicker">Privacy Policy</p>
        <h1 data-i18n="title">影桜伝 / Ei-Oh-DeN プライバシーポリシー</h1>
        <p className="lead" data-i18n="lead">
          Kohei Elimi Labが提供する影桜伝 / Ei-Oh-DeNアプリと公式サイトのデータの取り扱いを説明します。
        </p>
        <ContentSection />
        <ContentSection2 />
        <ContentSection3 />
        <ContentSection4 />
        <ContentSection5 />
        <ContentSection6 />
        <ContentSection7 />
      </article>
    </main>
  )
}
function SidePanel() {
  return (
    <aside className="cookie-banner" id="cookie-banner" role="dialog" aria-live="polite">
      <strong data-i18n="cookie.title" />
      <p className="cookie-body" data-i18n="cookie.body" />
      <div className="cookie-actions">
        <button
          className="cookie-button cookie-button-secondary"
          type="button"
          data-consent="declined"
          data-i18n="cookie.decline"
        />
        <button
          className="cookie-button cookie-button-primary"
          type="button"
          data-consent="accepted"
          data-i18n="cookie.accept"
        />
      </div>
    </aside>
  )
}
export default function EiOhDenPrivacyPage() {
  return (
    <>
      <PageContent />
      <SidePanel />
    </>
  )
}

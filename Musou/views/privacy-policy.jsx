function ContentSection() {
  return (
    <section>
      <h2>アプリ内のデータ</h2>
      <p>
        本アプリはアカウント登録を必要とせず、アプリ内広告を表示しません。ゲームの進行と設定は端末内に保存します。本アプリは利用者データを開発者のサーバーへ送信せず、広告や利用状況の分析のために第三者へ提供しません。端末内のゲームデータは、Androidのアプリ設定で本アプリのストレージを消去することで削除できます。
      </p>
    </section>
  )
}
function ContentSection2() {
  return (
    <section>
      <h2>Google Play・端末・このページ</h2>
      <p>
        Google
        Playによる購入・配信・更新や、Androidの設定に基づく処理には、各サービス提供者の取扱いが適用されます。このページに広告やアクセス解析タグはありません。公開時は、ページ配信に必要な通信情報をホスティングサービスが処理する場合があります。
      </p>
    </section>
  )
}
function ContentSection3() {
  return (
    <section>
      <h2>お問い合わせ</h2>
      <p>
        <a href="https://x.com/sio_sio_bull">Kohei Elimi Labの公式X</a>
        へご連絡ください。受け取った内容はお問い合わせへの対応に利用します。個人情報やセーブデータを送付する必要はありません。お問い合わせ内容の確認・削除のご相談も同じ窓口で受け付けます。
      </p>
    </section>
  )
}
function PageContent() {
  return (
    <main>
      <a className="locale" hrefLang="en" lang="en" href="en/privacy-policy.html">
        English
      </a>
      <a href="./index.html">← 無双 公式サイト</a>
      <header>
        <p>
          <a href="https://x.com/sio_sio_bull">
            <img
              src="../common/kohei-elimi-lab.png"
              width="56"
              height="56"
              style={{ verticalAlign: 'middle', borderRadius: '50%' }}
              alt=""
            />
            {' Kohei Elimi Lab ↗'}
          </a>
        </p>
        <h1>
          無双 -musou-
          <br />
          プライバシーポリシー
        </h1>
        <p>
          対象：Android版（com.kouheiichikawa.musou）
          <br />
          最終更新：2026年12月16日
        </p>
      </header>
      <ContentSection />
      <ContentSection2 />
      <ContentSection3 />
    </main>
  )
}
export default function MusouPrivacyPolicyPage() {
  return (
    <>
      <PageContent />
    </>
  )
}

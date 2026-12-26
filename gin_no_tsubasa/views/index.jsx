import { SiteHeader1 as SiteHeader } from './layout.jsx'
function HeroSection() {
  return (
    <section className="hero">
      <div>
        <div data-i18n="tag" className="eyebrow">
          SILVER WINGS · FANTASY RPG
        </div>
        <h1 data-i18n="app">銀色の翼</h1>
        <p data-i18n="lead" className="lead">
          日常の街から、風の響く山頂へ。戦い、装備を集め、転生を重ねる買い切りRPG。
        </p>
        <div className="links">
          <a className="store-badge" data-store="apple" href="https://apps.apple.com/app/id6753174774">
            <img src="../common/appstore_badge.svg" alt="App Store" height="48" />
          </a>
          <a
            className="store-badge"
            data-store="google"
            href="https://play.google.com/store/apps/details?id=com.gin_no_tsubasa_mobile"
          >
            <img src="../common/Google_Play_Badge_JA.svg" alt="Google Play" height="48" />
          </a>
        </div>
      </div>
      <div className="hero-stage">
        <span className="star star-one" aria-hidden="true">
          ✦
        </span>
        <span className="star star-two" aria-hidden="true">
          ✧
        </span>
        <img className="art" src="assets/app-icon.png" width="1024" height="1024" alt="Silver Wings" />
        <img
          className="hero-angel angel-left"
          src="assets/angel-purple-pixel.webp"
          width="1122"
          height="1402"
          alt=""
        />
        <img
          className="hero-angel angel-right"
          src="assets/angel-gold-pixel.webp"
          width="1122"
          height="1402"
          alt=""
        />
      </div>
    </section>
  )
}
function CardSection() {
  return (
    <section className="card">
      <img
        className="card-mascot"
        src="assets/angel-gold.webp"
        width="1280"
        height="1280"
        loading="lazy"
        alt=""
      />
      <h2 data-i18n="introTitle">自分のペースで、強くなる。</h2>
      <p data-i18n="intro">
        街道と山々を巡り、敵との戦いで力を磨きます。武器・防具・アイテムを選び、職業と転生で次の挑戦へ。ゲーム内に広告・アプリ内課金はありません。
      </p>
    </section>
  )
}
function CardSection2() {
  return (
    <section className="card">
      <h2 data-i18n="soundTitle">冒険に、音の彩りを。</h2>
      <p data-i18n="sound">
        タイトル、街、探索、戦闘に専用BGM。斬撃、回復、勝利、レベルアップの効果音と、日本語・英語の表示に対応。音楽と効果音はそれぞれ切り替えられます。
      </p>
    </section>
  )
}
function CardSection3() {
  return (
    <section className="card">
      <h2 data-i18n="motionTitle">風景が息づき、武器が閃く。</h2>
      <p data-i18n="motion">
        街道、港、富士山の背景には、元のイラストを活かした短い環境アニメーション。敵味方の待機、攻撃、被弾と、武器ごとの斬撃・刺突・術式などの演出が戦いを彩ります。
      </p>
    </section>
  )
}
function CardSection4() {
  return (
    <section className="card">
      <img
        className="card-mascot"
        src="assets/angel-purple.webp"
        width="1280"
        height="1280"
        loading="lazy"
        alt=""
      />
      <h2 data-i18n="growthTitle">育て方も、装備選びも、自分らしく。</h2>
      <p data-i18n="growth">
        レベルアップで得た能力をどう伸ばすか、どの武器や防具を選ぶか。戦いを重ねながら、自分に合う組み合わせを探せます。街で装備を整え、宿屋で回復したら、もう一度冒険へ。少しずつ強くなる手応えを積み重ねていきます。
      </p>
    </section>
  )
}
function CardSection5() {
  return (
    <section className="card">
      <h2 data-i18n="playTitle">冒険の続きは、いつもの端末で。</h2>
      <p data-i18n="play">
        進行や装備、設定は端末内に保存。日本語と英語を切り替えられ、音楽と効果音もそれぞれオン・オフを選べます。広告や追加課金に中断されず、自分のペースで探索と育成を楽しめる買い切りRPGです。
      </p>
    </section>
  )
}
function SupportSection() {
  return (
    <section className="card" id="support">
      <img className="frog" src="assets/016.png" alt="" />
      <h2 data-i18n="support">サポート</h2>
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
      <HeroSection />
      <CardSection />
      <CardSection2 />
      <CardSection3 />
      <figure className="character-art">
        <img src="assets/frog-poses.webp" width="2172" height="724" loading="lazy" decoding="async" alt="" />
        <figcaption data-i18n="artCaption">冒険のひとこま</figcaption>
      </figure>
      <CardSection4 />
      <CardSection5 />
      <SupportSection />
    </main>
  )
}
function SiteFooter() {
  return (
    <footer>
      <div className="footer-mascots" aria-hidden="true">
        <img src="assets/angel-gold.webp" width="1280" height="1280" loading="lazy" alt="" />
        <img src="assets/angel-gold-pixel.webp" width="1122" height="1402" loading="lazy" alt="" />
        <span>✦</span>
        <img src="assets/angel-purple-pixel.webp" width="1122" height="1402" loading="lazy" alt="" />
        <img src="assets/angel-purple.webp" width="1280" height="1280" loading="lazy" alt="" />
      </div>
      <p data-i18n="copyright">© 2025–2026 Kouhei Elimi Lab</p>
      <a href="privacy-policy.html" data-local="privacy-policy.html" data-i18n="privacy">
        プライバシーポリシー
      </a>
      <a href="delete-data.html" data-local="delete-data.html" data-i18n="delete">
        データ削除
      </a>
      <a href="./en/" lang="en" hrefLang="en-US">
        U.S. download page (English)
      </a>
    </footer>
  )
}
export default function GinNoTsubasaIndexPage() {
  return (
    <>
      <SiteHeader />
      <PageContent />
      <SiteFooter />
    </>
  )
}

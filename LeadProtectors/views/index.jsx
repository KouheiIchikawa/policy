import { SiteFooter1 as SiteFooter } from './layout.jsx'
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
      <a className="language" href="en/index.html" lang="en" hrefLang="en">
        EN
      </a>
    </header>
  )
}
function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">A MOTORCYCLE LIFE, IN YOUR HANDS</p>
        <img className="game-logo" src="assets/logo.webp" alt="リードプロテクターズ" />
        <h1>
          <span>ハンドルの先に、</span>
          <span>自分だけの毎日を。</span>
        </h1>
        <p className="lede">日曜日、キーを回した。まだ知らない道がある。</p>
        <div className="store-links" role="group" aria-label="ダウンロード先" aria-describedby="store-status">
          <a href="https://apps.apple.com/jp/app/id6835078137">
            <img src="../common/appstore_badge.svg" width="120" height="40" alt="App Store からダウンロード" />
          </a>
          <a href={'https://play.google.com/store/apps/details?id=jp.koheelimilab.leadprotectors&hl=ja'}>
            <img src="../common/Google_Play_Badge_JA.svg" width="861" height="255" alt="Google Play で入手" />
          </a>
        </div>
        <p className="release" id="store-status">
          App Store・Google Playで配信中です。
        </p>
      </div>
      <div className="hero-visual">
        <div className="cover-frame">
          <div className="cover-slide" data-cover-slide="">
            <img
              className="hero-art"
              src="assets/ride.webp"
              alt="海沿いを走る青いバイクの男性ライダー"
              width="941"
              height="1672"
              fetchPriority="high"
            />
          </div>
          <div className="cover-slide" data-cover-slide="" hidden>
            <img
              className="hero-art"
              src="assets/ride.webp"
              alt="田園の道を走るオレンジのバイクの女性ライダー"
              width="941"
              height="1672"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
function LifeSection() {
  return (
    <section className="intro wrap" id="life">
      <p className="eyebrow">YOUR FIRST MOTORCYCLE LIFE</p>
      <h2>日曜日、キーを回した。</h2>
      <p>まだ知らない道がある。</p>
    </section>
  )
}
function ChaptersSection() {
  return (
    <section className="chapters world-chapters wrap" aria-label="ゲームの世界">
      <article>
        <img src="guide/art/school.webp" width="764" height="508" alt="" loading="lazy" />
        <div className="chapter-content">
          <div className="chapter-tag">DRIVING SCHOOL</div>
          <h2>教習所</h2>
          <p>装備・点検から、最後の後方確認と発進まで。</p>
          <a className="text-link" href="school.html">
            発進チェックを開く ↗
          </a>
        </div>
      </article>
      <article>
        <img src="guide/art/dream-plaza.webp" width="764" height="508" alt="" loading="lazy" />
        <div className="chapter-content">
          <div className="chapter-tag">DREAM PLAZA</div>
          <h2>ドリームプラザ</h2>
          <p>気筒数、半クラ、エンスト、エンジンブレーキを図で見る。</p>
          <a className="text-link" href="dream-plaza.html">
            エンジンとクラッチの図解 ↗
          </a>
        </div>
      </article>
      <article>
        <img src="guide/art/delivery.webp" width="764" height="508" alt="" loading="lazy" />
        <div className="chapter-content">
          <div className="chapter-tag">DELIVERY DESK</div>
          <h2>バイト先</h2>
          <p>荷物を預かり、待っている人へ。街の道を覚えていく配達の仕事。</p>
        </div>
      </article>
      <article>
        <img src="guide/art/touring.webp" width="764" height="508" alt="" loading="lazy" />
        <div className="chapter-content">
          <div className="chapter-tag">ON THE ROAD</div>
          <h2>ツーリング</h2>
          <p>全国47都道府県の桜名所100選を、地図と景観チャートで巡る。</p>
          <a className="text-link" href="touring.html">
            全国桜マップを開く ↗
          </a>
        </div>
      </article>
    </section>
  )
}
function BikeFeatureSection() {
  return (
    <section className="bike-feature wrap" id="bike-feature">
      <div>
        <p className="eyebrow">FIND YOUR OWN RHYTHM</p>
        <h2>
          <span>どれに乗って、</span>
          <span>どこへ行こう。</span>
        </h2>
        <p>相棒と、少し遠くまで。</p>
      </div>
      <div className="bike-scenes">
        <div className="bike-scene">
          <img
            src="assets/prepare.webp"
            width="900"
            height="1601"
            loading="lazy"
            alt="青いバイクの横でグローブを着けるライダー"
          />
        </div>
        <div className="bike-scene">
          <img
            src="assets/prepare.webp"
            width="900"
            height="1601"
            loading="lazy"
            alt="オレンジのバイクの横でグローブを着けるライダー"
          />
        </div>
      </div>
    </section>
  )
}
function PageContent() {
  return (
    <main id="main">
      <HeroSection />
      <LifeSection />
      <ChaptersSection />
      <BikeFeatureSection />
      <aside className="notice wrap">ゲーム内の車両・人物・物語はフィクションです。</aside>
    </main>
  )
}
export default function LeadProtectorsIndexPage() {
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

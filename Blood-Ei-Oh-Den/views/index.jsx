function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap">
        <a className="brand" href="index.html">
          <ruby>
            影桜伝<rt>えいおうでん</rt>
          </ruby>{' '}
          <small>BLOOD BLOSSOM</small>
        </a>
        <nav className="site-nav" id="site-navigation" aria-label="メインナビゲーション">
          <a href="#story">あらすじ</a>
          <a href="#movie">ムービー</a>
          <a href="#characters">キャラクター</a>
          <a href="#series">シリーズ作品</a>
          <a href="#goods">グッズ</a>
        </nav>
        <div className="header-actions">
          <a className="language" href="en/index.html" lang="en" hrefLang="en">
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
function HeroSection() {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1 className="hero-title" aria-label="えいおうでん BLOOD BLOSSOM">
            <img src="assets/title.webp" alt="" />
            <img src="assets/subtitle.webp" alt="" />
          </h1>
          <p className="hero-tagline">薙ぎ払え！</p>
          <div className="hero-actions">
            <a className="teaser" href="#movie">
              <span className="trailer-play" aria-hidden="true">
                ▶
              </span>
              公式予告映像
            </a>
            <a className="hero-more" href="#story">
              <svg
                className="cta-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M7.5 7h9a4 4 0 0 1 3.9 3.2l1 4.7a2.7 2.7 0 0 1-4.5 2.5L14.5 15h-5l-2.4 2.4a2.7 2.7 0 0 1-4.5-2.5l1-4.7A4 4 0 0 1 7.5 7Z" />
                <path d="M8 9.5v4m-2-2h4m5.5-1h.01m2.5 2h.01" />
              </svg>
              <span>ゲーム紹介</span>
              <span className="cta-arrow" aria-hidden="true">
                →
              </span>
            </a>
          </div>
        </div>
        <figure className="hero-art">
          <img src="assets/hero.webp" fetchPriority="high" alt="横山 道隆" />
        </figure>
      </div>
    </section>
  )
}
function DownloadSection() {
  return (
    <section className="release-strip" id="download" aria-labelledby="download-heading">
      <div className="wrap release-download">
        <div className="download-copy">
          <h2 id="download-heading">ダウンロード</h2>
          <p className="download-status" lang="en">
            NOW AVAILABLE
          </p>
          <a className="release-x-link" href="https://x.com/sio_sio_bull" aria-label="X: 配信のお知らせ">
            <svg
              className="cta-icon"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.64 7.584H.47l8.6-9.835L0 1.154h7.594l5.243 6.932 6.064-6.933Zm-1.29 19.493h2.039L6.488 3.24H4.3l13.31 17.406Z" />
            </svg>
            <span>配信のお知らせ</span>
            <span className="cta-arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        </div>
        <div className="download-platforms">
          <figure>
            <a className="store-badge" href="https://apps.apple.com/jp/app/id6826496985">
              <img src="../common/appstore_badge.svg" alt="App Store" width="132" height="44" />
            </a>
            <figcaption>iOS</figcaption>
          </figure>
          <figure>
            <a className="store-badge" href="https://play.google.com/store/apps/details?id=jp.koheielimilab.bloodblossom">
              <img src="../common/Google_Play_Badge_JA.svg" alt="Google Play" width="148" height="44" />
            </a>
            <figcaption>Android</figcaption>
          </figure>
        </div>
        <div className="promo-scene" role="img" aria-label="道隆、ガマの信、ミシャ、ちょうちょ">
          <img
            className="promo-sprite promo-michitaka"
            src="assets/promo-michitaka.webp"
            width="316"
            height="320"
            alt=""
          />
          <img className="promo-sprite promo-gama" src="assets/promo-gama.webp" width="320" height="236" alt="" />
          <img
            className="promo-sprite promo-misha"
            src="assets/promo-misha.webp"
            width="265"
            height="320"
            alt=""
          />
          <img
            className="promo-sprite promo-choucho"
            src="assets/promo-choucho.webp"
            width="236"
            height="223"
            alt=""
          />
        </div>
      </div>
    </section>
  )
}
function StorySection() {
  return (
    <section className="section story" id="story">
      <figure className="story-art">
        <img className="scene" src="assets/town.webp" alt="夜の町並み" loading="lazy" />
      </figure>
      <div className="wrap">
        <div className="section-heading">
          <h2 id="introduction">あらすじ</h2>
        </div>
        <div className="story-copy">
          <div className="body-copy">
            <h3>十五の春、道隆は刀を取る。</h3>
            <p>横山道隆は十五歳。兄・烈真の背を追い、影桜衆として初めての訓練に臨む。</p>
            <p>
              やがて、穏やかな町に雁朴集団の影が忍び寄る。烈真が姫のもとへ急ぐなか、道隆はひとり、立ちはだかる敵に挑む。
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
function MovieSection() {
  return (
    <section className="section movie-section" id="movie">
      <div className="wrap">
        <div className="cinema">
          <div className="cinema-copy">
            <div className="section-heading">
              <h2>ムービー</h2>
            </div>
            <h3>
              公式予告映像「
              <ruby>
                零ノ幕<rt>ゼロのまく</rt>
              </ruby>
              」
            </h3>
          </div>
          <figure className="movie-frame">
            <iframe
              src={'https://www.youtube-nocookie.com/embed/2bahbt0bxCc?hl=ja&playsinline=1'}
              title="BLOOD BLOSSOM | 公式予告映像「零ノ幕」"
              width="640"
              height="360"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </figure>
        </div>
      </div>
    </section>
  )
}
function CharactersSection() {
  return (
    <section className="section " id="characters">
      <div className="wrap">
        <div className="section-heading">
          <h2>キャラクター</h2>
        </div>
        <div className="cast-grid" data-character-panels="">
          <article className="character-panel">
            <img className="portrait" src="assets/michitaka.webp" alt="横山 道隆" loading="lazy" />
            <div className="tile-body">
              <h3>横山 道隆</h3>
              <p>十五歳で影桜衆に加わる。兄の背を追い、初めての任務に臨む少年。</p>
            </div>
          </article>
          <article className="character-panel">
            <img className="portrait" src="assets/retsuma.webp" alt="横山 烈真" loading="lazy" />
            <div className="tile-body">
              <h3>横山 烈真</h3>
              <p>道隆の兄。影桜衆の一員として前に立ち、道隆に刀を取る道を示す。</p>
            </div>
          </article>
          <article className="character-panel">
            <img className="portrait" src="assets/misha.webp" alt="桜又ミシャ" loading="lazy" />
            <div className="tile-body">
              <h3>桜又ミシャ</h3>
              <p>穏やかな心を持つ姫。戦いが迫っても、太平が訪れることを信じている。</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
function LineStickersSection() {
  return (
    <section className="sticker-section" id="line-stickers" aria-labelledby="line-stickers-heading">
      <div className="wrap sticker-showcase">
        <div className="sticker-showcase-head">
          <div>
            <p className="kicker">BLOOD BLOSSOM / LINE STICKERS</p>
            <h2 id="line-stickers-heading">LINEスタンプ</h2>
          </div>
          <p>メイン編・サブ編、各40種。</p>
        </div>
        <div className="sticker-packs">
          <a className="sticker-pack" href="https://store.line.me/stickershop/product/38649232/ja">
            <div className="sticker-samples">
              <img src="assets/line-blood-main-1.png" alt="" width="160" height="160" loading="lazy" />
              <img src="assets/line-blood-main-2.png" alt="" width="160" height="160" loading="lazy" />
              <img src="assets/line-blood-main-3.png" alt="" width="160" height="160" loading="lazy" />
            </div>
            <div className="sticker-pack-caption">
              <strong>メイン編</strong>
              <img
                className="sticker-store-logo"
                src="../common/STORE_1_6a05cad241.jpeg"
                alt="LINE STORE"
                width="144"
                height="72"
                loading="lazy"
              />
            </div>
          </a>
          <a className="sticker-pack" href="https://store.line.me/stickershop/product/38730544/ja">
            <div className="sticker-samples">
              <img src="assets/line-blood-sub-1.png" alt="" width="160" height="160" loading="lazy" />
              <img src="assets/line-blood-sub-2.png" alt="" width="160" height="160" loading="lazy" />
              <img src="assets/line-blood-sub-3.png" alt="" width="160" height="160" loading="lazy" />
            </div>
            <div className="sticker-pack-caption">
              <strong>サブ編</strong>
              <img
                className="sticker-store-logo"
                src="../common/STORE_1_6a05cad241.jpeg"
                alt="LINE STORE"
                width="144"
                height="72"
                loading="lazy"
              />
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
function SeriesSection() {
  return (
    <section className="section series-section" id="series">
      <div className="wrap">
        <div className="section-heading">
          <h2>シリーズ作品</h2>
        </div>
        <div className="reading-room">
          <article className="book-listing" id="book">
            <a className="book-cover" href="https://www.amazon.co.jp/dp/B0GT46TYHJ">
              <img
                src="assets/kindle-eiouden.webp"
                alt="小説『影桜伝 Ei-Oh-DeN』の表紙"
                width="326"
                height="522"
                loading="lazy"
              />
            </a>
            <div>
              <p className="kicker">KINDLE NOVEL</p>
              <h3>影桜伝 Ei-Oh-DeN</h3>
              <p>影桜伝の世界を、挿絵入りの小説で。</p>
              <a className="store-badge kindle-badge" href="https://www.amazon.co.jp/dp/B0GT46TYHJ">
                <img src="../common/kindle-unlimited.svg" alt="Kindle Unlimited" width="78" height="49" />
                <span>Amazonで見る</span>
              </a>
            </div>
          </article>
          <article className="series-listing">
            <a className="series-art" href="https://kouheiichikawa.github.io/policy/Ei-Oh-Den/">
              <img
                src="assets/series-eiouden.webp"
                alt="影桜伝 Ei-Oh-DeN"
                width="480"
                height="480"
                loading="lazy"
              />
            </a>
            <div>
              <p className="kicker">シリーズ前作</p>
              <h3>影桜伝 Ei-Oh-DeN</h3>
              <p>影桜伝の物語は、ここから始まる。</p>
              <div className="series-links">
                <a className="store-badge" href="https://apps.apple.com/jp/app/ei-oh-den/id6760655882">
                  <img src="../common/appstore_badge.svg" alt="App Store" width="132" height="44" />
                </a>
                <a
                  className="store-badge"
                  href="https://play.google.com/store/apps/details?id=com.koheielimi.eiohden"
                >
                  <img src="../common/Google_Play_Badge_JA.svg" alt="Google Play" width="148" height="44" />
                </a>
              </div>
            </div>
          </article>
          <article className="sticker-listing" id="series-line-stickers">
            <a
              className="sticker-preview"
              href="https://store.line.me/stickershop/product/33347242/ja"
              aria-label="影桜伝 LINEスタンプのサンプル4種"
            >
              <img src="assets/line-sticker-828050288.png" alt="" width="224" height="224" loading="lazy" />
              <img src="assets/line-sticker-828050284.png" alt="" width="224" height="224" loading="lazy" />
              <img src="assets/line-sticker-828050283.png" alt="" width="224" height="224" loading="lazy" />
              <img src="assets/line-sticker-828050287.png" alt="" width="224" height="224" loading="lazy" />
            </a>
            <div>
              <p className="kicker">LINE STICKERS</p>
              <h3>影桜伝 LINEスタンプ</h3>
              <p>道隆やミシャたちのひとことを、いつものトークに。</p>
              <a className="store-badge" href="https://store.line.me/stickershop/product/33347242/ja">
                <img
                  src="../common/STORE_1_6a05cad241.jpeg"
                  alt="LINE STOREで影桜伝スタンプを見る"
                  width="144"
                  height="72"
                  loading="lazy"
                />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
function GoodsSection() {
  return (
    <section className="section story" id="goods">
      <div className="wrap">
        <div className="section-heading">
          <h2>よろず屋のグッズ</h2>
        </div>
        <div className="shop-feature">
          <h3 className="feature-heading">出発前に、町へ寄ろう。</h3>
          <div className="shop-grid">
            <article className="tile">
              <img src="assets/smith.webp" alt="鍛冶屋の親方" loading="lazy" />
              <div className="tile-body">
                <h3>鍛冶屋の親方</h3>
                <p>炉の前で待つ職人。任務で拾った素材を持ち込むと、新しい忍具を仕立ててくれる。</p>
              </div>
            </article>
            <article className="tile">
              <img src="assets/yorozuya.webp" alt="よろず屋の看板娘" loading="lazy" />
              <div className="tile-body">
                <h3>よろず屋の看板娘</h3>
                <p>
                  棚いっぱいの品物と、おにぎりを用意して待つ店番。ひと息ついて、次の任務に持っていく品を揃えよう。
                </p>
              </div>
            </article>
          </div>
        </div>
        <div className="goods-grid">
          <article className="tile">
            <img
              className="goods-art"
              src="assets/goods-onigiri.webp"
              alt="おにぎりのゲーム内イラスト"
              width="256"
              height="256"
              loading="lazy"
            />
            <div className="tile-body">
              <h3>おにぎりクッション</h3>
              <p>ひと休みのお供に。ゲームでは使うとHPが回復。</p>
            </div>
          </article>
          <article className="tile">
            <img
              className="goods-art"
              src="assets/goods-peach-bun.webp"
              alt="桃まんのゲーム内イラスト"
              width="256"
              height="256"
              loading="lazy"
            />
            <div className="tile-body">
              <h3>桃まんチャーム</h3>
              <p>桃色のひとくちを、かばんに。ゲームではおにぎりより多くHPを回復。</p>
            </div>
          </article>
          <article className="tile">
            <img
              className="goods-art"
              src="assets/goods-ninja-sake.webp"
              alt="術酒のゲーム内イラスト"
              width="256"
              height="256"
              loading="lazy"
            />
            <div className="tile-body">
              <h3>術酒のミニボトル飾り</h3>
              <p>よろず屋の瓶を、手のひらサイズに。ゲームでは忍術に使う気力が回復。</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
function ExtrasSection() {
  return (
    <section className="section extras" id="extras">
      <div className="wrap">
        <div className="section-heading">
          <h2>作品ギャラリー</h2>
        </div>
        <div className="extras-grid">
          <a className="extra-tile" href="theater.html">
            <img src="assets/theater-training.webp" alt="" loading="lazy" />
            <span className="gallery-label">
              <strong>シアター</strong>
              <small>稽古場に幕が上がる →</small>
            </span>
          </a>
          <a className="extra-tile" href="blu-ray.html">
            <img src="assets/moon-gate.webp" alt="" loading="lazy" />
            <span className="gallery-label">
              <strong>Blu-ray</strong>
              <small>桜紋の箱をひらく →</small>
            </span>
          </a>
          <a className="extra-tile" href="music.html">
            <img src="assets/theater-market.webp" alt="" loading="lazy" />
            <span className="gallery-label">
              <strong>ミュージック</strong>
              <small>夜桜から始まる三曲 →</small>
            </span>
          </a>
          <a className="extra-tile" href="staff-cast.html">
            <img src="assets/cast-karakuri.webp" alt="" loading="lazy" />
            <span className="gallery-label">
              <strong>スタッフ＆キャスト</strong>
              <small>カラクリ武者、監督になる →</small>
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
function PageContent() {
  return (
    <main id="main">
      <HeroSection />
      <DownloadSection />
      <StorySection />
      <MovieSection />
      <CharactersSection />
      <LineStickersSection />
      <SeriesSection />
      <GoodsSection />
      <ExtrasSection />
    </main>
  )
}
function SiteFooter() {
  return (
    <footer>
      <div className="wrap">
        <span>© 2026 Kohei Elimi Lab</span>
        <div className="footer-links">
          <a href="#extras">作品ギャラリー</a>
          <a href="privacy-policy.html">プライバシー</a>
          <a href="support.html">サポート</a>
          <a href="development.html">開発日記</a>
          <a href="https://x.com/sio_sio_bull">𝕏 @sio_sio_bull</a>
        </div>
      </div>
    </footer>
  )
}
export default function BloodEiOhDenIndexPage() {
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

function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap">
        <a className="brand" href="index.html">
          {'影桜伝 '}
          <small>BLOOD BLOSSOM</small>
        </a>
        <nav className="site-nav" id="site-navigation" aria-label="Main navigation">
          <a href="#story">Story</a>
          <a href="#movie">Movie</a>
          <a href="#characters">Characters</a>
          <a href="#series">Series</a>
          <a href="#goods">Goods</a>
        </nav>
        <div className="header-actions">
          <a className="language" href="../index.html" lang="ja" hrefLang="ja">
            日本語
          </a>
          <a className="x-link" href="https://x.com/sio_sio_bull" aria-label="Official X">
            𝕏
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-label="Menu"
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
          <h1 className="hero-title" aria-label="BLOOD BLOSSOM">
            <img src="../assets/title.webp" alt="" />
            <img src="../assets/subtitle.webp" alt="" />
          </h1>
          <p className="hero-tagline">Cut them down!</p>
          <div className="hero-actions">
            <a className="teaser" href="#movie">
              <span className="trailer-play" aria-hidden="true">
                ▶
              </span>
              Official Trailer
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
              <span>About the game</span>
              <span className="cta-arrow" aria-hidden="true">
                →
              </span>
            </a>
          </div>
        </div>
        <figure className="hero-art">
          <img src="../assets/hero.webp" fetchPriority="high" alt="Michitaka Yokoyama" />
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
          <h2 id="download-heading">Download</h2>
          <p className="download-status" lang="en">
            NOW AVAILABLE
          </p>
          <a className="release-x-link" href="https://x.com/sio_sio_bull" aria-label="X: Release updates">
            <svg
              className="cta-icon"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.64 7.584H.47l8.6-9.835L0 1.154h7.594l5.243 6.932 6.064-6.933Zm-1.29 19.493h2.039L6.488 3.24H4.3l13.31 17.406Z" />
            </svg>
            <span>Release updates</span>
            <span className="cta-arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        </div>
        <div className="download-platforms">
          <figure>
            <a className="store-badge" href="https://apps.apple.com/us/app/id6826496985">
              <img src="../../common/appstore_badge.svg" alt="App Store" width="132" height="44" />
            </a>
            <figcaption>iOS</figcaption>
          </figure>
          <figure>
            <a className="store-badge play-badge-en" href="https://play.google.com/store/apps/details?id=jp.koheielimilab.bloodblossom">
              <img src="../../common/Google_Play_Badge_EN.png" alt="Google Play" width="169" height="65" />
            </a>
            <figcaption>Android</figcaption>
          </figure>
        </div>
        <div className="promo-scene" role="img" aria-label="Michitaka, Gama no Shin, Misha and Choucho">
          <img
            className="promo-sprite promo-michitaka"
            src="../assets/promo-michitaka.webp"
            width="316"
            height="320"
            alt=""
          />
          <img
            className="promo-sprite promo-gama"
            src="../assets/promo-gama.webp"
            width="320"
            height="236"
            alt=""
          />
          <img
            className="promo-sprite promo-misha"
            src="../assets/promo-misha.webp"
            width="265"
            height="320"
            alt=""
          />
          <img
            className="promo-sprite promo-choucho"
            src="../assets/promo-choucho.webp"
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
        <img className="scene" src="../assets/town.webp" alt="The town at night" loading="lazy" />
      </figure>
      <div className="wrap">
        <div className="section-heading">
          <h2 id="introduction">Story</h2>
        </div>
        <div className="story-copy">
          <div className="body-copy">
            <h3>At fifteen, Michitaka takes up the blade.</h3>
            <p>
              Michitaka Yokoyama is fifteen. He follows his older brother Retsuma into the Ei-Oh Clan, ready for
              his first day of training.
            </p>
            <p>
              When the shadow of the Ganboku falls across their quiet town and Retsuma rushes to the princess,
              Michitaka faces the enemy alone.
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
              <h2>Movie</h2>
            </div>
            <h3>Official Trailer — Act Zero</h3>
          </div>
          <figure className="movie-frame">
            <iframe
              src={'https://www.youtube-nocookie.com/embed/2bahbt0bxCc?hl=en&playsinline=1'}
              title="BLOOD BLOSSOM | Official Trailer - Act Zero"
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
          <h2>Characters</h2>
        </div>
        <div className="cast-grid" data-character-panels="">
          <article className="character-panel">
            <img className="portrait" src="../assets/michitaka.webp" alt="Michitaka Yokoyama" loading="lazy" />
            <div className="tile-body">
              <h3>Michitaka Yokoyama</h3>
              <p>A fifteen-year-old recruit following his brother into his first mission.</p>
            </div>
          </article>
          <article className="character-panel">
            <img className="portrait" src="../assets/retsuma.webp" alt="Retsuma Yokoyama" loading="lazy" />
            <div className="tile-body">
              <h3>Retsuma Yokoyama</h3>
              <p>Michitaka’s older brother and a swordsman of the Ei-Oh Clan.</p>
            </div>
          </article>
          <article className="character-panel">
            <img className="portrait" src="../assets/misha.webp" alt="Misha Sakuramata" loading="lazy" />
            <div className="tile-body">
              <h3>Misha Sakuramata</h3>
              <p>A gentle princess who still believes peace will come, even with battle drawing near.</p>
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
            <h2 id="line-stickers-heading">LINE Stickers</h2>
          </div>
          <p>40 stickers in each pack.</p>
        </div>
        <div className="sticker-packs">
          <a className="sticker-pack" href="https://store.line.me/stickershop/product/38649232/en">
            <div className="sticker-samples">
              <img src="../assets/line-blood-main-1.png" alt="" width="160" height="160" loading="lazy" />
              <img src="../assets/line-blood-main-2.png" alt="" width="160" height="160" loading="lazy" />
              <img src="../assets/line-blood-main-3.png" alt="" width="160" height="160" loading="lazy" />
            </div>
            <div className="sticker-pack-caption">
              <strong>Main Cast</strong>
              <img
                className="sticker-store-logo"
                src="../../common/STORE_1_6a05cad241.jpeg"
                alt="LINE STORE"
                width="144"
                height="72"
                loading="lazy"
              />
            </div>
          </a>
          <a className="sticker-pack" href="https://store.line.me/stickershop/product/38730544/en">
            <div className="sticker-samples">
              <img src="../assets/line-blood-sub-1.png" alt="" width="160" height="160" loading="lazy" />
              <img src="../assets/line-blood-sub-2.png" alt="" width="160" height="160" loading="lazy" />
              <img src="../assets/line-blood-sub-3.png" alt="" width="160" height="160" loading="lazy" />
            </div>
            <div className="sticker-pack-caption">
              <strong>Supporting Cast</strong>
              <img
                className="sticker-store-logo"
                src="../../common/STORE_1_6a05cad241.jpeg"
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
          <h2>Series</h2>
        </div>
        <div className="reading-room">
          <article className="book-listing" id="book">
            <a className="book-cover" href="https://www.amazon.co.jp/dp/B0GT46TYHJ">
              <img
                src="../assets/kindle-eiouden.webp"
                alt="Cover of the Ei-Oh-DeN novel"
                width="326"
                height="522"
                loading="lazy"
              />
            </a>
            <div>
              <p className="kicker">KINDLE NOVEL</p>
              <h3>Ei-Oh-DeN</h3>
              <p>Explore the world of Ei-Oh-DeN in the illustrated novel. The book is in Japanese.</p>
              <a className="store-badge kindle-badge" href="https://www.amazon.co.jp/dp/B0GT46TYHJ">
                <img src="../../common/kindle-unlimited.svg" alt="Kindle Unlimited" width="78" height="49" />
                <span>View on Amazon</span>
              </a>
            </div>
          </article>
          <article className="series-listing">
            <a className="series-art" href="https://kouheiichikawa.github.io/policy/Ei-Oh-Den/">
              <img src="../assets/series-eiouden.webp" alt="Ei-Oh-DeN" width="480" height="480" loading="lazy" />
            </a>
            <div>
              <p className="kicker">EARLIER GAME</p>
              <h3>Ei-Oh-DeN</h3>
              <p>The story of Ei-Oh-DeN begins here.</p>
              <div className="series-links">
                <a className="store-badge" href="https://apps.apple.com/jp/app/ei-oh-den/id6760655882">
                  <img src="../../common/appstore_badge.svg" alt="App Store" width="132" height="44" />
                </a>
                <a
                  className="store-badge play-badge-en"
                  href="https://play.google.com/store/apps/details?id=com.koheielimi.eiohden"
                >
                  <img src="../../common/Google_Play_Badge_EN.png" alt="Google Play" width="169" height="65" />
                </a>
              </div>
            </div>
          </article>
          <article className="sticker-listing" id="series-line-stickers">
            <a
              className="sticker-preview"
              href="https://store.line.me/stickershop/product/33347242/en"
              aria-label="Preview of four Ei-Oh-DeN LINE stickers"
            >
              <img src="../assets/line-sticker-828050288.png" alt="" width="224" height="224" loading="lazy" />
              <img src="../assets/line-sticker-828050284.png" alt="" width="224" height="224" loading="lazy" />
              <img src="../assets/line-sticker-828050283.png" alt="" width="224" height="224" loading="lazy" />
              <img src="../assets/line-sticker-828050287.png" alt="" width="224" height="224" loading="lazy" />
            </a>
            <div>
              <p className="kicker">LINE STICKERS</p>
              <h3>Ei-Oh-DeN LINE stickers</h3>
              <p>Bring Michitaka, Misha and the others to your LINE chats.</p>
              <a className="store-badge" href="https://store.line.me/stickershop/product/33347242/en">
                <img
                  src="../../common/STORE_1_6a05cad241.jpeg"
                  alt="View Ei-Oh-DeN stickers on LINE STORE"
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
          <h2>Provisions Shop Goods</h2>
        </div>
        <div className="shop-feature">
          <h3 className="feature-heading">Before you set out, stop in town.</h3>
          <div className="shop-grid">
            <article className="tile">
              <img src="../assets/smith.webp" alt="The blacksmith" loading="lazy" />
              <div className="tile-body">
                <h3>The blacksmith</h3>
                <p>Bring the materials you find on missions to the forge and have him craft a new ninja tool.</p>
              </div>
            </article>
            <article className="tile">
              <img src="../assets/yorozuya.webp" alt="The provisions clerk" loading="lazy" />
              <div className="tile-body">
                <h3>The provisions clerk</h3>
                <p>
                  Her shelves are stocked and the rice balls are ready. Stop by to pick up supplies for your next
                  mission.
                </p>
              </div>
            </article>
          </div>
        </div>
        <div className="goods-grid">
          <article className="tile">
            <img
              className="goods-art"
              src="../assets/goods-onigiri.webp"
              alt="In-game art for Rice Ball"
              width="256"
              height="256"
              loading="lazy"
            />
            <div className="tile-body">
              <h3>Rice Ball Cushion</h3>
              <p>Made for a moment’s rest. In the game, rice balls restore HP.</p>
            </div>
          </article>
          <article className="tile">
            <img
              className="goods-art"
              src="../assets/goods-peach-bun.webp"
              alt="In-game art for Peach Bun"
              width="256"
              height="256"
              loading="lazy"
            />
            <div className="tile-body">
              <h3>Peach Bun Bag Charm</h3>
              <p>A little pink treat for your bag. In the game, it restores more HP than a rice ball.</p>
            </div>
          </article>
          <article className="tile">
            <img
              className="goods-art"
              src="../assets/goods-ninja-sake.webp"
              alt="In-game art for Ninja Sake"
              width="256"
              height="256"
              loading="lazy"
            />
            <div className="tile-body">
              <h3>Miniature Ninja Sake Bottle</h3>
              <p>A pocket-sized display piece from the shop. In the game, it restores energy for ninja arts.</p>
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
          <h2>Gallery</h2>
        </div>
        <div className="extras-grid">
          <a className="extra-tile" href="theater.html">
            <img src="../assets/theater-training.webp" alt="" loading="lazy" />
            <span className="gallery-label">
              <strong>Theater</strong>
              <small>Curtain up at the training yard →</small>
            </span>
          </a>
          <a className="extra-tile" href="blu-ray.html">
            <img src="../assets/moon-gate.webp" alt="" loading="lazy" />
            <span className="gallery-label">
              <strong>Blu-ray</strong>
              <small>Open the blossom-crested box →</small>
            </span>
          </a>
          <a className="extra-tile" href="music.html">
            <img src="../assets/theater-market.webp" alt="" loading="lazy" />
            <span className="gallery-label">
              <strong>Music</strong>
              <small>Three pieces that begin beneath the night blossoms →</small>
            </span>
          </a>
          <a className="extra-tile" href="staff-cast.html">
            <img src="../assets/cast-karakuri.webp" alt="" loading="lazy" />
            <span className="gallery-label">
              <strong>{'Staff & Cast'}</strong>
              <small>Karakuri Warrior calls the shots →</small>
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
          <a href="#extras">Gallery</a>
          <a href="privacy-policy.html">Privacy</a>
          <a href="support.html">Support</a>
          <a href="development.html">Development Diary</a>
          <a href="https://x.com/sio_sio_bull">𝕏 @sio_sio_bull</a>
        </div>
      </div>
    </footer>
  )
}
export default function BloodEiOhDenEnIndexPage() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <PageContent />
      <SiteFooter />
    </>
  )
}

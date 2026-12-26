import { SiteHeader1 as SiteHeader, SiteFooter2 as SiteFooter } from './layout.jsx'
function HeroSection() {
  return (
    <section className="hero keyvisual" aria-label="POCKET PATROL" aria-roledescription="carousel">
      <div className="kv-stage">
        <div className="kv-slide is-active" role="group" aria-roledescription="slide" aria-label="1 / 4">
          <img
            className="kv-art"
            src="assets/hero.webp"
            width="1536"
            height="750"
            alt="POCKET PATROL — Volt, Flare, Leaf"
            fetchPriority="high"
          />
        </div>
        <div
          className="kv-slide"
          role="group"
          aria-roledescription="slide"
          aria-label="2 / 4"
          aria-hidden="true"
          inert
        >
          <img
            className="kv-art"
            src="assets/hero/keyvisual-02.webp"
            width="1672"
            height="941"
            alt="Nova, Sera and Rin"
            decoding="async"
          />
          <div className="kv-logo" aria-label="POCKET PATROL">
            <span>POCKET</span>
            <span>PATROL</span>
          </div>
        </div>
        <div
          className="kv-slide"
          role="group"
          aria-roledescription="slide"
          aria-label="3 / 4"
          aria-hidden="true"
          inert
        >
          <img
            className="kv-art"
            src="assets/hero/keyvisual-03.webp"
            width="1672"
            height="941"
            alt="Nova, Sera, Volt, Flare and Leaf"
            decoding="async"
          />
          <div className="kv-logo" aria-label="POCKET PATROL">
            <span>POCKET</span>
            <span>PATROL</span>
          </div>
        </div>
        <div
          className="kv-slide"
          role="group"
          aria-roledescription="slide"
          aria-label="4 / 4"
          aria-hidden="true"
          inert
        >
          <img
            className="kv-art"
            src="assets/hero/keyvisual-04.webp"
            width="1774"
            height="887"
            alt="Volt, Flare and Leaf face Hibiki, Sevran, Hound and Veil"
            decoding="async"
          />
          <div className="kv-logo" aria-label="POCKET PATROL">
            <span>POCKET</span>
            <span>PATROL</span>
          </div>
        </div>
      </div>
      <button className="kv-pause kv-accessible-pause" type="button" aria-label="Pause slideshow" hidden>
        Pause slideshow
      </button>
    </section>
  )
}
function IntroSection() {
  return (
    <section className="intro">
      <span className="kicker">POCKET PATROL — BEYOND THE BOUNDARY</span>
      <h1 data-i18n="home.title">
        Dodge the barrage.
        <br />
        Strike back with Arts!
      </h1>
      <p data-i18n="home.lead" className="lead">
        Full voice acting. Intense bullet-hell action.
      </p>
      <p data-i18n="home.about">A portrait shooter you can enjoy for free, with no in-app purchases.</p>
      <div className="store-links">
        <a
          className="store-button"
          href="https://apps.apple.com/app/id6824158539"
          target="_blank"
          rel="noopener noreferrer"
          data-store="app_store"
          data-placement="intro"
          data-i18n="download.iosLabel"
          data-i18n-attr="aria-label"
          aria-label="Get POCKET PATROL on the App Store (opens in a new tab)"
        >
          <img
            className="store-badge store-badge-apple"
            src="../common/appstore_badge.svg"
            width="180"
            height="60"
            data-i18n="badge.appleAlt"
            data-i18n-attr="alt"
            alt="Download on the App Store"
          />
        </a>
        <a
          className="store-button"
          href="https://play.google.com/store/apps/details?id=jp.kouheielimilab.pocketpatrol"
          target="_blank"
          rel="noopener noreferrer"
          data-store="google_play"
          data-placement="intro"
          data-i18n="download.androidLabel"
          data-i18n-attr="aria-label"
          aria-label="Get POCKET PATROL on Google Play (opens in a new tab)"
        >
          <img
            className="store-badge store-badge-play"
            src="../common/Google_Play_Badge_EN.png"
            width="207"
            height="80"
            data-i18n="badge.play"
            data-i18n-attr="src"
            alt="Get it on Google Play"
          />
        </a>
      </div>
      <div className="guide-talk">
        <img src="assets/characters/nova-portrait.webp" width="128" height="128" loading="lazy" alt="Nova" />
        <div>
          <span className="speaker" data-i18n="crew.nova.name">
            Nova
          </span>
          <p data-i18n="guide.welcome">You made it. Want to meet the people behind the machines?</p>
        </div>
      </div>
      <div className="explore-links">
        <a href="world.html" data-local-link="" data-i18n="nav.world">
          {'World & timeline'}
        </a>
        <a href="#characters" data-i18n="nav.characters">
          Characters
        </a>
        <a href="minigames.html" data-local-link="" data-i18n="nav.arcade">
          Arcade break
        </a>
      </div>
      <div className="pill-row">
        <span data-i18n="pill.0">Full voice acting</span>
        <span data-i18n="pill.1">Simple controls</span>
        <span data-i18n="pill.2">Leaderboards</span>
        <span data-i18n="pill.3">Free to play</span>
      </div>
    </section>
  )
}
function FeaturesSection() {
  return (
    <section className="features">
      <article>
        <span>01 / BULLET HELL</span>
        <h2 data-i18n="feature.0.title">Brave the bullet hell</h2>
        <p data-i18n="feature.0.body">
          Face waves of enemies and powerful bosses. Slip through the barrage, then turn the tide with a
          well-timed Art!
        </p>
      </article>
      <article>
        <span>02 / CONTROLS</span>
        <h2 data-i18n="feature.1.title">Simple controls, instant action</h2>
        <p data-i18n="feature.1.body">
          Automatic shooting lets you focus on movement and Arts. Get straight to the thrill of dodging enemy
          fire.
        </p>
      </article>
      <article>
        <span>03 / RANKING</span>
        <h2 data-i18n="feature.2.title">Climb the leaderboards</h2>
        <p data-i18n="feature.2.body">Sharpen your skills, beat your best score and aim for the top!</p>
      </article>
    </section>
  )
}
function ContentSection() {
  return (
    <section>
      <span className="kicker">IN-GAME MOMENTS</span>
      <h2 data-i18n="screens.title">Cross the boundary yourself.</h2>
      <p data-i18n="screens.note" className="muted">
        Gameplay screens
      </p>
      <div className="screens">
        <figure>
          <img
            src="assets/01-border-combat.webp"
            width="540"
            height="960"
            loading="lazy"
            alt="Battle at the boundary"
            data-i18n="screens.0"
            data-i18n-attr="alt"
          />
          <figcaption data-i18n="caption.0">01 — Battle at the boundary</figcaption>
        </figure>
        <figure>
          <img
            src="assets/02-boss-combat.webp"
            width="540"
            height="960"
            loading="lazy"
            alt="Face the boss"
            data-i18n="screens.1"
            data-i18n-attr="alt"
          />
          <figcaption data-i18n="caption.1">02 — Face the boss</figcaption>
        </figure>
        <figure>
          <img
            src="assets/05-partner-selection.webp"
            width="540"
            height="960"
            loading="lazy"
            alt="Choose your partner"
            data-i18n="screens.2"
            data-i18n-attr="alt"
          />
          <figcaption data-i18n="caption.2">03 — Choose your partner</figcaption>
        </figure>
      </div>
    </section>
  )
}
function CharactersSection() {
  return (
    <section id="characters" className="crew-section">
      <span className="kicker">CHARACTERS</span>
      <h2 data-i18n="crew.title">The people beyond the boundary.</h2>
      <p data-i18n="crew.lead" className="lead">
        A mechanic, a researcher, a guide. Different lives, drawn into the same journey.
      </p>
      <div className="character-grid">
        <article className="character-card nova">
          <div className="character-art">
            <img src="assets/characters/nova.webp" width="512" height="640" loading="lazy" alt="Nova" />
          </div>
          <div className="character-copy">
            <span className="kicker">NOVA</span>
            <h3 data-i18n="crew.nova.name">Nova</h3>
            <span data-i18n="crew.nova.role" className="character-role">
              Mechanic
            </span>
            <p data-i18n="crew.nova.body">
              The mechanic who turned Sera’s designs and the primal cores into three companions. She pilots them
              beyond the boundary.
            </p>
          </div>
        </article>
        <article className="character-card sera">
          <div className="character-art">
            <img src="assets/characters/sera.webp" width="512" height="640" loading="lazy" alt="Sera" />
          </div>
          <div className="character-copy">
            <span className="kicker">SERA</span>
            <h3 data-i18n="crew.sera.name">Sera</h3>
            <span data-i18n="crew.sera.role" className="character-role">
              Nova’s senior
            </span>
            <p data-i18n="crew.sera.body">
              He brought three primal cores back from ancient ruins. At the boundary gate, he opens an escape
              route for civilians.
            </p>
          </div>
        </article>
        <article className="character-card rin">
          <div className="character-art">
            <img src="assets/characters/rin.webp" width="512" height="640" loading="lazy" alt="Rin" />
          </div>
          <div className="character-copy">
            <span className="kicker">RIN</span>
            <h3 data-i18n="crew.rin.name">Rin</h3>
            <span data-i18n="crew.rin.role" className="character-role">
              Researcher
            </span>
            <p data-i18n="crew.rin.body">
              A researcher who deciphers the memories inside the primal cores, and Nova’s partner. She searches
              for a path to the core.
            </p>
          </div>
        </article>
        <article className="character-card miu">
          <div className="character-art">
            <img src="assets/characters/miu.webp" width="512" height="640" loading="lazy" alt="Miu" />
          </div>
          <div className="character-copy">
            <span className="kicker">MIU</span>
            <h3 data-i18n="crew.miu.name">Miu</h3>
            <span data-i18n="crew.miu.role" className="character-role">
              Evacuation guide
            </span>
            <p data-i18n="crew.miu.body">
              Sera once saved her. Now Miu wants to help others, guiding people along the evacuation routes.
            </p>
          </div>
        </article>
        <article className="character-card kai">
          <div className="character-art">
            <img src="assets/characters/kai.webp" width="512" height="640" loading="lazy" alt="Kai" />
          </div>
          <div className="character-copy">
            <span className="kicker">KAI</span>
            <h3 data-i18n="crew.kai.name">Kai</h3>
            <span data-i18n="crew.kai.role" className="character-role">
              Knight’s pilot
            </span>
            <p data-i18n="crew.kai.body">
              A man who knows Rin and pilots the rival machine Knight. He stands in Nova’s path, seeking a
              different answer.
            </p>
          </div>
        </article>
      </div>
    </section>
  )
}
function StoryPreviewSection() {
  return (
    <section className="story-preview">
      <div>
        <span className="kicker">{'WORLD & TIMELINE'}</span>
        <h2 data-i18n="world.title">Before the journey began.</h2>
        <p data-i18n="world.lead">
          It was meant to be another home. How did the machines built to protect people come to drive them away?
        </p>
        <div className="guide-talk">
          <img src="assets/characters/nova-portrait.webp" width="128" height="128" loading="lazy" alt="Nova" />
          <div>
            <span className="speaker" data-i18n="crew.nova.name">
              Nova
            </span>
            <p data-i18n="guide.world">How did our machines turn against us? This is where our journey began.</p>
          </div>
        </div>
        <a className="text-link" href="world.html" data-local-link="" data-i18n="nav.world">
          {'World & timeline'}
        </a>
      </div>
      <img
        src="assets/world/meteor-core.webp"
        width="1600"
        height="900"
        loading="lazy"
        alt="Sera and Nova with the three primal cores"
      />
    </section>
  )
}
function ArcadePreviewSection() {
  return (
    <section className="arcade-preview">
      <span className="kicker">OFF DUTY</span>
      <h2 data-i18n="arcade.title">A little competition between missions.</h2>
      <p data-i18n="arcade.lead">Breakout, pinball, slots and bingo. Let Nova and Sera show you around.</p>
      <div className="chibi-stage chibi-preview">
        <img
          src="assets/chibi/nova-sera-guide.png"
          loading="lazy"
          width="1536"
          height="1024"
          data-i18n="arcade.chibiAlt"
          data-i18n-attr="alt"
          alt="Chibi Sera is absorbed in his game while Nova raises a finger to call him back."
        />
      </div>
      <div className="guide-talk">
        <img src="assets/characters/nova-portrait.webp" width="128" height="128" loading="lazy" alt="Nova" />
        <div>
          <span className="speaker" data-i18n="crew.nova.name">
            Nova
          </span>
          <p data-i18n="arcade.homeLine">A break is fine, Sera… but we do have a mission.</p>
        </div>
      </div>
      <a className="text-link" href="minigames.html" data-local-link="" data-i18n="arcade.link">
        Visit Nova and Sera’s break room
      </a>
    </section>
  )
}
function StoryPreviewSection2() {
  return (
    <section className="story-preview enemy-preview">
      <div>
        <span className="kicker">ENEMY STORIES</span>
        <h2 data-i18n="residents.title">Off the battlefield.</h2>
        <p data-i18n="residents.homeLead">
          See the opposition from another angle: their names, temperaments, wages and what they hope to do with
          them.
        </p>
        <a className="text-link" href="residents.html" data-local-link="" data-i18n="residents.open">
          Meet the enemies
        </a>
      </div>
      <img
        src="assets/enemies/drone.webp"
        width="1024"
        height="1536"
        loading="lazy"
        alt="Tsugi, a border defense unit"
      />
    </section>
  )
}
function PageContent() {
  return (
    <main>
      <HeroSection />
      <IntroSection />
      <FeaturesSection />
      <ContentSection />
      <CharactersSection />
      <StoryPreviewSection />
      <ArcadePreviewSection />
      <StoryPreviewSection2 />
      <figure className="world-epilogue">
        <img
          src="assets/command-room-v3.webp"
          width="1536"
          height="1024"
          loading="lazy"
          decoding="async"
          alt=""
          aria-hidden="true"
        />
      </figure>
    </main>
  )
}
function CookieBannerSection() {
  return (
    <section
      id="cookie-banner"
      className="cookie-banner"
      role="region"
      aria-labelledby="cookie-title"
      aria-describedby="cookie-description"
      hidden
    >
      <div className="cookie-copy">
        <h2 id="cookie-title" data-i18n="cookie.title">
          Cookie settings
        </h2>
        <p id="cookie-description" data-i18n="cookie.body">
          May we use analytics cookies to improve this site? You can use it without allowing them.
        </p>
        <a href="privacy-policy.html#website-analytics" data-local-link="" data-i18n="nav.privacyFull">
          Privacy policy
        </a>
      </div>
      <div className="cookie-actions">
        <button type="button" data-cookie-choice="denied" data-i18n="cookie.deny">
          Do not allow
        </button>
        <button type="button" data-cookie-choice="granted" data-i18n="cookie.allow">
          Allow analytics
        </button>
        <button type="button" id="cookie-close" data-i18n="cookie.close" hidden>
          Close
        </button>
      </div>
    </section>
  )
}
export default function PocketPatrolIndexPage() {
  return (
    <>
      <SiteHeader />
      <PageContent />
      <SiteFooter />
      <CookieBannerSection />
    </>
  )
}

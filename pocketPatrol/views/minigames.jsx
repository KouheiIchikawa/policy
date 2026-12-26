import { SiteHeader1 as SiteHeader, SiteFooter2 as SiteFooter } from './layout.jsx'
function PageIntroSection() {
  return (
    <section className="page-intro arcade-intro">
      <span className="kicker">OFF DUTY / MINI GAMES</span>
      <h1 data-i18n="arcade.title">A little competition between missions.</h1>
      <p data-i18n="arcade.lead" className="lead">
        Breakout, pinball, slots and bingo. Let Nova and Sera show you around.
      </p>
      <div className="chibi-stage" data-chibi-stage="">
        <img
          src="assets/chibi/nova-sera-guide.png"
          width="1536"
          height="1024"
          data-i18n="arcade.chibiAlt"
          data-i18n-attr="alt"
          alt="Chibi Sera is absorbed in his game while Nova raises a finger to call him back."
        />
      </div>
      <div className="guide-talk">
        <span className="chibi-avatar nova" aria-hidden="true">
          <img src="assets/chibi/nova-sera-guide.png" width="1536" height="1024" loading="lazy" alt="" />
        </span>
        <div>
          <span className="speaker" data-i18n="crew.nova.name">
            Nova
          </span>
          <p data-i18n="arcade.introNova">Sera and I will show you around.</p>
        </div>
      </div>
      <div className="guide-talk">
        <span className="chibi-avatar sera" aria-hidden="true">
          <img src="assets/chibi/nova-sera-guide.png" width="1536" height="1024" loading="lazy" alt="" />
        </span>
        <div>
          <span className="speaker" data-i18n="crew.sera.name">
            Sera
          </span>
          <p data-i18n="arcade.introSera">
            Leave the explaining to me. First, one round… all right, just one more.
          </p>
        </div>
      </div>
      <div className="guide-talk">
        <span className="chibi-avatar nova" aria-hidden="true">
          <img src="assets/chibi/nova-sera-guide.png" width="1536" height="1024" loading="lazy" alt="" />
        </span>
        <div>
          <span className="speaker" data-i18n="crew.nova.name">
            Nova
          </span>
          <p data-i18n="arcade.answer">Sera. We’re supposed to be the guides.</p>
        </div>
      </div>
      <div
        className="game-tabs"
        data-game-tabs=""
        data-i18n="arcade.tabsLabel"
        data-i18n-attr="aria-label"
        aria-label="Choose a mini-game"
      >
        <a href="#breakout" data-i18n="arcade.breakout.name">
          BREAKOUT
        </a>
        <a href="#pinball" data-i18n="arcade.pinball.name">
          PINBALL
        </a>
        <a href="#slot" data-i18n="arcade.slot.name">
          SLOTS
        </a>
        <a href="#bingo" data-i18n="arcade.bingo.name">
          BINGO
        </a>
      </div>
    </section>
  )
}
function BreakoutSection() {
  return (
    <section className="game-guide" id="breakout">
      <div className="game-number">01</div>
      <div className="game-copy">
        <span className="kicker" data-i18n="arcade.breakout.name">
          BREAKOUT
        </span>
        <h2 data-i18n="arcade.breakout.title">Aim for the middle.</h2>
        <figure className="arcade-gameplay">
          <img
            src="assets/arcade/breakout.webp"
            width="1080"
            height="1920"
            loading="lazy"
            alt="Breakout gameplay"
          />
        </figure>
        <div className="banter">
          <div className="guide-talk">
            <span className="chibi-avatar sera" aria-hidden="true">
              <img src="assets/chibi/nova-sera-guide.png" width="1536" height="1024" loading="lazy" alt="" />
            </span>
            <div>
              <span className="speaker" data-i18n="crew.sera.name">
                Sera
              </span>
              <p data-i18n="arcade.breakout.sera">That’s the spot! Just one more shot…!</p>
            </div>
          </div>
          <div className="guide-talk">
            <span className="chibi-avatar nova" aria-hidden="true">
              <img src="assets/chibi/nova-sera-guide.png" width="1536" height="1024" loading="lazy" alt="" />
            </span>
            <div>
              <span className="speaker" data-i18n="crew.nova.name">
                Nova
              </span>
              <p data-i18n="arcade.breakout.nova">Then don’t drop it, Sera.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
function PinballSection() {
  return (
    <section className="game-guide" id="pinball">
      <div className="game-number">02</div>
      <div className="game-copy">
        <span className="kicker" data-i18n="arcade.pinball.name">
          PINBALL
        </span>
        <h2 data-i18n="arcade.pinball.title">Save it with the flippers!</h2>
        <figure className="arcade-gameplay">
          <img
            src="assets/arcade/pinball.webp"
            width="1080"
            height="1920"
            loading="lazy"
            alt="Pinball gameplay"
          />
        </figure>
        <div className="banter">
          <div className="guide-talk">
            <span className="chibi-avatar sera" aria-hidden="true">
              <img src="assets/chibi/nova-sera-guide.png" width="1536" height="1024" loading="lazy" alt="" />
            </span>
            <div>
              <span className="speaker" data-i18n="crew.sera.name">
                Sera
              </span>
              <p data-i18n="arcade.pinball.sera">Look, it’s still in play! Can’t stop now.</p>
            </div>
          </div>
          <div className="guide-talk">
            <span className="chibi-avatar nova" aria-hidden="true">
              <img src="assets/chibi/nova-sera-guide.png" width="1536" height="1024" loading="lazy" alt="" />
            </span>
            <div>
              <span className="speaker" data-i18n="crew.nova.name">
                Nova
              </span>
              <p data-i18n="arcade.pinball.nova">You could at least look this way while I explain.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
function SlotSection() {
  return (
    <section className="game-guide" id="slot">
      <div className="game-number">03</div>
      <div className="game-copy">
        <span className="kicker" data-i18n="arcade.slot.name">
          SLOTS
        </span>
        <h2 data-i18n="arcade.slot.title">Spin, stop and match.</h2>
        <figure className="arcade-gameplay">
          <img src="assets/arcade/slot.webp" width="1080" height="1920" loading="lazy" alt="Slots gameplay" />
        </figure>
        <div className="banter">
          <div className="guide-talk">
            <span className="chibi-avatar sera" aria-hidden="true">
              <img src="assets/chibi/nova-sera-guide.png" width="1536" height="1024" loading="lazy" alt="" />
            </span>
            <div>
              <span className="speaker" data-i18n="crew.sera.name">
                Sera
              </span>
              <p data-i18n="arcade.slot.sera">That was close. I’ve got a feeling about the next one.</p>
            </div>
          </div>
          <div className="guide-talk">
            <span className="chibi-avatar nova" aria-hidden="true">
              <img src="assets/chibi/nova-sera-guide.png" width="1536" height="1024" loading="lazy" alt="" />
            </span>
            <div>
              <span className="speaker" data-i18n="crew.nova.name">
                Nova
              </span>
              <p data-i18n="arcade.slot.nova">You said that last time.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
function BingoSection() {
  return (
    <section className="game-guide" id="bingo">
      <div className="game-number">04</div>
      <div className="game-copy">
        <span className="kicker" data-i18n="arcade.bingo.name">
          BINGO
        </span>
        <h2 data-i18n="arcade.bingo.title">One number away. Keep watching.</h2>
        <figure className="arcade-gameplay">
          <img src="assets/arcade/bingo.webp" width="1080" height="1920" loading="lazy" alt="Bingo gameplay" />
        </figure>
        <div className="banter">
          <div className="guide-talk">
            <span className="chibi-avatar sera" aria-hidden="true">
              <img src="assets/chibi/nova-sera-guide.png" width="1536" height="1024" loading="lazy" alt="" />
            </span>
            <div>
              <span className="speaker" data-i18n="crew.sera.name">
                Sera
              </span>
              <p data-i18n="arcade.bingo.sera">That’s my number! …It isn’t? Let me see that again.</p>
            </div>
          </div>
          <div className="guide-talk">
            <span className="chibi-avatar nova" aria-hidden="true">
              <img src="assets/chibi/nova-sera-guide.png" width="1536" height="1024" loading="lazy" alt="" />
            </span>
            <div>
              <span className="speaker" data-i18n="crew.nova.name">
                Nova
              </span>
              <p data-i18n="arcade.bingo.nova">Easy. Let’s check the number.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
function PageEndSection() {
  return (
    <section className="page-end">
      <p data-i18n="arcade.homeLine">A break is fine, Sera… but we do have a mission.</p>
      <a className="text-link" href="./" data-local-link="" data-i18n="nav.home">
        Official site
      </a>
    </section>
  )
}
function PageContent() {
  return (
    <main className="arcade-page">
      <PageIntroSection />
      <BreakoutSection />
      <PinballSection />
      <SlotSection />
      <BingoSection />
      <PageEndSection />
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
export default function PocketPatrolMinigamesPage() {
  return (
    <>
      <SiteHeader />
      <PageContent />
      <SiteFooter />
      <CookieBannerSection />
    </>
  )
}

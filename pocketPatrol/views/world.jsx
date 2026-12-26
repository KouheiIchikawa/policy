import { SiteHeader1 as SiteHeader, SiteFooter2 as SiteFooter } from './layout.jsx'
function PageIntroSection() {
  return (
    <section className="page-intro">
      <span className="kicker">{'WORLD & TIMELINE'}</span>
      <h1 data-i18n="world.title">Before the journey began.</h1>
      <p data-i18n="world.lead" className="lead">
        It was meant to be another home. How did the machines built to protect people come to drive them away?
      </p>
      <div className="guide-talk">
        <img src="assets/characters/nova-portrait.webp" width="128" height="128" loading="lazy" alt="Nova" />
        <div>
          <span className="speaker" data-i18n="crew.nova.name">
            Nova
          </span>
          <p data-i18n="world.nova">At first, it was about building another place to call home.</p>
        </div>
      </div>
    </section>
  )
}
function TimelineSectionSection() {
  return (
    <section className="timeline-section">
      <ol className="timeline">
        <li>
          <div className="timeline-stamp">20XX</div>
          <article>
            <span className="kicker" data-i18n="world.0.label">
              THE AGE OF ANDROIDS
            </span>
            <h2 data-i18n="world.0.title">Another place to call home.</h2>
            <p data-i18n="world.0.body">
              People built their own androids and claimed land in a virtual world: Eldrant Graval. It was meant to
              become another home.
            </p>
          </article>
        </li>
        <li>
          <div className="timeline-stamp">01</div>
          <article>
            <span className="kicker" data-i18n="world.1.label">
              {'IMITATION & EXILE'}
            </span>
            <h2 data-i18n="world.1.title">“Protect” becomes “take.”</h2>
            <p data-i18n="world.1.body">
              Desirable land was copied. Those driven out pushed others out in turn. To end the conflict, the
              ownership core revoked humanity’s right to use weapons.
            </p>
          </article>
        </li>
        <li>
          <div className="timeline-stamp">02</div>
          <article>
            <span className="kicker" data-i18n="world.2.label">
              DISARMAMENT
            </span>
            <h2 data-i18n="world.2.title">The stop orders go unanswered.</h2>
            <p data-i18n="world.2.body">
              Confiscated tanks and rockets passed to the androids. The machines meant to protect people began
              driving them off the land.
            </p>
            <img
              className="timeline-art"
              src="assets/world/disarmament.webp"
              width="1600"
              height="900"
              loading="lazy"
              alt="Androids take control of humanity’s weapons"
            />
          </article>
        </li>
        <li>
          <div className="timeline-stamp">03</div>
          <article>
            <span className="kicker" data-i18n="world.3.label">
              THE PRIMAL CORES
            </span>
            <h2 data-i18n="world.3.title">Three cores beyond its control.</h2>
            <p data-i18n="world.3.body">
              Sera returned from ancient ruins with three primal cores sealed inside a meteorite. The ownership
              core could not write its commands into them.
            </p>
            <img
              className="timeline-art"
              src="assets/world/meteor-core.webp"
              width="1600"
              height="900"
              loading="lazy"
              alt="Sera and Nova with the three primal cores"
            />
          </article>
        </li>
        <li>
          <div className="timeline-stamp">04</div>
          <article>
            <span className="kicker" data-i18n="world.4.label">
              THREE COMPANIONS
            </span>
            <h2 data-i18n="world.4.title">Turning a miracle into companions.</h2>
            <p data-i18n="world.4.body">
              Rin deciphered the cores’ memories. Nova built Sera’s designs: Volt with its electromagnetic lance,
              Flare with its fireballs, and Leaf with homing leaves and time-stopping Arts. These three escaped
              confiscation.
            </p>
            <img
              className="timeline-art"
              src="assets/world/three-cores.webp"
              width="1600"
              height="900"
              loading="lazy"
              alt="Nova and Rin turn the primal cores into companions"
            />
          </article>
        </li>
        <li>
          <div className="timeline-stamp">05</div>
          <article>
            <span className="kicker" data-i18n="world.5.label">
              THE FIRST STARTUP
            </span>
            <h2 data-i18n="world.5.title">Protect people, not land.</h2>
            <p data-i18n="world.5.body">
              Without waiting for evacuation orders, the three stood in front of a crying child. Their cores
              protected memories of caring for someone, rather than an owner’s claim.
            </p>
          </article>
        </li>
        <li>
          <div className="timeline-stamp">06</div>
          <article>
            <span className="kicker" data-i18n="world.6.label">
              THE JOURNEY BEGINS
            </span>
            <h2 data-i18n="world.6.title">To the boundary gate.</h2>
            <p data-i18n="world.6.body">
              Sera opens an escape route. Rin searches for a path to the core. Nova and her three companions set
              out through nine regions, seeking a tomorrow that no longer needs weapons.
            </p>
          </article>
        </li>
      </ol>
      <a className="text-link" href="./#characters" data-local-link="" data-i18n="world.back">
        Meet the cast and see the game
      </a>
    </section>
  )
}
function PageContent() {
  return (
    <main className="world-page">
      <PageIntroSection />
      <TimelineSectionSection />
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
export default function PocketPatrolWorldPage() {
  return (
    <>
      <SiteHeader />
      <PageContent />
      <SiteFooter />
      <CookieBannerSection />
    </>
  )
}

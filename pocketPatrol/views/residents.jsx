import { SiteHeader1 as SiteHeader, SiteFooter2 as SiteFooter } from './layout.jsx'
function PageIntroSection() {
  return (
    <section className="page-intro">
      <span className="kicker">ENEMY STORIES</span>
      <h1 data-i18n="residents.title">Off the battlefield.</h1>
      <p className="lead" data-i18n="residents.lead">
        Some hold the border. Others cut off escape. What are their lives like beyond the battlefield?
      </p>
    </section>
  )
}
function CatalogSection() {
  return (
    <section className="resident-catalog" id="catalog">
      <div className="resident-controls">
        <button
          type="button"
          data-resident-step="-1"
          data-i18n="residents.previous"
          data-i18n-attr="aria-label"
          aria-label="Previous character"
        >
          <span aria-hidden="true">‹</span>
        </button>
        <div>
          <label htmlFor="resident-select" data-i18n="residents.choose">
            Choose a character
          </label>
          <select id="resident-select" />
        </div>
        <button
          type="button"
          data-resident-step="1"
          data-i18n="residents.next"
          data-i18n-attr="aria-label"
          aria-label="Next character"
        >
          <span aria-hidden="true">›</span>
        </button>
      </div>
      <p className="resident-position" id="resident-position" aria-live="polite" />
      <article className="resident-card">
        <figure className="resident-art">
          <img id="resident-image" src="assets/enemies/drone.webp" width="1024" height="1536" alt="Tsugi" />
        </figure>
        <div className="resident-copy">
          <p className="kicker" id="resident-species" />
          <h2 id="resident-name">Tsugi</h2>
          <p className="resident-designation" id="resident-designation" />
          <p className="resident-belief" id="resident-belief" />
          <dl className="resident-fields">
            <div>
              <dt data-i18n="residents.role">Role</dt>
              <dd id="resident-role" />
            </div>
            <div>
              <dt data-i18n="residents.personality">Personality</dt>
              <dd id="resident-personality" />
            </div>
            <div>
              <dt data-i18n="residents.specs">Profile</dt>
              <dd id="resident-specs" />
              <dd className="small-note" id="resident-dimensions" />
            </div>
          </dl>
          <div className="resident-pay">
            <span className="kicker" data-i18n="residents.pay">
              This month’s pay
            </span>
            <dl className="salary-values" id="salary-values" />
            <p className="small-note" id="salary-status" />
            <p className="small-note" id="salary-note" />
            <h3 data-i18n="residents.use">What the money is for.</h3>
            <p id="resident-pay-use" />
          </div>
        </div>
      </article>
    </section>
  )
}
function EconomySectionSection() {
  return (
    <section className="economy-section">
      <details className="economy-details">
        <summary data-i18n="residents.economy">How work and pay fit together</summary>
        <h2 id="economy-title" />
        <p id="economy-intro" />
        <ul id="economy-rules" />
      </details>
    </section>
  )
}
function ContentSection() {
  return (
    <section>
      <article>
        <h2>Tsugi</h2>
        <p>Holds the border line; some formations assign shield duty.</p>
        <p>
          Meticulous and awkward with words. Straightens border signs and lost children's shoes with equal care.
        </p>
        <p>Borders protect a place to return to. Who protects the homes outside the line?</p>
        <p>
          Base pay: 1200 C. Travel outside the assigned area triggers an account freeze. The 180C disposable
          figure is an example before freezing.
        </p>
        <p>Saving 600C for a night at an inn beyond the border.</p>
      </article>
      <article>
        <h2>Rain</h2>
        <p>Uses twin shots to separate the vanguard from evacuation vehicles.</p>
        <p>
          Punctual and protective of subordinates. Knows routes, but struggles with people who have nowhere to go.
        </p>
        <p>Exceptions can block a road. Without exceptions, ambulances stop too.</p>
        <p>{'Base pay: 2100 C. '}</p>
        <p>Buys access to a closed coastal road to ride without an assignment.</p>
      </article>
      <article>
        <h2>Hibiki</h2>
        <p>Keeps opponents at a distance with spinning blades in three directions.</p>
        <p>Cheerful and caring. Accepts losing, but hates being paid to beat weaker opponents.</p>
        <p>Strength is measured by how many people stand back up, not how many fall.</p>
        <p>{'Base pay: 2800 C. '}</p>
        <p>Wants to rent the floor of the closed dojo again.</p>
      </article>
      <article>
        <h2>Sevran</h2>
        <p>Enforces evictions, cutting off retreat with a returning scythe.</p>
        <p>Polite, with an excellent memory. Reads the cruelest notices in the gentlest voice.</p>
        <p>
          Enforces unfair contracts to preserve order; taking responsibility for stopping them feels more
          frightening.
        </p>
        <p>{'Base pay: 3400 C. '}</p>
        <p>Collects address books from vanished towns.</p>
      </article>
      <article>
        <h2>Pursuer Hound</h2>
        <p>
          A heavy unit that pursues humans across the border, smashing escape routes into rubble with its crushing
          fists.
        </p>
        <p>Dutiful and relentless. Always gives a warning, but hears no excuses once the deadline passes.</p>
        <p>One exception invites the next conflict.</p>
        <p>
          Base pay: 4200 C. Charging and fist repairs are paid by the unit. He can save money, but cannot choose
          when to go off standby.
        </p>
        <p>A chair of his own, strong enough for his 480kg body.</p>
      </article>
      <article>
        <h2>Collector Veil</h2>
        <p>Collects land fees in human lives, sealing escape routes with spirals of violet electricity.</p>
        <p>
          A skilled negotiator who reads people’s weaknesses. Understands their circumstances, then puts a price
          on them.
        </p>
        <p>Only those who pay the upkeep deserve to keep their land.</p>
        <p>
          Base pay: 6800 C. Collected funds go to the core, not her own account. As an administrator, she can
          request the release of frozen accounts.
        </p>
        <p>
          To buy a private garden everyone wants to enter, then decide who gets invited and how much they must
          pay.
        </p>
      </article>
    </section>
  )
}
function PageContent() {
  return (
    <main className="residents-page">
      <PageIntroSection />
      <CatalogSection />
      <EconomySectionSection />
      <noscript>
        <style>{'.resident-catalog,.economy-section{display:none}'}</style>
        <ContentSection />
      </noscript>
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
export default function PocketPatrolResidentsPage() {
  return (
    <>
      <SiteHeader />
      <PageContent />
      <SiteFooter />
      <CookieBannerSection />
    </>
  )
}

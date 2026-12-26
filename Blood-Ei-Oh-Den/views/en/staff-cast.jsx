import { SiteFooter3 as SiteFooter } from '../layout.jsx'
function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap">
        <a className="brand" href="index.html">
          {'影桜伝 '}
          <small>BLOOD BLOSSOM</small>
        </a>
        <nav className="site-nav" id="site-navigation" aria-label="Main navigation">
          <a href="index.html#story">Story</a>
          <a href="index.html#movie">Movie</a>
          <a href="index.html#characters">Characters</a>
          <a href="index.html#goods">Goods</a>
          <a href="development.html">Dev Stories</a>
        </nav>
        <div className="header-actions">
          <a className="language" href="../staff-cast.html" lang="ja" hrefLang="ja">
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
function PageContent() {
  return (
    <main id="main" className="wrap document">
      <h1>{'Staff & Cast'}</h1>
      <article className="feature-content">
        <div className="cast-feature">
          <div>
            <h2>On set at the training yard.</h2>
            <p>
              The crew gathers at the training yard before dawn. Crow is first into the air. Whether he waits for
              the director’s cue depends on his mood.
            </p>
          </div>
          <img
            src="../assets/cast-karakuri.webp"
            alt="Karakuri Warrior"
            width="768"
            height="768"
            loading="lazy"
          />
        </div>
        <div className="credits">
          <div className="credit-group">
            <h3>Staff</h3>
            <dl>
              <dt>Director and lead actor</dt>
              <dd>
                <strong>Karakuri Warrior</strong>
                <p>Calls for another take until every sword strike lands on cue.</p>
              </dd>
              <dt>Stunt coordinator and ninja</dt>
              <dd>
                <strong>Karakuri Ninja</strong>
                <p>Usually on the roof before the cue.</p>
              </dd>
              <dt>Aerial camera</dt>
              <dd>
                <strong>Crow</strong>
                <p>Films above the blossoms and comes down when it feels like it.</p>
              </dd>
            </dl>
          </div>
          <div className="credit-group">
            <h3>Cast</h3>
            <dl>
              <dt>The sparring partner</dt>
              <dd>
                <strong>Scarecrow</strong>
                <p>Always ready to take a hit. Leaves the dialogue to the wind.</p>
              </dd>
            </dl>
          </div>
        </div>
      </article>
      <div className="folio-end">
        <a className="folio-close" href="index.html#extras">
          <svg
            className="folio-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
          >
            <path d="m8 8 8 8m0-8-8 8" />
          </svg>
          <span>Close</span>
        </a>
      </div>
    </main>
  )
}
export default function BloodEiOhDenEnStaffCastPage() {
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

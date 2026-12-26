import { SiteFooter4 as SiteFooter } from '../layout.jsx'
function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap">
        <a className="brand" href="index.html">
          {'影桜伝 '}
          <small>BLOOD BLOSSOM</small>
        </a>
        <nav className="site-nav" id="site-navigation" aria-label="Main navigation">
          <a href="index.html">About</a>
          <a href="privacy-policy.html" aria-current="page">
            Privacy
          </a>
          <a href="support.html">Support</a>
        </nav>
        <div className="header-actions">
          <a className="language" href="../privacy-policy.html" lang="ja" hrefLang="ja">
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
function ContentSection() {
  return (
    <section>
      <h2>Scope and operator</h2>
      <p>
        {
          'This policy covers BLOOD BLOSSOM for Android and iOS and this official website, provided by Kohei Elimi Lab. Contact '
        }
        <a href="https://x.com/sio_sio_bull">X (@sio_sio_bull)</a>.
      </p>
    </section>
  )
}
function ContentSection2() {
  return (
    <section>
      <h2>Game data stored on your device</h2>
      <p>
        Story and side-mission progress, experience, in-game currency, tools, materials, ingredients, mission
        records, locally created Meika stages and results, language and control preferences are saved on your
        device. Automatic transmission of these saves to the developer is not enabled in the current version.
      </p>
      <p>
        Meika currently supports local stage creation and play. Online publishing, downloading other users’
        stages, cloud synchronization and account registration are not currently offered.
      </p>
    </section>
  )
}
function ContentSection3() {
  return (
    <section>
      <h2>App distribution and connectivity</h2>
      <p>
        The current bundled-movie build (0.9.103 / 150) includes its movies in the app. After installation, the
        game does not need to download additional movies or connect to GitHub or an external content server to
        play them. Game progress and movies stored in the app remain available offline.
      </p>
      <p>
        App purchases, downloads and updates, operating-system backups and diagnostics handled by Google and Apple
        are subject to their policies. GitHub Pages hosting for this official website is described below.
      </p>
    </section>
  )
}
function ContentSection4() {
  return (
    <section>
      <h2>Advertising, analytics and permissions</h2>
      <p>
        The current game includes no advertising SDK, advertising-ID tracking, developer-operated usage analytics
        SDK or automatic crash-reporting SDK. Diagnostics and purchase information handled by Apple or Google
        under OS or store settings are subject to their policies.
      </p>
      <p>
        The game does not collect GPS location, contacts, camera or microphone information. Transactions using
        in-game money or materials are not additional real-money purchases.
      </p>
    </section>
  )
}
function ContentSection5() {
  return (
    <section>
      <h2>Website access</h2>
      <p>
        {
          'This website uses Google Analytics 4 to understand page visits and how visitors arrive. Google may process information such as the referring page, browser and device and may use cookies to measure visits. See '
        }
        <a href="https://policies.google.com/technologies/partner-sites?hl=en">
          how Google uses data from sites that use its services
        </a>
        . GitHub may process connection information to provide and protect the site. The embedded YouTube player
        and external sites are subject to their respective privacy policies.
      </p>
    </section>
  )
}
function ContentSection6() {
  return (
    <section>
      <h2>Support information and retention</h2>
      <p>
        If you contact us on X, we use your account name, message and any images you choose to provide to respond
        and investigate the issue. Game data is not attached automatically. Do not send unnecessary personal
        information or a complete save.
      </p>
      <p>
        We retain information only as needed for support and applicable obligations. Contact the X account above
        to request access, correction or deletion.
      </p>
    </section>
  )
}
function ContentSection7() {
  return (
    <section>
      <h2>Deleting local data</h2>
      <p>
        Use the game’s Settings and confirm data initialization to reset the selected game progress and records.
        To remove all app data, including preferences, use Android app storage controls or Delete App on iOS.
        Offload App on iOS may retain data.
      </p>
      <p>
        The developer cannot remotely restore deleted progress. Backup and restoration also depend on your device
        and OS settings.
      </p>
    </section>
  )
}
function ContentSection8() {
  return (
    <section>
      <h2>Updates and related policies</h2>
      <p>We update this page and store declarations when functionality or data handling changes.</p>
      <ul>
        <li>
          <a href="https://policies.google.com/privacy">Google Privacy Policy</a>
        </li>
        <li>
          <a href="https://www.apple.com/legal/privacy/">Apple Privacy Policy</a>
        </li>
        <li>
          <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">
            GitHub Privacy Statement
          </a>
        </li>
      </ul>
    </section>
  )
}
function PageContent() {
  return (
    <main id="main">
      <article className="wrap document">
        <p className="eyebrow">KOHEI ELIMI LAB / BLOOD BLOSSOM</p>
        <h1>Privacy Policy</h1>
        <p className="date">Last updated: November 28, 2026</p>
        <ContentSection />
        <ContentSection2 />
        <ContentSection3 />
        <ContentSection4 />
        <ContentSection5 />
        <ContentSection6 />
        <ContentSection7 />
        <ContentSection8 />
      </article>
    </main>
  )
}
export default function BloodEiOhDenEnPrivacyPolicyPage() {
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

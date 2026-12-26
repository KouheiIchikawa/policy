export function SiteHeader1() {
  return (
    <header>
      <a className="brand" data-local-link="" href="./">
        <img src="assets/icon.png" alt="" width="40" height="40" />
        <span>Kouhei Elimi Lab</span>
      </a>
      <nav aria-label="Main navigation">
        <a data-i18n="nav.home" href="./" data-local-link="">
          Official site
        </a>
        <a data-i18n="nav.interview" href="interview.html" data-local-link="">
          Developer interview
        </a>
        <a data-i18n="nav.world" href="world.html" data-local-link="">
          Timeline
        </a>
        <a data-i18n="nav.residents" href="residents.html" data-local-link="">
          Enemy stories
        </a>
        <a data-i18n="nav.arcade" href="minigames.html" data-local-link="">
          Break Room
        </a>
        <div className="languages" role="group" aria-label="Language">
          <a href="#ja" data-locale="ja" lang="ja">
            日本語
          </a>
          <a href="#en" data-locale="en" lang="en">
            English
          </a>
        </div>
      </nav>
    </header>
  )
}
export function SiteFooter2() {
  return (
    <footer>
      <div className="footer-brand">© 2026 Kouhei Elimi Lab</div>
      <div className="footer-links">
        <button
          type="button"
          className="cookie-settings"
          data-cookie-settings=""
          aria-controls="cookie-banner"
          data-i18n="nav.cookies"
        >
          Cookie settings
        </button>
        <a data-i18n="nav.privacyFull" href="privacy-policy.html" data-local-link="">
          Privacy policy
        </a>
        <a href="https://x.com/sio_sio_bull" target="_blank" rel="noopener noreferrer">
          X
        </a>
      </div>
    </footer>
  )
}

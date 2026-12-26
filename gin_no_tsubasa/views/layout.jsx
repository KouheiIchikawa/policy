export function SiteHeader1() {
  return (
    <header>
      <img src="assets/app-icon.png" alt="" />
      <a href="./" data-local="./" data-i18n="app">
        銀色の翼
      </a>
      <nav>
        <a href="./" data-local="./" data-i18n="home">
          ゲーム紹介
        </a>
        <a href="privacy-policy.html" data-local="privacy-policy.html" data-i18n="privacy">
          プライバシーポリシー
        </a>
        <a href="https://x.com/sio_sio_bull" rel="noopener" data-i18n="support">
          サポート
        </a>
        <button className="lang" data-language="ja" aria-pressed="true">
          日本語
        </button>
        <button className="lang" data-language="en" aria-pressed="false">
          English
        </button>
      </nav>
    </header>
  )
}
export function SiteFooter2() {
  return (
    <footer>
      <p data-i18n="copyright">© 2025–2026 Kouhei Elimi Lab</p>
      <a href="privacy-policy.html" data-local="privacy-policy.html" data-i18n="privacy">
        プライバシーポリシー
      </a>
      <a href="delete-data.html" data-local="delete-data.html" data-i18n="delete">
        データ削除
      </a>
    </footer>
  )
}

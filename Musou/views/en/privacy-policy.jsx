function ContentSection() {
  return (
    <section>
      <h2>App data</h2>
      <p>
        Musou does not require an account or display in-app ads. Your game progress and settings are stored on
        your device. The app does not send user data to the developer’s servers or share it with third parties for
        advertising or analytics. To delete your local game data, clear the app’s storage in Android Settings.
      </p>
    </section>
  )
}
function ContentSection2() {
  return (
    <section>
      <h2>Google Play, your device and this page</h2>
      <p>
        The respective providers’ policies apply to Google Play purchases, delivery and updates and to processing
        controlled by Android settings. This page contains no ads or analytics tags. The hosting provider may
        process network information needed to serve the page.
      </p>
    </section>
  )
}
function ContentSection3() {
  return (
    <section>
      <h2>Contact</h2>
      <p>
        {'Contact '}
        <a href="https://x.com/sio_sio_bull">Kohei Elimi Lab on X</a>. We use your message to respond to your
        inquiry. You do not need to send personal information or saved game data. You can also contact us there to
        review or request deletion of your messages.
      </p>
    </section>
  )
}
function PageContent() {
  return (
    <main>
      <a className="locale" hrefLang="ja" lang="ja" href="../privacy-policy.html">
        日本語
      </a>
      <a href="./index.html">← Musou official site</a>
      <header>
        <p>
          <a href="https://x.com/sio_sio_bull">
            <img
              src="../../common/kohei-elimi-lab.png"
              width="56"
              height="56"
              style={{ verticalAlign: 'middle', borderRadius: '50%' }}
              alt=""
            />
            {' Kohei Elimi Lab ↗'}
          </a>
        </p>
        <h1>
          Musou
          <br />
          Privacy Policy
        </h1>
        <p>
          Android (com.kouheiichikawa.musou)
          <br />
          Last updated 16 December 2026
        </p>
      </header>
      <ContentSection />
      <ContentSection2 />
      <ContentSection3 />
    </main>
  )
}
export default function MusouEnPrivacyPolicyPage() {
  return (
    <>
      <PageContent />
    </>
  )
}

function SiteHeader() {
  return (
    <header className="site-header">
      <a className="wordmark" href="index.html">
        <img src="../assets/icon.png" width="38" height="38" alt="" />
        <span>
          LEAD
          <br />
          PROTECTORS
        </span>
      </a>
      <nav aria-label="Main">
        <a href="privacy-policy.html">Privacy</a>
        <a href="terms.html" aria-current="page">
          Terms
        </a>
        <a href="support.html">Support</a>
      </nav>
      <a className="language" href="../terms.html" lang="ja" hrefLang="ja">
        日本語
      </a>
    </header>
  )
}
function ContentSection() {
  return (
    <section>
      <h2>Use of the game</h2>
      <p>
        This is fictional entertainment. It does not guarantee real motorcycle behaviour, real road conditions or
        legal licence/test standards. Do not operate it while driving or riding.
      </p>
    </section>
  )
}
function ContentSection2() {
  return (
    <section>
      <h2>Purchases</h2>
      <p>
        Check your store’s purchase screen for the price and supported devices. There are no ads, subscriptions or
        real-money in-app purchases. In-game currency and items cannot be redeemed for money.
      </p>
    </section>
  )
}
function ContentSection3() {
  return (
    <section>
      <h2>Store terms and refunds</h2>
      <p>
        Downloads, payments, re-downloads and refunds follow the terms and procedures of the App Store or Google
        Play where you purchased the app. Nothing here limits mandatory statutory rights.
      </p>
    </section>
  )
}
function ContentSection4() {
  return (
    <section>
      <h2>Saves and updates</h2>
      <p>
        Saves stay on your device. Loss, device failure or deletion may remove progress. Cross-device transfers
        are not currently available. We aim to preserve compatibility but cannot guarantee every device or future
        OS version.
      </p>
    </section>
  )
}
function ContentSection5() {
  return (
    <section>
      <h2>Rights and prohibited use</h2>
      <p>
        Original game content belongs to Kohei Elimi Lab or its respective rightsholders. Third-party material is
        governed by its own licences. Do not redistribute without permission or infringe others’ rights. Uses
        permitted by applicable law remain permitted.
      </p>
    </section>
  )
}
function ContentSection6() {
  return (
    <section>
      <h2>Liability and contact</h2>
      <p>
        The app is provided subject to applicable law. This does not exclude liability for intentional misconduct
        or gross negligence or restrict mandatory consumer protections. Contact support about problems. Changes
        will be posted here.
      </p>
    </section>
  )
}
function PageContent() {
  return (
    <main id="main">
      <div className="document wrap">
        <p className="eyebrow">KOHEI ELIMI LAB / TERMS</p>
        <h1>Terms</h1>
        <p className="date">Last updated: November 15, 2026</p>
        <ContentSection />
        <ContentSection2 />
        <ContentSection3 />
        <ContentSection4 />
        <ContentSection5 />
        <ContentSection6 />
      </div>
    </main>
  )
}
function SiteFooter() {
  return (
    <footer className="site-footer wrap">
      <div>
        <a href="privacy-policy.html">Privacy</a>
        <a href="terms.html" aria-current="page">
          Terms
        </a>
        <a href="support.html">Support</a>
        <a href="credits.html">Credits</a>
      </div>
      <p>
        <a href="https://x.com/sio_sio_bull">X @sio_sio_bull</a>
      </p>
      <small>© 2026 Kohei Elimi Lab</small>
    </footer>
  )
}
export default function LeadProtectorsEnTermsPage() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <PageContent />
      <SiteFooter />
      <a className="back-to-top" href="#page-top">
        <span aria-hidden="true">↑</span>
        {' Back to top'}
      </a>
    </>
  )
}

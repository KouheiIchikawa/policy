function PageContent() {
  return (
    <main>
      <p className="publisher">Kouhei Elimi Lab</p>
      <img className="icon" src="../assets/favicon/favicon-192x192.png" width="92" height="92" alt="" />
      <h1>Shinso Gakuen</h1>
      <p className="lead">
        Follow Akira through a school-life visual novel with puzzles about friendship and hidden potential.
      </p>
      <p>
        An unusual entrance exam changes Akira's path. Solve puzzles as he meets classmates whose choices reshape
        what he believes he can do. The U.S. App Store lists the game as Shinso_Gakuen.
      </p>
      <div className="stores" aria-label="Download">
        <a href="https://apps.apple.com/us/app/shinso-gakuen/id6778015795">
          <img src="../../common/appstore_badge.svg" height="44" alt="Download Shinso Gakuen on the App Store" />
        </a>
      </div>
      <p>
        <a href="../app.html" hrefLang="ja">
          Japanese official site
        </a>
      </p>
    </main>
  )
}
export default function ShinsoGakuenEnIndexPage() {
  return (
    <>
      <PageContent />
    </>
  )
}

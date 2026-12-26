function PageContent() {
  return (
    <main>
      <p className="publisher">Kouhei Elimi Lab</p>
      <img className="icon" src="../images/ic_launcher_foreground.png" width="92" height="92" alt="" />
      <h1>Turf of Angel</h1>
      <p className="lead">
        Raise racehorses, plan race entries, and build a ranch in a horse racing management game.
      </p>
      <p>
        Train each horse, manage its condition, and choose equipment before race day. Visit the shop and expand
        your facilities as you build a record of wins and prize money. The U.S. App Store lists the game as
        turfOfAngel.
      </p>
      <div className="stores" aria-label="Download">
        <a href="https://apps.apple.com/us/app/turfofangel/id6754843679">
          <img src="../../common/appstore_badge.svg" height="44" alt="Download Turf of Angel on the App Store" />
        </a>
      </div>
      <p>
        <a href="../" hrefLang="ja">
          Japanese official site
        </a>
      </p>
    </main>
  )
}
export default function TurfOfAngelEnIndexPage() {
  return (
    <>
      <PageContent />
    </>
  )
}

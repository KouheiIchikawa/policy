function PageContent() {
  return (
    <main>
      <p className="publisher">Kouhei Elimi Lab</p>
      <img className="icon" src="../images/favicon.png" width="92" height="92" alt="" />
      <h1>Ei-Oh-DeN</h1>
      <p className="lead">Aim, shoot, and tap to guard in a Japanese historical fantasy shooter RPG.</p>
      <p>
        Fight through falling cherry blossoms, time your guard against incoming attacks, and strengthen your
        character across story-driven battles. The game supports English and Japanese.
      </p>
      <div className="stores" aria-label="Download">
        <a href="https://apps.apple.com/us/app/ei-oh-den/id6760655882">
          <img src="../../common/appstore_badge.svg" height="44" alt="Download Ei-Oh-DeN on the App Store" />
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
export default function EiOhDenEnIndexPage() {
  return (
    <>
      <PageContent />
    </>
  )
}

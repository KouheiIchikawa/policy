function PageContent() {
  return (
    <main>
      <p className="publisher">Kouhei Elimi Lab</p>
      <img className="icon" src="../assets/app-icon.png" width="92" height="92" alt="" />
      <h1>Silver Wings</h1>
      <p className="lead">
        Take the road from city streets to mountain trails in a fantasy RPG built around battles, equipment, jobs,
        and rebirth.
      </p>
      <p>
        Rest at inns and equip your character before exploring the next dungeon. Choose where to spend your
        level-up points and develop your own approach to combat. The game supports English and Japanese.
      </p>
      <div className="stores" aria-label="Download">
        <a href="https://apps.apple.com/us/app/silver-wings/id6753174774">
          <img src="../../common/appstore_badge.svg" height="44" alt="Download Silver Wings on the App Store" />
        </a>
        <a href={'https://play.google.com/store/apps/details?id=com.gin_no_tsubasa_mobile&hl=en_US&gl=US'}>
          <img src="../../common/Google_Play_Badge_EN.png" height="44" alt="Get Silver Wings on Google Play" />
        </a>
      </div>
      <p>
        <a href="../#ja" hrefLang="ja">
          Japanese official site
        </a>
      </p>
    </main>
  )
}
export default function GinNoTsubasaEnIndexPage() {
  return (
    <>
      <PageContent />
    </>
  )
}

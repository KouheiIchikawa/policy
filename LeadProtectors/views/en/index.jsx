import { SiteFooter2 as SiteFooter } from '../layout.jsx'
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
        <a href="terms.html">Terms</a>
        <a href="support.html">Support</a>
      </nav>
      <a className="language" href="../index.html" lang="ja" hrefLang="ja">
        日本語
      </a>
    </header>
  )
}
function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">A MOTORCYCLE LIFE, IN YOUR HANDS</p>
        <img className="game-logo" src="../assets/logo.webp" alt="Lead Protectors" />
        <h1>A little freedom, every Sunday.</h1>
        <p className="lede">Sunday. Turn the key. There is a road you have not taken yet.</p>
        <div className="store-links" role="group" aria-label="Download links" aria-describedby="store-status">
          <a href="https://apps.apple.com/app/id6835078137">
            <img src="../../common/appstore_badge.svg" width="120" height="40" alt="Download on the App Store" />
          </a>
          <a
            href={'https://play.google.com/store/apps/details?id=jp.koheelimilab.leadprotectors&hl=en'}
            className="google-play-en"
          >
            <img
              src="../../common/Google_Play_Badge_EN.png"
              width="646"
              height="250"
              alt="Get it on Google Play"
            />
          </a>
        </div>
        <p className="release" id="store-status">
          Available on the App Store and Google Play.
        </p>
      </div>
      <div className="hero-visual">
        <div className="cover-frame">
          <div className="cover-slide" data-cover-slide="">
            <img
              className="hero-art"
              src="../assets/ride.webp"
              alt="A man riding a blue motorcycle along the coast"
              width="941"
              height="1672"
              fetchPriority="high"
            />
          </div>
          <div className="cover-slide" data-cover-slide="" hidden>
            <img
              className="hero-art"
              src="../assets/ride.webp"
              alt="A woman riding an orange motorcycle through the countryside"
              width="941"
              height="1672"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
function LifeSection() {
  return (
    <section className="intro wrap" id="life">
      <p className="eyebrow">YOUR FIRST MOTORCYCLE LIFE</p>
      <h2>Sunday. Turn the key.</h2>
      <p>There is a road you have not taken yet.</p>
    </section>
  )
}
function ChaptersSection() {
  return (
    <section className="chapters world-chapters wrap" aria-label="The world of Lead Protectors">
      <article>
        <img src="../guide/art/school.webp" width="764" height="508" alt="" loading="lazy" />
        <div className="chapter-content">
          <div className="chapter-tag">DRIVING SCHOOL</div>
          <h2>Driving School</h2>
          <p>From gear and pre-ride checks to the final shoulder check and a smooth start.</p>
          <a className="text-link" href="school.html">
            Open the riding checklist ↗
          </a>
        </div>
      </article>
      <article>
        <img src="../guide/art/dream-plaza.webp" width="764" height="508" alt="" loading="lazy" />
        <div className="chapter-content">
          <div className="chapter-tag">DREAM PLAZA</div>
          <h2>Dream Plaza</h2>
          <p>See cylinders, clutch slip, stalling and engine braking explained with diagrams.</p>
          <a className="text-link" href="dream-plaza.html">
            Explore engines and clutches ↗
          </a>
        </div>
      </article>
      <article>
        <img src="../guide/art/delivery.webp" width="764" height="508" alt="" loading="lazy" />
        <div className="chapter-content">
          <div className="chapter-tag">DELIVERY DESK</div>
          <h2>Delivery Desk</h2>
          <p>Pick up a parcel and bring it to the person waiting for it. Learn the town a delivery at a time.</p>
        </div>
      </article>
      <article>
        <img src="../guide/art/touring.webp" width="764" height="508" alt="" loading="lazy" />
        <div className="chapter-content">
          <div className="chapter-tag">ON THE ROAD</div>
          <h2>Touring</h2>
          <p>Explore all 100 selected cherry blossom sites across Japan’s 47 prefectures.</p>
          <a className="text-link" href="touring.html">
            Open the cherry blossom atlas ↗
          </a>
        </div>
      </article>
    </section>
  )
}
function BikeFeatureSection() {
  return (
    <section className="bike-feature wrap" id="bike-feature">
      <div>
        <p className="eyebrow">FIND YOUR OWN RHYTHM</p>
        <h2>
          <span>Which bike?</span> <span>Which road?</span>
        </h2>
        <p>A little farther, together.</p>
      </div>
      <div className="bike-scenes">
        <div className="bike-scene">
          <img
            src="../assets/prepare.webp"
            width="900"
            height="1601"
            loading="lazy"
            alt="A rider putting on gloves beside a blue motorcycle"
          />
        </div>
        <div className="bike-scene">
          <img
            src="../assets/prepare.webp"
            width="900"
            height="1601"
            loading="lazy"
            alt="A rider putting on gloves beside an orange motorcycle"
          />
        </div>
      </div>
    </section>
  )
}
function PageContent() {
  return (
    <main id="main">
      <HeroSection />
      <LifeSection />
      <ChaptersSection />
      <BikeFeatureSection />
      <aside className="notice wrap">Vehicles, characters and stories in this game are fictional.</aside>
    </main>
  )
}
export default function LeadProtectorsEnIndexPage() {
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

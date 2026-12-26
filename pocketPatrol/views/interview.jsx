import { SiteHeader1 as SiteHeader, SiteFooter2 as SiteFooter } from './layout.jsx'
function BriefingHeroSection() {
  return (
    <section className="briefing-hero">
      <div className="room-environment" aria-hidden="true" />
      <div className="room-vignette" aria-hidden="true" />
      <div className="room-meta">
        <span>
          <i className="signal-dot" />
          {' INTERVIEW CHANNEL'}
        </span>
        <span>POCKET PATROL / FILE 001</span>
      </div>
      <div className="briefing-grid">
        <div className="briefing-copy">
          <p className="eyebrow-label">BEHIND THE CONTROLS</p>
          <h1>
            <span data-i18n="room.title">開発者に聞く　3D初挑戦の意外な答えとは！？</span>
            <small data-i18n="room.subtitle">POCKET PATROL 制作インタビュー</small>
          </h1>
          <p className="briefing-intro" data-i18n="room.intro">
            3Dを作りたくなった、その瞬間。
            <br />
            そして、手の中に残したかった感覚。
            <br />
            4つの問いから、制作の話を。
          </p>
          <div className="briefing-tags">
            <span>04 QUESTIONS</span>
            <span data-i18n="room.spoiler">ネタバレなし</span>
            <span>JA / EN</span>
          </div>
        </div>
        <div className="projection" aria-label="POCKET PATROL artwork display">
          <div className="projection-top">
            <span>VISUAL REFERENCE</span>
            <span>01 — 03</span>
          </div>
          <img
            src="assets/hero.webp"
            width="1536"
            height="750"
            alt="POCKET PATROLの公式ビジュアル"
            data-i18n="hero.alt"
            data-i18n-attr="alt"
          />
          <div className="projection-grid" aria-hidden="true" />
          <div className="projection-bottom">
            <span>POCKET PATROL</span>
            <span>BEYOND THE BOUNDARY</span>
          </div>
          <span className="corner tl" />
          <span className="corner tr" />
          <span className="corner bl" />
          <span className="corner br" />
        </div>
      </div>
    </section>
  )
}
function PageContent() {
  return (
    <main id="main-content">
      <BriefingHeroSection />
      <div className="record-layout">
        <aside className="record-index">
          <div className="index-label">INTERVIEW INDEX</div>
          <a href="#question-1">
            <b>01</b>
            <span data-i18n="room.chapter1">始まりの話</span>
          </a>
          <a href="#question-2">
            <b>02</b>
            <span data-i18n="room.chapter2">操作の手触り</span>
          </a>
          <a href="#question-3">
            <b>03</b>
            <span data-i18n="room.chapter3">上達するということ</span>
          </a>
          <a href="#question-4">
            <b>04</b>
            <span data-i18n="room.chapter4">これからの話</span>
          </a>
          <div className="index-note">
            <span className="signal-dot" />
            <span data-i18n="room.note">開発者の言葉を記録する。</span>
          </div>
        </aside>
        <article className="transcript">
          <div className="transcript-heading">
            <span>DEVELOPER INTERVIEW</span>
            <span>TRANSCRIPT / 001</span>
          </div>
          <section className="record" id="record-1" aria-labelledby="question-1">
            <div className="record-marker">
              01<span>QUESTION</span>
            </div>
            <div className="question-line">
              <div className="speaker question-speaker">
                <span className="speaker-icon" aria-hidden="true">
                  Q
                </span>
                <span data-i18n="room.interviewer">聞き手</span>
              </div>
              <h2 id="question-1" data-i18n="interview.q1">
                POCKET PATROLを作ろうと思ったきっかけは？
              </h2>
            </div>
            <div className="answer-line">
              <div className="speaker">
                <span className="speaker-icon developer-icon" aria-hidden="true">
                  A
                </span>
                <span data-i18n="room.developer">開発者</span>
                <span className="voice-bars" aria-hidden="true">
                  ▂ ▅ ▃ ▆ ▂
                </span>
              </div>
              <div className="answer-copy">
                <p data-i18n="interview.a1">
                  『シンソウ学園』で一度、一段落していたんです。「もうここまでかな」と思っていたんですけど、AIの進化を見て、「3Dいけるじゃん」と思って。
                </p>
                <p data-i18n="interview.a1b">3Dを使いたくて作りました。そこが始まりですね。</p>
              </div>
            </div>
            <div className="record-end" aria-hidden="true">
              END OF RESPONSE / 01
            </div>
          </section>
          <section className="record" id="record-2" aria-labelledby="question-2">
            <div className="record-marker">
              02<span>QUESTION</span>
            </div>
            <div className="question-line">
              <div className="speaker question-speaker">
                <span className="speaker-icon" aria-hidden="true">
                  Q
                </span>
                <span data-i18n="room.interviewer">聞き手</span>
              </div>
              <h2 id="question-2" data-i18n="interview.q2">
                遊ぶ人には、どんなところを楽しんでほしいですか？
              </h2>
            </div>
            <div className="answer-line">
              <div className="speaker">
                <span className="speaker-icon developer-icon" aria-hidden="true">
                  A
                </span>
                <span data-i18n="room.developer">開発者</span>
                <span className="voice-bars" aria-hidden="true">
                  ▂ ▅ ▃ ▆ ▂
                </span>
              </div>
              <div className="answer-copy">
                <p data-i18n="interview.a2">
                  わざとレバーを用意して、昔のマリオの操作みたいな、少し滑る感じを残しています。ちょっとアナログっぽい操作感ですね。
                </p>
                <p data-i18n="interview.a2b">
                  ラジコンとか、大人なら車とか。そういうものを自分で動かす感覚を、久しぶりに味わってほしいと思っています。
                </p>
              </div>
            </div>
            <div className="record-end" aria-hidden="true">
              END OF RESPONSE / 02
            </div>
          </section>
          <section className="record" id="record-3" aria-labelledby="question-3">
            <div className="record-marker">
              03<span>QUESTION</span>
            </div>
            <div className="question-line">
              <div className="speaker question-speaker">
                <span className="speaker-icon" aria-hidden="true">
                  Q
                </span>
                <span data-i18n="room.interviewer">聞き手</span>
              </div>
              <h2 id="question-3" data-i18n="interview.q3">
                そのアナログっぽさを残したのは、なぜでしょう？
              </h2>
            </div>
            <div className="answer-line">
              <div className="speaker">
                <span className="speaker-icon developer-icon" aria-hidden="true">
                  A
                </span>
                <span data-i18n="room.developer">開発者</span>
                <span className="voice-bars" aria-hidden="true">
                  ▂ ▅ ▃ ▆ ▂
                </span>
              </div>
              <div className="answer-copy">
                <p data-i18n="interview.a3">
                  たとえばキャンプで、バーナーを使わずに火を起こすときとか。何かをしたら、思ったとおりの結果が出るとは限らないじゃないですか。それが現実だと思うんです。
                </p>
                <p data-i18n="interview.a3b">
                  そういうところって忘れがちなんですけど、だからこそ上達もあるんで。そこを楽しんでほしいですね。
                </p>
              </div>
            </div>
            <div className="record-end" aria-hidden="true">
              END OF RESPONSE / 03
            </div>
          </section>
          <section className="record" id="record-4" aria-labelledby="question-4">
            <div className="record-marker">
              04<span>QUESTION</span>
            </div>
            <div className="question-line">
              <div className="speaker question-speaker">
                <span className="speaker-icon" aria-hidden="true">
                  Q
                </span>
                <span data-i18n="room.interviewer">聞き手</span>
              </div>
              <h2 id="question-4" data-i18n="interview.q4">
                今後は2Dと3D、どちらになりますか？
              </h2>
            </div>
            <div className="answer-line">
              <div className="speaker">
                <span className="speaker-icon developer-icon" aria-hidden="true">
                  A
                </span>
                <span data-i18n="room.developer">開発者</span>
                <span className="voice-bars" aria-hidden="true">
                  ▂ ▅ ▃ ▆ ▂
                </span>
              </div>
              <div className="answer-copy">
                <p data-i18n="interview.a4">上の歯が抜けたら3D、下の歯が抜けたら2Dかな。</p>
              </div>
            </div>
            <p className="interviewer-aside" data-i18n="interview.aside4">
              はぐらかされたようだ。
            </p>
            <div className="record-end" aria-hidden="true">
              END OF RESPONSE / 04
            </div>
          </section>
          <div className="transcript-end">
            <span className="signal-dot" />
            {' END OF INTERVIEW '}
            <a href="#main-content" data-i18n="room.top">
              ページ上部へ ↑
            </a>
          </div>
        </article>
      </div>
    </main>
  )
}
function CookieBannerSection() {
  return (
    <section
      id="cookie-banner"
      className="cookie-banner"
      role="region"
      aria-labelledby="cookie-title"
      aria-describedby="cookie-description"
      hidden
    >
      <div className="cookie-copy">
        <h2 id="cookie-title" data-i18n="cookie.title">
          Website analytics cookies
        </h2>
        <p id="cookie-description" data-i18n="cookie.body">
          With your permission, this website uses Google Analytics to send page visits, interactions, and
          device/browser information to Google to help improve the site. You can use the site without allowing
          analytics and change your choice in Cookie settings at any time.
        </p>
        <a href="privacy-policy.html#website-analytics" data-local-link="" data-i18n="nav.privacyFull">
          Privacy policy
        </a>
      </div>
      <div className="cookie-actions">
        <button type="button" data-cookie-choice="denied" data-i18n="cookie.deny">
          Do not allow
        </button>
        <button type="button" data-cookie-choice="granted" data-i18n="cookie.allow">
          Allow analytics
        </button>
        <button type="button" id="cookie-close" data-i18n="cookie.close" hidden>
          Close
        </button>
      </div>
    </section>
  )
}
export default function PocketPatrolInterviewPage() {
  return (
    <>
      <SiteHeader />
      <PageContent />
      <SiteFooter />
      <CookieBannerSection />
    </>
  )
}

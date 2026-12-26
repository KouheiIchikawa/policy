import { SiteFooter3 as SiteFooter } from '../layout.jsx'
function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap">
        <a className="brand" href="index.html">
          {'影桜伝 '}
          <small>BLOOD BLOSSOM</small>
        </a>
        <nav className="site-nav" id="site-navigation" aria-label="Main navigation">
          <a href="index.html#story">Story</a>
          <a href="index.html#movie">Movie</a>
          <a href="index.html#characters">Characters</a>
          <a href="index.html#goods">Goods</a>
          <a href="development.html" aria-current="page">
            Dev Stories
          </a>
        </nav>
        <div className="header-actions">
          <a className="language" href="../development.html" lang="ja" hrefLang="ja">
            日本語
          </a>
          <a className="x-link" href="https://x.com/sio_sio_bull" aria-label="Official X">
            𝕏
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-label="Menu"
            aria-controls="site-navigation"
            aria-expanded="false"
            hidden
          >
            <span className="menu-bars" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  )
}
function DevCrewSection() {
  return (
    <section className="dev-crew">
      <h2>The Sakura Town crew</h2>
      <ul role="list">
        <li className="crew-sumi">
          <small>{'Direction & assembly'}</small>
          <strong>Sumi</strong>
          <p>Sets the order of the lines and movements, then brings them together in a scene.</p>
        </li>
        <li className="crew-dohachi">
          <small>{'Art & sound'}</small>
          <strong>Dohachi</strong>
          <p>Draws the swing of a sword, fits the sound of a footstep, and gives each one its cue.</p>
        </li>
        <li className="crew-minori">
          <small>{'Feel & play'}</small>
          <strong>Minori</strong>
          <p>Switches between a phone and a tablet to see how the same move feels under the thumb.</p>
        </li>
        <li className="crew-haruto">
          <small>{'Drafts & records'}</small>
          <strong>Haruto</strong>
          <p>Keeps the notebook of decisions and files each draft and drawing where it can be found again.</p>
        </li>
      </ul>
    </section>
  )
}
function PageContent() {
  return (
    <main id="main">
      <div className="dev-hero">
        <div className="wrap dev-hero-grid">
          <div>
            <p className="kicker">BLOOD BLOSSOM</p>
            <h1>STAFF ONLY</h1>
            <p className="dev-tagline">Another Tale from Blood Blossom</p>
            <p>
              Four staff take turns at Sakura Town Game Studio. One puts scenes together, one makes pictures and
              sounds, one plays on screens large and small, and one keeps the drafts and records.
            </p>
            <a className="paper-button" href="#episode-01">
              Read episode 1 →
            </a>
          </div>
          <img
            className="dev-cover"
            src="../assets/dev-notes/staff.webp"
            width="1216"
            height="832"
            alt="From left: Sumi, Dohachi, Minori and Haruto, the four members of the game studio"
            fetchPriority="high"
          />
        </div>
      </div>
      <div className="wrap dev-content">
        <p className="dev-caption">
          Two workbenches and a notebook passed from hand to hand. Every episode starts at someone’s desk.
        </p>
        <DevCrewSection />
        <div id="episode-index" className="dev-index">
          <h2>Choose an episode</h2>
          <nav className="dev-numbers" aria-label="Choose an episode">
            <a
              href="#episode-01"
              aria-label="Episode 01 The Hardest Button to Remove"
              title="The Hardest Button to Remove"
            >
              01
            </a>
            <a
              href="#episode-02"
              aria-label="Episode 02 A Slash Starts Differently from a Thrust"
              title="A Slash Starts Differently from a Thrust"
            >
              02
            </a>
            <a
              href="#episode-03"
              aria-label="Episode 03 How Soon Can You Swing Again?"
              title="How Soon Can You Swing Again?"
            >
              03
            </a>
            <a
              href="#episode-04"
              aria-label="Episode 04 Let a Scarecrow Be a Scarecrow"
              title="Let a Scarecrow Be a Scarecrow"
            >
              04
            </a>
            <a
              href="#episode-05"
              aria-label="Episode 05 Give Enemies Habits Before Blinks"
              title="Give Enemies Habits Before Blinks"
            >
              05
            </a>
            <a
              href="#episode-06"
              aria-label="Episode 06 A Longer Sword Doesn't Make You Taller"
              title="A Longer Sword Doesn't Make You Taller"
            >
              06
            </a>
            <a href="#episode-07" aria-label="Episode 07 Who Is That Line For?" title="Who Is That Line For?">
              07
            </a>
            <a
              href="#episode-08"
              aria-label="Episode 08 Save the Entrance for After the Comic"
              title="Save the Entrance for After the Comic"
            >
              08
            </a>
            <a
              href="#episode-09"
              aria-label="Episode 09 Where Do the Weapons Come From?"
              title="Where Do the Weapons Come From?"
            >
              09
            </a>
            <a
              href="#episode-10"
              aria-label="Episode 10 Tap the Rice Ball to Eat"
              title="Tap the Rice Ball to Eat"
            >
              10
            </a>
            <a
              href="#episode-11"
              aria-label="Episode 11 It Broke. Did You Pick Anything Up?"
              title="It Broke. Did You Pick Anything Up?"
            >
              11
            </a>
            <a
              href="#episode-12"
              aria-label="Episode 12 Take the Meika Track into the Fight"
              title="Take the Meika Track into the Fight"
            >
              12
            </a>
            <a
              href="#episode-13"
              aria-label="Episode 13 The Same Picture Under Another Name"
              title="The Same Picture Under Another Name"
            >
              13
            </a>
            <a
              href="#episode-14"
              aria-label="Episode 14 Even If It’s in the Ledger"
              title="Even If It’s in the Ledger"
            >
              14
            </a>
            <a
              href="#episode-15"
              aria-label="Episode 15 Can the Font Go and the Words Stay?"
              title="Can the Font Go and the Words Stay?"
            >
              15
            </a>
            <a
              href="#episode-16"
              aria-label="Episode 16 The Game Called for the Picture We Removed"
              title="The Game Called for the Picture We Removed"
            >
              16
            </a>
            <a href="#episode-17" aria-label="Episode 17 First, Eighty Images" title="First, Eighty Images">
              17
            </a>
            <a
              href="#episode-18"
              aria-label="Episode 18 Checking Everything Doesn't Mean One Setting for All"
              title="Checking Everything Doesn't Mean One Setting for All"
            >
              18
            </a>
            <a href="#episode-19" aria-label="Episode 19 Measuring the Frame" title="Measuring the Frame">
              19
            </a>
            <a
              href="#episode-20"
              aria-label="Episode 20 A Still Can Look Perfect"
              title="A Still Can Look Perfect"
            >
              20
            </a>
            <a
              href="#episode-21"
              aria-label="Episode 21 It Started. Did It Finish?"
              title="It Started. Did It Finish?"
            >
              21
            </a>
            <a
              href="#episode-22"
              aria-label="Episode 22 Under 2 GB, and Still Going"
              title="Under 2 GB, and Still Going"
            >
              22
            </a>
            <a
              href="#episode-23"
              aria-label="Episode 23 One More Run, With the Save Intact"
              title="One More Run, With the Save Intact"
            >
              23
            </a>
          </nav>
          <details className="dev-titles">
            <summary>All episode titles</summary>
            <ol>
              <li>
                <a href="#episode-01">The Hardest Button to Remove</a>
              </li>
              <li>
                <a href="#episode-02">A Slash Starts Differently from a Thrust</a>
              </li>
              <li>
                <a href="#episode-03">How Soon Can You Swing Again?</a>
              </li>
              <li>
                <a href="#episode-04">Let a Scarecrow Be a Scarecrow</a>
              </li>
              <li>
                <a href="#episode-05">Give Enemies Habits Before Blinks</a>
              </li>
              <li>
                <a href="#episode-06">A Longer Sword Doesn't Make You Taller</a>
              </li>
              <li>
                <a href="#episode-07">Who Is That Line For?</a>
              </li>
              <li>
                <a href="#episode-08">Save the Entrance for After the Comic</a>
              </li>
              <li>
                <a href="#episode-09">Where Do the Weapons Come From?</a>
              </li>
              <li>
                <a href="#episode-10">Tap the Rice Ball to Eat</a>
              </li>
              <li>
                <a href="#episode-11">It Broke. Did You Pick Anything Up?</a>
              </li>
              <li>
                <a href="#episode-12">Take the Meika Track into the Fight</a>
              </li>
              <li>
                <a href="#episode-13">The Same Picture Under Another Name</a>
              </li>
              <li>
                <a href="#episode-14">Even If It’s in the Ledger</a>
              </li>
              <li>
                <a href="#episode-15">Can the Font Go and the Words Stay?</a>
              </li>
              <li>
                <a href="#episode-16">The Game Called for the Picture We Removed</a>
              </li>
              <li>
                <a href="#episode-17">First, Eighty Images</a>
              </li>
              <li>
                <a href="#episode-18">Checking Everything Doesn't Mean One Setting for All</a>
              </li>
              <li>
                <a href="#episode-19">Measuring the Frame</a>
              </li>
              <li>
                <a href="#episode-20">A Still Can Look Perfect</a>
              </li>
              <li>
                <a href="#episode-21">It Started. Did It Finish?</a>
              </li>
              <li>
                <a href="#episode-22">Under 2 GB, and Still Going</a>
              </li>
              <li>
                <a href="#episode-23">One More Run, With the Save Intact</a>
              </li>
            </ol>
          </details>
        </div>
        <article className="dev-episode" id="episode-01" aria-labelledby="episode-01-title">
          <p className="eyebrow">Episode 01</p>
          <h2 id="episode-01-title" tabIndex="-1">
            The Hardest Button to Remove
          </h2>
          <p className="dev-lead crew-sumi">Center stage · Sumi</p>
          <div
            className="dev-art top-left"
            style={{ backgroundImage: "url('../assets/dev-notes/motion.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            “One more button?” asked Haruto. Sumi put the phone down on the desk. “Which thumb is supposed to
            press it?”
          </p>
          <div className="dev-text">
            <h3>Studio Notes</h3>
            <p>
              We thought fewer buttons might leave the player short of options. The real problem was that too many
              fingers hid the fight. Giving the sword and tools different jobs opened up the screen.
            </p>
            <p>
              A tap still had to bring the blade out right away. That tiny beat took more work than removing the
              button.
            </p>
          </div>
          <nav className="dev-navigation" aria-label="Episode 01">
            <a href="#episode-index">Episode list</a>
            <a href="#episode-02">Next →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-02" aria-labelledby="episode-02-title">
          <p className="eyebrow">Episode 02</p>
          <h2 id="episode-02-title" tabIndex="-1">
            A Slash Starts Differently from a Thrust
          </h2>
          <p className="dev-lead crew-dohachi">Center stage · Dohachi</p>
          <div
            className="dev-art top-right"
            style={{ backgroundImage: "url('../assets/dev-notes/motion.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            Dohachi laid two drawings on the desk. Both featured a perfectly fine sword. “Which one is the
            thrust?” someone asked. He started over with the feet.
          </p>
          <div className="dev-text">
            <h3>Studio Notes</h3>
            <p>
              The first thing we redrew was the feet. A sweep opens the body out. A thrust leaves the weight over
              the front foot. They only began to feel like different moves once we drew how each one ended.
            </p>
            <p>
              In a string of attacks, a fine drawing matters less than where its weight lands in the next. Dohachi
              kept putting the two drawings side by side.
            </p>
          </div>
          <nav className="dev-navigation" aria-label="Episode 02">
            <a href="#episode-01">← Previous</a>
            <a href="#episode-index">Episode list</a>
            <a href="#episode-03">Next →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-03" aria-labelledby="episode-03-title">
          <p className="eyebrow">Episode 03</p>
          <h2 id="episode-03-title" tabIndex="-1">
            How Soon Can You Swing Again?
          </h2>
          <p className="dev-lead crew-minori">Center stage · Minori</p>
          <div
            className="dev-art bottom-left"
            style={{ backgroundImage: "url('../assets/dev-notes/motion.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            Minori hit Attack right after a boost. Too late. She tried again, a fraction earlier. Stopwatches
            began multiplying on her desk.
          </p>
          <div className="dev-text">
            <h3>Studio Notes</h3>
            <p>
              After a quick dash, you can get back to the sword. After a jump, you have to land and find your
              footing. We tried the same stretch over and over until that difference felt natural.
            </p>
            <p>
              Too early didn't work. Too late didn't work either. After enough tries, Minori could feel the beat
              without looking.
            </p>
          </div>
          <nav className="dev-navigation" aria-label="Episode 03">
            <a href="#episode-02">← Previous</a>
            <a href="#episode-index">Episode list</a>
            <a href="#episode-04">Next →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-04" aria-labelledby="episode-04-title">
          <p className="eyebrow">Episode 04</p>
          <h2 id="episode-04-title" tabIndex="-1">
            Let a Scarecrow Be a Scarecrow
          </h2>
          <p className="dev-lead crew-dohachi">Center stage · Dohachi</p>
          <div
            className="dev-art bottom-right"
            style={{ backgroundImage: "url('../assets/dev-notes/motion.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            Dohachi lined up four wooden models and made them all bow in unison. Sumi watched for a moment. “It
            isn't a group photo from work experience.”
          </p>
          <div className="dev-text">
            <h3>Studio Notes</h3>
            <p>
              When the scarecrows all leaned at once, they looked like mannequins in a row. One now pitches
              forward, another sways, and one is quite happy to stand still.
            </p>
            <p>
              Then we made sure the idle actions gave way as soon as a player approached. A nice pose should never
              hold up the fight.
            </p>
          </div>
          <nav className="dev-navigation" aria-label="Episode 04">
            <a href="#episode-03">← Previous</a>
            <a href="#episode-index">Episode list</a>
            <a href="#episode-05">Next →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-05" aria-labelledby="episode-05-title">
          <p className="eyebrow">Episode 05</p>
          <h2 id="episode-05-title" tabIndex="-1">
            Give Enemies Habits Before Blinks
          </h2>
          <p className="dev-lead crew-dohachi">Center stage · Dohachi</p>
          <div
            className="dev-art top-left"
            style={{ backgroundImage: "url('../assets/dev-notes/acting.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            “Everyone gets a blink.” “Everyone? Even the ones without heads?” Dohachi quietly revised his
            checklist.
          </p>
          <div className="dev-text">
            <h3>Studio Notes</h3>
            <p>
              One creature spreads its wings. Another shifts its grip on a spear. Another waits for you to move.
              We wanted to know who each enemy was before taking care of how often it blinked.
            </p>
            <p>
              An idle habit shouldn't look too much like the start of an attack. We looked for motion that was
              both beautiful and easy to read.
            </p>
          </div>
          <nav className="dev-navigation" aria-label="Episode 05">
            <a href="#episode-04">← Previous</a>
            <a href="#episode-index">Episode list</a>
            <a href="#episode-06">Next →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-06" aria-labelledby="episode-06-title">
          <p className="eyebrow">Episode 06</p>
          <h2 id="episode-06-title" tabIndex="-1">
            A Longer Sword Doesn't Make You Taller
          </h2>
          <p className="dev-lead crew-sumi">Center stage · Sumi</p>
          <div
            className="dev-art top-right"
            style={{ backgroundImage: "url('../assets/dev-notes/acting.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            Dohachi had drawn a longer sword. Sumi toggled between the frames. “We were talking about the blade.
            Why did the whole person get taller?”
          </p>
          <div className="dev-text">
            <h3>Studio Notes</h3>
            <p>
              Measuring the whole drawing around a long sword made the fighter grow every time he raised it. We
              lined up the head and feet instead of measuring the outer edge.
            </p>
            <p>
              It's fine to look smaller when you crouch. It's distracting to come down from a jump taller than you
              were. A steady sense of the person matters more than a steady pose.
            </p>
          </div>
          <nav className="dev-navigation" aria-label="Episode 06">
            <a href="#episode-05">← Previous</a>
            <a href="#episode-index">Episode list</a>
            <a href="#episode-07">Next →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-07" aria-labelledby="episode-07-title">
          <p className="eyebrow">Episode 07</p>
          <h2 id="episode-07-title" tabIndex="-1">
            Who Is That Line For?
          </h2>
          <p className="dev-lead crew-sumi">Center stage · Sumi</p>
          <div
            className="dev-art bottom-left"
            style={{ backgroundImage: "url('../assets/dev-notes/acting.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            Sumi marked two positions for a rehearsal and handed Haruto a card reading “Look right.” Then she
            added, “The person you're talking to is on the left.”
          </p>
          <div className="dev-text">
            <h3>Studio Notes</h3>
            <p>
              Looking away can make for a lovely quiet image. But if it happens during the answer, the
              conversation feels like it misses its mark. We set the positions and followed each line from one
              face to the other.
            </p>
            <p>
              Turning the drawing around seemed like a shortcut until the sword and the window both changed sides.
              Sumi chose the drawing that really needed another pass.
            </p>
          </div>
          <nav className="dev-navigation" aria-label="Episode 07">
            <a href="#episode-06">← Previous</a>
            <a href="#episode-index">Episode list</a>
            <a href="#episode-08">Next →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-08" aria-labelledby="episode-08-title">
          <p className="eyebrow">Episode 08</p>
          <h2 id="episode-08-title" tabIndex="-1">
            Save the Entrance for After the Comic
          </h2>
          <p className="dev-lead crew-haruto">Center stage · Haruto</p>
          <div
            className="dev-art bottom-right"
            style={{ backgroundImage: "url('../assets/dev-notes/acting.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            Haruto peeked through the curtain. “Not yet,” Sumi whispered. He ducked back, but the sign beside the
            stage had already given him away.
          </p>
          <div className="dev-text">
            <h3>Studio Notes</h3>
            <p>
              A name appeared on screen before its owner made an entrance. Moving the picture solved only part of
              it. Another message was still giving the moment away.
            </p>
            <p>
              We gave the story time to speak, then opened the curtain. The whole lead-up to the fight needed
              another look.
            </p>
          </div>
          <nav className="dev-navigation" aria-label="Episode 08">
            <a href="#episode-07">← Previous</a>
            <a href="#episode-index">Episode list</a>
            <a href="#episode-09">Next →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-09" aria-labelledby="episode-09-title">
          <p className="eyebrow">Episode 09</p>
          <h2 id="episode-09-title" tabIndex="-1">
            Where Do the Weapons Come From?
          </h2>
          <p className="dev-lead crew-dohachi">Center stage · Dohachi</p>
          <div
            className="dev-art top-left"
            style={{ backgroundImage: "url('../assets/dev-notes/shops.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            Dohachi had stocked every shelf. Minori's screen showed an empty shop. Between the two was a blueprint
            nobody had brought home yet.
          </p>
          <div className="dev-text">
            <h3>Studio Notes</h3>
            <p>
              One sword stays by your side. New tools come hand by hand from jobs in town, with plans and
              materials from the road. We wanted the moment you bring something back to the smith more than we
              wanted a full shop from the start.
            </p>
            <p>
              A name on a shelf doesn't tell you whether a tool is ready. We brought back the plan, had it made,
              and carried it into a fight.
            </p>
          </div>
          <nav className="dev-navigation" aria-label="Episode 09">
            <a href="#episode-08">← Previous</a>
            <a href="#episode-index">Episode list</a>
            <a href="#episode-10">Next →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-10" aria-labelledby="episode-10-title">
          <p className="eyebrow">Episode 10</p>
          <h2 id="episode-10-title" tabIndex="-1">
            Tap the Rice Ball to Eat
          </h2>
          <p className="dev-lead crew-minori">Center stage · Minori</p>
          <div
            className="dev-art top-right"
            style={{ backgroundImage: "url('../assets/dev-notes/shops.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            “I tapped the rice ball. Where am I supposed to tap now?” Minori handed the phone back and took a
            decisive bite out of her real lunch.
          </p>
          <div className="dev-text">
            <h3>Studio Notes</h3>
            <p>
              Open the bag, tap the rice ball, then look for another button. That last step was easy to miss. We
              put Use right beside the item and shortened the way back to the road.
            </p>
            <p>
              Sometimes the eating motion started and stopped before you recovered. Minori only marked the check
              after the rice ball had made it all the way to the mouth.
            </p>
          </div>
          <nav className="dev-navigation" aria-label="Episode 10">
            <a href="#episode-09">← Previous</a>
            <a href="#episode-index">Episode list</a>
            <a href="#episode-11">Next →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-11" aria-labelledby="episode-11-title">
          <p className="eyebrow">Episode 11</p>
          <h2 id="episode-11-title" tabIndex="-1">
            It Broke. Did You Pick Anything Up?
          </h2>
          <p className="dev-lead crew-minori">Center stage · Minori</p>
          <div
            className="dev-art bottom-left"
            style={{ backgroundImage: "url('../assets/dev-notes/shops.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            The barrel broke. Something fell to the floor. Minori stopped. “From here on is the pickup test. The
            breaking test is over.”
          </p>
          <div className="dev-text">
            <h3>Studio Notes</h3>
            <p>
              The barrel broke. The thing that rolled out didn't belong to you until you picked it up. We watched
              it land, approached it, and checked that it came home with us.
            </p>
            <p>
              It's fine for something to stay on the ground when the bag is full. If there's room left, we need to
              find the moment it stopped making its way to the player.
            </p>
          </div>
          <nav className="dev-navigation" aria-label="Episode 11">
            <a href="#episode-10">← Previous</a>
            <a href="#episode-index">Episode list</a>
            <a href="#episode-12">Next →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-12" aria-labelledby="episode-12-title">
          <p className="eyebrow">Episode 12</p>
          <h2 id="episode-12-title" tabIndex="-1">
            Take the Meika Track into the Fight
          </h2>
          <p className="dev-lead crew-dohachi">Center stage · Dohachi</p>
          <div
            className="dev-art bottom-right"
            style={{ backgroundImage: "url('../assets/dev-notes/shops.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            Dohachi struck a drum and Haruto applauded on reflex. “Wrong test. We're checking which room the sound
            came from.”
          </p>
          <div className="dev-text">
            <h3>Studio Notes</h3>
            <p>
              Meika has its own music while you build. When you go out to try a stage, you hear the music picked
              for that stage. Choosing a piece and playing to it are different moments.
            </p>
            <p>
              The track shown on the screen is easy to mistake for the track you actually hear. We went back and
              forth between the two rooms and listened for ourselves.
            </p>
          </div>
          <nav className="dev-navigation" aria-label="Episode 12">
            <a href="#episode-11">← Previous</a>
            <a href="#episode-index">Episode list</a>
            <a href="#episode-13">Next →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-13" aria-labelledby="episode-13-title">
          <p className="eyebrow">Episode 13</p>
          <h2 id="episode-13-title" tabIndex="-1">
            The Same Picture Under Another Name
          </h2>
          <p className="dev-lead crew-haruto">Center stage · Haruto</p>
          <div
            className="dev-art top-left"
            style={{ backgroundImage: "url('../assets/dev-notes/archive.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            Late in the cleanup, Haruto pulled two identical-looking scrolls from a shelf. “That's the third time
            today I've found these.”
          </p>
          <div className="dev-text">
            <h3>Studio Notes</h3>
            <p>
              A familiar drawing turned up in a stack with a different name. Before putting copies together, we
              checked which drawing was the original and which one the player actually sees.
            </p>
            <p>
              A tidier shelf doesn't automatically lighten the shipment. Haruto started treating the studio
              shelves and the outgoing parcel as two different jobs.
            </p>
          </div>
          <nav className="dev-navigation" aria-label="Episode 13">
            <a href="#episode-12">← Previous</a>
            <a href="#episode-index">Episode list</a>
            <a href="#episode-14">Next →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-14" aria-labelledby="episode-14-title">
          <p className="eyebrow">Episode 14</p>
          <h2 id="episode-14-title" tabIndex="-1">
            Even If It’s in the Ledger
          </h2>
          <p className="dev-lead crew-sumi">Center stage · Sumi</p>
          <div
            className="dev-art top-right"
            style={{ backgroundImage: "url('../assets/dev-notes/archive.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            “It's still in use. I found it in the old ledger.” Sumi shut the book. “Who actually opens it today?”
          </p>
          <div className="dev-text">
            <h3>Studio Notes</h3>
            <p>
              A drawing in an old ledger isn't necessarily still waiting for its cue. We turned through the scenes
              and looked for the places where that drawing actually appears.
            </p>
            <p>
              Some drawings never appear on screen but are still needed to make the comic. Sumi set those aside
              before asking anyone to clear the shelf.
            </p>
          </div>
          <nav className="dev-navigation" aria-label="Episode 14">
            <a href="#episode-13">← Previous</a>
            <a href="#episode-index">Episode list</a>
            <a href="#episode-15">Next →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-15" aria-labelledby="episode-15-title">
          <p className="eyebrow">Episode 15</p>
          <h2 id="episode-15-title" tabIndex="-1">
            Can the Font Go and the Words Stay?
          </h2>
          <p className="dev-lead crew-dohachi">Center stage · Dohachi</p>
          <div
            className="dev-art bottom-left"
            style={{ backgroundImage: "url('../assets/dev-notes/archive.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            As Dohachi packed the type away, Sumi put one character back. “Do we need it on the English screen?”
            “It's on line three in Japanese.”
          </p>
          <div className="dev-text">
            <h3>Studio Notes</h3>
            <p>
              Dohachi was about to shut the box on the old lettering. But one Japanese character taking up a
              different amount of room can drop the last word onto a new line.
            </p>
            <p>
              Once the dialogue and movies used the same lettering, we read through the speech again. The flow of
              a line told us more than what was left in the box.
            </p>
          </div>
          <nav className="dev-navigation" aria-label="Episode 15">
            <a href="#episode-14">← Previous</a>
            <a href="#episode-index">Episode list</a>
            <a href="#episode-16">Next →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-16" aria-labelledby="episode-16-title">
          <p className="eyebrow">Episode 16</p>
          <h2 id="episode-16-title" tabIndex="-1">
            The Game Called for the Picture We Removed
          </h2>
          <p className="dev-lead crew-haruto">Center stage · Haruto</p>
          <div
            className="dev-art bottom-right"
            style={{ backgroundImage: "url('../assets/dev-notes/archive.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            “Cleanup done!” Before Haruto could finish smiling, Minori opened an empty drawer. “These four are on
            this morning's list.”
          </p>
          <div className="dev-text">
            <h3>Studio Notes</h3>
            <p>
              The morning after cleanup, one jumping image failed to appear when we played. It turned out four
              drawings were easy to overlook if we only checked the shelf list.
            </p>
            <p>
              After putting them back, we didn't stop at a tidy shelf. We ran and jumped and waited for each
              drawing to make its entrance.
            </p>
          </div>
          <nav className="dev-navigation" aria-label="Episode 16">
            <a href="#episode-15">← Previous</a>
            <a href="#episode-index">Episode list</a>
            <a href="#episode-17">Next →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-17" aria-labelledby="episode-17-title">
          <p className="eyebrow">Episode 17</p>
          <h2 id="episode-17-title" tabIndex="-1">
            First, Eighty Images
          </h2>
          <p className="dev-lead crew-dohachi">Center stage · Dohachi</p>
          <div
            className="dev-art top-left"
            style={{ backgroundImage: "url('../assets/dev-notes/image.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            Dohachi stepped back from two sizes of the same painting. The instruction this time was to look at the
            game from there, not just at the painting.
          </p>
          <div className="dev-text">
            <h3>Studio Notes</h3>
            <p>
              The first eighty drawings across the table were backgrounds and opening images. We looked at the
              size people would see, checking that fine branches and dark colors held up.
            </p>
            <p>
              The copies we send out can be smaller. The originals stay on the workbench so we can start from the
              full picture when we need to.
            </p>
          </div>
          <nav className="dev-navigation" aria-label="Episode 17">
            <a href="#episode-16">← Previous</a>
            <a href="#episode-index">Episode list</a>
            <a href="#episode-18">Next →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-18" aria-labelledby="episode-18-title">
          <p className="eyebrow">Episode 18</p>
          <h2 id="episode-18-title" tabIndex="-1">
            Checking Everything Doesn't Mean One Setting for All
          </h2>
          <p className="dev-lead crew-minori">Center stage · Minori</p>
          <div
            className="dev-art top-right"
            style={{ backgroundImage: "url('../assets/dev-notes/image.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            Red circles spread across the sample wall. Minori left one tiny flag unmarked. “Its size is exactly
            why this one matters.”
          </p>
          <div className="dev-text">
            <h3>Studio Notes</h3>
            <p>
              Past a thousand pictures, images that looked alike had quite different jobs. A landscape might read
              beautifully at a smaller size. A fine crest or a line of lettering could lose what made it readable.
            </p>
            <p>
              Minori stopped approving everything with the same stamp. Finding a reason to leave a drawing alone
              mattered just as much as making one smaller.
            </p>
          </div>
          <nav className="dev-navigation" aria-label="Episode 18">
            <a href="#episode-17">← Previous</a>
            <a href="#episode-index">Episode list</a>
            <a href="#episode-19">Next →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-19" aria-labelledby="episode-19-title">
          <p className="eyebrow">Episode 19</p>
          <h2 id="episode-19-title" tabIndex="-1">
            Measuring the Frame
          </h2>
          <p className="dev-lead crew-dohachi">Center stage · Dohachi</p>
          <div
            className="dev-art bottom-left"
            style={{ backgroundImage: "url('../assets/dev-notes/image.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            Dohachi hung a giant panorama. Haruto brought over a frame the size of the actual view. Inside it, all
            they could see was one branch.
          </p>
          <div className="dev-text">
            <h3>Studio Notes</h3>
            <p>
              A big drawing asks to be shown off. If it only glances by at the edge of the screen, though, a
              smaller copy may do the job just as well.
            </p>
            <p>
              A close-up somewhere else changes everything. Dohachi and Haruto moved the frame around and checked
              how much of the painting each scene actually needed.
            </p>
          </div>
          <nav className="dev-navigation" aria-label="Episode 19">
            <a href="#episode-18">← Previous</a>
            <a href="#episode-index">Episode list</a>
            <a href="#episode-20">Next →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-20" aria-labelledby="episode-20-title">
          <p className="eyebrow">Episode 20</p>
          <h2 id="episode-20-title" tabIndex="-1">
            A Still Can Look Perfect
          </h2>
          <p className="dev-lead crew-minori">Center stage · Minori</p>
          <div
            className="dev-art bottom-right"
            style={{ backgroundImage: "url('../assets/dev-notes/image.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            “It's on screen!” Haruto started for the door. Minori called him back. “Sit down. Now we compare it in
            motion.”
          </p>
          <div className="dev-text">
            <h3>Studio Notes</h3>
            <p>
              The still looked fine. In motion, the dark passages and the quickest cuts told another story. Before
              taking the lighter version home, we watched it straight through with sound.
            </p>
            <p>
              Any version looked good if we picked its best moment. We went with the one that held up through the
              quiet and busy parts alike.
            </p>
          </div>
          <nav className="dev-navigation" aria-label="Episode 20">
            <a href="#episode-19">← Previous</a>
            <a href="#episode-index">Episode list</a>
            <a href="#episode-21">Next →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-21" aria-labelledby="episode-21-title">
          <p className="eyebrow">Episode 21</p>
          <h2 id="episode-21-title" tabIndex="-1">
            It Started. Did It Finish?
          </h2>
          <p className="dev-lead crew-minori">Center stage · Minori</p>
          <div
            className="dev-art top-left"
            style={{ backgroundImage: "url('../assets/dev-notes/final.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            Ten minutes into the screening, Haruto's replies grew suspiciously slow. Minori ticked off each of the
            fourteen films as it reached its end.
          </p>
          <div className="dev-text">
            <h3>Studio Notes</h3>
            <p>
              We played all fourteen revised clips without skipping. We looked for hitches, listened for a moment
              when picture and sound seemed to part, and stayed to see what followed the end.
            </p>
            <p>
              The job was to keep the notebook open after the first image appeared. Haruto's supply of wakefulness
              ran out much sooner than the screening did.
            </p>
          </div>
          <nav className="dev-navigation" aria-label="Episode 21">
            <a href="#episode-20">← Previous</a>
            <a href="#episode-index">Episode list</a>
            <a href="#episode-22">Next →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-22" aria-labelledby="episode-22-title">
          <p className="eyebrow">Episode 22</p>
          <h2 id="episode-22-title" tabIndex="-1">
            Under 2 GB, and Still Going
          </h2>
          <p className="dev-lead crew-haruto">Center stage · Haruto</p>
          <div
            className="dev-art top-right"
            style={{ backgroundImage: "url('../assets/dev-notes/final.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            Haruto shut the chest. “It's smaller.” Sumi had one immediate question. “The workbench, or the box
            we're actually shipping?”
          </p>
          <div className="dev-text">
            <h3>Studio Notes</h3>
            <p>
              Clearing the workbench didn't necessarily make the shipment lighter. Haruto carried the box back and
              put the outgoing delivery on the scale.
            </p>
            <p>
              One mobile release went from about 1.98 GB to about 1.85 GB. It had already crossed below 2 GB, and
              this round made the parcel lighter still.
            </p>
          </div>
          <nav className="dev-navigation" aria-label="Episode 22">
            <a href="#episode-21">← Previous</a>
            <a href="#episode-index">Episode list</a>
            <a href="#episode-23">Next →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-23" aria-labelledby="episode-23-title">
          <p className="eyebrow">Episode 23</p>
          <h2 id="episode-23-title" tabIndex="-1">
            One More Run, With the Save Intact
          </h2>
          <p className="dev-lead crew-minori">Center stage · Minori</p>
          <div
            className="dev-art bottom-left"
            style={{ backgroundImage: "url('../assets/dev-notes/final.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            Minori checked the test label one last time before starting the game. She left the real diary next to
            her, still sealed. “That's today's most important thing.”
          </p>
          <div className="dev-text">
            <h3>Studio Notes</h3>
            <p>
              When you open something new, yesterday's progress should still be waiting for you. Minori started
              the game, went to the shop, opened the settings, and then checked it all again.
            </p>
            <p>
              The long screening took place somewhere separate. On the days we were most eager to go forward, we
              left the ordinary diary tied shut at the edge of the desk.
            </p>
          </div>
          <nav className="dev-navigation" aria-label="Episode 23">
            <a href="#episode-22">← Previous</a>
            <a href="#episode-index">Episode list</a>
          </nav>
        </article>
      </div>
    </main>
  )
}
export default function BloodEiOhDenEnDevelopmentPage() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <PageContent />
      <SiteFooter />
    </>
  )
}

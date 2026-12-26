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
      <a className="language" href="../school.html" lang="ja" hrefLang="ja">
        日本語
      </a>
    </header>
  )
}
function GuideBannerSection() {
  return (
    <section className="guide-banner">
      <div>
        <p className="eyebrow">DRIVING SCHOOL</p>
        <h1>From parked to moving</h1>
        <p>
          Follow the rider on the orange motorcycle through gear, checks, starting, the shoulder check and moving
          off.
        </p>
      </div>
      <img
        src="../guide/art/school.webp"
        width="764"
        height="508"
        alt="A woman rider next to her orange motorcycle on a training course"
        fetchPriority="high"
      />
    </section>
  )
}
function PageContent() {
  return (
    <main id="main" className="guide-main wrap">
      <GuideBannerSection />
      <nav className="guide-jump" aria-label="Guides">
        <a href="index.html">Home</a>
        <a href="school.html">Driving School</a>
        <a href="dream-plaza.html">Dream Plaza</a>
        <a href="touring.html">Touring</a>
      </nav>
      <p className="guide-note">
        This example covers a typical manual motorcycle pulling away from the left edge on level ground in Japan.
        Practise with an instructor and follow the owner’s manual. Use the checklist for the precise sequence and
        control inputs.
      </p>
      <form id="ride-checklist">
        <div className="guide-controls">
          <label htmlFor="check-progress">Study checklist progress</label>
          <progress id="check-progress" value="0" max="27" />
          <output id="check-count" aria-live="polite" />
          <button type="reset">Clear checks</button>
        </div>
        <ol className="lesson-list">
          <li className="lesson with-art" id="step-01">
            <img
              src="../guide/art/school-gear.webp"
              width="764"
              height="508"
              alt="The rider fastens her helmet chin strap"
              loading="lazy"
            />
            <div>
              <h2>
                <span className="lesson-index">01</span>Gear up
              </h2>
              <ul className="checks">
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      Helmet and strap. Wear an approved helmet that fits. Fasten the chin strap and make sure the
                      visor gives you a clear view.
                    </span>
                  </label>
                </li>
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      Cover exposed skin. Wear riding gloves, an armored long-sleeved jacket, long trousers and
                      over-ankle boots. Secure loose laces and cuffs.
                    </span>
                  </label>
                </li>
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      Check your condition. Do not ride with impaired judgment from fatigue, drowsiness or
                      alcohol. Learn in a controlled training area.
                    </span>
                  </label>
                </li>
              </ul>
            </div>
          </li>
          <li className="lesson with-art" id="step-02">
            <img
              src="../guide/art/school-01.webp"
              width="764"
              height="508"
              alt="The rider crouches to inspect the orange motorcycle’s front wheel"
              loading="lazy"
            />
            <div>
              <h2>
                <span className="lesson-index">02</span>Inspect the bike before starting
              </h2>
              <ul className="checks">
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      Tyres and final drive. Check cold pressures, tread, uneven wear, damage and debris. On a
                      chain-drive bike, check slack, lubrication and wear as specified by the manual.
                    </span>
                  </label>
                </li>
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      Front and rear brakes. Check lever and pedal feel, free play and fluid as specified. Where
                      safe, push the bike by hand and confirm each brake works independently.
                    </span>
                  </label>
                </li>
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      Controls and chassis. Verify that the throttle returns when released, controls move freely,
                      and the stand retracts and stays up. Check for leaks, loose parts and unsecured cargo.
                    </span>
                  </label>
                </li>
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      Fluids and electrics. Check fuel, engine oil and coolant as prescribed. With power on as
                      needed, verify headlight, tail light, both brake-light switches, both indicators and horn.
                      Resolve faults before moving.
                    </span>
                  </label>
                </li>
              </ul>
            </div>
          </li>
          <li className="lesson with-art" id="step-03">
            <img
              src="../guide/art/school-surroundings.webp"
              width="764"
              height="508"
              alt="The rider stands beside the parked motorcycle and checks the practice lane"
              loading="lazy"
            />
            <div>
              <h2>
                <span className="lesson-index">03</span>Check your surroundings
              </h2>
              <ul className="checks">
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      Look ahead, to the sides and behind. Notice people, bicycles, traffic, edges, gravel, oil
                      and water. Pick a clear path and somewhere to stop again.
                    </span>
                  </label>
                </li>
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      Stand on the left with the front brake applied. Make sure you have stable footing and can
                      support the bike before proceeding.
                    </span>
                  </label>
                </li>
              </ul>
            </div>
          </li>
          <li className="lesson with-art" id="step-04">
            <img src="../guide/art/school-02.webp" width="764" height="508" alt="" loading="lazy" />
            <div>
              <h2>
                <span className="lesson-index">04</span>Stand, mounting and feet
              </h2>
              <ul className="checks">
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      Straighten and stabilize the bike, then retract the side stand at the point specified by
                      your instructor. Confirm it is fully up before moving.
                    </span>
                  </label>
                </li>
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      Check around you, swing your right leg over without rushing, and hold the front brake. Once
                      seated, the common training posture is left foot supporting, right foot covering the rear
                      brake.
                    </span>
                  </label>
                </li>
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      Sit naturally upright, with relaxed elbows and a light grip from the knees. Make sure you
                      can reach the brakes, clutch and shifter without stretching.
                    </span>
                  </label>
                </li>
              </ul>
            </div>
          </li>
          <li className="lesson with-art" id="step-05">
            <img src="../guide/art/school-03.webp" width="764" height="508" alt="" loading="lazy" />
            <div>
              <h2>
                <span className="lesson-index">05</span>Set mirrors and locate controls
              </h2>
              <ul className="checks">
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      Adjust both mirrors while stopped. Set them so you can see behind in your normal riding
                      posture, and cover blind spots by looking over your shoulder.
                    </span>
                  </label>
                </li>
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      The right hand operates throttle and front brake; the left operates clutch and indicators.
                      Typical manual bikes use right foot for rear brake and left for shifting. Confirm your
                      bike’s layout.
                    </span>
                  </label>
                </li>
              </ul>
            </div>
          </li>
          <li className="lesson with-art" id="step-06">
            <img src="../guide/art/school-04.webp" width="764" height="508" alt="" loading="lazy" />
            <div>
              <h2>
                <span className="lesson-index">06</span>Start in neutral
              </h2>
              <ul className="checks">
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      Hold the bike on the brake, turn ignition on and set the engine stop switch to RUN. Check
                      the neutral indicator. Starting interlocks vary by model.
                    </span>
                  </label>
                </li>
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      Pull the clutch, keep the throttle closed and press the starter. Release it after the engine
                      starts; check warning lights, unusual sounds and unstable idle. Complete any required light
                      checks.
                    </span>
                  </label>
                </li>
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      If it does not start, check the switch, neutral, stand and clutch as described in the
                      manual. Never bypass an interlock.
                    </span>
                  </label>
                </li>
              </ul>
            </div>
          </li>
          <li className="lesson with-art" id="step-07">
            <img src="../guide/art/school-05.webp" width="764" height="508" alt="" loading="lazy" />
            <div>
              <h2>
                <span className="lesson-index">07</span>Select first while holding the clutch
              </h2>
              <ul className="checks">
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      Pull the clutch fully in and hold the bike stopped on the brake. Before swapping support
                      feet, check around and underfoot. If needed, support with the right foot and select first
                      with the left.
                    </span>
                  </label>
                </li>
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      On a typical return-shift gearbox, press down from neutral to first. Check that the neutral
                      light goes out. Return left foot to the ground and right foot to the rear brake, with the
                      clutch still pulled in.
                    </span>
                  </label>
                </li>
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>Recheck engine idle and the intended path. If there is no safe gap, stay stopped.</span>
                  </label>
                </li>
              </ul>
            </div>
          </li>
          <li className="lesson with-art" id="step-08">
            <img src="../guide/art/school-06.webp" width="764" height="508" alt="" loading="lazy" />
            <div>
              <h2>
                <span className="lesson-index">08</span>Check mirrors and signal
              </h2>
              <ul className="checks">
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      Check both mirrors and the view ahead. For the example of pulling away from the left edge in
                      Japan, signal right. A signal does not grant priority. Follow any training-course
                      instructions.
                    </span>
                  </label>
                </li>
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      Wait if a vehicle or bike is approaching, a pedestrian is crossing, or your route is
                      blocked. Reassess the gap before starting.
                    </span>
                  </label>
                </li>
              </ul>
            </div>
          </li>
          <li className="lesson with-art" id="step-09">
            <img src="../guide/art/school-07.webp" width="764" height="508" alt="" loading="lazy" />
            <div>
              <h2>
                <span className="lesson-index">09</span>Look over your shoulder before moving
              </h2>
              <ul className="checks">
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      While stationary, turn your head to check the rear blind spot on the side you are entering.
                      In this example, look over your right shoulder for cyclists, motorcycles and pedestrians
                      outside your mirror view.
                    </span>
                  </label>
                </li>
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      Keep the handlebar steady and return your eyes to the intended path before moving. Repeat
                      the check if there is a delay.
                    </span>
                  </label>
                </li>
              </ul>
            </div>
          </li>
          <li className="lesson with-art" id="step-10">
            <img src="../guide/art/school-08.webp" width="764" height="508" alt="" loading="lazy" />
            <div>
              <h2>
                <span className="lesson-index">10</span>GO — move off smoothly
              </h2>
              <ul className="checks">
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      Look ahead, apply gentle throttle and let out the clutch gradually. Feel the engagement
                      point where the bike begins to pull, then ease off the brake holding you stationary.
                    </span>
                  </label>
                </li>
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      Do not drop the clutch. Once the bike is moving steadily, bring your support foot onto the
                      peg, smoothly finish engaging the clutch and cancel the indicator after entering the lane.
                    </span>
                  </label>
                </li>
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      If revs collapse or the engine stalls, pull the clutch back in and secure the bike with the
                      brakes. Check traffic and get into a safe position to restart. Do not grab a handful of
                      throttle.
                    </span>
                  </label>
                </li>
              </ul>
            </div>
          </li>
        </ol>
      </form>
    </main>
  )
}
export default function LeadProtectorsEnSchoolPage() {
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

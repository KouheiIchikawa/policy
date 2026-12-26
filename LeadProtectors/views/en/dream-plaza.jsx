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
      <a className="language" href="../dream-plaza.html" lang="ja" hrefLang="ja">
        日本語
      </a>
    </header>
  )
}
function GuideBannerSection() {
  return (
    <section className="guide-banner">
      <div>
        <p className="eyebrow">DREAM PLAZA</p>
        <h1>How engines and clutches work</h1>
        <p>
          Follow the rider at the workshop from combustion to the rear wheel, through clutch slip, stalls and
          engine braking.
        </p>
      </div>
      <img
        src="../guide/art/dream-plaza.webp"
        width="764"
        height="508"
        alt="A male rider pointing out an engine in the workshop"
        fetchPriority="high"
      />
    </section>
  )
}
function EngineSection() {
  return (
    <section className="guide-section" id="engine">
      <h2>What does an engine turn?</h2>
      <p>
        A cylinder is the bore the piston moves through. The connecting rod and crankshaft convert the downward
        push of combustion to rotation. The clutch, gearbox and final drive carry that rotation to the rear wheel.
      </p>
      <p>
        A four-stroke cycle draws air in (intake), squeezes the charge (compression), turns combustion pressure
        into motion (power) and clears spent gases (exhaust). Fuel delivery depends on the engine. One cylinder
        delivers one power stroke for every two crankshaft revolutions, or 720°.
      </p>
      <p>
        Displacement is the sum of the volumes swept by all pistons. Two equal cylinders in a 400 cc engine sweep
        about 200 cc each. Displacement, cylinder count and valve count are separate specifications.
      </p>
      <div id="engine-3d" className="mechanics-demo" data-mechanism="engine" hidden>
        <h3>3D · Inside a four-stroke cylinder</h3>
        <div className="mechanics-demo-layout">
          <canvas
            className="mechanics-model"
            width="800"
            height="500"
            role="img"
            aria-label="Four-stroke cutaway model"
          >
            Four-stroke cutaway model
          </canvas>
          <div className="mechanics-controls">
            <p>
              Turn the crank through two revolutions, or jump to a stroke. Teal marks intake, orange marks
              exhaust, and red marks ignition near the start of expansion. Valve timing and dimensions are
              simplified.
            </p>
            <output data-status="" aria-live="off" />
            <div className="mechanics-buttons">
              <button type="button" value="90" data-step="Intake" aria-pressed="false">
                Intake
              </button>
              <button type="button" value="270" data-step="Compression" aria-pressed="false">
                Compression
              </button>
              <button type="button" value="380" data-step="Power" aria-pressed="false">
                Power
              </button>
              <button type="button" value="630" data-step="Exhaust" aria-pressed="false">
                Exhaust
              </button>
              <button type="button" data-motion="" data-play="Play" data-pause="Pause" aria-pressed="false">
                Play
              </button>
            </div>
            <label>
              Crank angle
              <input type="range" data-position="" min="0" max="720" defaultValue="32" />
            </label>
            <label>
              View angle
              <input type="range" data-angle="" min="-75" max="75" defaultValue="28" />
            </label>
          </div>
        </div>
      </div>
      <figure>
        <svg
          role="img"
          aria-label="Four-stroke cylinder cutaway. The piston moves down on intake and power, and up on compression and exhaust."
          className="tech-plot"
          viewBox="0 0 590 140"
        >
          <path className="axis" d="M44 32H122V97H44Z M84 82V106" />
          <rect className="cyan" x="48" y="75" width="69" height="7" rx="2" />
          <path className="line accent" d="M128 48V79m-5 -6l5 6 5 -6" />
          <path className="line cyan" d="M58 20V36m-5 0h10" />
          <path className="line cyan" d="M96 20V30m-5 0h10" />
          <text x="84" y="127" textAnchor="middle">
            Intake
          </text>
          <path className="axis" d="M186 32H264V97H186Z M226 57V106" />
          <rect className="cyan" x="190" y="50" width="69" height="7" rx="2" />
          <path className="line accent" d="M270 79V48m-5 6l5 -6 5 6" />
          <path className="line cyan" d="M200 20V30m-5 0h10" />
          <path className="line cyan" d="M238 20V30m-5 0h10" />
          <text x="226" y="127" textAnchor="middle">
            Compression
          </text>
          <path className="axis" d="M328 32H406V97H328Z M368 77V106" />
          <rect className="cyan" x="332" y="70" width="69" height="7" rx="2" />
          <path className="line accent" d="M412 48V79m-5 -6l5 6 5 -6" />
          <path className="line cyan" d="M342 20V30m-5 0h10" />
          <path className="line cyan" d="M380 20V30m-5 0h10" />
          <path className="line accent" d="M365 43l-6 8h8l-4 8" />
          <text x="368" y="127" textAnchor="middle">
            Power
          </text>
          <path className="axis" d="M470 32H548V97H470Z M510 62V106" />
          <rect className="cyan" x="474" y="55" width="69" height="7" rx="2" />
          <path className="line accent" d="M554 79V48m-5 6l5 -6 5 6" />
          <path className="line cyan" d="M484 20V30m-5 0h10" />
          <path className="line cyan" d="M522 20V36m-5 0h10" />
          <text x="510" y="127" textAnchor="middle">
            Exhaust
          </text>
        </svg>
      </figure>
      <div className="mechanics-table">
        <table>
          <caption>What changes over 720°?</caption>
          <thead>
            <tr>
              <th scope="col">Stroke</th>
              <th scope="col">Crank angle</th>
              <th scope="col">Piston and valves</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Intake</th>
              <td>0–180°</td>
              <td>Piston down; intake valve open.</td>
            </tr>
            <tr>
              <th scope="row">Compression</th>
              <td>180–360°</td>
              <td>Piston up; both valves closed.</td>
            </tr>
            <tr>
              <th scope="row">Power</th>
              <td>360–540°</td>
              <td>Combustion pushes the piston down; both valves closed.</td>
            </tr>
            <tr>
              <th scope="row">Exhaust</th>
              <td>540–720°</td>
              <td>Piston up; exhaust valve open.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <ol className="mechanics-path" aria-label="How rotation reaches the rear wheel">
        <li>
          <span>
            <strong>Piston</strong>
            <br />
            Linear motion
          </span>
        </li>
        <li>
          <span aria-hidden="true">→</span>
          <span>
            <strong>Crankshaft</strong>
            <br />
            Rotation
          </span>
        </li>
        <li>
          <span aria-hidden="true">→</span>
          <span>
            <strong>Clutch</strong>
            <br />
            Couples the two shafts
          </span>
        </li>
        <li>
          <span aria-hidden="true">→</span>
          <span>
            <strong>Gearbox</strong>
            <br />
            Changes speed and torque
          </span>
        </li>
        <li>
          <span aria-hidden="true">→</span>
          <span>
            <strong>Final drive</strong>
            <br />
            Turns the rear wheel
          </span>
        </li>
      </ol>
    </section>
  )
}
function CylindersSection() {
  return (
    <section className="guide-section" id="cylinders">
      <h2>Singles, twins, triples and fours</h2>
      <p>
        A single has one piston and can use a simpler component layout. Its power strokes are farther apart. A
        twin’s feel depends on the spacing between its two power strokes. A triple has three power strokes per
        720°, a four has four.
      </p>
      <p>
        A parallel twin has two cylinders side by side. A V-twin has angled banks, and a flat twin has opposed
        cylinders. Layout, crank phasing and firing order are separate design choices.
      </p>
      <p>
        Closer firing intervals can spread torque pulses more evenly, but feel, peak output and low-speed torque
        also depend on displacement, airflow, controls and gearing. Cylinder count alone does not tell you how
        fast or easy a bike will be.
      </p>
      <figure>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Firing positions over two crankshaft revolutions"
          className="tech-plot"
          viewBox="0 0 590 250"
        >
          <path className="axis" d="M134 17V210H554" />
          <text x="14" y="36">
            Single
          </text>
          <path className="axis" d="M134 31H554" />
          <circle className="accent" cx="134.0" cy="31" r="5" />
          <text x="14" y="75">
            Twin · even
          </text>
          <path className="axis" d="M134 70H554" />
          <circle className="accent" cx="134.0" cy="70" r="5" />
          <circle className="accent" cx="344.0" cy="70" r="5" />
          <text x="14" y="114">
            Twin · 270°
          </text>
          <path className="axis" d="M134 109H554" />
          <circle className="accent" cx="134.0" cy="109" r="5" />
          <circle className="accent" cx="291.5" cy="109" r="5" />
          <text x="14" y="153">
            Triple · even
          </text>
          <path className="axis" d="M134 148H554" />
          <circle className="accent" cx="134.0" cy="148" r="5" />
          <circle className="accent" cx="274.0" cy="148" r="5" />
          <circle className="accent" cx="414.0" cy="148" r="5" />
          <text x="14" y="192">
            Four · even
          </text>
          <path className="axis" d="M134 187H554" />
          <circle className="accent" cx="134.0" cy="187" r="5" />
          <circle className="accent" cx="239.0" cy="187" r="5" />
          <circle className="accent" cx="344.0" cy="187" r="5" />
          <circle className="accent" cx="449.0" cy="187" r="5" />
          <text x="134.0" y="232" textAnchor="middle">
            0°
          </text>
          <text x="239.0" y="232" textAnchor="middle">
            180°
          </text>
          <text x="344.0" y="232" textAnchor="middle">
            360°
          </text>
          <text x="449.0" y="232" textAnchor="middle">
            540°
          </text>
          <text x="554.0" y="232" textAnchor="middle">
            720°
          </text>
        </svg>
        <figcaption>
          Dots show idealized firing events. The 270° example alternates 270° and 450° gaps. The pattern repeats
          after 720°.
        </figcaption>
      </figure>
      <figure>
        <svg
          className="tech-plot"
          viewBox="0 0 590 155"
          role="img"
          aria-label="Cylinder arrangement, front-view schematic"
        >
          <g className="cyan">
            <rect x="59" y="24" width="25" height="53" rx="4" />
            <rect x="91" y="24" width="25" height="53" rx="4" />
            <rect x="268" y="27" width="25" height="53" rx="4" transform="rotate(-23 281 76)" />
            <rect x="296" y="27" width="25" height="53" rx="4" transform="rotate(23 309 76)" />
            <rect x="436" y="50" width="50" height="24" rx="4" />
            <rect x="503" y="50" width="50" height="24" rx="4" />
          </g>
          <g className="axis">
            <path d="M71 77L88 91l16-14M281 77l14 14 14-14M486 62h17" />
            <circle cx="88" cy="93" r="9" />
            <circle cx="295" cy="93" r="9" />
            <circle cx="495" cy="62" r="9" />
          </g>
          <g textAnchor="middle">
            <text x="88" y="129">
              Inline
            </text>
            <text x="295" y="129">
              V-twin
            </text>
            <text x="495" y="129">
              Flat twin
            </text>
          </g>
        </svg>
        <figcaption>Cylinder arrangement, front-view schematic</figcaption>
      </figure>
      <div className="mechanics-table">
        <table>
          <caption>Firing counts and spacing</caption>
          <thead>
            <tr>
              <th scope="col">Example</th>
              <th scope="col">Power strokes / 720°</th>
              <th scope="col">Intervals</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Single</th>
              <td>1</td>
              <td>720°</td>
            </tr>
            <tr>
              <th scope="row">360° parallel twin</th>
              <td>2</td>
              <td>360° / 360°</td>
            </tr>
            <tr>
              <th scope="row">270° parallel twin</th>
              <td>2</td>
              <td>270° / 450°</td>
            </tr>
            <tr>
              <th scope="row">Even-firing triple</th>
              <td>3</td>
              <td>240° each</td>
            </tr>
            <tr>
              <th scope="row">Even-firing four</th>
              <td>4</td>
              <td>180° each</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  )
}
function TorqueSection() {
  return (
    <section className="guide-section" id="torque">
      <h2>Torque, power and gearing</h2>
      <p>
        Torque is the turning moment at a shaft (N·m). Power is the rate of doing work: torque multiplied by
        angular speed. The same 100 N·m produces different power at different speeds. More revs do not guarantee
        more power if torque falls.
      </p>
      <p>
        With otherwise equal conditions, a lower gear reduces crankshaft speed more and multiplies rear-wheel
        torque. That is one reason first gear is used to start. At the same road speed, a lower gear calls for
        higher engine revs.
      </p>
      <div className="mechanism">Power (kW) = torque (N·m) × engine speed (rpm) ÷ about 9,550</div>
      <div className="mechanics-table">
        <table>
          <caption>What a reduction does · idealized examples</caption>
          <thead>
            <tr>
              <th scope="col">Ratio</th>
              <th scope="col">Output speed</th>
              <th scope="col">Output torque</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">3:1</th>
              <td>1,000 rpm</td>
              <td>90 N·m</td>
            </tr>
            <tr>
              <th scope="row">2:1</th>
              <td>1,500 rpm</td>
              <td>60 N·m</td>
            </tr>
            <tr>
              <th scope="row">1:1</th>
              <td>3,000 rpm</td>
              <td>30 N·m</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Example input is 3,000 rpm and 30 N·m. The table considers one gear pair and ignores losses and other
        reductions.
      </p>
    </section>
  )
}
function ClutchSection() {
  return (
    <section className="guide-section" id="clutch">
      <h2>What does a clutch connect?</h2>
      <p>
        Many manual motorcycles use alternating friction and steel plates tied to the engine and gearbox sides.
        Springs clamp the stack so friction makes both sides rotate together. In a wet multiplate clutch, oil
        lubricates and cools the stack.
      </p>
      <p>
        Pulling the lever disengages the clutch by unloading the plates. Releasing it lets spring pressure clamp
        the pack, linking both sides with little relative speed. Pulling the lever increases separation.
      </p>
      <p>
        Neutral is a gearbox state with no drive gear selected. First gear with the clutch pulled separates the
        engine from the gearbox temporarily. They interrupt drive at different points.
      </p>
      <div id="clutch-3d" className="mechanics-demo" data-mechanism="clutch" hidden>
        <h3>3D · Inside a multiplate clutch</h3>
        <div className="mechanics-demo-layout">
          <canvas
            className="mechanics-model"
            width="800"
            height="500"
            role="img"
            aria-label="Multiplate clutch model"
          >
            Multiplate clutch model
          </canvas>
          <div className="mechanics-controls">
            <p>
              Pick a state and press Play. The orange plates are on the engine side. The teal plates stay still,
              turn slower, or turn together with the orange ones. Plate spacing is exaggerated.
            </p>
            <output data-status="" aria-live="off" />
            <div className="mechanics-buttons">
              <button type="button" value="0" data-step="Disengaged" aria-pressed="false">
                Disengaged
              </button>
              <button type="button" value="1" data-step="Slipping" aria-pressed="false">
                Slipping
              </button>
              <button type="button" value="2" data-step="Engaged" aria-pressed="false">
                Engaged
              </button>
              <button type="button" data-motion="" data-play="Play" data-pause="Pause" aria-pressed="false">
                Play
              </button>
            </div>
            <label>
              Clutch engagement
              <input type="range" data-position="" min="0" max="2" defaultValue="0" />
            </label>
            <label>
              View angle
              <input type="range" data-angle="" min="-75" max="75" defaultValue="-32" />
            </label>
          </div>
        </div>
      </div>
      <figure>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Clutch plate pressure in three positions"
          className="tech-plot"
          viewBox="0 0 590 137"
        >
          <path className="axis" d="M37 28H143V93H37Z" />
          <rect className="accent" x="45.0" y="38" width="5" height="45" rx="1" />
          <rect className="cyan" x="63.0" y="38" width="5" height="45" rx="1" />
          <rect className="accent" x="81.0" y="38" width="5" height="45" rx="1" />
          <rect className="cyan" x="99.0" y="38" width="5" height="45" rx="1" />
          <rect className="accent" x="117.0" y="38" width="5" height="45" rx="1" />
          <rect className="cyan" x="135.0" y="38" width="5" height="45" rx="1" />
          <path className="axis" d="M227 28H333V93H227Z" />
          <rect className="accent" x="252.5" y="38" width="5" height="45" rx="1" />
          <rect className="cyan" x="263.5" y="38" width="5" height="45" rx="1" />
          <rect className="accent" x="274.5" y="38" width="5" height="45" rx="1" />
          <rect className="cyan" x="285.5" y="38" width="5" height="45" rx="1" />
          <rect className="accent" x="296.5" y="38" width="5" height="45" rx="1" />
          <rect className="cyan" x="307.5" y="38" width="5" height="45" rx="1" />
          <path className="axis" d="M417 28H523V93H417Z" />
          <rect className="accent" x="452.5" y="38" width="5" height="45" rx="1" />
          <rect className="cyan" x="459.5" y="38" width="5" height="45" rx="1" />
          <rect className="accent" x="466.5" y="38" width="5" height="45" rx="1" />
          <rect className="cyan" x="473.5" y="38" width="5" height="45" rx="1" />
          <rect className="accent" x="480.5" y="38" width="5" height="45" rx="1" />
          <rect className="cyan" x="487.5" y="38" width="5" height="45" rx="1" />
          <text x="90" y="115" textAnchor="middle">
            Disengaged
          </text>
          <text x="280" y="115" textAnchor="middle">
            Friction zone
          </text>
          <text x="470" y="115" textAnchor="middle">
            Engaged
          </text>
        </svg>
        <figcaption>
          Orange plates connect to the engine, blue plates to the gearbox. Spacing is exaggerated.
        </figcaption>
      </figure>
      <div className="mechanics-table">
        <table>
          <caption>Lever position and how the plate packs behave</caption>
          <thead>
            <tr>
              <th scope="col">Lever</th>
              <th scope="col">Plate pressure</th>
              <th scope="col">Torque transfer</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Pulled in</th>
              <td>Low</td>
              <td>Nearly disconnected.</td>
            </tr>
            <tr>
              <th scope="row">Partly released</th>
              <td>Increasing</td>
              <td>Plates slip while passing some torque.</td>
            </tr>
            <tr>
              <th scope="row">Released</th>
              <td>Spring clamp load</td>
              <td>Both sides turn at the same speed when fully engaged.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  )
}
function SlipSection() {
  return (
    <section className="guide-section" id="slip">
      <h2>The friction zone lets speeds differ</h2>
      <p>
        At a stop the engine idles, while the wheel side is effectively stationary. As the lever comes out, spring
        pressure makes the plates transmit torque while slipping. This is the friction zone, and it is not
        necessarily halfway through lever travel.
      </p>
      <p>
        Once the wheel side begins turning, the speed difference decreases. Completing engagement then reduces the
        shock. A fast engagement with a large speed mismatch can jerk the bike forward or pull the engine speed
        down.
      </p>
      <p>
        Slip turns energy into heat. High revs or heavy load held for longer create more heat and wear. Hold a
        stopped bike on a hill with the brake.
      </p>
      <figure>
        <svg
          className="tech-plot"
          viewBox="0 0 590 230"
          role="img"
          aria-label="Diagram of a gradual launch. The gap between the curves is the speed difference across the clutch. The two curves meet when the plates turn together."
        >
          <path className="axis" d="M64 30V187H553" />
          <path className="line accent" d="M64 78C140 57 191 55 265 67S374 83 436 55L548 40" />
          <path
            className="line cyan visually-dashed"
            d="M64 181H135C234 178 266 152 348 102Q391 67 436 55L548 40"
          />
          <path className="axis" d="M180 65V162M173 65h14m-14 97h14" />
          <text x="68" y="25">
            Relative speed
          </text>
          <text x="196" y="57">
            Engine side
          </text>
          <text x="239" y="162">
            Transmission side
          </text>
          <text x="486" y="211">
            Time
          </text>
        </svg>
        <figcaption>
          Diagram of a gradual launch. The gap between the curves is the speed difference across the clutch. The
          two curves meet when the plates turn together.
        </figcaption>
      </figure>
      <div className="mechanics-table">
        <table>
          <caption>Where the slipping energy goes</caption>
          <thead>
            <tr>
              <th scope="col">Example</th>
              <th scope="col">Across the plates</th>
              <th scope="col">What changes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Start of launch</th>
              <td>Large speed difference</td>
              <td>Friction transfers torque and generates heat.</td>
            </tr>
            <tr>
              <th scope="row">Moving away</th>
              <td>Speed difference shrinks</td>
              <td>Less slip as the two sides approach the same speed.</td>
            </tr>
            <tr>
              <th scope="row">Long, high-load slip</th>
              <td>Speed difference persists under load</td>
              <td>More heat accumulates in the clutch.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  )
}
function StallSection() {
  return (
    <section className="guide-section" id="stall">
      <h2>Why does an engine stall?</h2>
      <p>
        At low throttle, a sudden load from a stationary bike can pull engine revs down. If combustion cannot
        produce enough torque to sustain rotation, the crank stops and the engine stalls.
      </p>
      <p>
        Dropping the clutch, starting in too high a gear, starting under load, or engaging firmly while the brakes
        are still applied can drag the revs down. Fuel or mechanical faults are separate causes.
      </p>
      <p>
        If the revs collapse or the engine shudders, pull the clutch to remove the load and secure the bike with
        the brakes. Check your surroundings, then retry in first with gentle throttle and gradual engagement.
      </p>
      <figure className="mechanics-stall-chart">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Engine speed with a smooth and stalled start"
          className="tech-plot"
          viewBox="0 0 590 224"
        >
          <path className="axis" d="M60 17V188H548M60 94H548" />
          <path className="line cyan" d="M60 85 C130 82 163 113 231 100 S354 54 546 45" />
          <path className="line accent visually-dashed" d="M60 85H137 C177 86 161 188 264 188H546" />
          <text x="63" y="27">
            Engine speed
          </text>
          <text x="420" y="34">
            Smooth start
          </text>
          <text x="418" y="175">
            Stall
          </text>
          <text x="516" y="212">
            Time
          </text>
          <text x="41" y="193">
            0
          </text>
        </svg>
        <figcaption>
          Conceptual curves, not measured or recommended RPM. A brief drop is different from falling to zero.
        </figcaption>
      </figure>
      <ol className="mechanics-path" aria-label="How a launch stall develops">
        <li>
          <span>
            <strong>Clutch grabs</strong>
            <br />
            Load rises suddenly
          </span>
        </li>
        <li>
          <span aria-hidden="true">→</span>
          <span>
            <strong>RPM falls</strong>
            <br />
            Engine cannot sustain rotation
          </span>
        </li>
        <li>
          <span aria-hidden="true">→</span>
          <span>
            <strong>Crank stops</strong>
            <br />
            Engine stalls
          </span>
        </li>
      </ol>
      <div className="mechanics-table">
        <table>
          <caption>Common launch stalls</caption>
          <thead>
            <tr>
              <th scope="col">Condition</th>
              <th scope="col">Why RPM drops</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Fast release</th>
              <td>The clutch applies load faster than the engine can take it.</td>
            </tr>
            <tr>
              <th scope="row">Starting in a higher gear</th>
              <td>Less rear-wheel torque multiplication makes it harder to get moving.</td>
            </tr>
            <tr>
              <th scope="row">Uphill or loaded</th>
              <td>The bike needs more drive torque to get moving.</td>
            </tr>
            <tr>
              <th scope="row">Brake held while engaging firmly</th>
              <td>The wheel cannot accelerate as the clutch couples.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  )
}
function BrakingSection() {
  return (
    <section className="guide-section" id="braking">
      <h2>Why does closing the throttle slow the bike?</h2>
      <p>
        Under power the engine drives the rear wheel. Close the throttle with a gear engaged and the clutch
        connected, and the moving rear wheel back-drives the engine. Pumping against the restricted intake,
        friction and accessory loads resist rotation. That resistance reaches the rear wheel as engine braking.
      </p>
      <p>
        Compression alone is not the whole effect. Expanding gas returns some of the work done compressing it.
        Revs, gearing and throttle control affect engine braking. Neutral or a disengaged clutch interrupts that
        path to the wheel.
      </p>
      <p>
        An abrupt downshift at the same road speed introduces a larger speed mismatch and back torque, which can
        unsettle the rear tyre. Avoid abrupt inputs in turns or on slippery roads. A slipper clutch can reduce
        back torque.
      </p>
      <p>
        Use the front and rear brakes appropriately for controlled slowing and stopping. Closing the throttle
        alone may not illuminate the brake light. Be mindful of following traffic. Disengage the clutch before
        revs fall too low near a stop.
      </p>
      <h3>Drive torque during acceleration</h3>
      <ol className="mechanics-path" aria-label="Drive torque during acceleration">
        <li>
          <span>
            <strong>Engine</strong>
            <br />
            Drives
          </span>
        </li>
        <li>
          <span aria-hidden="true">→</span>
          <span>
            <strong>Clutch and gears</strong>
            <br />
            Transmit torque
          </span>
        </li>
        <li>
          <span aria-hidden="true">→</span>
          <span>
            <strong>Rear wheel</strong>
            <br />
            Accelerates
          </span>
        </li>
      </ol>
      <h3>Torque path in engine braking</h3>
      <ol className="mechanics-path" aria-label="Torque path in engine braking">
        <li>
          <span>
            <strong>Rear wheel</strong>
            <br />
            Back-drives
          </span>
        </li>
        <li>
          <span aria-hidden="true">→</span>
          <span>
            <strong>Gears and clutch</strong>
            <br />
            Transmit reverse torque
          </span>
        </li>
        <li>
          <span aria-hidden="true">→</span>
          <span>
            <strong>Engine</strong>
            <br />
            Resists rotation
          </span>
        </li>
      </ol>
      <div className="mechanics-table">
        <table>
          <caption>When the engine can slow the bike</caption>
          <thead>
            <tr>
              <th scope="col">State</th>
              <th scope="col">What reaches the rear wheel</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">In gear, clutch engaged</th>
              <td>Engine drag reaches the wheel with the throttle closed.</td>
            </tr>
            <tr>
              <th scope="row">Clutch disengaged</th>
              <td>The engine-to-wheel path is largely interrupted.</td>
            </tr>
            <tr>
              <th scope="row">Neutral</th>
              <td>The gearbox does not couple engine drag to the rear wheel.</td>
            </tr>
          </tbody>
        </table>
      </div>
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
      <nav className="guide-jump" aria-label="On this page">
        <a href="#engine">What does an engine turn?</a>
        <a href="#cylinders">Singles, twins, triples and fours</a>
        <a href="#torque">Torque, power and gearing</a>
        <a href="#clutch">What does a clutch connect?</a>
        <a href="#slip">The friction zone lets speeds differ</a>
        <a href="#stall">Why does an engine stall?</a>
        <a href="#braking">Why does closing the throttle slow the bike?</a>
      </nav>
      <EngineSection />
      <CylindersSection />
      <TorqueSection />
      <ClutchSection />
      <SlipSection />
      <StallSection />
      <BrakingSection />
    </main>
  )
}
export default function LeadProtectorsEnDreamPlazaPage() {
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

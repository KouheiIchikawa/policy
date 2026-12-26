import { SiteFooter1 as SiteFooter } from './layout.jsx'
function SiteHeader() {
  return (
    <header className="site-header">
      <a className="wordmark" href="index.html">
        <img src="assets/icon.png" width="38" height="38" alt="" />
        <span>
          LEAD
          <br />
          PROTECTORS
        </span>
      </a>
      <nav aria-label="メイン">
        <a href="privacy-policy.html">プライバシー</a>
        <a href="terms.html">利用規約</a>
        <a href="support.html">サポート</a>
      </nav>
      <a className="language" href="en/dream-plaza.html" lang="en" hrefLang="en">
        EN
      </a>
    </header>
  )
}
function GuideBannerSection() {
  return (
    <section className="guide-banner">
      <div>
        <p className="eyebrow">DREAM PLAZA</p>
        <h1>エンジンとクラッチの仕組み</h1>
        <p>男性ライダーと、気筒の中から後輪まで動力を追いかける。半クラ、エンスト、エンジンブレーキまで。</p>
      </div>
      <img
        src="guide/art/dream-plaza.webp"
        width="764"
        height="508"
        alt="ドリームプラザでエンジンを指す男性ライダー"
        fetchPriority="high"
      />
    </section>
  )
}
function EngineSection() {
  return (
    <section className="guide-section" id="engine">
      <h2>エンジンは何を回している？</h2>
      <p>
        気筒はピストンが上下する筒。ピストンをコンロッドとクランク軸につなぐことで、燃焼で押し下げる力を回転に変える。エンジンの回転はクラッチ、変速機、最終駆動を通って後輪へ届く。
      </p>
      <p>
        4ストロークは、混合気のもとになる空気を吸う〈吸気〉、ピストンで圧縮〈圧縮〉、点火されて膨張しピストンを押す〈燃焼・膨張〉、燃えたガスを外へ出す〈排気〉。吸気時に燃料を混ぜる方式と、あとから気筒へ噴射する方式がある。基本はクランク2回転＝720°で1気筒に燃焼の仕事が1回。
      </p>
      <p>
        排気量は全気筒の行程容積の合計。たとえば総排気量400 ccを同じ大きさの2気筒に分けるなら1気筒あたり約200
        cc。排気量、気筒数、バルブ数は別々の仕様。
      </p>
      <div id="engine-3d" className="mechanics-demo" data-mechanism="engine" hidden>
        <h3>3Dで見る・4ストローク</h3>
        <div className="mechanics-demo-layout">
          <canvas
            className="mechanics-model"
            width="800"
            height="500"
            role="img"
            aria-label="4ストロークの断面模型"
          >
            4ストロークの断面模型
          </canvas>
          <div className="mechanics-controls">
            <p>
              クランクを2回転させるか、行程を選んで止めて見よう。青緑は吸気弁、橙は排気弁、赤は膨張開始付近の点火。弁のタイミングや寸法は簡略化。
            </p>
            <output data-status="" aria-live="off" />
            <div className="mechanics-buttons">
              <button type="button" value="90" data-step="吸気" aria-pressed="false">
                吸気
              </button>
              <button type="button" value="270" data-step="圧縮" aria-pressed="false">
                圧縮
              </button>
              <button type="button" value="380" data-step="燃焼・膨張" aria-pressed="false">
                燃焼・膨張
              </button>
              <button type="button" value="630" data-step="排気" aria-pressed="false">
                排気
              </button>
              <button type="button" data-motion="" data-play="再生" data-pause="一時停止" aria-pressed="false">
                再生
              </button>
            </div>
            <label>
              クランク角
              <input type="range" data-position="" min="0" max="720" defaultValue="32" />
            </label>
            <label>
              見る角度
              <input type="range" data-angle="" min="-75" max="75" defaultValue="28" />
            </label>
          </div>
        </div>
      </div>
      <figure>
        <svg
          role="img"
          aria-label="4ストロークのシリンダーとピストン。吸気と膨張で下へ、圧縮と排気で上へ動く。"
          className="tech-plot"
          viewBox="0 0 590 140"
        >
          <path className="axis" d="M44 32H122V97H44Z M84 82V106" />
          <rect className="cyan" x="48" y="75" width="69" height="7" rx="2" />
          <path className="line accent" d="M128 48V79m-5 -6l5 6 5 -6" />
          <path className="line cyan" d="M58 20V36m-5 0h10" />
          <path className="line cyan" d="M96 20V30m-5 0h10" />
          <text x="84" y="127" textAnchor="middle">
            吸気
          </text>
          <path className="axis" d="M186 32H264V97H186Z M226 57V106" />
          <rect className="cyan" x="190" y="50" width="69" height="7" rx="2" />
          <path className="line accent" d="M270 79V48m-5 6l5 -6 5 6" />
          <path className="line cyan" d="M200 20V30m-5 0h10" />
          <path className="line cyan" d="M238 20V30m-5 0h10" />
          <text x="226" y="127" textAnchor="middle">
            圧縮
          </text>
          <path className="axis" d="M328 32H406V97H328Z M368 77V106" />
          <rect className="cyan" x="332" y="70" width="69" height="7" rx="2" />
          <path className="line accent" d="M412 48V79m-5 -6l5 6 5 -6" />
          <path className="line cyan" d="M342 20V30m-5 0h10" />
          <path className="line cyan" d="M380 20V30m-5 0h10" />
          <path className="line accent" d="M365 43l-6 8h8l-4 8" />
          <text x="368" y="127" textAnchor="middle">
            燃焼・膨張
          </text>
          <path className="axis" d="M470 32H548V97H470Z M510 62V106" />
          <rect className="cyan" x="474" y="55" width="69" height="7" rx="2" />
          <path className="line accent" d="M554 79V48m-5 6l5 -6 5 6" />
          <path className="line cyan" d="M484 20V30m-5 0h10" />
          <path className="line cyan" d="M522 20V36m-5 0h10" />
          <text x="510" y="127" textAnchor="middle">
            排気
          </text>
        </svg>
      </figure>
      <div className="mechanics-table">
        <table>
          <caption>クランク720°で変わるもの</caption>
          <thead>
            <tr>
              <th scope="col">行程</th>
              <th scope="col">クランク角</th>
              <th scope="col">ピストンとバルブ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">吸気</th>
              <td>0〜180°</td>
              <td>ピストンが下がり、吸気弁が開く。</td>
            </tr>
            <tr>
              <th scope="row">圧縮</th>
              <td>180〜360°</td>
              <td>ピストンが上がり、両弁を閉じる。</td>
            </tr>
            <tr>
              <th scope="row">燃焼・膨張</th>
              <td>360〜540°</td>
              <td>燃焼でピストンが下がる。両弁は閉じる。</td>
            </tr>
            <tr>
              <th scope="row">排気</th>
              <td>540〜720°</td>
              <td>ピストンが上がり、排気弁が開く。</td>
            </tr>
          </tbody>
        </table>
      </div>
      <ol className="mechanics-path" aria-label="後輪までの動力の流れ">
        <li>
          <span>
            <strong>ピストン</strong>
            <br />
            上下運動
          </span>
        </li>
        <li>
          <span aria-hidden="true">→</span>
          <span>
            <strong>クランク軸</strong>
            <br />
            回転に変換
          </span>
        </li>
        <li>
          <span aria-hidden="true">→</span>
          <span>
            <strong>クラッチ</strong>
            <br />
            軸をつなぐ
          </span>
        </li>
        <li>
          <span aria-hidden="true">→</span>
          <span>
            <strong>変速機</strong>
            <br />
            回転数とトルクを変える
          </span>
        </li>
        <li>
          <span aria-hidden="true">→</span>
          <span>
            <strong>最終駆動</strong>
            <br />
            後輪を回す
          </span>
        </li>
      </ol>
    </section>
  )
}
function CylindersSection() {
  return (
    <section className="guide-section" id="cylinders">
      <h2>単気筒、2気筒、3気筒、4気筒</h2>
      <p>
        単気筒はピストンが1つで部品の構成を簡素にしやすく、1回ずつの燃焼の間隔が長い。2気筒は2つの燃焼がどのタイミングで来るかで鼓動が変わる。3気筒なら3回、4気筒なら4回、720°の間に燃焼の仕事がある。
      </p>
      <p>
        並列（直列）2気筒は2本の気筒を横に並べる設計。V型2気筒は気筒列を角度をつけて置く。水平対向2気筒は左右に向かい合わせる。レイアウトと、クランク軸上の位相や点火順序は別の設計要素。
      </p>
      <p>
        一般に燃焼間隔を詰めると力の脈を細かく分けやすい。一方で、乗り味や最高出力、低速トルクは排気量・吸排気・制御・ギヤ比などでも変わる。気筒数だけで速さや扱いやすさは決まらない。
      </p>
      <figure>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="クランク2回転中の燃焼間隔"
          className="tech-plot"
          viewBox="0 0 590 250"
        >
          <path className="axis" d="M134 17V210H554" />
          <text x="14" y="36">
            単気筒
          </text>
          <path className="axis" d="M134 31H554" />
          <circle className="accent" cx="134.0" cy="31" r="5" />
          <text x="14" y="75">
            2気筒・等間隔
          </text>
          <path className="axis" d="M134 70H554" />
          <circle className="accent" cx="134.0" cy="70" r="5" />
          <circle className="accent" cx="344.0" cy="70" r="5" />
          <text x="14" y="114">
            2気筒・270°
          </text>
          <path className="axis" d="M134 109H554" />
          <circle className="accent" cx="134.0" cy="109" r="5" />
          <circle className="accent" cx="291.5" cy="109" r="5" />
          <text x="14" y="153">
            3気筒・等間隔
          </text>
          <path className="axis" d="M134 148H554" />
          <circle className="accent" cx="134.0" cy="148" r="5" />
          <circle className="accent" cx="274.0" cy="148" r="5" />
          <circle className="accent" cx="414.0" cy="148" r="5" />
          <text x="14" y="192">
            4気筒・等間隔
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
        <figcaption>●は燃焼の開始を示す模式図。270°の例は270°・450°間隔。720°の先は次のサイクルへ。</figcaption>
      </figure>
      <figure>
        <svg className="tech-plot" viewBox="0 0 590 155" role="img" aria-label="前から見た気筒配置の模式図">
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
              並列
            </text>
            <text x="295" y="129">
              V型
            </text>
            <text x="495" y="129">
              水平対向
            </text>
          </g>
        </svg>
        <figcaption>前から見た気筒配置の模式図</figcaption>
      </figure>
      <div className="mechanics-table">
        <table>
          <caption>燃焼回数と間隔の比較</caption>
          <thead>
            <tr>
              <th scope="col">例</th>
              <th scope="col">720°での回数</th>
              <th scope="col">燃焼間隔</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">単気筒</th>
              <td>1回</td>
              <td>720°</td>
            </tr>
            <tr>
              <th scope="row">並列2気筒・360°</th>
              <td>2回</td>
              <td>360° / 360°</td>
            </tr>
            <tr>
              <th scope="row">並列2気筒・270°</th>
              <td>2回</td>
              <td>270° / 450°</td>
            </tr>
            <tr>
              <th scope="row">等間隔3気筒</th>
              <td>3回</td>
              <td>240°ずつ</td>
            </tr>
            <tr>
              <th scope="row">等間隔4気筒</th>
              <td>4回</td>
              <td>180°ずつ</td>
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
      <h2>トルク・出力・ギヤ比</h2>
      <p>
        トルクは軸を回す力の強さ（N·m）。出力は仕事をする速さで、トルク×角速度。トルクが100
        N·mでも回転数が違えば出力は違う。逆に高回転でもトルクが落ちると、出力が伸び続けるとは限らない。
      </p>
      <p>
        同じ条件なら、低いギヤはクランクの回転をより多く減速して後輪トルクを増やす。低速の発進に1速を使う理由でもある。同じ車速で低いギヤに入れると、エンジン側の必要回転数が上がる。
      </p>
      <div className="mechanism">出力（kW）＝ トルク（N·m）× 回転数（rpm）÷ 約9,550</div>
      <div className="mechanics-table">
        <table>
          <caption>ギヤで減速するとどう変わるか</caption>
          <thead>
            <tr>
              <th scope="col">減速比</th>
              <th scope="col">出力軸の回転数</th>
              <th scope="col">出力軸のトルク</th>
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
      <p>入力が3,000 rpm・30 N·mの例。ギヤ1組だけの理想値で、損失やほかの減速段は省略。</p>
    </section>
  )
}
function ClutchSection() {
  return (
    <section className="guide-section" id="clutch">
      <h2>クラッチは何をつないでいる？</h2>
      <p>
        多くのMT車では、エンジン側と変速機側につながる摩擦板と鋼板が交互に重なっている。ばねが板を押し付ければ、摩擦で一体になって回る。湿式多板式ではその板がオイルに浸かり、潤滑と冷却を受ける。
      </p>
      <p>
        レバーを握る〈切る〉と押し付けが弱まり、板が滑るか離れて動力がほぼ途切れる。レバーを放す〈つなぐ〉とばねが板を圧着し、つながった両側の回転にほぼ差がなくなる。握り込み＝接続、ではない。
      </p>
      <p>
        Nは変速機側で駆動が選ばれていない状態。1速のままクラッチを切るのは、エンジンと変速機の間を一時的に切る状態。後輪へ動力が届きにくい点は似ていても、止めている場所が違う。
      </p>
      <div id="clutch-3d" className="mechanics-demo" data-mechanism="clutch" hidden>
        <h3>3Dで見る・多板クラッチ</h3>
        <div className="mechanics-demo-layout">
          <canvas className="mechanics-model" width="800" height="500" role="img" aria-label="多板クラッチの模型">
            多板クラッチの模型
          </canvas>
          <div className="mechanics-controls">
            <p>
              状態を選んで再生。橙はエンジン側、青緑は変速機側。切ると青緑は止まり、半クラでは遅く回り、つなぐと一緒に回る。隙間は見やすく誇張。
            </p>
            <output data-status="" aria-live="off" />
            <div className="mechanics-buttons">
              <button type="button" value="0" data-step="切る" aria-pressed="false">
                切る
              </button>
              <button type="button" value="1" data-step="半クラ" aria-pressed="false">
                半クラ
              </button>
              <button type="button" value="2" data-step="つなぐ" aria-pressed="false">
                つなぐ
              </button>
              <button type="button" data-motion="" data-play="再生" data-pause="一時停止" aria-pressed="false">
                再生
              </button>
            </div>
            <label>
              クラッチのつながり
              <input type="range" data-position="" min="0" max="2" defaultValue="0" />
            </label>
            <label>
              見る角度
              <input type="range" data-angle="" min="-75" max="75" defaultValue="-32" />
            </label>
          </div>
        </div>
      </div>
      <figure>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="多板クラッチの板の押し付け方"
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
            切る
          </text>
          <text x="280" y="115" textAnchor="middle">
            半クラ
          </text>
          <text x="470" y="115" textAnchor="middle">
            つなぐ
          </text>
        </svg>
        <figcaption>橙はエンジン側、青は変速機側の板。間隔は押し付けの強さを説明するために誇張。</figcaption>
      </figure>
      <div className="mechanics-table">
        <table>
          <caption>レバー・板の押し付け・動力の関係</caption>
          <thead>
            <tr>
              <th scope="col">レバー</th>
              <th scope="col">板の押し付け</th>
              <th scope="col">動力の伝わり方</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">握り込む</th>
              <td>弱い</td>
              <td>動力はほぼ途切れる。</td>
            </tr>
            <tr>
              <th scope="row">少し戻す</th>
              <td>強まり始める</td>
              <td>板が滑りながらトルクを渡す。</td>
            </tr>
            <tr>
              <th scope="row">放す</th>
              <td>ばねで圧着</td>
              <td>つながり切ると両側が同じ速さで回る。</td>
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
      <h2>半クラは「半分」より、回転差を許す範囲</h2>
      <p>
        停車時、エンジン側はアイドリングで回り、後輪につながる側はほぼ止まっている。レバーを少し戻すと板に押し付け力が生まれ、滑りながら摩擦でトルクを渡し始める。この範囲が半クラ（摩擦域）。レバーの中央と決まっているわけではない。
      </p>
      <p>
        後輪側が回り始めると両側の回転差が小さくなる。そこからつなぎ切ると急なショックを抑えやすい。回転差が大きいのに急につなげば、車体が飛び出したり、エンジン回転が急落したりする。
      </p>
      <p>
        滑っている間に消費されるエネルギーは熱になる。高い回転や大きな負荷のまま長く滑らせるほど熱負担が増える。坂で車体を保持する役割はブレーキに持たせる。
      </p>
      <figure>
        <svg
          className="tech-plot"
          viewBox="0 0 590 230"
          role="img"
          aria-label="滑らかに発進する例。線の間の広さがクラッチ両側の回転差で、回転が揃うと2本が重なる。"
        >
          <path className="axis" d="M64 30V187H553" />
          <path className="line accent" d="M64 78C140 57 191 55 265 67S374 83 436 55L548 40" />
          <path
            className="line cyan visually-dashed"
            d="M64 181H135C234 178 266 152 348 102Q391 67 436 55L548 40"
          />
          <path className="axis" d="M180 65V162M173 65h14m-14 97h14" />
          <text x="68" y="25">
            回転の目安
          </text>
          <text x="196" y="57">
            エンジン側
          </text>
          <text x="239" y="162">
            変速機側
          </text>
          <text x="486" y="211">
            時間
          </text>
        </svg>
        <figcaption>
          滑らかに発進する例。線の間の広さがクラッチ両側の回転差で、回転が揃うと2本が重なる。
        </figcaption>
      </figure>
      <div className="mechanics-table">
        <table>
          <caption>滑っている間に何が起きるか</caption>
          <thead>
            <tr>
              <th scope="col">場面</th>
              <th scope="col">板の回転差</th>
              <th scope="col">起きること</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">発進の始め</th>
              <td>大きい</td>
              <td>摩擦でトルクを渡し、同時に発熱する。</td>
            </tr>
            <tr>
              <th scope="row">動き出した後</th>
              <td>小さくなる</td>
              <td>両側の回転が揃うにつれて、滑りが減る。</td>
            </tr>
            <tr>
              <th scope="row">高負荷で長く半クラ</th>
              <td>負荷がかかったまま差が残る</td>
              <td>クラッチに熱がたまりやすい。</td>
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
      <h2>エンストはなぜ起きる？</h2>
      <p>
        アクセル開度が小さくエンジンに余力が少ない状態で、止まっている車体の負荷をクラッチで急にかけると回転が落ちる。燃焼を続けて回転を保てるところまで戻せなければ、クランクが止まりエンストする。
      </p>
      <p>
        いきなりレバーを放す、重いギヤで出ようとする、坂や積載で負荷が高い、ブレーキがかかったまま強くつなぐ。どれも発進で回転を落とす要因になる。故障や燃料不足による停止とは切り分ける。
      </p>
      <p>
        回転の落ち込みや振動に気づいたら、クラッチを握って負荷を切り、ブレーキで停止を保つ。安全確認をしてから1速・半クラ・穏やかなスロットルでやり直す。
      </p>
      <figure className="mechanics-stall-chart">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="滑らかな発進とエンストのエンジン回転比較"
          className="tech-plot"
          viewBox="0 0 590 224"
        >
          <path className="axis" d="M60 17V188H548M60 94H548" />
          <path className="line cyan" d="M60 85 C130 82 163 113 231 100 S354 54 546 45" />
          <path className="line accent visually-dashed" d="M60 85H137 C177 86 161 188 264 188H546" />
          <text x="63" y="27">
            エンジン回転
          </text>
          <text x="420" y="34">
            滑らかな発進
          </text>
          <text x="418" y="175">
            エンスト
          </text>
          <text x="516" y="212">
            時間
          </text>
          <text x="41" y="193">
            0
          </text>
        </svg>
        <figcaption>
          模式図。実測値や推奨回転数ではない。短い回転の落ち込みと、回転がゼロに落ちるエンストの違いを示す。
        </figcaption>
      </figure>
      <ol className="mechanics-path" aria-label="発進でエンストする流れ">
        <li>
          <span>
            <strong>クラッチが急につながる</strong>
            <br />
            負荷が一気に増える
          </span>
        </li>
        <li>
          <span aria-hidden="true">→</span>
          <span>
            <strong>回転が落ちる</strong>
            <br />
            燃焼で回転を保てない
          </span>
        </li>
        <li>
          <span aria-hidden="true">→</span>
          <span>
            <strong>クランクが止まる</strong>
            <br />
            エンスト
          </span>
        </li>
      </ol>
      <div className="mechanics-table">
        <table>
          <caption>発進時にエンストしやすい場面</caption>
          <thead>
            <tr>
              <th scope="col">場面</th>
              <th scope="col">回転が落ちる理由</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">レバーを急に放す</th>
              <td>エンジンが受け止めきれない速さで負荷がかかる。</td>
            </tr>
            <tr>
              <th scope="row">高いギヤで発進</th>
              <td>後輪トルクを増やしにくく、動き出しにくい。</td>
            </tr>
            <tr>
              <th scope="row">上り坂・積載時</th>
              <td>動き出すのに必要な後輪トルクが増える。</td>
            </tr>
            <tr>
              <th scope="row">ブレーキをかけたまま強くつなぐ</th>
              <td>つながっても後輪が回り始められない。</td>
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
      <h2>アクセルを戻すと、なぜ減速する？</h2>
      <p>
        加速時はエンジンが後輪を回す。走行中にギヤを入れてクラッチがつながったままスロットルを閉じると、車体の慣性で後輪側がエンジンを回す向きになる。吸気を絞ったときのポンピング損失、摩擦、補機などへの仕事が抵抗となり、後輪へ減速トルクが返る。これがエンジンブレーキ。
      </p>
      <p>
        圧縮だけが抵抗の正体ではない。圧縮したガスは次の膨張で仕事の一部を返す。効き方は回転数、ギヤ比、スロットル制御などで違う。Nやクラッチを切った状態では、その経路で後輪を減速させられない。
      </p>
      <p>
        同じ車速で急に低いギヤを選んでつなぐと、回転の差と強い逆トルクで後輪が不安定になることがある。滑りやすい路面や旋回中は特に急操作を避ける。スリッパークラッチは逆トルクを逃がしやすくする機構。
      </p>
      <p>
        止まる・確実に減速するには前後ブレーキも適切に使う。スロットルを戻しただけでは車種によってブレーキランプが点かない。後続車への合図にも気を配る。停止直前にはクラッチを切り、低すぎる回転でつながったままにしない。
      </p>
      <h3>加速の力の向き</h3>
      <ol className="mechanics-path" aria-label="加速の力の向き">
        <li>
          <span>
            <strong>エンジン</strong>
            <br />
            駆動力を出す
          </span>
        </li>
        <li>
          <span aria-hidden="true">→</span>
          <span>
            <strong>クラッチ・変速機</strong>
            <br />
            トルクを伝える
          </span>
        </li>
        <li>
          <span aria-hidden="true">→</span>
          <span>
            <strong>後輪</strong>
            <br />
            車体を前へ進める
          </span>
        </li>
      </ol>
      <h3>エンジンブレーキの力の向き</h3>
      <ol className="mechanics-path" aria-label="エンジンブレーキの力の向き">
        <li>
          <span>
            <strong>後輪</strong>
            <br />
            車体の慣性で回る
          </span>
        </li>
        <li>
          <span aria-hidden="true">→</span>
          <span>
            <strong>変速機・クラッチ</strong>
            <br />
            エンジンへ回転を伝える
          </span>
        </li>
        <li>
          <span aria-hidden="true">→</span>
          <span>
            <strong>エンジン</strong>
            <br />
            回転に抵抗する
          </span>
        </li>
      </ol>
      <div className="mechanics-table">
        <table>
          <caption>エンジンの抵抗が後輪に届く条件</caption>
          <thead>
            <tr>
              <th scope="col">状態</th>
              <th scope="col">後輪への伝わり方</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">ギヤ入り・クラッチ接続</th>
              <td>アクセルを戻すと抵抗が後輪に届く。</td>
            </tr>
            <tr>
              <th scope="row">クラッチを切る</th>
              <td>エンジンと後輪の経路がほぼ切れる。</td>
            </tr>
            <tr>
              <th scope="row">ニュートラル</th>
              <td>変速機側で後輪への経路が切れる。</td>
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
      <nav className="guide-jump" aria-label="ガイド">
        <a href="index.html">トップ</a>
        <a href="school.html">教習所</a>
        <a href="dream-plaza.html">ドリームプラザ</a>
        <a href="touring.html">ツーリング</a>
      </nav>
      <nav className="guide-jump" aria-label="このページの目次">
        <a href="#engine">エンジンは何を回している？</a>
        <a href="#cylinders">単気筒、2気筒、3気筒、4気筒</a>
        <a href="#torque">トルク・出力・ギヤ比</a>
        <a href="#clutch">クラッチは何をつないでいる？</a>
        <a href="#slip">半クラは「半分」より、回転差を許す範囲</a>
        <a href="#stall">エンストはなぜ起きる？</a>
        <a href="#braking">アクセルを戻すと、なぜ減速する？</a>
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
export default function LeadProtectorsDreamPlazaPage() {
  return (
    <>
      <a className="skip" href="#main">
        本文へ
      </a>
      <SiteHeader />
      <PageContent />
      <SiteFooter />
      <a className="back-to-top" href="#page-top">
        <span aria-hidden="true">↑</span>
        {' ページ上部へ'}
      </a>
    </>
  )
}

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
      <a className="language" href="en/school.html" lang="en" hrefLang="en">
        EN
      </a>
    </header>
  )
}
function GuideBannerSection() {
  return (
    <section className="guide-banner">
      <div>
        <p className="eyebrow">DRIVING SCHOOL</p>
        <h1>止まったバイクから、発進へ。</h1>
        <p>オレンジのバイクの女性ライダーと、準備・点検・始動・後方確認・発進を順番に確認しよう。</p>
      </div>
      <img
        src="guide/art/school.webp"
        width="764"
        height="508"
        alt="教習コースでオレンジのバイクの横に立つ女性ライダー"
        fetchPriority="high"
      />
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
      <p className="guide-note">
        日本の一般的なMT二輪車・平坦路で左の路端から出る例。チェックリストは練習用で、実際の操作は教習指導員と車種の説明書に従う。操作の正確な順番・足や手の使い方はチェック項目を参照。
      </p>
      <form id="ride-checklist">
        <div className="guide-controls">
          <label htmlFor="check-progress">事前学習の進捗</label>
          <progress id="check-progress" value="0" max="27" />
          <output id="check-count" aria-live="polite" />
          <button type="reset">チェックをクリア</button>
        </div>
        <ol className="lesson-list">
          <li className="lesson with-art" id="step-01">
            <img
              src="guide/art/school-gear.webp"
              width="764"
              height="508"
              alt="ヘルメットのあごひもを締める女性ライダー"
              loading="lazy"
            />
            <div>
              <h2>
                <span className="lesson-index">01</span>装備を整える
              </h2>
              <ul className="checks">
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      ヘルメットとあごひも。規格に適合した、頭に合うヘルメットをかぶり、あごひもを締める。シールドは視界を確保できる状態にする。
                    </span>
                  </label>
                </li>
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      肌を覆う。ライディング用グローブ、長袖のプロテクター付き上着、長ズボン、くるぶしを覆う靴。ひもや裾を巻き込まないようにする。
                    </span>
                  </label>
                </li>
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      体調を確認。疲労・眠気・飲酒などで判断が鈍る状態なら乗らない。練習は教習所などの管理された環境で行う。
                    </span>
                  </label>
                </li>
              </ul>
            </div>
          </li>
          <li className="lesson with-art" id="step-02">
            <img
              src="guide/art/school-01.webp"
              width="764"
              height="508"
              alt="しゃがんでオレンジのバイクの前輪を点検する女性ライダー"
              loading="lazy"
            />
            <div>
              <h2>
                <span className="lesson-index">02</span>エンジンをかける前に車体を点検
              </h2>
              <ul className="checks">
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      タイヤと足回り。冷間時の空気圧、溝、偏摩耗、傷、異物を確認。ドライブチェーン車は、指定範囲のたるみ・給油状態・損傷を取扱説明書どおりに確認する。
                    </span>
                  </label>
                </li>
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      前後ブレーキ。レバーとペダルの感触、遊びや油量など指定の確認点を個別に見る。手で押せる場所では前後がそれぞれ効くことも確かめる。
                    </span>
                  </label>
                </li>
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      操作系と車体。スロットルが手を離すと戻るか、ハンドルやレバーが引っかからないか、スタンドが戻り保持されるか。漏れやゆるみ、積荷の固定も確認。
                    </span>
                  </label>
                </li>
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      液量・電装。燃料、指定の手順でエンジンオイルや冷却水を確認。キーを入れて確認が必要な灯火・警音器は、ヘッドライト、テール、前後のブレーキ灯、左右のウインカーまで見る。異常があれば発進しない。
                    </span>
                  </label>
                </li>
              </ul>
            </div>
          </li>
          <li className="lesson with-art" id="step-03">
            <img
              src="guide/art/school-surroundings.webp"
              width="764"
              height="508"
              alt="停車したバイクの横に立ち、教習コースを見渡す女性ライダー"
              loading="lazy"
            />
            <div>
              <h2>
                <span className="lesson-index">03</span>周囲と停止位置を確認
              </h2>
              <ul className="checks">
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      停車位置の前・横・後ろを見る。人、自転車、車両、段差、砂利、油、水たまりを確認。進路と、止まり直せる場所も決めておく。
                    </span>
                  </label>
                </li>
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      バイクの左側に立ち、前輪ブレーキをかける。自分の足元が安定し、車体を支えられる状態で次へ。
                    </span>
                  </label>
                </li>
              </ul>
            </div>
          </li>
          <li className="lesson with-art" id="step-04">
            <img src="guide/art/school-02.webp" width="764" height="508" alt="" loading="lazy" />
            <div>
              <h2>
                <span className="lesson-index">04</span>スタンド・乗車・足の位置
              </h2>
              <ul className="checks">
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      車体を起こして安定させ、サイドスタンドを格納。格納のタイミングは教習車・指導員の指示に従い、発進前には戻り切ったことを必ず確認する。
                    </span>
                  </label>
                </li>
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      周囲を見てから、右脚を無理なくシートの向こうへ。前輪ブレーキで車体を保持し、着座後は左足で支え、右足を後輪ブレーキに置くのが基本。
                    </span>
                  </label>
                </li>
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      背筋を自然に伸ばし、ひじに余裕を残す。膝で車体を軽く支え、ブレーキ・クラッチ・シフトに無理なく届くかを確認。
                    </span>
                  </label>
                </li>
              </ul>
            </div>
          </li>
          <li className="lesson with-art" id="step-05">
            <img src="guide/art/school-03.webp" width="764" height="508" alt="" loading="lazy" />
            <div>
              <h2>
                <span className="lesson-index">05</span>ミラーを合わせ、操作を指差し確認
              </h2>
              <ul className="checks">
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      停車したまま左右のミラーを調整。普段の姿勢で後方が見える角度にし、ミラーで見えない範囲は肩越しの目視で補う。
                    </span>
                  </label>
                </li>
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      右手はスロットルと前輪ブレーキ、左手はクラッチと方向指示器。一般的なMTでは右足が後輪ブレーキ、左足が変速。車種の説明書で配置を確認する。
                    </span>
                  </label>
                </li>
              </ul>
            </div>
          </li>
          <li className="lesson with-art" id="step-06">
            <img src="guide/art/school-04.webp" width="764" height="508" alt="" loading="lazy" />
            <div>
              <h2>
                <span className="lesson-index">06</span>ニュートラルで始動する
              </h2>
              <ul className="checks">
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      ブレーキで停止を保持し、キーをON、エンジンストップスイッチをRUNにする。ニュートラル表示〈N〉を確認。始動可否の条件は車種で違う。
                    </span>
                  </label>
                </li>
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      左手でクラッチを握り、スロットルを閉じたままスターターボタン。始動後にボタンを離し、警告灯・異音・不規則な回転を確認。必要なランプはこの時点で確認を完了する。
                    </span>
                  </label>
                </li>
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      始動できないときは、スイッチ、N、スタンド、クラッチなどを取扱説明書で確認。安全装置を回避して始動しない。
                    </span>
                  </label>
                </li>
              </ul>
            </div>
          </li>
          <li className="lesson with-art" id="step-07">
            <img src="guide/art/school-05.webp" width="764" height="508" alt="" loading="lazy" />
            <div>
              <h2>
                <span className="lesson-index">07</span>クラッチを切ったまま1速へ
              </h2>
              <ul className="checks">
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      クラッチをいっぱいに握り、ブレーキで停止を保つ。足を入れ替える前に周囲と足元を確認し、必要なら右足で地面を支え、左足で1速へ。
                    </span>
                  </label>
                </li>
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      一般的なリターン式ではNから下に踏んで1速。Nランプが消えたことを確認し、左足を地面・右足を後輪ブレーキへ戻す。すぐ車体が動かないよう、クラッチを握ったまま。
                    </span>
                  </label>
                </li>
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>始動後の回転と進路を再確認。行く理由があっても、空きがなければ止まったまま待つ。</span>
                  </label>
                </li>
              </ul>
            </div>
          </li>
          <li className="lesson with-art" id="step-08">
            <img src="guide/art/school-06.webp" width="764" height="508" alt="" loading="lazy" />
            <div>
              <h2>
                <span className="lesson-index">08</span>ミラーを見て、方向指示器で合図
              </h2>
              <ul className="checks">
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      左右のミラーと前方を確認し、路端から車線へ出る例では右に合図。合図を出しただけで優先にはならない。コース内の指示があるときはそれに従う。
                    </span>
                  </label>
                </li>
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      後続の車や二輪が接近している、歩行者が横切る、前が詰まっている場合は発進を見送る。動ける間隔を取り直す。
                    </span>
                  </label>
                </li>
              </ul>
            </div>
          </li>
          <li className="lesson with-art" id="step-09">
            <img src="guide/art/school-07.webp" width="764" height="508" alt="" loading="lazy" />
            <div>
              <h2>
                <span className="lesson-index">09</span>最後に後ろを振り向いて目視
              </h2>
              <ul className="checks">
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      停止したまま、進入する側の後方を肩越しに直接見る。右へ出る例なら右後方。ミラーの外にいる自転車や二輪、歩行者を見落とさない。
                    </span>
                  </label>
                </li>
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      ハンドルは急に動かさず、目視を終えたら顔と視線を進行方向へ戻す。後方確認から発進までに間が空いたら、もう一度確認する。
                    </span>
                  </label>
                </li>
              </ul>
            </div>
          </li>
          <li className="lesson with-art" id="step-10">
            <img src="guide/art/school-08.webp" width="764" height="508" alt="" loading="lazy" />
            <div>
              <h2>
                <span className="lesson-index">10</span>GO — 半クラからゆっくり前へ
              </h2>
              <ul className="checks">
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      前を見てスロットルを穏やかに開け、クラッチを少しずつ戻す。車体が前に出ようとするつながり始めを感じ、停止保持のブレーキを滑らかに緩める。
                    </span>
                  </label>
                </li>
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      勢いよくクラッチを放さない。車体が安定して動き出したら支持していた足をステップに戻し、回転を合わせながらクラッチをつなぎ切る。進路に入ったら合図を消す。
                    </span>
                  </label>
                </li>
                <li>
                  <label>
                    <input type="checkbox" />
                    <span>
                      回転が大きく落ちたりエンストしたら、クラッチを握り直して停止を保つ。周りを確認し、安全に再始動できる状態を作る。慌ててアクセルを大きく開けない。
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
export default function LeadProtectorsSchoolPage() {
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

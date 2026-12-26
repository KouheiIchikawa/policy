import { SiteFooter1 as SiteFooter } from './layout.jsx'
function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap">
        <a className="brand" href="index.html">
          {'影桜伝 '}
          <small>BLOOD BLOSSOM</small>
        </a>
        <nav className="site-nav" id="site-navigation" aria-label="メインナビゲーション">
          <a href="index.html#story">あらすじ</a>
          <a href="index.html#movie">ムービー</a>
          <a href="index.html#characters">キャラクター</a>
          <a href="index.html#goods">グッズ</a>
          <a href="development.html" aria-current="page">
            開発秘話
          </a>
        </nav>
        <div className="header-actions">
          <a className="language" href="en/development.html" lang="en" hrefLang="en">
            English
          </a>
          <a className="x-link" href="https://x.com/sio_sio_bull" aria-label="公式Xを見る">
            𝕏
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-label="メニュー"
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
      <h2>桜町ゲーム工房のスタッフ</h2>
      <ul role="list">
        <li className="crew-sumi">
          <small>段取り・組み立て</small>
          <strong>澄</strong>
          <p>台詞や動きの順番を決めて、ひとつの場面に編み上げる。</p>
        </li>
        <li className="crew-dohachi">
          <small>絵と音</small>
          <strong>銅八</strong>
          <p>刀の一振りから足音ひとつまで。絵を描いて、音を合わせ、出番を整える。</p>
        </li>
        <li className="crew-minori">
          <small>遊び心地</small>
          <strong>みのり</strong>
          <p>スマホとタブレットを持ち替え、同じ動きが指にどう返ってくるか見比べる。</p>
        </li>
        <li className="crew-haruto">
          <small>原稿と記録</small>
          <strong>晴人</strong>
          <p>決めたことは帳面へ。前の原稿や使った絵を、あとで辿れるようにしまう。</p>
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
            <p className="kicker">影桜伝</p>
            <h1 lang="en">STAFF ONLY</h1>
            <p className="dev-tagline">もうひとつの影桜伝</p>
            <p>
              桜町ゲーム工房には、場面を組み立てる人、絵と音を仕立てる人、遊び心地を見る人、原稿と記録を守る人がいる。毎話主役が替わる、ゲームづくりの全23話。
            </p>
            <a className="paper-button" href="#episode-01">
              第1話を読む →
            </a>
          </div>
          <img
            className="dev-cover"
            src="assets/dev-notes/staff.webp"
            width="1216"
            height="832"
            alt="左から演出の澄、作画の銅八、試遊のみのり、制作進行の晴人"
            fetchPriority="high"
          />
        </div>
      </div>
      <div className="wrap dev-content">
        <p className="dev-caption">ふたつの作業机と、引き継ぎの帳面。きょうも誰かの机から、一話が始まる。</p>
        <DevCrewSection />
        <div id="episode-index" className="dev-index">
          <h2>話数を選ぶ</h2>
          <nav className="dev-numbers" aria-label="話数を選ぶ">
            <a
              href="#episode-01"
              aria-label="第01話 ボタンを減らすのが、いちばん難しい"
              title="ボタンを減らすのが、いちばん難しい"
            >
              01
            </a>
            <a
              href="#episode-02"
              aria-label="第02話 「斬る」と「突く」は、立ち姿から違う"
              title="「斬る」と「突く」は、立ち姿から違う"
            >
              02
            </a>
            <a
              href="#episode-03"
              aria-label="第03話 回避のあと、いつ刀を振れる？"
              title="回避のあと、いつ刀を振れる？"
            >
              03
            </a>
            <a href="#episode-04" aria-label="第04話 案山子は案山子らしく" title="案山子は案山子らしく">
              04
            </a>
            <a href="#episode-05" aria-label="第05話 瞬きより先に、敵のクセを" title="瞬きより先に、敵のクセを">
              05
            </a>
            <a
              href="#episode-06"
              aria-label="第06話 刀が伸びても、身長は伸びない"
              title="刀が伸びても、身長は伸びない"
            >
              06
            </a>
            <a
              href="#episode-07"
              aria-label="第07話 その台詞、誰を見て言っている？"
              title="その台詞、誰を見て言っている？"
            >
              07
            </a>
            <a
              href="#episode-08"
              aria-label="第08話 強敵は、漫画のあとに出てほしい"
              title="強敵は、漫画のあとに出てほしい"
            >
              08
            </a>
            <a href="#episode-09" aria-label="第09話 武器はどこで増えるのか" title="武器はどこで増えるのか">
              09
            </a>
            <a
              href="#episode-10"
              aria-label="第10話 おにぎりは、押したら食べたい"
              title="おにぎりは、押したら食べたい"
            >
              10
            </a>
            <a href="#episode-11" aria-label="第11話 壊した。出た。拾えた？" title="壊した。出た。拾えた？">
              11
            </a>
            <a
              href="#episode-12"
              aria-label="第12話 盟架の曲を、試し斬りまで連れていく"
              title="盟架の曲を、試し斬りまで連れていく"
            >
              12
            </a>
            <a
              href="#episode-13"
              aria-label="第13話 同じ絵が、違う名前で置いてある"
              title="同じ絵が、違う名前で置いてある"
            >
              13
            </a>
            <a href="#episode-14" aria-label="第14話 帳面に名前があっても" title="帳面に名前があっても">
              14
            </a>
            <a
              href="#episode-15"
              aria-label="第15話 文字を取ったら、文字は残るのか"
              title="文字を取ったら、文字は残るのか"
            >
              15
            </a>
            <a
              href="#episode-16"
              aria-label="第16話 消したはずの絵を、ゲームが呼んだ"
              title="消したはずの絵を、ゲームが呼んだ"
            >
              16
            </a>
            <a href="#episode-17" aria-label="第17話 背景と冒頭、まず八十枚" title="背景と冒頭、まず八十枚">
              17
            </a>
            <a
              href="#episode-18"
              aria-label="第18話 全部調べると、全部同じ設定ではいけない"
              title="全部調べると、全部同じ設定ではいけない"
            >
              18
            </a>
            <a href="#episode-19" aria-label="第19話 額縁の大きさを測る" title="額縁の大きさを測る">
              19
            </a>
            <a
              href="#episode-20"
              aria-label="第20話 一枚ずつなら、きれいだった"
              title="一枚ずつなら、きれいだった"
            >
              20
            </a>
            <a
              href="#episode-21"
              aria-label="第21話 映った。その先、最後まで流れた？"
              title="映った。その先、最後まで流れた？"
            >
              21
            </a>
            <a href="#episode-22" aria-label="第22話 2GBを切って、その先へ" title="2GBを切って、その先へ">
              22
            </a>
            <a href="#episode-23" aria-label="第23話 セーブを残して、もう一度" title="セーブを残して、もう一度">
              23
            </a>
          </nav>
          <details className="dev-titles">
            <summary>全話のタイトル</summary>
            <ol>
              <li>
                <a href="#episode-01">ボタンを減らすのが、いちばん難しい</a>
              </li>
              <li>
                <a href="#episode-02">「斬る」と「突く」は、立ち姿から違う</a>
              </li>
              <li>
                <a href="#episode-03">回避のあと、いつ刀を振れる？</a>
              </li>
              <li>
                <a href="#episode-04">案山子は案山子らしく</a>
              </li>
              <li>
                <a href="#episode-05">瞬きより先に、敵のクセを</a>
              </li>
              <li>
                <a href="#episode-06">刀が伸びても、身長は伸びない</a>
              </li>
              <li>
                <a href="#episode-07">その台詞、誰を見て言っている？</a>
              </li>
              <li>
                <a href="#episode-08">強敵は、漫画のあとに出てほしい</a>
              </li>
              <li>
                <a href="#episode-09">武器はどこで増えるのか</a>
              </li>
              <li>
                <a href="#episode-10">おにぎりは、押したら食べたい</a>
              </li>
              <li>
                <a href="#episode-11">壊した。出た。拾えた？</a>
              </li>
              <li>
                <a href="#episode-12">盟架の曲を、試し斬りまで連れていく</a>
              </li>
              <li>
                <a href="#episode-13">同じ絵が、違う名前で置いてある</a>
              </li>
              <li>
                <a href="#episode-14">帳面に名前があっても</a>
              </li>
              <li>
                <a href="#episode-15">文字を取ったら、文字は残るのか</a>
              </li>
              <li>
                <a href="#episode-16">消したはずの絵を、ゲームが呼んだ</a>
              </li>
              <li>
                <a href="#episode-17">背景と冒頭、まず八十枚</a>
              </li>
              <li>
                <a href="#episode-18">全部調べると、全部同じ設定ではいけない</a>
              </li>
              <li>
                <a href="#episode-19">額縁の大きさを測る</a>
              </li>
              <li>
                <a href="#episode-20">一枚ずつなら、きれいだった</a>
              </li>
              <li>
                <a href="#episode-21">映った。その先、最後まで流れた？</a>
              </li>
              <li>
                <a href="#episode-22">2GBを切って、その先へ</a>
              </li>
              <li>
                <a href="#episode-23">セーブを残して、もう一度</a>
              </li>
            </ol>
          </details>
        </div>
        <article className="dev-episode" id="episode-01" aria-labelledby="episode-01-title">
          <p className="eyebrow">第01話</p>
          <h2 id="episode-01-title" tabIndex="-1">
            ボタンを減らすのが、いちばん難しい
          </h2>
          <p className="dev-lead crew-sumi">今回の主役　澄</p>
          <div
            className="dev-art top-left"
            style={{ backgroundImage: "url('assets/dev-notes/motion.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            「ボタン、あと一個だけ足します？」晴人の提案を聞いて、澄はスマホを机に置いた。「その一個、どの指で押す？」
          </p>
          <div className="dev-text">
            <h3>工房ノート</h3>
            <p>
              ボタンを減らすと、押す場所がなくなったと感じると思っていた。実際に困ったのは、指が多すぎて肝心の立ち回りが見えないこと。刀と忍具の役目を離すと、画面が少し広くなった。
            </p>
            <p>指を置いたら、刀はすぐ出てほしい。ボタンを減らしたあとも、その一拍だけは詰め直した。</p>
          </div>
          <nav className="dev-navigation" aria-label="第01話">
            <a href="#episode-index">話数一覧</a>
            <a href="#episode-02">次の話 →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-02" aria-labelledby="episode-02-title">
          <p className="eyebrow">第02話</p>
          <h2 id="episode-02-title" tabIndex="-1">
            「斬る」と「突く」は、立ち姿から違う
          </h2>
          <p className="dev-lead crew-dohachi">今回の主役　銅八</p>
          <div
            className="dev-art top-right"
            style={{ backgroundImage: "url('assets/dev-notes/motion.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            銅八は二枚のラフを机に並べた。どちらも立派な刀の絵だ。「で、どっちが突き？」と聞かれて、まず足から描き直した。
          </p>
          <div className="dev-text">
            <h3>工房ノート</h3>
            <p>
              最初に描き直したのは刀ではなく、足だった。横へ払ったあとは体が開く。突いたあとは前足に重みが残る。それぞれの戻り方まで描いて、ようやく別の技に見えた。
            </p>
            <p>
              連続で振ったときは、一枚ずついい絵かどうかより、次の絵に重心がつながるか。銅八は二枚を何度も並べ直した。
            </p>
          </div>
          <nav className="dev-navigation" aria-label="第02話">
            <a href="#episode-01">← 前の話</a>
            <a href="#episode-index">話数一覧</a>
            <a href="#episode-03">次の話 →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-03" aria-labelledby="episode-03-title">
          <p className="eyebrow">第03話</p>
          <h2 id="episode-03-title" tabIndex="-1">
            回避のあと、いつ刀を振れる？
          </h2>
          <p className="dev-lead crew-minori">今回の主役　みのり</p>
          <div
            className="dev-art bottom-left"
            style={{ backgroundImage: "url('assets/dev-notes/motion.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            みのりがブーストの直後に攻撃を押す。間に合わない。もう一度、今度はほんの少し早く。机に置いたストップウォッチが増え始めた。
          </p>
          <div className="dev-text">
            <h3>工房ノート</h3>
            <p>
              大きく踏み込んだあとは、すぐ刀へ戻れる。跳んだ直後は、着地するまで姿勢を取り直さない。この違いが指先で分かるまで、何度も同じ場所で試した。
            </p>
            <p>早すぎても、遅すぎても駄目。毎回半歩だけ変えるうちに、みのりは画面を見ずに押せるようになった。</p>
          </div>
          <nav className="dev-navigation" aria-label="第03話">
            <a href="#episode-02">← 前の話</a>
            <a href="#episode-index">話数一覧</a>
            <a href="#episode-04">次の話 →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-04" aria-labelledby="episode-04-title">
          <p className="eyebrow">第04話</p>
          <h2 id="episode-04-title" tabIndex="-1">
            案山子は案山子らしく
          </h2>
          <p className="dev-lead crew-dohachi">今回の主役　銅八</p>
          <div
            className="dev-art bottom-right"
            style={{ backgroundImage: "url('assets/dev-notes/motion.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            木の人形を四つ並べて、銅八は全員に同じお辞儀をさせた。澄がしばらく黙った。「職場体験の集合写真じゃないのよ」
          </p>
          <div className="dev-text">
            <h3>工房ノート</h3>
            <p>
              群れで出てきた案山子が一斉に同じように傾くと、固い人形が並んで見える。ひとつは前のめりに、もうひとつはふらりと。じっと立つだけのやつも残した。
            </p>
            <p>
              動きを足したあとは、こちらが近づくとすぐ立ち回りに戻るかも見た。見せ場に夢中で、相手を待たせたくはなかった。
            </p>
          </div>
          <nav className="dev-navigation" aria-label="第04話">
            <a href="#episode-03">← 前の話</a>
            <a href="#episode-index">話数一覧</a>
            <a href="#episode-05">次の話 →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-05" aria-labelledby="episode-05-title">
          <p className="eyebrow">第05話</p>
          <h2 id="episode-05-title" tabIndex="-1">
            瞬きより先に、敵のクセを
          </h2>
          <p className="dev-lead crew-dohachi">今回の主役　銅八</p>
          <div
            className="dev-art top-left"
            style={{ backgroundImage: "url('assets/dev-notes/acting.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            「まばたき、全員に入ります」。「全員って、首のないやつも？」銅八は自分のチェック欄をそっと埋め直した。
          </p>
          <div className="dev-text">
            <h3>工房ノート</h3>
            <p>
              羽を広げて威嚇する者。槍を持ち直す者。何もせず、こちらを待つ者。目を閉じさせるより先に、それぞれがどういう相手かを考えた。
            </p>
            <p>普段の癖と攻撃の前触れは似せすぎない。きれいに動くことと、動きの意味が伝わることを一緒に見た。</p>
          </div>
          <nav className="dev-navigation" aria-label="第05話">
            <a href="#episode-04">← 前の話</a>
            <a href="#episode-index">話数一覧</a>
            <a href="#episode-06">次の話 →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-06" aria-labelledby="episode-06-title">
          <p className="eyebrow">第06話</p>
          <h2 id="episode-06-title" tabIndex="-1">
            刀が伸びても、身長は伸びない
          </h2>
          <p className="dev-lead crew-sumi">今回の主役　澄</p>
          <div
            className="dev-art top-right"
            style={{ backgroundImage: "url('assets/dev-notes/acting.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            銅八が描いた刀は、前よりひと回り長い。画面を切り替えた澄が首をかしげる。「刀の話してたのに、どうして本人まで背が伸びたの？」
          </p>
          <div className="dev-text">
            <h3>工房ノート</h3>
            <p>
              長い刀まで含めて絵の大きさを揃えると、振りかぶるたびに人の背まで伸びた。絵のはしではなく、頭と足を見て揃え直した。
            </p>
            <p>
              しゃがんで小さく見えるのはいい。跳ねて帰ってきたら背が伸びているのは困る。守りたかったのは同じ姿勢より、同じ人に見えること。
            </p>
          </div>
          <nav className="dev-navigation" aria-label="第06話">
            <a href="#episode-05">← 前の話</a>
            <a href="#episode-index">話数一覧</a>
            <a href="#episode-07">次の話 →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-07" aria-labelledby="episode-07-title">
          <p className="eyebrow">第07話</p>
          <h2 id="episode-07-title" tabIndex="-1">
            その台詞、誰を見て言っている？
          </h2>
          <p className="dev-lead crew-sumi">今回の主役　澄</p>
          <div
            className="dev-art bottom-left"
            style={{ backgroundImage: "url('assets/dev-notes/acting.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            稽古の立ち位置に札を二枚。澄は晴人に「右を向く」札を渡してから、「いま喋ってる相手は左にいる」とつけ足した。
          </p>
          <div className="dev-text">
            <h3>工房ノート</h3>
            <p>
              静かに目をそらす絵は、それだけなら悪くない。でも返事をするはずの人が相手を見ないと、会話がすれ違って見えた。立ち位置を決めて、一言ずつ目線を追った。
            </p>
            <p>絵を裏返せば早いと思ったら、刀を差す側と部屋の窓まで変わった。澄は描き直す一枚を選び直した。</p>
          </div>
          <nav className="dev-navigation" aria-label="第07話">
            <a href="#episode-06">← 前の話</a>
            <a href="#episode-index">話数一覧</a>
            <a href="#episode-08">次の話 →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-08" aria-labelledby="episode-08-title">
          <p className="eyebrow">第08話</p>
          <h2 id="episode-08-title" tabIndex="-1">
            強敵は、漫画のあとに出てほしい
          </h2>
          <p className="dev-lead crew-haruto">今回の主役　晴人</p>
          <div
            className="dev-art bottom-right"
            style={{ backgroundImage: "url('assets/dev-notes/acting.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            晴人が幕から顔を出すと、澄が小声で「まだ」。台詞の前だった。晴人は引っ込んだが、舞台脇の立て札にはもう配役が書いてある。
          </p>
          <div className="dev-text">
            <h3>工房ノート</h3>
            <p>
              誰かが現れる前に、その名が画面に出ていた。出番を後ろへずらすだけでは、先回りして教えてしまう別の表示が残る。
            </p>
            <p>
              物語に耳を澄ませる時間を残して、台詞が終わってから幕を開ける。面の始まりから戦いまで、その順を通して見直した。
            </p>
          </div>
          <nav className="dev-navigation" aria-label="第08話">
            <a href="#episode-07">← 前の話</a>
            <a href="#episode-index">話数一覧</a>
            <a href="#episode-09">次の話 →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-09" aria-labelledby="episode-09-title">
          <p className="eyebrow">第09話</p>
          <h2 id="episode-09-title" tabIndex="-1">
            武器はどこで増えるのか
          </h2>
          <p className="dev-lead crew-dohachi">今回の主役　銅八</p>
          <div
            className="dev-art top-left"
            style={{ backgroundImage: "url('assets/dev-notes/shops.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            銅八は棚をいっぱいにして待っていた。みのりの画面では空っぽだ。二人の間に、まだ持って帰っていない設計図が一枚あった。
          </p>
          <div className="dev-text">
            <h3>工房ノート</h3>
            <p>
              刀は一本のまま。忍具は町で図面や素材を手に入れて、少しずつ増えていく。最初から何でも並ぶ店より、持ち帰ったものを親方に見せる瞬間がほしかった。
            </p>
            <p>
              ちゃんとできたかは、棚に名が載っただけでは分からない。図面を持ち帰って仕立て、次の戦いで手に取るところまで辿った。
            </p>
          </div>
          <nav className="dev-navigation" aria-label="第09話">
            <a href="#episode-08">← 前の話</a>
            <a href="#episode-index">話数一覧</a>
            <a href="#episode-10">次の話 →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-10" aria-labelledby="episode-10-title">
          <p className="eyebrow">第10話</p>
          <h2 id="episode-10-title" tabIndex="-1">
            おにぎりは、押したら食べたい
          </h2>
          <p className="dev-lead crew-minori">今回の主役　みのり</p>
          <div
            className="dev-art top-right"
            style={{ backgroundImage: "url('assets/dev-notes/shops.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            「おにぎり押してるのに、もう一回どこを押すの？」みのりはスマホを返し、休憩用のおにぎりを一口で食べた。
          </p>
          <div className="dev-text">
            <h3>工房ノート</h3>
            <p>
              持ち物を開いて、おにぎりを押す。そこからもう一度、下のボタンを探す必要があった。手に取った品に「使用」が出るようにして、道中に戻るまでを短くした。
            </p>
            <p>
              食べ始めたように見えても、回復せずに動きが止まることがあった。みのりはおにぎりが口に運ばれたあとまで待って、初めて確認の印をつけた。
            </p>
          </div>
          <nav className="dev-navigation" aria-label="第10話">
            <a href="#episode-09">← 前の話</a>
            <a href="#episode-index">話数一覧</a>
            <a href="#episode-11">次の話 →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-11" aria-labelledby="episode-11-title">
          <p className="eyebrow">第11話</p>
          <h2 id="episode-11-title" tabIndex="-1">
            壊した。出た。拾えた？
          </h2>
          <p className="dev-lead crew-minori">今回の主役　みのり</p>
          <div
            className="dev-art bottom-left"
            style={{ backgroundImage: "url('assets/dev-notes/shops.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            樽が割れる。床に落ちる。みのりはそのまま止まった。「ここから。壊すテストは終わり。拾うテストが始まる」
          </p>
          <div className="dev-text">
            <h3>工房ノート</h3>
            <p>
              樽は割れた。でもそこから転がったものは、拾わなければ手元に来ない。床へ落ちる、近づく、持ち帰る。違う三つの場面をひとつずつ見た。
            </p>
            <p>
              持ちきれないときは足元に残っていい。まだ袋に余裕があるのに拾えないなら、もう一度、どこですれ違ったかを探す。
            </p>
          </div>
          <nav className="dev-navigation" aria-label="第11話">
            <a href="#episode-10">← 前の話</a>
            <a href="#episode-index">話数一覧</a>
            <a href="#episode-12">次の話 →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-12" aria-labelledby="episode-12-title">
          <p className="eyebrow">第12話</p>
          <h2 id="episode-12-title" tabIndex="-1">
            盟架の曲を、試し斬りまで連れていく
          </h2>
          <p className="dev-lead crew-dohachi">今回の主役　銅八</p>
          <div
            className="dev-art bottom-right"
            style={{ backgroundImage: "url('assets/dev-notes/shops.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            銅八が太鼓を鳴らすと、晴人が反射的に拍手した。「違う。いま確認するのは、どっちの部屋で鳴ったか」
          </p>
          <div className="dev-text">
            <h3>工房ノート</h3>
            <p>
              面を組んでいる部屋には盟架の曲。試し斬りに出たら、その面に選んだ曲。曲を決める時間と、音に乗って遊ぶ時間を分けた。
            </p>
            <p>
              耳で追うと、画面で選んだ曲と、入ってから流れる曲は意外と取り違えやすい。両方の部屋を行き来して、最後は自分たちで聴いた。
            </p>
          </div>
          <nav className="dev-navigation" aria-label="第12話">
            <a href="#episode-11">← 前の話</a>
            <a href="#episode-index">話数一覧</a>
            <a href="#episode-13">次の話 →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-13" aria-labelledby="episode-13-title">
          <p className="eyebrow">第13話</p>
          <h2 id="episode-13-title" tabIndex="-1">
            同じ絵が、違う名前で置いてある
          </h2>
          <p className="dev-lead crew-haruto">今回の主役　晴人</p>
          <div
            className="dev-art top-left"
            style={{ backgroundImage: "url('assets/dev-notes/archive.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            片づけの終盤に、晴人は棚からそっくりな巻物を二本出した。「今日これ見つけたの、もう三回目です」
          </p>
          <div className="dev-text">
            <h3>工房ノート</h3>
            <p>
              見覚えのある絵が、別の名前の束からまた出てきた。見た目が似ているだけの絵まで一緒にしないよう、原画と道中で使う絵の役目を確かめた。
            </p>
            <p>
              棚で一枚にまとまっても、届ける荷物がすぐ同じだけ軽くなるわけではない。晴人は作業机の片づけと、出荷の荷造りを分けて考えることにした。
            </p>
          </div>
          <nav className="dev-navigation" aria-label="第13話">
            <a href="#episode-12">← 前の話</a>
            <a href="#episode-index">話数一覧</a>
            <a href="#episode-14">次の話 →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-14" aria-labelledby="episode-14-title">
          <p className="eyebrow">第14話</p>
          <h2 id="episode-14-title" tabIndex="-1">
            帳面に名前があっても
          </h2>
          <p className="dev-lead crew-sumi">今回の主役　澄</p>
          <div
            className="dev-art top-right"
            style={{ backgroundImage: "url('assets/dev-notes/archive.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            「古い帳面に書いてあるので現役です」と報告すると、澄は帳面を閉じた。「じゃあ今、誰がそれを開くの？」
          </p>
          <div className="dev-text">
            <h3>工房ノート</h3>
            <p>
              古い帳面に名前があっても、その絵が今も出番を待っているとは限らない。ページをめくり、どの場面で本当に、その絵に出会うかを辿った。
            </p>
            <p>
              反対に、画面に直接は出なくても、漫画を描き直すときに要る下絵がある。澄はそこを先に分けてから、棚の整理を頼んだ。
            </p>
          </div>
          <nav className="dev-navigation" aria-label="第14話">
            <a href="#episode-13">← 前の話</a>
            <a href="#episode-index">話数一覧</a>
            <a href="#episode-15">次の話 →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-15" aria-labelledby="episode-15-title">
          <p className="eyebrow">第15話</p>
          <h2 id="episode-15-title" tabIndex="-1">
            文字を取ったら、文字は残るのか
          </h2>
          <p className="dev-lead crew-dohachi">今回の主役　銅八</p>
          <div
            className="dev-art bottom-left"
            style={{ backgroundImage: "url('assets/dev-notes/archive.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            銅八が活字を箱に入れるそばから、澄が一字だけ戻している。「その字、英語の画面で要る？」「日本語の三行目にいる」
          </p>
          <div className="dev-text">
            <h3>工房ノート</h3>
            <p>
              古い書体を減らす日、銅八は気軽に箱を閉じかけた。日本語は一字変わるだけで、吹き出しの最後の言葉が次の行へ落ちることがある。
            </p>
            <p>
              会話と映像の字をひとつの書体に寄せてから、吹き出しを読み直した。消してよかったかは、箱の中より、台詞の流れで分かる。
            </p>
          </div>
          <nav className="dev-navigation" aria-label="第15話">
            <a href="#episode-14">← 前の話</a>
            <a href="#episode-index">話数一覧</a>
            <a href="#episode-16">次の話 →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-16" aria-labelledby="episode-16-title">
          <p className="eyebrow">第16話</p>
          <h2 id="episode-16-title" tabIndex="-1">
            消したはずの絵を、ゲームが呼んだ
          </h2>
          <p className="dev-lead crew-haruto">今回の主役　晴人</p>
          <div
            className="dev-art bottom-right"
            style={{ backgroundImage: "url('assets/dev-notes/archive.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            「片づけ、終わりました！」晴人が満面の笑みで言い終わる前に、みのりが空の引き出しを開いた。「この四枚、今朝使うやつ」
          </p>
          <div className="dev-text">
            <h3>工房ノート</h3>
            <p>
              片づけが終わった翌朝、遊び始めたら、跳び上がるときの絵が出ない。棚の表だけを見ていたら気づかなかった四枚だった。
            </p>
            <p>
              四枚を元へ戻したあとは、並べ直した棚を眺めるだけで終わらせなかった。実際に走って跳んで、一枚ずつ出番を確かめた。
            </p>
          </div>
          <nav className="dev-navigation" aria-label="第16話">
            <a href="#episode-15">← 前の話</a>
            <a href="#episode-index">話数一覧</a>
            <a href="#episode-17">次の話 →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-17" aria-labelledby="episode-17-title">
          <p className="eyebrow">第17話</p>
          <h2 id="episode-17-title" tabIndex="-1">
            背景と冒頭、まず八十枚
          </h2>
          <p className="dev-lead crew-dohachi">今回の主役　銅八</p>
          <div
            className="dev-art top-left"
            style={{ backgroundImage: "url('assets/dev-notes/image.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            大小の風景画を前に、銅八は黙って三歩下がった。「その位置から絵を見て」ではなく「その位置でゲームを見て」が今回の合図だ。
          </p>
          <div className="dev-text">
            <h3>工房ノート</h3>
            <p>
              最初に机へ広げたのは、背景と冒頭の八十枚。細い枝が消えていないか、夜の色が潰れていないか、使う大きさで並べて見た。
            </p>
            <p>小さくするのは届ける絵。必要になればまた作り直せるよう、元の絵は作業机に残した。</p>
          </div>
          <nav className="dev-navigation" aria-label="第17話">
            <a href="#episode-16">← 前の話</a>
            <a href="#episode-index">話数一覧</a>
            <a href="#episode-18">次の話 →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-18" aria-labelledby="episode-18-title">
          <p className="eyebrow">第18話</p>
          <h2 id="episode-18-title" tabIndex="-1">
            全部調べると、全部同じ設定ではいけない
          </h2>
          <p className="dev-lead crew-minori">今回の主役　みのり</p>
          <div
            className="dev-art top-right"
            style={{ backgroundImage: "url('assets/dev-notes/image.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            壁じゅうの縮小見本に赤丸がつく。みのりは端にある小さな旗だけ、丸をつけずに残した。「これは小さいから、大事なの」
          </p>
          <div className="dev-text">
            <h3>工房ノート</h3>
            <p>
              千枚を超える絵を一枚ずつ見ていくと、同じように見えるものでも役目が違った。景色は小さくしても読める。小さい旗の紋や文字は、線が消えると困る。
            </p>
            <p>
              みのりは何も考えず全部に丸をつけるのをやめた。一枚残す理由を見つけるのも、一枚減らすのと同じくらい大事な仕事だった。
            </p>
          </div>
          <nav className="dev-navigation" aria-label="第18話">
            <a href="#episode-17">← 前の話</a>
            <a href="#episode-index">話数一覧</a>
            <a href="#episode-19">次の話 →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-19" aria-labelledby="episode-19-title">
          <p className="eyebrow">第19話</p>
          <h2 id="episode-19-title" tabIndex="-1">
            額縁の大きさを測る
          </h2>
          <p className="dev-lead crew-dohachi">今回の主役　銅八</p>
          <div
            className="dev-art bottom-left"
            style={{ backgroundImage: "url('assets/dev-notes/image.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            銅八が大きな風景画を壁に掛ける。晴人は画面と同じ大きさの額を持ってくる。額に収まるのは、桜の枝一本だけだった。
          </p>
          <div className="dev-text">
            <h3>工房ノート</h3>
            <p>
              大きな絵を作ると、画面で大きく見せたくなる。でも端に一瞬だけ映る絵なら、小さな支度で十分なこともある。
            </p>
            <p>
              同じ絵が別の場面で寄って映るなら話は別。銅八と晴人は額縁を動かし、使う場所ごとに必要な大きさを考えた。
            </p>
          </div>
          <nav className="dev-navigation" aria-label="第19話">
            <a href="#episode-18">← 前の話</a>
            <a href="#episode-index">話数一覧</a>
            <a href="#episode-20">次の話 →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-20" aria-labelledby="episode-20-title">
          <p className="eyebrow">第20話</p>
          <h2 id="episode-20-title" tabIndex="-1">
            一枚ずつなら、きれいだった
          </h2>
          <p className="dev-lead crew-minori">今回の主役　みのり</p>
          <div
            className="dev-art bottom-right"
            style={{ backgroundImage: "url('assets/dev-notes/image.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            試写室から「映った」の声。よし、と帰りかけた晴人を、みのりが呼び止める。「まだ座って。次は動くところで比べる」
          </p>
          <div className="dev-text">
            <h3>工房ノート</h3>
            <p>
              止めた一枚はきれいだった。流してみると、暗いところや速い動きに粗さが出る。軽くできた案を持って帰る前に、音をつけたまま通して見た。
            </p>
            <p>
              きれいに見えるところだけ取り出せば、どの案も立派だった。決め手になったのは、暗い場面もにぎやかな場面も調子を崩さず進む方だった。
            </p>
          </div>
          <nav className="dev-navigation" aria-label="第20話">
            <a href="#episode-19">← 前の話</a>
            <a href="#episode-index">話数一覧</a>
            <a href="#episode-21">次の話 →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-21" aria-labelledby="episode-21-title">
          <p className="eyebrow">第21話</p>
          <h2 id="episode-21-title" tabIndex="-1">
            映った。その先、最後まで流れた？
          </h2>
          <p className="dev-lead crew-minori">今回の主役　みのり</p>
          <div
            className="dev-art top-left"
            style={{ backgroundImage: "url('assets/dev-notes/final.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            試写が十分を過ぎたころ、晴人の返事が怪しくなる。みのりは十四本ぶんの表に、終わった順に印を入れた。
          </p>
          <div className="dev-text">
            <h3>工房ノート</h3>
            <p>
              見直した十四本は、飛ばさず最後まで流した。途中で引っかからないか、音と絵が離れて聞こえないか、終わったら次へ進むか。一つずつ、終わった順に印をつけた。
            </p>
            <p>
              最初の絵が出ただけで帳面を閉じなかったのが、この日の仕事。晴人の眠気の方が先に、終わりに近づいていた。
            </p>
          </div>
          <nav className="dev-navigation" aria-label="第21話">
            <a href="#episode-20">← 前の話</a>
            <a href="#episode-index">話数一覧</a>
            <a href="#episode-22">次の話 →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-22" aria-labelledby="episode-22-title">
          <p className="eyebrow">第22話</p>
          <h2 id="episode-22-title" tabIndex="-1">
            2GBを切って、その先へ
          </h2>
          <p className="dev-lead crew-haruto">今回の主役　晴人</p>
          <div
            className="dev-art top-right"
            style={{ backgroundImage: "url('assets/dev-notes/final.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            晴人が箱を閉めて「減りました」と言う。澄がまず聞いた。「その数字、作業机の方？　配る箱の方？」
          </p>
          <div className="dev-text">
            <h3>工房ノート</h3>
            <p>
              試作を片づけて机が空いても、届ける荷物が軽くなったとは限らない。「じゃあ、送る方を量り直そう」と晴人が箱を運び直した。
            </p>
            <p>
              ひとつのスマホ向け配布版は、約1.98GBから約1.85GBに。ようやく2GBを切った荷物を、さらに小さくして送り出せた。
            </p>
          </div>
          <nav className="dev-navigation" aria-label="第22話">
            <a href="#episode-21">← 前の話</a>
            <a href="#episode-index">話数一覧</a>
            <a href="#episode-23">次の話 →</a>
          </nav>
        </article>
        <article className="dev-episode" id="episode-23" aria-labelledby="episode-23-title">
          <p className="eyebrow">第23話</p>
          <h2 id="episode-23-title" tabIndex="-1">
            セーブを残して、もう一度
          </h2>
          <p className="dev-lead crew-minori">今回の主役　みのり</p>
          <div
            className="dev-art bottom-left"
            style={{ backgroundImage: "url('assets/dev-notes/final.webp')" }}
            aria-hidden="true"
          />
          <p className="dev-scene">
            みのりは試験用の札をもう一度見てから、遊び始めた。横に置いた普段の日記は封をしたまま。「今日いちばん大事なのは、こっち」
          </p>
          <div className="dev-text">
            <h3>工房ノート</h3>
            <p>
              新しくなったものを開いて、昨日の続きが戻ってくる。みのりは起動だけで席を立たず、店へ行き、設定を開き、もう一度たしかめた。
            </p>
            <p>
              長い試写は別の場所で。先を急ぐ日ほど、普段の続きに手をつけずに試す。机の端には、いつもの日記を結んだまま置いておいた。
            </p>
          </div>
          <nav className="dev-navigation" aria-label="第23話">
            <a href="#episode-22">← 前の話</a>
            <a href="#episode-index">話数一覧</a>
          </nav>
        </article>
      </div>
    </main>
  )
}
export default function BloodEiOhDenDevelopmentPage() {
  return (
    <>
      <a className="skip" href="#main">
        本文へ
      </a>
      <SiteHeader />
      <PageContent />
      <SiteFooter />
    </>
  )
}

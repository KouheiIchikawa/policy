export default function Cafe({ en }) {
  const t = (ja, eng) => (en ? eng : ja)
  const path = en ? '../' : './',
    asset = path + 'assets/',
    common = path + '../common/'
  const pic = (name, cls = '', lazy = false, alt = '') => (
    <img
      className={cls}
      src={asset + name + '.webp'}
      alt={alt}
      loading={lazy ? 'lazy' : 'eager'}
      draggable="false"
    />
  )
  const people = [
    [
      '中路メグ',
      'Megu Nakaji',
      'あと１枚！ ねえ、その札ちょうだい！',
      'One more! Can I have that card?',
    ],
    [
      '天導アキラ',
      'Akira Tendo',
      '……その札、待ってた。',
      '…Just the card I needed.',
    ],
    [
      '白井来海',
      'Kurumi Shirai',
      'メグちゃん、捨て札もよく見てね。',
      'Watch the discards too, Megu.',
    ],
    [
      '秋本信夫',
      'Nobuo Akimoto',
      'よっしゃ！ もう一勝負だ！',
      'All right! One more round!',
    ],
    [
      '橋本久美子',
      'Kumiko Hashimoto',
      '喫茶店のアルバイト。札を差し出すときも、きちんと両手で。',
      'Café staff. Even the cards are served with both hands.',
    ],
    [
      '沼田 悟',
      'Satoru Numata',
      '学園の警備員。捨て札のチェックも抜かりなし。',
      'School security. Keeps a close eye on the discards.',
    ],
    [
      '西岡法人',
      'Hojin Nishioka',
      '眼鏡を直したら、ひと言ある合図。',
      'Adjusts his glasses when he has a point to make.',
    ],
    [
      '穴井',
      'Anai',
      '天導アキラとは中学野球部のチームメイト。',
      'Akira’s former middle school baseball teammate.',
    ],
    [
      '久瀬統真',
      'Toma Kuze',
      '青いネクタイの会社員。宣言の前に袖を直す。',
      'An office worker who adjusts his sleeves before calling a win.',
    ],
    [
      '篠崎真昼',
      'Mahiru Shinozaki',
      '淡い黄色のカーディガンが目印。仕事帰りにひと勝負。',
      'Look for the yellow cardigan. Always up for an after-work match.',
    ],
    [
      '松本二重山',
      'Nijuzan Matsumoto',
      '自慢のリーゼントに黒の長ラン。負けると腕組みのまま固まる。',
      'Proud of his pompadour. Freezes with arms folded when he loses.',
    ],
    [
      '立憲鬼',
      'Oni Rikken',
      '片方の口角が上がったら、挑発のサイン。',
      'That crooked grin? He’s trying to get a rise out of you.',
    ],
    [
      '北山比後平',
      'Higohei Kitayama',
      '高校１年生。少し顎を上げて、相手の様子をうかがう。',
      'A first-year who studies his opponents with his chin up.',
    ],
    [
      '椎名頼定',
      'Yorisada Shiina',
      'まじめな２年生。動くのは捨て札を追う目だけ。',
      'A serious second-year. Only his eyes move as he tracks the discards.',
    ],
    [
      '美生',
      'Miu',
      '穏やかにほほえむ３年生。学園の四天王のひとり。',
      'A gentle smile from one of the school’s top four.',
    ],
    [
      'ラウム＝エジソン',
      'Raum Edison',
      '波打つ金髪と緑の瞳。いつも余裕の笑みを浮かべる３年生。',
      'A third-year with wavy blond hair and a confident smile.',
    ],
    [
      '品川エリーシャス',
      'Eliashus Shinagawa',
      '淡い金髪と琥珀の瞳の３年生。四天王のひとり。',
      'An amber-eyed senior and one of the school’s top four.',
    ],
    [
      '庵佃正仁',
      'Masahito Anzuka',
      '青黒い前髪の奥から静かに卓を見つめる３年生。',
      'A quiet third-year watching the table from behind dark bangs.',
    ],
    [
      '藤阿見昂',
      'Subaru Fujiami',
      '椎東実業の３年生。勝ったら白い野球帽のつばに手を。',
      'A senior who tips his baseball cap after a win.',
    ],
    [
      '皇凛々華',
      'Ririka Sumeragi',
      '青いスーツの会社員。赤い眼鏡越しにちらりと横目。',
      'An office worker in blue with a sidelong glance over red glasses.',
    ],
  ]
  const nav = [
    ['top', 'トップ', 'Home'],
    ['intro', 'マロンティーとは', 'Introduction'],
    ['rules', '遊び方', 'How to play'],
    ['hands', '役に挑戦', 'Hands'],
    ['stage', 'ステージ', 'Stages'],
    ['cast', 'キャラクター', 'Characters'],
    ['modes', '対戦モード', 'Modes'],
    ['tips', '駆け引き', 'Tactics'],
    ['movie', '映像', 'Movie'],
    ['music', '音楽', 'Music'],
    ['special', '制作ノート', 'Special'],
  ]
  const icons = [
    '四つ葉',
    '木の葉',
    'サボテン',
    'もみの木',
    'バナナ',
    'レモン',
    'チーズ',
    'コーン',
    'ボール',
    'グローブ',
    'ラケット',
    'シューズ',
    'トランペット',
    'ギター',
    'ドラム',
    'タンバリン',
  ]
  const labels = [
    'Clover',
    'Leaf',
    'Cactus',
    'Fir',
    'Banana',
    'Lemon',
    'Cheese',
    'Corn',
    'Ball',
    'Glove',
    'Racket',
    'Shoes',
    'Trumpet',
    'Guitar',
    'Drums',
    'Tambourine',
  ]
  const tile = (i) => (
    <span
      className="tile"
      role="img"
      aria-label={en ? labels[i] : icons[i]}
      style={{
        backgroundPosition:
          ((i % 4) * 100) / 3 + '% ' + (Math.floor(i / 4) * 100) / 3 + '%',
      }}
    />
  )
  const quizzes = [
    [
      'マロンカルテット',
      'Maron Quartet',
      '同じ絵柄を４枚',
      'Four of a kind',
      [9, 9, 9, 4, 2, 7, 12],
      [5, 9, 1],
      9,
    ],
    [
      'ふたごのミルフィーユ',
      'Twin Mille-feuille',
      '２つの絵柄を３枚ずつ',
      'Two different triples',
      [0, 0, 0, 13, 13, 8, 5],
      [13, 2, 7],
      13,
    ],
    [
      'マカロンパーティー',
      'Macaron Party',
      '違う絵柄で４組のペア',
      'Four different pairs',
      [1, 1, 5, 5, 11, 11, 15],
      [10, 6, 15],
      15,
    ],
    [
      'ひといろパフェ',
      'Single-Color Parfait',
      '同じ色の札を７枚',
      'Seven cards of one color',
      [4, 4, 5, 5, 6, 7, 12],
      [8, 6, 0],
      6,
    ],
  ]
  const modes = [
    [
      'ひとりでじっくり',
      'CPUと遊ぶ',
      'まずはCPUを相手に、好きなキャラでひと勝負。シンフォニックでは相棒と札を交換して、ふたりで勝利を狙おう。',
      'Play solo',
      'CPU match',
      'Pick your character and take on three CPUs. In Symphonic, swap cards with a partner to win as a team.',
    ],
    [
      '全国のライバルと',
      'オンラインで遊ぶ',
      '今月のニックネームを決めて対戦。ポイント、連勝、被マロンの3部門で月間ランキングに挑もう。',
      'Meet your rivals',
      'Online',
      'Choose a monthly nickname and compete for points, consecutive wins and the longest streak without being caught by Maron.',
    ],
    [
      '集まったら、すぐに',
      '近くの友達と遊ぶ',
      '同じ場所にいる友達と、顔を見合わせながら対戦。人数が足りないときは、CPUが空いた席に入るよ。',
      'Side by side',
      'Nearby friends',
      'Gather around the table with nearby friends. CPUs take the empty seats so every match has four players.',
    ],
  ]
  const x = (
    <a
      className="x"
      href="https://x.com/sio_sio_bull"
      aria-label={t('公式X', 'Official X')}
    >
      <img src={common + 'x-logo.svg'} alt="X" />
    </a>
  )
  const heading = (sub, ja, eng) => (
    <div className="title">
      <small>{sub}</small>
      <h2>{t(ja, eng)}</h2>
    </div>
  )
  return (
    <div id="top">
      <div className="rim" aria-hidden="true">
        ✦　 AFTER SCHOOL MARON TEA　 ✦
      </div>
      <div className="leaves" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <span
            key={i}
            style={{
              left: ((i * 37) % 100) + '%',
              animationDelay: -i * 2.3 + 's',
            }}
          >
            {pic('maple')}
          </span>
        ))}
      </div>
      <header>
        <div className="bar">
          <a
            href="#top"
            aria-label={t('シンソウ学園 トップ', 'Shinso Gakuen home')}
          >
            {pic('school', 'brand')}
          </a>
          <nav id="nav">
            {nav.map(([id, j, e]) => (
              <a key={id} href={'#' + id}>
                {t(j, e)}
              </a>
            ))}
          </nav>
          <div className="tools">
            <a
              className="lang"
              href={en ? '../' : './en/'}
              hrefLang={t('en', 'ja')}
            >
              <span lang="ja" className={!en ? 'on' : ''}>
                JP
              </span>{' '}
              / <span className={en ? 'on' : ''}>EN</span>
            </a>
            {x}
            <button
              id="hamb"
              aria-controls="nav"
              aria-expanded="false"
              aria-label={t('メニュー', 'Menu')}
            >
              MENU
            </button>
          </div>
        </div>
      </header>
      <main>
        <div className="hero">
          <div className="frame">
            <div className="copy">
              <div className="kicker">
                {t('その１枚、待ってた！', 'Just the card I wanted!')}
              </div>
              <h1>{pic('title', '', false, '放課後マロンティー')}</h1>
              <p>
                {t('引いて、捨てて、そろえて！', 'Draw, discard, match!')}
                <br />
                {t(
                  '4人で楽しむ、放課後のカードゲーム。',
                  'A four-player card game after class.',
                )}
              </p>
              <div className="ctas">
                <a className="button" href="#rules">
                  {t('遊び方を体験', 'Try a hand')} <b>›</b>
                </a>
              </div>
            </div>
            <div className="visuals">
              {['01', '02'].map((v, i) => (
                <button
                  key={v}
                  aria-pressed={!i}
                  data-visual={i}
                  aria-label={'Visual ' + v}
                >
                  {v}
                </button>
              ))}
            </div>
            <div className="scene" aria-hidden="true">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className={'kid k' + i}>
                  {pic('lead' + i)}
                </div>
              ))}
              <div className="desk" />
              {[0, 1, 2, 3, 4].map((i) => (
                <i key={i} className={'shine s' + i}>
                  ✦
                </i>
              ))}
            </div>
          </div>
          <button
            id="pv-open"
            aria-haspopup="dialog"
            aria-label={t('プロモーション映像を再生', 'Play promotional video')}
          >
            <img src={asset + 'poster.webp'} alt="" />
            <span>▶　New PV</span>
          </button>
          <dialog id="pv" aria-label="Maron Tea PV">
            <button aria-label={t('閉じる', 'Close')}>×</button>
            <video
              controls
              playsInline
              preload="none"
              poster={asset + 'poster.webp'}
              src={asset + 'marontea-pv.mp4'}
            />
          </dialog>
          <a href="#intro" className="scroll">
            SCROLL <span>⌄</span>
          </a>
        </div>
        <section id="intro">
          <div className="wrap">
            {heading(
              'Introduction',
              '放課後、いつもの席で。',
              'Our usual table',
            )}
            <div className="story">
              <h3>{t('「もう一局だけ！」', '“Just one more round!”')}</h3>
              <p>
                {t(
                  '授業が終わったら、４人で喫茶店へ。',
                  'After class, four friends meet at the café.',
                )}
              </p>
              <p>
                {t(
                  '紅茶が冷めるのも忘れて、にらめっこするのは手札の７枚。',
                  'Seven cards in hand, nobody notices the tea getting cold.',
                )}
              </p>
              <p>{t('欲しい札は、あと１枚。', 'Just one card to go.')}</p>
              <p>
                {t(
                  '自分で引く？ それとも、誰かが捨てるのを待つ？',
                  'Will you draw it, or will a friend discard it?',
                )}
              </p>
              <strong>
                {t(
                  'さあ、今日のお茶会は誰が勝つ？',
                  'Who will win today’s tea party?',
                )}
              </strong>
            </div>
          </div>
        </section>
        <section id="rules">
          <div className="wrap">
            {heading('How to Play', '遊び方', 'Try a hand')}
            <div className="lesson">
              <div className="tutor">
                {pic('lesson', '', true)}
                <blockquote>
                  {t(
                    '「あと1枚…！」そんなときは、ほかの人の捨て札にも注目してね。',
                    '“Just one more!” Watch what the others discard, too.',
                  )}
                </blockquote>
              </div>
              <div className="board">
                <div className="switch">
                  {['モッチャ', 'マロン'].map((v, i) => (
                    <button key={i} data-rule={i} aria-pressed={!i}>
                      {t(v, ['Moccha', 'Maron'][i])}
                    </button>
                  ))}
                </div>
                <p id="prompt" aria-live="polite"></p>
                <div id="hand"></div>
                <button className="button" id="step"></button>
              </div>
            </div>
            <div className="notes">
              {[
                [
                  '最初は7枚',
                  '1枚引いたら、いらない札を1枚捨てよう。',
                  'Start with seven',
                  'Draw one card, then discard one.',
                ],
                [
                  '役をそろえる',
                  '同じ絵柄を4枚、ペアを4組など、狙う役は手札しだい。',
                  'Find a pattern',
                  'Try four of a kind or four different pairs.',
                ],
                [
                  'あがりは2通り',
                  '自分で引いてモッチャ。相手の捨て札でマロン！',
                  'Two ways to win',
                  'Draw it for Moccha or claim a discard for Maron!',
                ],
              ].map(([a, b, c, d], i) => (
                <article key={i}>
                  <small>0{i + 1}</small>
                  <h3>{t(a, c)}</h3>
                  <p>{t(b, d)}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="hands">
          <div className="wrap">
            {heading(
              'Hands',
              'あと１枚、どれを引く？',
              'Which card completes the hand?',
            )}
            <div className="pills">
              {quizzes.map((r, i) => (
                <button key={i} data-quiz={i} aria-pressed={!i}>
                  {r[+en]}
                </button>
              ))}
            </div>
            {quizzes.map(([j, e, h, k, row, opts, win], i) => (
              <article key={j} className="puzzle" hidden={i !== 0}>
                <h3>{t(j, e)}</h3>
                <p>{t(h, k)}</p>
                <div className="rack">
                  {row.map((n, a) => (
                    <div key={a}>{tile(n)}</div>
                  ))}
                  <div className="missing">?</div>
                </div>
                <div className="answers">
                  {opts.map((n) => (
                    <button key={n} data-good={n === win}>
                      {tile(n)}
                      {en ? labels[n] : icons[n]}
                    </button>
                  ))}
                </div>
                <output aria-live="polite">
                  {t('手札に加える１枚を選ぼう。', 'Pick one card to draw.')}
                </output>
              </article>
            ))}
          </div>
        </section>
        <section id="stage">
          <div className="wrap">
            {heading('Stages', '５つのテーブル', 'Five tables')}
            <p>
              {t(
                '通常の山札は98枚。次の４ステージでは、主役の４柄が６枚ずつから８枚ずつに増えて、山札は106枚に。自然の次はまた通常に戻ります。',
                'Start with 98 cards. Each themed stage adds two copies of four designs, for 106 cards. After Nature, the cycle starts again.',
              )}
            </p>
            <div className="stage-list">
              {[
                ['通常', 'Standard', [0, 4, 8, 12], 46, 74, 0],
                ['スポーツ', 'Sports', [8, 9, 10, 11], 42, 77, 1],
                ['楽器', 'Music', [12, 13, 14, 15], 37, 77, 6],
                ['食べ物', 'Food', [4, 5, 6, 7], 41, 78, 1],
                ['自然', 'Nature', [0, 1, 2, 3], 34, 85, 1],
              ].map(([j, e, arr], i) => (
                <article key={e}>
                  <small>0{i + 1}</small>
                  <h3>{t(j, e)}</h3>
                  <div>
                    {arr.map((v) => (
                      <span key={v}>{tile(v)}</span>
                    ))}
                  </div>
                  <b>
                    {i ? 106 : 98}
                    {t('枚', ' cards')}
                  </b>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="cast">
          <div className="wrap">
            {heading('Character', '放課後の仲間たち', 'After school')}
            <div className="castbox">
              <div className="spot" aria-live="polite">
                {pic('lead0', 'portrait', true)}
                <div>
                  <h3>{people[0][+en]}</h3>
                  <p>{people[0][2 + Number(en)]}</p>
                </div>
              </div>
              <div className="portraits">
                {people.map((row, i) => (
                  <button
                    key={i}
                    data-line={row[2 + Number(en)]}
                    aria-pressed={i === 0}
                    aria-label={row[+en]}
                  >
                    {pic('lead' + i, '', true)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section id="modes">
          <div className="wrap">
            {heading('Game Modes', '今日は誰と遊ぶ？', 'Who’s playing today?')}
            <div className="modes">
              {modes.map((m, i) => (
                <article key={i}>
                  {pic(['solo', 'net', 'pair'][i], '', true)}
                  <small>{t(m[0], m[3])}</small>
                  <h3>{t(m[1], m[4])}</h3>
                  <p>{t(m[2], m[5])}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="tips">
          <div className="wrap">
            {heading('Tactics', 'その１枚、どう使う？', 'Make your move')}
            {[
              [
                'シェア',
                'Share',
                '自分の未使用の捨て札が２枚以上あって、山札が残っていたら、手札を１枚伏せて相手を指名。相手は同じ絵柄がこちらの捨て場にあるかを当てます。',
                'With two unspent discards and cards left in the deck, offer a face-down card. Your rival guesses whether its design is in your discard pile.',
                '外れたら相手がその札を捨てます。当たるとこちらが捨てるうえ、相手には反撃のチャンス！',
                'A miss makes them discard it. A hit makes you discard it and gives them a chance to counter!',
              ],
              [
                'リーチ',
                'Reach',
                'あと１枚で役がそろうとき、未使用の捨て札が２枚以上あればリーチのチャンス。',
                'One card away with two unspent discards? Look for a chance to declare Reach.',
                '同じ捨て札でマロンが重なったら、リーチした人が優先。リーチ中はシェアの標的にもなりません。',
                'Reach gets priority on a tied Maron claim and protects you from Share.',
              ],
              [
                'シンフォニック',
                'Symphonic',
                '２人対２人のチーム戦。相棒の手札を見て、相手が欲しそうな１枚を渡そう。返す札は相棒が選びます。',
                'Play two against two. Check your partner’s hand and pass a card they need. They choose what comes back.',
                '自分だけそろっても、まだ勝負は終わらない。相棒と一緒に役を完成させよう！',
                'One complete hand isn’t enough. Finish both hands together!',
              ],
            ].map(([j, e, a, b, c, d], i) => (
              <details key={e} open={!i}>
                <summary>{t(j, e)}</summary>
                <p>{t(a, b)}</p>
                <p>{t(c, d)}</p>
              </details>
            ))}
          </div>
        </section>
        <section id="movie">
          <div className="wrap">
            {heading('Movie', '放課後マロンティー 公式PV', 'Official trailer')}
            <button id="watch-trailer" aria-haspopup="dialog">
              <img src={asset + 'poster.webp'} loading="lazy" alt="" />
              <span>▶　PLAY　00:20</span>
            </button>
          </div>
        </section>
        <section id="music">
          <div className="wrap">
            {heading('Music', '放課後のサウンド', 'After-school sounds')}
            <div className="record">
              {pic('school', '', true)}
              <div>
                <small>PV ORIGINAL SOUNDTRACK</small>
                <h3>
                  {t(
                    '放課後マロンティー ｜ PVテーマ',
                    'After School Maron Tea · Trailer theme',
                  )}
                </h3>
                <p>
                  {t(
                    'ピアノの合図で始まる20秒。カードを出す音を抜いた、曲だけのバージョンです。',
                    'A piano pickup kicks off this 20-second instrumental. Hear it without the card effects.',
                  )}
                </p>
                <audio
                  controls
                  preload="metadata"
                  src={asset + 'tea-time.mp3'}
                />
              </div>
            </div>
          </div>
        </section>
        <section id="special">
          <div className="wrap">
            {heading('Special', 'お茶会の舞台裏', 'Behind the scenes')}
            <h3>{t('４人の表情ができるまで', 'The faces behind the game')}</h3>
            <div className="frames">
              {[
                'メグのガッツポーズ',
                'アキラの勝負手',
                'クルミの秘密',
                'ノブオのびっくり顔',
              ].map((name, i) => (
                <figure key={i}>
                  <button
                    className="flipbook"
                    aria-label={t(name + 'を再生', 'Play animation ' + (i + 1))}
                  >
                    <span>{pic('take' + i, '', true)}</span>
                    <b>▶ PLAY</b>
                  </button>
                  <figcaption>
                    {t(
                      name,
                      [
                        'Megu celebrates',
                        'Akira plays his card',
                        'Kurumi’s secret',
                        'Nobuo’s surprise',
                      ][i],
                    )}
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="lab">
              <h3>
                {t('600局、どっちであがった？', 'How did 600 games end?')}
              </h3>
              <p>
                {t(
                  'シェアありの４人卓で、各ステージ120局ずつCPU同士で対戦。いちばん多かったのは、誰かの捨て札であがるマロンでした。',
                  'Four CPUs played 120 games per stage with Share enabled. Most wins came from a discard!',
                )}
              </p>
              <div className="score">
                {[
                  [391, 'マロン', 'Maron'],
                  [200, 'モッチャ', 'Moccha'],
                  [9, '配られた時点で成立', 'Winning deal'],
                ].map(([n, j, e]) => (
                  <div key={e}>
                    <strong>{n}</strong>
                    {t(j, e)}
                  </div>
                ))}
              </div>
              <p>
                {t(
                  '自然のステージでは120局中85局がマロン。捨てる前に、みんなの手元をもう一度。',
                  '85 of the 120 Nature games ended in Maron. Take one more look around the table before you discard.',
                )}
              </p>
            </div>
            <a className="button" href="#top">
              {t('トップへ戻る', 'Back to top')} ↑
            </a>
          </div>
        </section>
      </main>
      <footer>
        <img src={common + 'kohei-elimi-lab.png'} alt="Kohei Elimi Lab" />
        <span>© Kohei Elimi Lab</span>
        {x}
      </footer>
    </div>
  )
}

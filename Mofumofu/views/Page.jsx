import Policy from './Policy.jsx'

const routes = [
 {key:'megu', jp:'中路メグ', en:'Megu Nakaji', title:'冬のライブへ！', titleEn:'Off to the Winter Concert!', count:4, theme:'ライブ・友達・アルバイト', themeEn:'Music · Friendship · Part-time work', desc:'楽しみにしていた12月のライブ。友達とのおしゃべりから始まったはずなのに、予想外の出費に、アルバイトに、期末テストまで。メグは無事に楽しい一日を迎えられるのか？', descEn:'Megu is looking forward to a December concert. A casual outing with a friend soon brings unexpected expenses, shifts at work and final exams. Can she make the most of her special day?', level:'やさしい', levelEn:'Easy'},
 {key:'kurumi', jp:'白井来海', en:'Kurumi Shirai', title:'冬のおしゃれ大作戦', titleEn:'A Winter Style Adventure', count:5, theme:'美容室・ネイル・おしゃれ', themeEn:'Hair · Nails · Fashion', desc:'久しぶりに街へ出た来海。髪を整えたり、ネイルや化粧品を眺めたり。ところが、行く先々で妙な騒動に巻き込まれてしまう。せっかくの休日、どうなることやら。', descEn:'Kurumi heads into town for a long-awaited day of fashion and beauty. A visit to the salon and the shops should be relaxing, but peculiar incidents keep interrupting her plans.', level:'普通', levelEn:'Normal'},
 {key:'nobuo', jp:'秋本信夫', en:'Nobuo Akimoto', title:'実家の旅館・クエ鍋大作戦', titleEn:'A grouper quest at the family inn', count:5, theme:'帰省・漁港・家族', themeEn:'Homecoming · Fishing port · Family', desc:'年末年始、実家の旅館を手伝うことになったノブオ。大切なお客様を迎えるため、父ちゃんと魚の仕入れへ。海の時化から始まる、笑いと騒動だらけの帰省物語。', descEn:'Nobuo returns to help his family inn over the New Year. He joins his father at the fish market to prepare for an important guest, only to find that the rough sea is the start of a very eventful homecoming.', level:'難しい', levelEn:'Hard'},
 {key:'akira', jp:'天導アキラ', en:'Akira Tendo', title:'自分との闘い', titleEn:'A challenge of my own', count:5, theme:'先輩・決意・冬の挑戦', themeEn:'Mentors · Resolve · A winter challenge', desc:'「この冬、何か一つやり遂げろ」。先輩たちやアルバイト先の店長の言葉が、アキラの心に残る。いつもと同じ休みを過ごすのか、それとも自分で一歩踏み出すのか。', descEn:'“Accomplish one thing this winter.” Advice from his seniors and a conversation at work stay with Akira. Will he spend his break as usual, or take a step toward something he chooses for himself?', level:'知覚', levelEn:'Expert'},
]
const illustration=(en,name)=>`${en?'../':''}assets/${name}.webp`
const common=(en,name)=>`${en?'../../':'../'}common/${name}`
function SectionTitle({number,kicker,title,sub}){return <div className="section-heading"><span className="chapter-number">{number}</span><div><p className="eyebrow">{kicker}</p><h2>{title}</h2>{sub&&<p className="section-subtitle">{sub}</p>}</div></div>}
function Board({en}){
 const path=new Set(['6,4','5,4','5,3','4,3','3,3','2,3','1,3','0,3'])
 const t=(ja,eng)=>en?eng:ja
 return <figure className="board-figure">
  <div className="board-head"><span className="board-player"><i className="puck player-blue"/>{t('相手','Rival')}</span><span>{t('あなたのゴール','Your goal')} ↑</span></div>
  <div className="board-grid" role="img" aria-label={t('9×9の盤面の説明図。手前の駒は壁を迂回して奥のゴールへ進む。','Illustrative 9 by 9 board. The near piece detours around a wall to reach the far goal.')}>
   {Array.from({length:81},(_,i)=>{const row=Math.floor(i/9),col=i%9;return <div key={i} className={`board-cell${row===0?' goal-a':row===8?' goal-b':''}${path.has(`${row},${col}`)?' path':''}`}>
    {row===7&&col===4?<span className="puck player-orange"/>:row===1&&col===4?<span className="puck player-blue"/>:path.has(`${row},${col}`)?<span className="path-dot"/>:null}</div>})}
   <div className="board-wall wall-one"/><div className="board-wall wall-two"/>
  </div>
  <div className="board-head"><span className="board-player"><i className="puck player-orange"/>{t('あなた','You')}</span><span>↓ {t('相手のゴール','Rival’s goal')}</span></div>
  <figcaption>{t('ルール説明用の新規イラスト図。製品画面ではありません。','An illustrative rules diagram, not an in-game screenshot.')}</figcaption>
 </figure>
}
function RuleCard({n,title,children}){return <div className="rule-card"><span>{n}</span><div><h3>{title}</h3><p>{children}</p></div></div>}
export default function Page({en=false,privacy=false}){
 const t=(ja,eng)=>en?eng:ja
 const title=t('もふもふのマフラー','The Fluffy Scarf')
 const school=t('シンソウ学園','Shinso Gakuen')
 const path=privacy?'privacy-policy.html':'index.html'
 return <div className="mofumofu" id="top" lang={en?'en':'ja'}>
  <a className="skip" href="#main">{t('本文へ移動','Skip to content')}</a>
  <header className="site-header"><a className="brand" href="index.html"><img src={illustration(en,'brand-mark')} alt="" width="46" height="46"/><span><small>{school}</small><strong>{title}</strong></span></a>
   <nav aria-label={t('サイト内メニュー','Site navigation')}>
    {!privacy&&<><a href="#story">{t('物語','Story')}</a><a href="#how">{t('遊び方','How to play')}</a><a href="#modes">{t('ゲームモード','Modes')}</a></>}
    <a className="language-switch" href={`${en?'../':'en/'}${path}`} hrefLang={en?'ja':'en'}>{t('English','日本語')}</a>
   </nav>
  </header>
  {privacy?<Policy en={en}/>:<main id="main">
   <section className="hero" aria-labelledby="hero-title">
    <img className="hero-art" src={illustration(en,'winter-keyvisual')} alt={t('冬の街を歩く中路メグ、白井来海、秋本信夫、天導アキラ','Megu, Kurumi, Nobuo and Akira in a snowy town')} width="1672" height="941" fetchPriority="high"/>
    <div className="hero-copy"><p className="hero-kicker"><i/> {t('冬休みの日常コメディ × 頭脳ボードゲーム','Winter comedy × strategy board game')}</p>
     <h1 id="hero-title"><span>{school}</span><strong>{t('もふもふの','The Fluffy')}<br/>{t('マフラー','Scarf')}</strong></h1>
     <p className="hero-tagline">{t('いつもの冬が、','An ordinary winter.')}<br/>{t('ちょっと大騒ぎ。','An extraordinary adventure.')}</p>
     <p className="hero-desc">{t('四人の冬の物語と、ひらめきが勝負を変える1対1の頭脳戦。','Four winter stories and a one-on-one game where a single clever move can turn the tide.')}</p>
     <div className="hero-actions"><a className="button button-primary" href="#story">{t('物語を知る','Discover the stories')} <span>↗</span></a><a className="button button-secondary" href="#how">{t('遊び方','How to play')} <span>↓</span></a></div>
     <p className="release-status"><i/> {t('Android版　配信準備中','Android version · In development')}</p>
    </div>
   </section>
   <div className="summary-strip" aria-label={t('ゲームの特徴','Game highlights')}><div><strong>4</strong><span>{t('人の主人公','Protagonists')}</span></div><div><strong>19</strong><span>{t('話の物語','Story episodes')}</span></div><div><strong>9×9</strong><span>{t('一対一の盤面','One-on-one board')}</span></div><div><strong>3</strong><span>{t('つのモード','Game modes')}</span></div></div>
   <section className="intro page-section" id="prologue">
    <div className="intro-art"><img src={illustration(en,'legend')} alt={t('天界で風に舞うマフラーと、ふわふわの神・乱暴の神','The magical scarf, the Fluffy God and the Rampaging God in the heavens')} width="1672" height="941" loading="lazy"/><span className="picture-label">{t('天界の昔話','A tale from the heavens')}</span></div>
    <div className="intro-text"><p className="eyebrow">PROLOGUE</p><h2>{t('むかし、むかし。','Once upon a time…')}<br/>{t('一本のマフラーが、','A single scarf')}<br/>{t('冬の街へ。','changed a winter.')}</h2>
     <p>{t('天界には、乱暴の神をおとなしくさせる不思議なマフラーがありました。ところが、ある冬の日、強い風でマフラーが飛ばされてしまいます。','In the heavens, a mysterious fluffy scarf kept the Rampaging God quiet. But on a winter day, a gust of wind swept that magical scarf away.')}</p><p>{t('その頃、道喜玖永学園の四人はそれぞれの冬休みを過ごしていました。神様の騒動と、何も知らない四人の日常が、思わぬところですれ違っていきます。','Meanwhile, four students of the school are spending their winter holidays in their own ways. Their everyday lives cross unexpectedly with a god’s mischief, without them realizing it.')}</p>
     <span className="intro-note">{t('シンソウ学園の独立した番外編です。本編を知らなくても楽しめます。','A standalone Shinso Gakuen side story. No knowledge of the main series is required.')}</span></div>
   </section>
   <section id="story" className="story-section page-section"><SectionTitle number="01" kicker="FOUR WINTER STORIES" title={t('四人、四つの冬休み。','Four students, four winter stories.')} sub={t('日常のちょっとした事件が、ボード上の対戦へ。自分だけの冬の物語を進めよう。','Everyday encounters turn into strategic duels. Follow each student’s winter adventure.')}/>
    <div className="story-grid">{routes.map((r,i)=><article className={`story-card card-${r.key}`} key={r.key}>
     <div className="story-image"><img src={illustration(en,`story-${r.key}`)} alt={t(`${r.jp}の冬の物語：${r.theme}`,`${r.en}’s winter story: ${r.themeEn}`)} width="724" height="543" loading="lazy"/><span className="story-index">STORY 0{i+1}</span><span className="episode-tag">{r.count}{t('話',' episodes')}</span></div>
     <div className="story-body"><p className="story-name">{t(r.jp,r.en)} <span>{t(r.level,r.levelEn)}</span></p><h3>{t(r.title,r.titleEn)}</h3><p className="story-theme">{t(r.theme,r.themeEn)}</p><p>{t(r.desc,r.descEn)}</p></div>
    </article>)}</div>
    <div className="progression"><span className="progression-label">{t('物語の進め方','Story progression')}</span><div className="progression-flow">{routes.map((r,i)=><span key={r.key}>{i>0&&<i>→</i>}<b>{t(['メグ','来海','信夫','アキラ'][i],['Megu','Kurumi','Nobuo','Akira'][i])}</b></span>)}</div><p>{t('メグ編からスタート。各編をクリアすると、次の主人公の物語が解放されます。','Begin with Megu. Complete each route to unlock the next protagonist’s story.')}</p></div>
   </section>
   <section id="how" className="rules-section"><div className="page-section"><SectionTitle number="02" kicker="HOW TO PLAY" title={t('一歩進むか、道を変えるか。','Take a step, or change the path.')} sub={t('シンプルなルールの中に、奥深い読み合い。ゴールへの最短距離が、最善とは限らない。','Simple rules, deep tactics. The shortest path to the goal is not always the best move.')}/>
    <div className="rules-layout"><Board en={en}/><div className="rule-list"><div className="rule-stats"><span><b>9×9</b>{t('盤面','Board')}</span><span><b>10</b>{t('壁／1人','Walls / player')}</span><span><b>30s</b>{t('1手の制限','Per turn')}</span></div>
     <RuleCard n="1" title={t('向こう側へたどり着こう','Reach the opposite side')}>{t('自分の駒を向こう側の一番奥の列へ。先に到達した方が勝ちです。','Guide your piece to the farthest row. The first player to reach it wins.')}</RuleCard>
     <RuleCard n="2" title={t('移動か、壁を置くか','Move or place a wall')}>{t('自分の番にできるのは、駒を縦・横に1マス進めるか、壁を1枚置くかのどちらか。壁は1人10枚。相手だけでなく自分の道もふさぐので、置く場所が重要です。','On your turn, either move one square horizontally or vertically, or place one wall. Each player has ten walls. A wall affects your own path as well as your rival’s.')}</RuleCard>
     <RuleCard n="3" title={t('接近したら、飛び越える','Jump over your opponent')}>{t('相手の駒が隣にいて、その先に壁がなければ飛び越えられます。後ろを壁や盤の端にふさがれていれば、合法な斜めの位置へ回り込めます。','Jump over an adjacent opponent when the space beyond is open. If a wall or the board edge blocks a straight jump, you may go diagonally around them where legal.')}</RuleCard>
     <RuleCard n="4" title={t('道は残す。時間内に決める。','Keep a route open, decide in time')}>{t('壁を重ねたり交差させたり、どちらかのゴールまでの道を完全にふさいだりすることはできません。1手30秒、時間切れはパスになります。','Walls cannot overlap, cross or close off every route to either goal. Each turn lasts 30 seconds; when time runs out, the turn passes.')}</RuleCard>
    </div></div><div className="skill-note"><span className="skill-icon">✦</span><div><h3>{t('キャラクターならではの固有技','Character-specific abilities')}</h3><p>{t('ストーリーの対戦では、駒の移動や壁の扱いを変える固有技も登場。基本ルールと組み合わせて、ここぞという場面で使いこなそう。','Story battles introduce unique abilities that alter movement or wall tactics. Combine them with the basic rules and choose your moment wisely.')}</p></div></div>
   </div></section>
   <section id="modes" className="page-section modes-section"><SectionTitle number="03" kicker="GAME MODES" title={t('気分に合わせて、楽しみ方を。','Three ways to enjoy the game.')} sub={t('物語を楽しむ。誰かと読み合う。時間を忘れて考える。','Follow the story, challenge someone, or take time to think.')}/>
    <div className="mode-grid">
     <article><div className="mode-emblem mode-book" aria-hidden="true"><span>✦</span></div><p className="mode-number">MODE 01</p><h3>{t('ストーリー','Story')}</h3><p>{t('会話アニメーションから対戦へ。個性的な相手と対局し、勝利して次のエピソードへ。敗北しても再挑戦できます。四人それぞれ異なる日常と難易度を楽しめます。','Animated story scenes lead into battles against colorful opponents. Win to continue the episode, or try again after a loss. Each protagonist has a distinct story and difficulty.')}</p><span className="mode-chip">{t('全19話・CPU対戦','19 episodes · CPU battles')}</span></article>
     <article><div className="mode-emblem mode-versus" aria-hidden="true"><span>VS</span></div><p className="mode-number">MODE 02</p><h3>{t('オンライン対戦','Online battle')}</h3><p>{t('離れたプレイヤーとのインターネット対戦、同じWi-FiでのLAN対戦に対応。マッチングで相手が見つからない場合はCPUとの対戦に切り替えられます。','Play over the internet or use LAN to challenge someone on the same Wi-Fi network. If a matching player cannot be found, you can switch to a CPU opponent.')}</p><span className="mode-chip">{t('インターネット・LAN','Internet · LAN')}</span></article>
     <article><div className="mode-emblem mode-study" aria-hidden="true"><span>↶</span></div><p className="mode-number">MODE 03</p><h3>{t('研究モード','Study mode')}</h3><p>{t('対局記録を振り返り、最初の手から一手ずつ進めたり、任意の局面に戻ったり。別の手を試しながら自分の戦い方を研究できます。時間制限を気にせず考えられます。','Revisit a match, step forward one move at a time, return to a past position and explore different choices. Think at your own pace without a turn timer.')}</p><span className="mode-chip">{t('対局記録・手順の見直し','Match history · Move review')}</span></article>
    </div>
    <div className="faq"><h3>{t('よくある質問','Frequently asked questions')}</h3>
     <details><summary>{t('シンソウ学園本編を知らなくても遊べますか？','Do I need to know the main series?')}</summary><p>{t('はい。独立した番外編なので、物語も対戦ルールも本作から楽しめます。','No. This is a standalone adventure, with its own story and battle rules.')}</p></details>
     <details><summary>{t('ボードゲームが初めてでも大丈夫？','Is it suitable for board game beginners?')}</summary><p>{t('ゲーム内の「遊び方」で移動、壁、飛び越えを学べます。物語はやさしいメグ編から始まります。','The in-game tutorial explains movement, walls and jumping. The story begins with Megu’s easy route.')}</p></details>
     <details><summary>{t('いつダウンロードできますか？','When can I download the game?')}</summary><p>{t('Android版は現在配信準備中です。配信の際はこのサイトと公式Xでお知らせします。','The Android version is in development. Release information will be announced here and on our official X account.')}</p></details>
    </div>
   </section>
   <section className="closing"><div className="page-section closing-inner"><img src={illustration(en,'brand-mark')} alt="" width="96" height="96" loading="lazy"/><div><p className="eyebrow">SHINSO GAKUEN</p><h2>{t('この冬、ひとつ先の一手へ。','Make your next move this winter.')}</h2><p>{t('冬の物語と読み合いの楽しさを、まもなく。','A winter adventure and a game of clever choices, coming soon.')}</p></div><a className="button button-primary" href="https://x.com/sio_sio_bull">{t('公式Xで最新情報','Follow official X')} ↗</a></div></section>
  </main>}
  <footer className="site-footer"><div className="footer-brand"><img src={common(en,'kohei-elimi-lab.png')} alt="Kohei Elimi Lab"/><span>{school} {title}<br/><small>© Kohei Elimi Lab</small></span></div><div className="footer-links"><a href={privacy?'index.html':'privacy-policy.html'}>{privacy?t('ゲーム紹介へ','Game site'):t('プライバシー・セキュリティポリシー','Privacy & security')}</a><a href="https://x.com/sio_sio_bull">{t('お問い合わせ','Contact')} <img src={common(en,'x-logo.svg')} alt="X" width="16" height="16"/></a><a href="#top">{t('ページ上部へ','Back to top')} ↑</a></div></footer>
 </div>
}

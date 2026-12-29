import Policy from './Policy.jsx'
import RankingSection from './RankingSection.jsx'
import titleLayout from './brand-logo-layout.json'

const cast = [
 {key:'akira',jp:'天導アキラ',en:'Akira Tendo',desc:'まじめで素直。自分なりに考えるタイプ。',descEn:'Earnest, sincere and quietly thoughtful.',lead:true},
 {key:'megu',jp:'中路メグ',en:'Megu Nakaji',desc:'明るく素直で、楽しいことが大好き。',descEn:'Bright, sincere and always ready for a little fun.'},
 {key:'kurumi',jp:'白井来海',en:'Kurumi Shirai',desc:'落ち着いた雰囲気と、自然な気配り。',descEn:'Calm, confident and thoughtful toward others.'},
 {key:'nobuo',jp:'秋本信夫',en:'Nobuo Akimoto',desc:'気さくで陽気な、みんなのムードメーカー。',descEn:'Easygoing, cheerful and full of humor.'}
]
const illustration=(en,name)=>`${en?'../':''}assets/${name}.webp`
const common=(en,name)=>`${en?'../../':'../'}common/${name}`

function Wordmark({en,title}){
 const pieces=[['scarf',10,16,700,162],['ornament_l',28,37,117,112],['ornament_r',575,37,117,112],...(en?[['en',44,38,632,128]]:[['ja_first',143,11,434,67],['ja_second',74,69,572,96],['en',225,160,270,27]])]
 const bounds=(x,y,w,h)=>({left:`${x/720*100}%`,top:`${y/205*100}%`,width:`${w/720*100}%`,height:`${h/205*100}%`})
 return <span className="official-wordmark layered-wordmark" role="img" aria-label={title}>{pieces.map(([name,x,y,w,h])=>titleLayout[name]?<span className="logo-row" key={name} style={bounds(x,y,w,h)}>{titleLayout[name].layers.map(({key,rect:[a,b,c,d]})=><img className={`logo-glyph ${name==='ja_second'?'logo-scarf-text':'logo-fluffy-text'}`} key={key} src={illustration(en,'official-'+key)} alt="" style={{left:`${a/titleLayout[name].size[0]*100}%`,top:`${b/titleLayout[name].size[1]*100}%`,width:`${c/titleLayout[name].size[0]*100}%`,height:`${d/titleLayout[name].size[1]*100}%`}}/>)}</span>:<img className={'logo-ornament logo-'+name} key={name} src={illustration(en,'official-'+name)} alt="" style={bounds(x,y,w,h)}/>)}</span>
}
function NavIcon({en,name}){return <img className="nav-icon" src={illustration(en,'icon-'+name)} alt="" width="48" height="48"/>}
function ChatFaq({en,asker,answerer,askPose='ponder',answerPose='bright',question,answer,first=false}){const person=k=>cast.find(r=>r.key===k);return <details className="character-faq" open={first||undefined}><summary><span className="faq-avatar"><img src={illustration(en,`faq-${asker}-${askPose}`)} alt="" width="66" height="66"/></span><span className="faq-speaking"><b>{en?person(asker).en:person(asker).jp}</b><span>{question}</span></span><span className="faq-expand" aria-hidden="true"/></summary><div className="faq-answer"><span className="faq-avatar"><img src={illustration(en,`faq-${answerer}-${answerPose}`)} alt="" width="66" height="66"/></span><div className="faq-speaking"><b>{en?person(answerer).en:person(answerer).jp}</b><p>{answer}</p></div></div></details>}
function FeatureStat({en,kind,value,label,href}){const body=<><img className="stat-illustration" src={illustration(en,"stat-"+kind)} alt="" width="240" height="240" loading="lazy"/><span className="stat-copy"><strong>{value}</strong><span>{label}</span></span></>;return href?<a className="feature-stat" href={href}>{body}</a>:<div className="feature-stat">{body}</div>}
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
  <figcaption>{t('ルール説明用の新規説明図。製品画面ではありません。','An illustrative rules diagram, not an in-game screenshot.')}</figcaption>
 </figure>
}
function RuleCard({n,title,children}){return <div className="rule-card"><span>{n}</span><div><h3>{title}</h3><p>{children}</p></div></div>}
function SubpageHero({en,kicker,title,description,children,kind='game'}){return <section className={'subpage-hero subpage-'+kind} aria-labelledby="page-title"><div className="subpage-hero-inner"><div><p className="eyebrow">{kicker}</p><h1 id="page-title">{title}</h1><p className="subpage-lead">{description}</p>{children}</div><img className="subpage-hero-icon" src={illustration(en,kind==='apps'?'brand-mark':kind==='school'?'icon-book':'icon-board')} width="130" height="130" alt="" /></div></section>}
function HomeLinks({en}){const t=(ja,eng)=>en?eng:ja;return <section className="page-section home-navigation" aria-label={t('サイトを探す','Explore the site')}><div className="home-menu-grid">{[
 ['game.html','feature-rules','GAME',t('ゲーム','Game'),t('ストーリー・ボードゲーム','Story & board game')],
 ['app.html','brand-mark','APP',t('アプリ','App'),t('Android・iOS・プレミアム','Android, iOS & Premium')],
 ['shinso-gakuen.html',en?'series-visual-en':'series-visual-ja','SHINSO GAKUEN',t('シンソウ学園','Shinso Gakuen'),t('キャラクター・シリーズ作品','Characters & series')]
 ].map(([href,art,kicker,label,desc])=><a key={href} href={href} className="home-menu-card"><div className={'home-menu-image '+(href==='app.html'?'home-menu-app':'')}><img src={illustration(en,art)} alt="" loading="lazy"/></div><div><p className="eyebrow">{kicker}</p><h2>{label}<span aria-hidden="true">→</span></h2><p>{desc}</p></div></a>)}</div></section>}
function PlatformCard({name,store,description,status}){return <article className="platform-card"><div className="platform-device" aria-hidden="true"><span/></div><div><p className="eyebrow">{store}</p><h2>{name}</h2><p>{description}</p><span className="platform-status"><i/>{status}</span></div></article>}
export default function Page({en=false,privacy=false,ranking=false,page='home'}){
 const t=(ja,eng)=>en?eng:ja
 const title=t('もふもふのマフラー','The Fluffy Scarf')
 const school=t('シンソウ学園','Shinso Gakuen')
 const active=privacy?'privacy':ranking?'ranking':page
 const path=({home:'index.html',game:'game.html',apps:'app.html',school:'shinso-gakuen.html',ranking:'ranking.html',privacy:'privacy-policy.html'})[active]
 const nav=[['game','game.html',t('ゲーム','Game')],['school','shinso-gakuen.html',school],['apps','app.html',t('アプリ','App')],['ranking','ranking.html',t('オンライン対戦','Online battle')]]
 return <div className="mofumofu" id="top" lang={en?'en':'ja'}>
  <a className="skip" href="#main">{t('本文へ移動','Skip to content')}</a>
  <header className="site-header"><a className="brand" href="index.html" aria-current={active==='home'?'page':undefined}><img src={illustration(en,'brand-mark')} alt="" width="46" height="46"/><span><small>{school}</small><strong>{title}</strong></span></a>
   <nav aria-label={t('サイト内メニュー','Site navigation')}>{nav.map(([id,url,label])=><a key={id} href={url} aria-current={active===id?'page':undefined}>{label}</a>)}<a className="language-switch" href={`${en?'../':'en/'}${path}`} hrefLang={en?'ja':'en'}>{t('English','日本語')}</a></nav>
  </header>
  {privacy?<Policy en={en}/>:ranking?<main id="main"><RankingSection en={en}/></main>:<main id="main">
   {page==='home'&&<>
<section className="hero" aria-labelledby="hero-title">
    <div className="hero-visual"><img className="hero-bg" src={illustration(en,'hero-scene')} alt="" width="1672" height="941" fetchPriority="high"/><img className="hero-foreground" src={illustration(en,'hero-cast')} alt={t('冬の街を歩く中路メグ、白井来海、秋本信夫、天導アキラ','Megu, Kurumi, Nobuo and Akira in a snowy town')} width="1570" height="1001" fetchPriority="high"/></div>
    <div className="hero-copy"><p className="hero-kicker"><i/> {t('冬休みの日常コメディ × 頭脳ボードゲーム','Winter comedy × strategy board game')}</p>
     <h1 id="hero-title"><span>{school}</span><Wordmark en={en} title={title}/></h1>
     <p className="hero-tagline">{t('いつもの冬が、','An ordinary winter.')}<br/>{t('ちょっと大騒ぎ。','An extraordinary adventure.')}</p>
     <p className="hero-desc">{t('冬の日常コメディと、ひらめきが勝負を変える1対1の頭脳戦。','A winter comedy and one-on-one tactics where a clever move can turn the tide.')}</p>
     <div className="hero-actions"><a className="button button-primary" href="game.html"><NavIcon en={en} name="board"/>{t('ゲームを見る','Explore the game')}</a><a className="button button-secondary" href="app.html"><NavIcon en={en} name="snow"/>{t('アプリ情報','App details')}</a></div>
     <p className="release-status"><i/> {t('Android・iOSで配信予定','Coming to Android & iOS')}</p>
    </div>
   </section>
<div className="summary-strip" aria-label={t('ゲームの特徴','Game highlights')}><div className="summary-cards"><FeatureStat en={en} kind="wall" value="10" label={t('壁／1人','Walls / player')} href="game.html#how"/><FeatureStat en={en} kind="timer" value="30s" label={t('1手の制限','Per turn')} href="game.html#how"/><FeatureStat en={en} kind="board" value="9×9" label={t('一対一の盤面','One-on-one board')} href="game.html#how"/><FeatureStat en={en} kind="modes" value="3" label={t('つのモード','Game modes')} href="game.html#modes"/></div></div>
<HomeLinks en={en}/></>}
{page==='game'&&<>
 <SubpageHero en={en} kicker="GAME" title={t('ゲーム','Game')} description={t('冬のストーリーと、1対1のボードゲーム。','A winter story and one-on-one board game.')}><div className="subpage-jumps"><a href="#prologue">{t('ストーリー','Story')}</a><a href="#how">{t('ボードゲーム','Board game')}</a><a href="#modes">{t('モード','Modes')}</a></div></SubpageHero>
<section className="intro page-section" id="prologue">
    <div className="intro-art"><img src={illustration(en,'legend')} alt={t('天界で風に舞うマフラーと、ふわふわの神・乱暴の神','The magical scarf, the Fluffy God and the Rampaging God in the heavens')} width="1672" height="941" loading="lazy"/><span className="picture-label">{t('天界の昔話','A tale from the heavens')}</span></div>
    <div className="intro-text"><p className="eyebrow">PROLOGUE</p><h2>{t('冬の風が、','A winter wind')}<br/>{t('眠れる神を','awakens')}<br/>{t('呼び覚ます。','a sleeping god.')}</h2>
     <p>{t('むかし、天界で大暴れしていた乱暴の神。ふわふわの神が編んだマフラーの力でおとなしくなり、石像として祀られていました。','Long ago, the Rampaging God wreaked havoc in the heavens. A scarf knitted by the Fluffy God calmed him, and he was enshrined as a stone statue.')}</p><p>{t('長い時が流れたある冬の日。吹き荒れる風が、石像の首からマフラーをさらってしまいます。待ちに待った冬休みを前に、街のあちこちで騒動が起こり始めます。','Many years later, a fierce winter wind sweeps the scarf away from the statue. Just as winter break is about to begin, mischief erupts across town.')}</p></div>
   </section>
<section id="how" className="rules-section"><div className="page-section"><SectionTitle number="02" kicker="HOW TO PLAY" title={t('一歩進むか、道を変えるか。','Take a step, or change the path.')} sub={t('シンプルなルールの中に、奥深い読み合い。ゴールへの最短距離が、最善とは限らない。','Simple rules, deep tactics. The shortest path to the goal is not always the best move.')}/>
    <div className="rules-visual"><img src={illustration(en,'feature-rules')} alt={t('ボードゲームを楽しむ二人のイメージイラスト','Illustration of two characters enjoying a board game')} width="836" height="319" loading="lazy"/><div className="rules-visual-caption"><img src={illustration(en,'icon-board')} alt="" width="65" height="65"/><div><h3>{t('勝ち筋は、一つじゃない。','There is more than one way to win.')}</h3><p>{t('相手の次の動きを予想して、自分の道をつくろう。','Anticipate your rival’s next move and create your own path.')}</p></div></div></div><div className="rules-layout"><Board en={en}/><div className="rule-list"><div className="rule-stats"><FeatureStat en={en} kind="board" value="9×9" label={t('盤面','Board')}/><FeatureStat en={en} kind="wall" value="10" label={t('壁／1人','Walls / player')}/><FeatureStat en={en} kind="timer" value="30s" label={t('1手の制限','Per turn')}/></div>
     <RuleCard n="1" title={t('向こう側へたどり着こう','Reach the opposite side')}>{t('自分の駒を向こう側の一番奥の列へ。先に到達した方が勝ちです。','Guide your piece to the farthest row. The first player to reach it wins.')}</RuleCard>
     <RuleCard n="2" title={t('移動か、壁を置くか','Move or place a wall')}>{t('自分の番にできるのは、駒を縦・横に1マス進めるか、壁を1枚置くかのどちらか。壁は1人10枚。相手だけでなく自分の道もふさぐので、置く場所が重要です。','On your turn, either move one square horizontally or vertically, or place one wall. Each player has ten walls. A wall affects your own path as well as your rival’s.')}</RuleCard>
     <RuleCard n="3" title={t('接近したら、飛び越える','Jump over your opponent')}>{t('相手の駒が隣にいて、その先に壁がなければ飛び越えられます。後ろを壁や盤の端にふさがれていれば、合法な斜めの位置へ回り込めます。','Jump over an adjacent opponent when the space beyond is open. If a wall or the board edge blocks a straight jump, you may go diagonally around them where legal.')}</RuleCard>
     <RuleCard n="4" title={t('道は残す。時間内に決める。','Keep a route open, decide in time')}>{t('壁を重ねたり交差させたり、ゴールへの道を完全にふさいだりできません。1手30秒。時間切れはパスとなり、オンライン対戦では3回連続で時間切れになると降参扱いです。','Walls cannot overlap, cross, or block every route to a goal. Each turn lasts 30 seconds; timeout passes the turn. Three consecutive timeouts in online play count as a forfeit.')}</RuleCard>
    </div></div><div className="skill-note"><img className="skill-icon" src={illustration(en,'icon-study')} alt="" width="58" height="58"/><div><h3>{t('3枚の共通カード','Three shared special cards')}</h3><p>{t('2回行動（移動を2回）、壁ジャンプ（壁1枚を越える）、壁回転（自分が置いた壁を回転）。どのキャラクターでも各カードを1度ずつ使えます。カードではゴールできず、最後は通常移動で決着します。','Double move (two moves), wall jump (cross one wall), and wall rotation (rotate your own wall). Every character can use each card once. Cards cannot finish a match; the final move must be a normal move.')}</p></div></div>
   </div></section>
<section id="modes" className="page-section modes-section"><SectionTitle number="03" kicker="GAME MODES" title={t('気分に合わせて、楽しみ方を。','Three ways to enjoy the game.')} sub={t('物語を楽しむ。誰かと読み合う。時間を忘れて考える。','Follow the story, challenge someone, or take time to think.')}/>
    <div className="mode-grid">
     <article><div className="mode-picture"><img className="mode-art" src={illustration(en,'feature-story')} alt={t('冬の物語をイメージした絵本','A winter storybook')} width="720" height="540" loading="lazy"/><img className="mode-raster" src={illustration(en,'official-menu_story')} alt="" width="85" height="85"/></div><p className="mode-number">MODE 01</p><h3>{t('ストーリー','Story')}</h3><p>{t('キャラクターたちの会話アニメーションと頭脳戦を楽しむモード。物語はゲームを進めるにつれて広がります。対戦に負けても再挑戦できます。','Enjoy animated dialogue and strategic battles. The story unfolds as you play, and you may retry after a loss.')}</p><span className="mode-chip">{t('CPU対戦・ノベル','Story scenes · CPU battles')}</span></article>
     <article><div className="mode-picture"><img className="mode-art" src={illustration(en,'feature-online')} alt={t('離れた場所で対戦を楽しむイメージ','Friends playing from different locations')} width="720" height="540" loading="lazy"/><img className="mode-raster" src={illustration(en,'official-menu_online')} alt="" width="85" height="85"/></div><p className="mode-number">MODE 02</p><h3>{t('オンライン対戦','Online battle')}</h3><p>{t('40人のキャラクターから参戦。最初は制服の4人、物語や対人戦で仲間が増えます。インターネット対戦と同じWi-Fiでのアドホック対戦に対応。インターネットで相手が見つからない場合はCPU戦へ。','Choose from a roster of 40 fighters. Start with the four in uniform and unlock more through the story and human matches. Play online or via LAN on the same Wi-Fi. If internet matchmaking finds no rival, face the CPU.')}</p><span className="mode-chip">{t('40キャラ・インターネット・LAN','40 characters · Internet · LAN')}</span></article>
     <article><div className="mode-picture"><img className="mode-art" src={illustration(en,'feature-study')} alt={t('じっくりと盤面を考えるイメージ','Studying a board position')} width="720" height="540" loading="lazy"/><img className="mode-raster" src={illustration(en,'official-menu_study')} alt="" width="85" height="85"/></div><p className="mode-number">MODE 03</p><h3>{t('研究モード','Study mode')}</h3><p>{t('盤面を自由に動かして、手順を戻したり別の手を試したり。時間制限なしで研究でき、個人成績から棋譜を復元し、CPU解析（試験版）も利用できます。','Explore the board freely, rewind moves or try different plays without a timer. Restore match records from Personal Stats and explore CPU analysis (beta).')}</p><span className="mode-chip">{t('対局記録・手順の見直し','Match history · Move review')}</span></article>
    </div>
<div className="faq"><p className="eyebrow">CHARACTER TALK</p><h3>{t('みんなでゲームのこと、聞いてみよう。','Let’s talk about the game.')}</h3><p className="faq-lead">{t('キャラクターたちがゲームの疑問を解説します。','The cast answers your questions about the game.')}</p>
     <ChatFaq en={en} asker="megu" answerer="akira" first question={t('ボードゲーム、初めてでも大丈夫かな？','Can I play if I’ve never played a board game?')} answer={t('もちろん。ゲーム内の遊び方で、駒の移動と壁の置き方を覚えよう。あとは一手ずつ考えれば大丈夫だよ。','Of course. Start with the in-game tutorial to learn moves and walls, then take one turn at a time.')}/>
     <ChatFaq en={en} asker="nobuo" answerer="kurumi" question={t('離れた友達とも遊べるん？','Can I play with a friend who is far away?')} answer={t('うん。ネット対戦や同じWi-FiでのLAN対戦ができるよ。決着後はそのまま次の対戦に進めるよ。','Yes. Play online or over LAN on the same Wi-Fi, and continue straight into the next match.')}/>
     <ChatFaq en={en} asker="kurumi" answerer="akira" answerPose="ponder" question={t('さっきの一手、もう一度試してみたいな。','Can I go back and try that move again?')} answer={t('研究モードで自由に手を試せるよ。対局の手順を振り返ったり、CPU分析（試験版）で別の手を検討したりできるよ。','Explore moves freely in Study mode. Review past moves and consider alternatives with CPU analysis (beta).')}/>

    </div>
   </section>
</>}
{page==='apps'&&<>
 <SubpageHero en={en} kind="apps" kicker="MOBILE APP" title={t('アプリ','App')} description={t('AndroidとiOSのアプリで配信予定。','Coming to Android and iOS.')}><div className="app-price-tag">{t('基本プレイ無料','Free to play')}</div></SubpageHero>
 <section className="page-section app-platforms" aria-labelledby="platform-title">
 <SectionTitle number="01" kicker="PLATFORMS" title={t('スマートフォンで遊ぶ','Play on your phone')} sub={t('両プラットフォームとも配信準備中です。','Both platforms are being prepared for release.')}/>
 <div className="platform-grid"><PlatformCard name="Android" store="GOOGLE PLAY" description={t('Google Playで配信予定','Planned for Google Play')} status={t('配信準備中','Coming soon')}/><PlatformCard name="iOS" store="APP STORE" description={t('App Storeで配信予定','Planned for the App Store')} status={t('配信準備中','Coming soon')}/></div>
 <p className="platform-announcement">{t('配信日が決まり次第、公式Xでお知らせします。','The release date will be announced on our official X account.')}</p>
 </section>
 <section className="page-section app-premium-section" id="premium" aria-labelledby="premium-title"><SectionTitle number="02" kicker="OPTIONAL UPGRADE" title={t('プレミアム','Premium')} sub={t('基本プレイは無料。必要な方だけ、買い切りで。','The core game is free. Upgrade only if you want to.')}/>
 <div className="app-premium-grid">
<div className="mofu-premium">
      <div className="mofu-premium-header"><img src={illustration(en,'premium-yarn-badge')} alt={t('毛糸のプレミアムバッジ','Premium yarn badge')} width="160" height="160" loading="lazy"/><div><p className="eyebrow">MOFUMOFU PREMIUM</p><h3 id="premium-title">{t('もふもふプレミアム','Mofumofu Premium')}</h3><p className="mofu-price"><strong>{t('200円','¥200')}</strong></p></div></div>
      <h4 className="premium-unlock">{t('プレミアムの内容','Included in Premium')}</h4><ul className="premium-perks"><li>{t('広告の非表示','Remove ads')}</li><li>{t('ストーリーの待ったを広告なしで利用','Ad-free undo in Story mode')}</li><li>{t('棋譜の復元・解析を広告なしで利用','Ad-free record restoration and analysis')}</li></ul>
      <details className="premium-details"><summary><span className="premium-info-icon" aria-hidden="true">!</span>{t('注意事項・購入の復元','Important information & purchase restoration')}</summary><div className="premium-footnote"><p>{t('200円は日本向け予定価格です。買い切り・月額契約なし。価格・提供状況は各ストアでご確認ください。サービスは予告なく終了する場合があります。対人戦のルールやレートに有利な効果はありません。','¥200 is the planned price in Japan. One-time purchase, no subscription. Check your store for price and availability. The service may end without prior notice. Premium does not confer an advantage in human matches or ratings.')}</p><p>{t('再インストール・機種変更時は、購入時と同じストアアカウントで、設定 → もふもふプレミアム → ！ → 購入の復元から戻せます。異なるストア間では引き継げません。','After reinstalling or changing devices, use the same store account and select Settings → Mofumofu Premium → ! → Restore purchase. Purchases do not transfer between stores.')}</p></div></details>
     </div>
<aside className="app-ad-info"><h3>{t('無料プレイと広告','Free play & ads')}</h3>
 <ul><li>{t('対戦中に全画面広告は入りません。場面の切り替えで表示されることがあります。','Ads may appear between scenes, never during a match.')}</li><li>{t('ストーリーの待ったは、任意の広告を1回見るとその対局中何度でも使えます。','Complete one optional ad to unlock undo for the current Story match.')}</li><li>{t('棋譜の復元・CPU分析（試験版）は、任意の広告を1回見ると同じ対局をアプリ終了まで利用できます。','Complete one optional ad to restore and analyze the same match (beta) until the app closes.')}</li></ul>
 <p className="app-ad-disclaimer">{t('広告と購入は対応版で提供予定です。','Ads and purchases are planned for supported versions.')}</p><a className="text-link" href="privacy-policy.html">{t('プライバシー・広告について','Privacy & ads')} →</a></aside></div>
 </section></>}
{page==='school'&&<>
 <SubpageHero en={en} kind="school" kicker="SHINSO GAKUEN" title={school} description={t('天導アキラと仲間たち、そしてシンソウ学園シリーズ。','Meet Akira and his friends, and discover the Shinso Gakuen series.')}/>

<section id="story" className="story-section page-section"><SectionTitle number="01" kicker="CHARACTERS" title={t('天導アキラと仲間たち。','Akira and his friends.')} sub={t('シンソウ学園の主人公・天導アキラと、おなじみの仲間たち。','Akira Tendo, the protagonist of Shinso Gakuen, and his familiar friends.')}/>
    <div className="story-grid cast-grid">{cast.map(r=><article className={`story-card cast-card card-${r.key}`} key={r.key}>
     <div className="story-image cast-image"><img src={illustration(en,`cast-${r.key}`)} alt={t(r.jp,r.en)} width="440" height="626" loading="lazy"/></div>
     <div className="story-body"><span className={`cast-role${r.lead?" cast-role-lead":""}`}>{r.lead?t("主人公","Protagonist"):t("仲間","Friend")}</span><h3>{t(r.jp,r.en)}</h3><p>{t(r.desc,r.descEn)}</p></div>
    </article>)}</div>
   </section>
<section className="page-section related-series" id="series" aria-labelledby="series-title"><div className="related-series-inner">
     <div className="series-masthead"><a className="series-art" href={'/policy/Shinso_Gakuen/'+(en?'en/':'')}><img src={illustration(en,en?'series-visual-en':'series-visual-ja')} width={en?1120:1119} height={en?344:630} alt={t('シンソウ学園 公式キービジュアル','Shinso Gakuen official key visual')} loading="lazy"/></a><div className="series-copy"><p className="eyebrow">SHINSO GAKUEN SERIES</p><h2 id="series-title">{t('シンソウ学園シリーズ','Shinso Gakuen series')}</h2></div></div>
     <div className="series-links">{[['',t('公式サイト','Official website'),'site','01'],['app.html',t('本編ゲーム','Main game'),'game','02'],['comic.html',t('コミック','Comics'),en?'comic-en':'comic-ja','03'],['book.html',t('書籍','Books'),'book','04']].map(([path,label,art,n])=><a className={'series-tile series-tile-'+n} key={path} href={'/policy/Shinso_Gakuen/'+(en?(path?path+'?lang=en':'en/'):path)}><span className="series-tile-picture"><img src={illustration(en,'series-card-'+art)} alt="" loading="lazy"/><span className="series-tile-number">{n}</span></span><span className="series-tile-footer"><strong>{label}</strong><span className="series-tile-arrow" aria-hidden="true">→</span></span></a>)}</div>
   </div></section>
</>}
<section className="closing"><div className="page-section closing-inner"><img src={illustration(en,'brand-mark')} alt="" width="96" height="96" loading="lazy"/><div><p className="eyebrow">SHINSO GAKUEN</p><h2>{t('この冬、ひとつ先の一手へ。','Make your next move this winter.')}</h2><p>{t('冬の物語と読み合いの楽しさを、まもなく。','A winter adventure and a game of clever choices, coming soon.')}</p></div><a className="button button-primary x-cta" href="https://x.com/sio_sio_bull"><span className="x-logo-badge"><img src={common(en,'x-logo.svg')} alt="X" width="28" height="28"/></span>{t('公式Xで最新情報','Follow official X')}</a></div></section>
</main>}
 <footer className="site-footer"><div className="footer-brand"><img src={common(en,'kohei-elimi-lab.png')} alt="Kohei Elimi Lab"/><span>{school} {title}<br/><small>© Kohei Elimi Lab</small></span></div><div className="footer-links"><a href="index.html">{t('ホーム','Home')}</a>{nav.map(([id,url,label])=><a key={id} href={url}>{label}</a>)}<a href="privacy-policy.html">{t('プライバシー・セキュリティポリシー','Privacy & security')}</a><a className="x-contact" href="https://x.com/sio_sio_bull"><span className="x-logo-badge"><img src={common(en,'x-logo.svg')} alt="X" width="20" height="20"/></span>{t('お問い合わせ','Contact')}</a><a href="#top">{t('ページ上部へ','Back to top')} ↑</a></div></footer>
 </div>
}

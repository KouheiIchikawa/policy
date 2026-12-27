import layout from './logo.json'
import Policy from './Policy.jsx'
const names=['megu','kurumi','nobuo','akira']
export default function Page({en=false,privacy=false}){
 const t=(j,e)=>en?e:j
 const src=n=>(en?'../':'')+'assets/'+n+'.webp'
 const title=t('もふもふのマフラー','The Fluffy Scarf')
 const school=t('シンソウ学園','Shinso Gakuen')
 const path=privacy?'privacy-policy.html':'index.html'
 const art=(n,c='')=><img src={src(n)} className={c} alt=""/>
 function row(k){
  const {size:[w,h],layers}=layout[k]
  return <span className={k} style={{aspectRatio:w+'/'+h}}>{layers.map(({key,rect:[x,y,a,b]})=><img key={key} alt="" src={src(key)} style={{left:x/w*100+'%',top:y/h*100+'%',width:a/w*100+'%',height:b/h*100+'%'}}/>)}</span>
 }
 return <div className="fluffy" id="top">
  <header><a href="index.html">{art('icon')}{school}</a><nav>{!privacy&&<><a href="#how">{t('遊び方','Rules')}</a><a href="#story">{t('物語','Stories')}</a></>}<a href={(en?'../':'en/')+path} hrefLang={en?'ja':'en'}>{t('English','日本語')}</a></nav></header>
  {privacy?<Policy en={en}/>:<main>
   <section className="winter">
    <div className="cast">{names.map(n=><img alt="" key={n} className={n} src={src(n)}/>)}</div>
    <div className="pitch">
     <p>{school}</p>
     <h1 aria-label={title}>{art('scarf')}{art('ornament_l','left')}{art('ornament_r','right')}{row('ja_first')}{row('ja_second')}{row('en')}</h1>
     <div className="tags"><b>{t('完全無料','100% FREE')}</b><b>{t('オンライン対戦対応','ONLINE DUELS')}</b></div>
     <h2>{t('あと一手が、止まらない。','Just one more move.')}<br/>{t('読み合いIQボードゲーム','Outthink your rival.')}</h2>
     <a className="start" href="#how">{t('盤面を見てみる','See the board')}　↓</a>
     <small>{t('Android版 テスト配信準備中','Android testing coming soon')}</small>
    </div>
   </section>
   <section id="how" className="spread">
    <img className="screen" src={src(en?'match-en':'match')} alt={t('対戦中の9×9の盤面','The 9 × 9 game board')}/>
    <div><label>HOW TO PLAY</label><h2>{t('進む？ それとも、壁を置く？','Move or place a wall?')}</h2>
    <p>{t('9×9の盤面で、先に向こう岸に着いたら勝ち。相手の近道をふさぐ壁は、一人10枚。自分の道まで遠回りにならないように。','Cross the 9 × 9 board first to win. You have ten walls. Block a shortcut without making your own path longer.')}</p>
    {art('duel','duel')}<ol>{t(['自分の番に、駒を動かすか壁を置こう。','相手と向かい合ったら、飛び越えるチャンス。','道を全部ふさぐのは反則。残した道にどう誘う？'],['Move your piece or place a wall.','Meet your rival head-on and you may jump over them.','Leave a path to the goal for both players. Which way will they go?']).map(x=><li key={x}>{x}</li>)}</ol>
    <p>{t('「IQ」は頭脳戦を表すキャッチコピーです。知能指数の測定機能はありません。','IQ refers to strategic play. This game does not measure intelligence.')}</p></div>
   </section>
   <section id="story"><label>FOUR WINTER STORIES</label><h2>{t('風にさらわれた、一本のマフラー。','One scarf, swept away.')}</h2>
   <p>{t('暴れん坊の神様をおとなしくしていたマフラーが、冬の風にさらわれた！　道喜玖永学園の4人は、それぞれの冬休みを取り戻せるのか。','A winter gust has stolen the scarf that kept a mischievous god calm. Can four students save their winter break?')}</p>
   <div className="people">{names.map((n,i)=><article key={n}>{art(n)}<h3>{t(['中路メグ','白井来海','秋本信夫','天導アキラ'],['Megu Nakaji','Kurumi Shirai','Nobuo Akimoto','Akira Tendo'])[i]}</h3><p>{t(['冬のライブへ！','冬のおしゃれ大作戦','実家の旅館・クエ鍋大作戦','自分との闘い'],['A winter concert','A winter makeover','Hot pot at the family inn','A battle with himself'])[i]}</p></article>)}</div>
   </section>
   <section className="spread"><div><label>PLAY TOGETHER</label><h2>{t('離れていても、同じ盤面で。','One board, wherever you are.')}</h2>
   <h3>{t('オンライン対戦','Online duels')}</h3><p>{t('同じルールで遊ぶ相手を自動で探します。約10秒で相手が見つからなければ、CPUとの対戦へ。','Find a player using the same rules. If no one matches in about ten seconds, you can play the CPU instead.')}</p>
   <h3>{t('LAN対戦','Local play')}</h3><p>{t('同じWi-Fiの友だちを見つけたら、招待して対戦。','Invite a friend on the same Wi-Fi network.')}</p>
   <h3>{t('研究モード','Study mode')}</h3><p>{t('棋譜を開いて、あの一手まで巻き戻そう。時間を気にせず、別の道を試せます。','Reopen a record, rewind to a key move and explore another path without a timer.')}</p></div>
   <img className="screen" src={src(en?'study-en':'study')} alt={t('研究モード','Study mode')}/></section>
   <aside><b>{t('完全無料・アプリ内課金なし','Free to play • No in-app purchases')}</b><p>{t('広告の視聴や購入は対戦の条件ではありません。通信料はご利用の方の負担となります。画面は開発中のものです。','No ad view or purchase is required to play. Data charges may apply. Screens show a development build.')}</p></aside>
  </main>}
  <footer><a href={privacy?'index.html':'privacy-policy.html'}>{privacy?t('ゲーム紹介へ','Game site'):t('プライバシー・セキュリティポリシー','Privacy & security')}</a><a href="https://x.com/sio_sio_bull">{t('お問い合わせ','Contact')}　X @sio_sio_bull ↗</a><span>© Kohei Elimi Lab</span></footer>
 </div>
}

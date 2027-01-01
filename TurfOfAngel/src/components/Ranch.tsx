import {Playbook} from './Playbook'
import {useState} from 'react'
import type {Locale,PolicyLocaleContent} from '../types'
import {assetPath,commonAssetPath} from '../lib/assets'
import {LanguageToggle} from './LanguageToggle'
import './Ranch.css'

const art=(key:string)=>assetPath(`/ranch/${key}.webp`)
type Props={locale:Locale; content:PolicyLocaleContent; setLocale:(lang:Locale)=>void}

function Stores({content:{store:s},locale}:Props){
 return <div className="market">
  <a href={s.appStoreHref}><img src={commonAssetPath('/appstore_badge.svg')} alt={s.appStoreAlt}/></a>
  <a href={s.playStoreHref}><img src={commonAssetPath(locale==='ja'?'/Google_Play_Badge_JA.svg':'/Google_Play_Badge_EN.png')} alt={s.playStoreAlt}/></a>
 </div>
}

const cast:Record<string,string[]>={morning:['guide','host'],gallop:['coach'],gate:['racegirl']}
function Scene({id,label}:{id:string;label:string}){
 return <span className={'scene scene-'+id} role="img" aria-label={label}>
  <img src={art(id)} alt="" loading="lazy"/>
  {cast[id]?.map(actor=><img className={'player '+actor} key={actor} src={art(actor)} alt="" loading="lazy"/>)}
 </span>
}

function Album({ja}:{ja:boolean}){
 const pages=ja?[
 ['morning','牧場のふたり','牧場の仕事を支える秘書と、レースの舞台で出会うアンドロイドガール。'],
 ['hello','愛馬に名前を','投資額を決めて、最初の一頭に名前をつけよう。ここから二人三脚のスタート！'],
 ['gallop','秘書と調教へ','馬の体力と調子をチェック。今日はプールで鍛える？ それとも併せ馬でひと勝負？'],
 ['gate','アンドロイドガールと出走準備','出走するレースを選んだら、いよいよ本番。蹄の音に耳を澄ませて、ゴールまで見届けよう。'],
 ['works','レースのあとは温泉へ','温泉を用意すると、翌月の回復量がアップ。プールを買えば、体力の消費を抑えた調教も選べるよ。'],
 ['dusk','思い出は記録室に','一緒に走ってきた日々を記録室で振り返ろう。積み上げた勝利も賞金も、あなたの牧場の歴史になる。']
 ]:[
 ['morning','Your ranch team','Meet the secretary who helps run the ranch and the android girl you’ll see on race day.'],
 ['hello','A name to remember','Choose how much to invest and give your first horse a name. Your journey starts here.'],
 ['gallop','Training day','Check stamina and condition with your secretary. A swim today, or a run alongside a training partner?'],
 ['gate','Off to the races','Join the android girl to pick a race. Listen for the hoofbeats and cheer your horse all the way home.'],
 ['works','A post-race soak','A hot spring boosts recovery next month. Add a pool to unlock training that takes less stamina.'],
 ['dusk','The record room','Look back on a career together. Every win and every prize becomes part of your ranch’s history.']
 ]
 const [index,show]=useState(0)
 const [key,title,body]=pages[index]
 return <section id="album" className="album">
  <div className="album-inner">
   <figure key={key}><Scene id={key} label={title}/></figure>
   <div className="album-text">
    <small>RANCH ALBUM</small>
    <h2>{ja?'牧場の一日':'Life on the ranch'}</h2>
    <div aria-live="polite"><h3>{title}</h3><p>{body}</p></div>
    <div className="snapshots">{pages.map(([id,label],i)=><button key={id} aria-pressed={i===index} onClick={()=>show(i)}><Scene id={id} label={label}/></button>)}</div>
    <div className="turn"><button aria-label={ja?'前の場面':'Previous scene'} onClick={()=>show((index+5)%6)}>←</button><b>0{index+1} / 06</b><button aria-label={ja?'次の場面':'Next scene'} onClick={()=>show((index+1)%6)}>→</button></div>
   </div>
  </div>
 </section>
}

export function Ranch(props:Props){
 const {content:t,locale,setLocale}=props
 const ja=locale==='ja'
 return <div className="summer" id="top">
  <header><a href="#top" className="ranch-brand">Turf of Angel</a>
   <nav><a href="#gameplay">{ja?'ゲーム画面':'Gameplay'}</a><a href="#album">{ja?'牧場の一日':'Ranch life'}</a><a href="#play">{ja?'遊び方':'How to play'}</a><a href="#download">{ja?'ダウンロード':'Download'}</a></nav>
   <LanguageToggle locale={locale} onChange={next=>{setLocale(next);history.replaceState(null,'','#'+next)}}/>
  </header>
  <main>
   <section className="field">
    <img className="land" src={art('pasture')} alt="" fetchPriority="high"/>
    <div className="field-inner">
     <div className="welcome">
      <p>{ja?'競走馬育成 × レース':'Raise a horse • Race to win'}</p>
      <h1><img src={assetPath("/images/turf_of_angel_logo.png")} alt={t.hero.title} width="2172" height="724" fetchPriority="high"/></h1>
      <strong>{ja?'この子と、どこまでも。':'One horse. Endless possibilities.'}</strong>
      <Stores {...props}/>
     </div>
     <img className="foal" src={art('pony')} alt={ja?'白い鼻すじの黒い子馬':'A black foal with a white blaze'} fetchPriority="high"/>
    </div>
   </section>
   <Playbook ja={ja}/>
   <Album ja={ja}/>
   <section id="play" className="choices">
    <small>HOW TO PLAY</small>
    <h2>{ja?'さあ、今日はどうする？':'What’s the plan today?'}</h2>
    <div className="duo">
     <article><img src={art('grace')} alt={ja?'天使':'Angel'} loading="lazy"/><div><h3>{ja?'じっくり育てる':'Take it slow'}</h3><p>{ja?'疲れている日は、ひと休み。体力を残しながら調教を重ねて、愛馬の力を引き出そう。':'Give tired horses a break. Balance training with recovery to bring out their best.'}</p></div></article>
     <article><img src={art('imp')} alt={ja?'悪魔':'Devil'} loading="lazy"/><div><h3>{ja?'勝負に出る':'Go for glory'}</h3><p>{ja?'調子がいい日は、賞金を狙ってレースへ。装備を整えて、自己ベストに挑もう！':'Feeling strong? Gear up, enter a race and chase a new personal best!'}</p></div></article>
    </div>
    <div className="notebook">{t.sections.slice(2,4).map(s=><details key={s.title}><summary>{s.title}</summary><p>{s.html}</p></details>)}</div>
   </section>
   <section id="download" className="get"><small>DOWNLOAD</small><h2>{ja?'最初の一頭を育てよう！':'Raise your first horse!'}</h2>
    <Stores {...props}/><p>{ja?'買い切り・広告なし・アプリ内課金なし':'One purchase. No ads or in-app purchases.'}</p>
    <p>{ja?'日本語・英語対応 ／ セーブデータは端末に保存':'Japanese and English • Progress saved on your device'}</p>
   </section>
  </main>
  <footer><a href={t.followCard.href}>{ja?'お問い合わせ':'Contact'}　X {t.followCard.handle} ↗</a><a href={'privacy-policy.html#'+locale}>{ja?'プライバシーポリシー':'Privacy Policy'}</a><a href="#top">TOP ↑</a><p>{t.footer.copyright}</p></footer>
 </div>
}

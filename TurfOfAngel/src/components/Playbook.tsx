import {useRef, useState} from 'react'
import {assetPath} from '../lib/assets'
import './Playbook.css'

const playArt=(name:string)=>assetPath(`/play/${name}.webp`)
const pages={
 ja:[
  ['ホーム','最初の一頭に、名前を。','投資額を決めて愛馬を迎えたら、まずはホームへ。馬の名前の下にあるHPと、手元に残った資金を確認しよう。'],
  ['調教','今日は、どんな調教にする？','体力に余裕があれば、負荷の高い併せ馬で根性を鍛えよう。体重を絞りたい日は、プールで泳ぐのも手。どちらも施設増強で選べるようになるよ。'],
  ['レース','最後の直線、差し切れる？','出走するレースを選んだら、愛馬の名前と勝負服をチェック。残りの距離が短くなるにつれて変わる順位と、スタミナのバーに注目！'],
  ['ショップ','今月の調子を上げたい','ショップの「元気ドリンコ」は調子を10上げるアイテム。使えるのは一頭につき月2回まで。今月の残り回数を確認しよう。'],
  ['施設増強','来月に備えたい','温泉を用意すると翌月の回復量がアップ。調教の選択肢を増やしたいなら、プールや併せ馬に投資しよう。']
 ],
 en:[
  ['Home','Give your first horse a name','Choose your investment and welcome a horse to the ranch. On the home screen, check the HP bar below its name and see how much money you have left.'],
  ['Training','What’s on the schedule?','Build grit with a demanding paired run, or go for a swim to trim weight while using less stamina. Both options unlock through facility upgrades.'],
  ['Race','Can you catch the leader?','Pick a race and look for your horse’s name and silks. Watch the positions change and keep an eye on the stamina bar as the finish line approaches.'],
  ['Shop','A boost this month','An energy drink raises condition by 10. Each horse can have two per month. Check how many you have left.'],
  ['Facility upgrades','Plan for next month','A hot spring improves recovery next month. Invest in a training pool or paired runs to unlock new ways to train.']
 ]
}

export function Playbook({ja}:{ja:boolean}){
 const lang=ja?'ja':'en'
 const copy=pages[lang]
 const dialog=useRef<HTMLDialogElement>(null)
 const [zoom,setZoom]=useState(0)
 const [choice,pick]=useState(3)
 const start=useRef<number|null>(null)
 const shift=(by:number)=>setZoom(i=>(i+by+copy.length)%copy.length)
 const shot=(i:number)=>playArt(lang+'-'+i)
 const screen=(i:number)=><button className="game-capture" onClick={()=>{setZoom(i);dialog.current?.showModal()}}
    aria-label={ja?copy[i][0]+'画面を拡大':'Enlarge '+copy[i][0]}>
    <img src={shot(i)} alt={copy[i][0]} width="670" height="1450" loading="lazy"/>
    <span>{ja?'画面を拡大':'View screenshot'} ＋</span>
   </button>
 const intro=(i:number)=><div className="play-copy">
   <small>0{i+1}　/　{copy[i][0]}</small><h3>{copy[i][1]}</h3><p>{copy[i][2]}</p>
 </div>
 return <>
 <section id="gameplay" className="playbook">
  <small>GAMEPLAY</small>
  <h2>{ja?'愛馬と挑む、初レース。':'From the stable to the starting gate'}</h2>
  <div className="play-pair">
   {[0,1].map(i=><div key={i} className="play-step">{screen(i)}{intro(i)}</div>)}
   <img className="timekeeper" src={playArt('timer')} alt="" loading="lazy"/>
  </div>
  <section className="runway">
   <img className="finish-art" src={playArt('sprint')} alt="" loading="lazy"/>
   <div className="stretch">{intro(2)}{screen(2)}
    <img className="caller" src={playArt('cheer')} alt="" loading="lazy"/>
   </div>
  </section>
 </section>
 <section className="winnings" id="prizes">
  <div className="prize-inner">
   <div className="prize-story">
    <img src={playArt('cup')} alt="" loading="lazy"/>
    <small>PRIZE MONEY</small>
    <h2>{ja?'賞金をどう使う？':'How will you spend your winnings?'}</h2>
    <div className="spend">{[3,4].map(i=><button key={i} aria-pressed={choice===i} onClick={()=>pick(i)}>{copy[i][0]}</button>)}</div>
    <div aria-live="polite"><h3>{copy[choice][1]}</h3><p>{copy[choice][2]}</p></div>
   </div>
   {screen(choice)}
  </div>
 </section>
 <dialog className="screen-view" ref={dialog} aria-label={ja?'ゲーム画面':'Game screenshots'}
  onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}
  onKeyDown={e=>{if(e.key==='ArrowLeft')shift(-1);if(e.key==='ArrowRight')shift(1)}}>
   <div className="shot-bar"><b aria-live="polite">{copy[zoom][0]}　{zoom+1} / 5</b>
    <button onClick={()=>dialog.current?.close()} aria-label={ja?'閉じる':'Close'}>×</button>
   </div>
   <img src={shot(zoom)} alt={copy[zoom][0]} loading="lazy"
    onTouchStart={e=>{start.current=e.touches[0].clientX}}
    onTouchEnd={e=>{const dx=e.changedTouches[0].clientX-(start.current??e.changedTouches[0].clientX);if(Math.abs(dx)>50)shift(dx<0?1:-1);start.current=null}}/>
   <div className="shot-bar"><button onClick={()=>shift(-1)}>← {ja?'前へ':'Prev'}</button><button onClick={()=>shift(1)}>{ja?'次へ':'Next'} →</button></div>
 </dialog>
 </>
}

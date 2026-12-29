const LIVE='https://shinso-mofumofu-duel.kouheiichikawa-games.workers.dev/ranking'
const FIRST='2027-02', PRE='2026-12', ZONE='Asia/Tokyo'
const PRE_START=Date.UTC(2026,11,28,15), FIRST_START=Date.UTC(2027,1,3,15)
const fmtSeason=(year,month)=>`${year}-${String(month).padStart(2,'0')}`
export function seasonAt(ms=Date.now()){
 if(ms<FIRST_START)return PRE
 const d=new Date(ms+9*3600000)
 let y=d.getUTCFullYear(), m=d.getUTCMonth()+1
 if(d.getUTCDate()<4){m--;if(m===0){m=12;y--}}
 return fmtSeason(y,m)
}
export function seasonBounds(s){
 if(s===PRE)return [PRE_START,FIRST_START]
 const [y,m]=s.split('-').map(Number)
 return [Date.UTC(y,m-1,3,15),Date.UTC(y,m,3,15)]
}
export function seasonNumber(s){const [y,m]=s.split('-').map(Number);return s<FIRST?null:(y-2027)*12+m-1}
export function calendarSeasons(current){
 const list=[]; let [year,month]=current.split('-').map(Number)
 for(let i=0;i<240;i++){
  month--;if(month===0){month=12;year--}
  const key=fmtSeason(year,month)
  if(key<FIRST)break
  list.push(key)
 }
 return list
}
const validSeason=s=>typeof s==='string'&&/^\d{4}-(0[1-9]|1[0-2])$/.test(s)
const naturalNumber=n=>Number.isSafeInteger(n)&&n>=0
export function parseRanking(data,season){
 if(!data||!validSeason(data.season)||data.season!==season||!naturalNumber(data.participants)||!Array.isArray(data.rows))throw new Error('Invalid ranking')
 const rows=data.rows.filter(r=>r&&typeof r.id==='string'&&r.id.length>0&&r.id.length<=256&&Number.isSafeInteger(r.rank)&&r.rank>0&&r.rank<=100&&Number.isSafeInteger(r.rating)&&naturalNumber(r.wins)&&naturalNumber(r.losses)).sort((a,b)=>a.rank-b.rank)
 if(data.rows.length!==rows.length||new Set(rows.map(r=>r.id)).size!==rows.length||rows.length>100||rows.length>data.participants)throw new Error('Invalid ranking rows')
 const bounds=seasonBounds(season)
 return {season,starts_at:Number.isFinite(data.starts_at)?data.starts_at:bounds[0],ends_at:Number.isFinite(data.ends_at)?data.ends_at:bounds[1],as_of:Number.isFinite(data.as_of)?data.as_of:0,participants:data.participants,rows:rows.slice(0,100),final:data.final===true}
}
async function getJSON(url,signal){
 const res=await fetch(url,{signal,cache:'no-store',credentials:'omit',headers:{Accept:'application/json'}})
 if(!res.ok)throw new Error('HTTP '+res.status)
 return res.json()
}
const messages={
 ja:{current:'現在のシーズン',preseason:'プレシーズン',player:'プレイヤー',now:'開催中',season:n=>'第'+n+'回',month:s=>s.replace('-','年')+'月',loading:'ランキングを読み込んでいます…',liveError:'現在のランキングを取得できませんでした。時間をおいて更新してください。',historyError:'このシーズンの最終ランキングはまだ公開されていません。',empty:'まだランキング対象の対戦がありません。',updated:'ランキングを更新しました。',pending:'—',final:'確定'},
 en:{current:'Current season',preseason:'Preseason',player:'Player',now:'Current',season:n=>'Season '+n,month:s=>{const [y,m]=s.split('-').map(Number);return new Date(Date.UTC(y,m-1,1)).toLocaleDateString('en',{month:'long',year:'numeric',timeZone:'UTC'})},loading:'Loading the leaderboard…',liveError:'The current rankings are unavailable. Please try refreshing later.',historyError:'Final rankings for this season are not available yet.',empty:'No ranked matches yet.',updated:'Rankings updated.',pending:'—',final:'Final'}
}
const idLabel=id=>/^[0-9a-f]{8,}$/i.test(id)?id.slice(0,8).toUpperCase():id
const create=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e}
function init(root){
 const locale=root.dataset.locale==='en'?'en':'ja', t=messages[locale], el=s=>root.querySelector('[data-rank-'+s+']')
 const seasonSelect=el('season'), refresh=el('refresh'), state=el('state'), msg=el('message'), podium=el('podium'), table=el('table'), body=el('body')
 const histBase=new URL(root.dataset.history,document.baseURI)
 const num=new Intl.NumberFormat(locale), date=new Intl.DateTimeFormat(locale,{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZone:ZONE})
 let current=seasonAt(), known=new Set(), request=null
 function labelSeason(s){const n=seasonNumber(s);return n===null?t.preseason:t.season(n)+' · '+t.month(s)}
 function shortSeason(s){const n=seasonNumber(s);return n===null?t.preseason:(locale==='en'?'S'+n:t.season(n))+' · '+s.replace('-','/')}
 function options(){
  const value=seasonSelect.value||'current'
  const entries=[...new Set([...calendarSeasons(current),...known])].filter(s=>validSeason(s)&&s>=FIRST&&s<current).sort().reverse()
  seasonSelect.replaceChildren(new Option(t.now+' · '+shortSeason(current),'current'),...entries.map(s=>new Option(shortSeason(s),s)))
  seasonSelect.value=value==='current'||entries.includes(value)?value:'current'
 }
 function renderState(kind,text){
  state.hidden=false;state.dataset.state=kind;msg.textContent=text
  podium.hidden=table.hidden=true;body.replaceChildren();podium.replaceChildren()
 }
 function displayDates(season,bounds=seasonBounds(season)){
  el('range').textContent=date.format(bounds[0])+' – '+date.format(bounds[1]-60000)
 }
 function resetMeta(season){
  el('season-label').textContent=labelSeason(season)+' · TOP 100'
  displayDates(season);el('participants').textContent=t.pending;el('updated').textContent=t.pending
 }
 function nickname(row){return typeof row.nickname==='string'&&row.nickname.trim()?Array.from(row.nickname.trim()).slice(0,32).join(''):t.player}
 function render(data){
  el('season-label').textContent=labelSeason(data.season)+' · TOP 100'
  displayDates(data.season,[data.starts_at,data.ends_at])
  el('participants').textContent=num.format(data.participants)
  el('updated').textContent=data.as_of?date.format(data.as_of)+(data.final?' · '+t.final:''):t.pending
  if(!data.rows.length){renderState('empty',t.empty);return}
  state.hidden=true
  for(const r of data.rows.slice(0,3)){
   const card=create('div','rank-podium-card rank-podium-'+r.rank)
   card.append(create('span','rank-podium-medal',String(r.rank)),create('span','rank-podium-name',nickname(r)),create('span','rank-podium-id','ID '+idLabel(r.id)),create('strong','rank-podium-rating',num.format(r.rating)),create('span','rank-podium-record',locale==='en'?`${num.format(r.wins)}W / ${num.format(r.losses)}L`:`${num.format(r.wins)}勝 / ${num.format(r.losses)}敗`))
   podium.append(card)
  }
  podium.hidden=false
  for(const r of data.rows){
   const tr=create('tr',r.rank<=3?'rank-top-row rank-top-'+r.rank:'')
   const rank=create('th','rank-position',num.format(r.rank));rank.scope='row'
   const id=create('td','rank-player');const name=create('span','rank-player-name',nickname(r));name.title=nickname(r);id.append(name,create('small','rank-player-id','ID '+idLabel(r.id)))
   tr.append(rank,id,create('td','rank-value',num.format(r.rating)),create('td','rank-wins',num.format(r.wins)),create('td','rank-losses',num.format(r.losses)))
   body.append(tr)
  }
  table.hidden=false;root.setAttribute('aria-label',t.updated)
 }
 async function load(){
  if(request)request.abort()
  request=new AbortController()
  const run=request
  const selected=seasonSelect.value||'current'
  if(selected==='current'){
   current=seasonAt();options()
  }
  const season=selected==='current'?current:selected
  resetMeta(season);renderState('loading',t.loading);refresh.disabled=true
  let timer=setTimeout(()=>run.abort('timeout'),12000)
  try{
   const data=await getJSON(selected==='current'?LIVE:new URL(season+'.json',histBase),run.signal)
   if(run!==request)return
   // The authoritative worker may be on the new season just as the local clock crosses midnight.
   if(selected==='current'&&validSeason(data.season)&&data.season!==season){current=data.season;options()}
   render(parseRanking(data,selected==='current'?current:season))
  }catch(err){if(run===request){renderState('error',selected==='current'?t.liveError:t.historyError)}}
  finally{clearTimeout(timer);if(run===request)refresh.disabled=false}
 }
 options()
 seasonSelect.addEventListener('change',load);refresh.addEventListener('click',load)
 getJSON(new URL('index.json',histBase),AbortSignal.timeout(6000)).then(doc=>{
  if(doc&&Array.isArray(doc.seasons)){known=new Set(doc.seasons.filter(validSeason));options()}
 }).catch(()=>{})
 load()
}
if(typeof document!=='undefined')document.querySelectorAll('[data-ranking]').forEach(init)

import React from 'react'
const asset = (en,name)=>`${en?'../':''}assets/${name}`
export default function RankingSection({en=false}){
 const t=(ja,eng)=>en?eng:ja
 return <section id="ranking" className="mofu-rank-section page-section mofu-rank-dedicated" aria-labelledby="ranking-title">
  <a className="rank-back" href="index.html">← {t('ゲーム紹介へ','Back to game site')}</a><div className="rank-intro"><div className="rank-trophy"><img src={asset(en,'personal-stats-trophy.png')} width="256" height="256" alt=""/></div><div><p className="rank-kicker">ONLINE BATTLE</p><h1 id="ranking-title">{t('オンライン対戦','Online battle')}</h1><p>{t('プレシーズン：2026年12月29日〜2027年2月3日 23:59（日本時間）。正式第1回は2月4日 00:00から。','Preseason: December 29, 2026 – February 3, 2027, 23:59 JST. Season 1 starts February 4 at 00:00 JST.')}</p></div></div>
  <div className="leaderboard" data-ranking="" data-locale={en?'en':'ja'} data-history={en?'../ranking-history/':'./ranking-history/'} aria-label={t('月間ランキング','Monthly leaderboard')}>
   <div className="leaderboard-top"><div className="leaderboard-title"><span className="leaderboard-eyebrow" data-rank-season-label="">SEASONAL LEADERBOARD</span><h3>{t('月間ランキング','Monthly leaderboard')} <strong>TOP 100</strong></h3><p>{t('インターネット対人対戦のレート順','Ratings from internet matches against human opponents')}</p></div>
    <div className="rank-controls"><label htmlFor="rank-season">{t('表示するシーズン','Choose a season')}</label><div className="rank-control-line"><select id="rank-season" data-rank-season="" aria-describedby="rank-season-range"><option value="current">{t('現在のシーズン','Current season')}</option></select><button type="button" data-rank-refresh="">{t('更新','Refresh')}</button></div></div>
   </div>
   <div className="rank-season-band"><div><span className="rank-caption">{t('シーズン期間（日本時間）','Season dates (JST)')}</span><strong id="rank-season-range" data-rank-range="">{t('毎月4日 00:00 ～ 翌月3日 23:59','4th, 00:00 – next month 3rd, 23:59')}</strong></div><div><span className="rank-caption">{t('参加人数','Ranked players')}</span><strong data-rank-participants="">—</strong></div><div><span className="rank-caption">{t('最終更新','Last updated')}</span><strong data-rank-updated="">—</strong></div></div>
   <div className="rank-state" data-rank-state="" role="status" aria-live="polite"><span className="rank-state-icon" aria-hidden="true"/><p data-rank-message="">{t('ランキングを読み込んでいます…','Loading the leaderboard…')}</p></div>
   <div className="rank-podium" data-rank-podium="" aria-hidden="true" hidden/>
   <div className="rank-table-wrap" data-rank-table="" hidden><table><caption className="sr-only">{t('レート上位100名のランキング','Top 100 players by rating')}</caption><thead><tr><th scope="col">{t('順位','Rank')}</th><th scope="col">{t('プレイヤー','Player')}</th><th scope="col">{t('レート','Rating')}</th><th scope="col">{t('勝','W')}</th><th scope="col">{t('敗','L')}</th></tr></thead><tbody data-rank-body=""/></table></div>
   <noscript><p className="rank-noscript">{t('ランキングの表示にはJavaScriptを有効にしてください。','Enable JavaScript to view the leaderboard.')}</p></noscript>
   <p className="rank-footnote">{t('第1回の確定ランキングは2027年3月4日から公開します。CPU・LAN戦は対象外。ニックネームと匿名のシーズンIDを表示します。','Season 1 final rankings become available from March 4, 2027. CPU and LAN matches are not ranked. Game nicknames and anonymous seasonal IDs are displayed.')}</p>
  </div>
 </section>
}

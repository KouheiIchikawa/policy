import React from 'react'
const asset = (en,name)=>`${en?'../':''}assets/${name}`
export default function RankingSection({en=false,dedicated=false}){
 const t=(ja,eng)=>en?eng:ja
 return <section id="ranking" className={'mofu-rank-section page-section'+(dedicated?' mofu-rank-dedicated':'')} aria-labelledby="ranking-title">
  {dedicated?<><a className="rank-back" href="index.html">← {t('ゲーム紹介へ','Back to game site')}</a><div className="rank-intro"><div className="rank-trophy"><img src={asset(en,'personal-stats-trophy.png')} width="256" height="256" alt=""/></div><div><p className="rank-kicker">ONLINE BATTLE</p><h1 id="ranking-title">{t('オンライン対戦','Online battle')}</h1><p>{t('プレシーズン：2026年12月29日〜2027年2月3日 23:59（日本時間）。正式第1回は2月4日 00:00から。','Preseason: December 29, 2026 – February 3, 2027, 23:59 JST. Season 1 starts February 4 at 00:00 JST.')}</p></div></div></>:<>
  <div className="rank-intro"><div className="rank-trophy"><img src={asset(en,'personal-stats-trophy.png')} width="256" height="256" alt="" loading="lazy"/></div>
   <div><p className="rank-kicker">ONLINE BATTLE</p><h2 id="ranking-title">{t('オンライン対戦','Online battle')}</h2><p>{t('インターネット対人対戦の月間レートとランキングを確認できます。','View monthly ratings and rankings from internet matches.')}</p></div>
  </div>
  <div className="rank-features">
   <article><p className="rank-feature-number">01 · STATS</p><h3>{t('個人成績','Personal stats')}</h3><p>{t('勝率、連勝・連敗、キャラ別やモード別の成績、勝ち方・負け方をまとめて確認。','Track win rates, current and best streaks, results by character and mode, and how your games ended.')}</p></article>
   <article><p className="rank-feature-number">02 · REPLAY</p><h3>{t('対戦履歴とお気に入り','Match history & favorites')}</h3><p>{t('対戦履歴からお気に入りの棋譜を選んで、研究モードへ。その局面をもう一度じっくり考えられます。','Star a memorable match and open it in Study Mode. Revisit a position and explore another move.')}</p></article>
   <article><p className="rank-feature-number">03 · SEASON</p><h3>{t('月間レート','Monthly rating')}</h3><p>{t('インターネット対人戦の成績をレートに反映。プレシーズンは12月29日から2月3日23:59まで。正式第1回は2027年2月4日00:00（日本時間）から。以降は毎月4日に新シーズンが始まります。','Rated internet matches count toward the season. Preseason runs from December 29 through February 3 at 23:59 JST. Season 1 starts February 4, 2027 at 00:00 JST; later seasons start on the fourth.')}</p></article>
  </div>
  <a className="rank-page-cta" href="ranking.html"><img src={asset(en,'personal-stats-trophy.png')} width="64" height="64" alt=""/><span><strong>{t('月間ランキング TOP 100','Monthly leaderboard TOP 100')}</strong><small>{t('現在の順位・過去の確定ランキングを見る','View live standings and past seasons')}</small></span><span className="rank-cta-arrow" aria-hidden="true">→</span></a>
  </>}
  {dedicated&&<div className="leaderboard" data-ranking="" data-locale={en?'en':'ja'} data-history={en?'../ranking-history/':'./ranking-history/'} aria-label={t('月間ランキング','Monthly leaderboard')}>
   <div className="leaderboard-top"><div className="leaderboard-title"><span className="leaderboard-eyebrow" data-rank-season-label="">SEASONAL LEADERBOARD</span><h3>{t('月間ランキング','Monthly leaderboard')} <strong>TOP 100</strong></h3><p>{t('インターネット対人対戦のレート順','Ratings from internet matches against human opponents')}</p></div>
    <div className="rank-controls"><label htmlFor="rank-season">{t('表示するシーズン','Choose a season')}</label><div className="rank-control-line"><select id="rank-season" data-rank-season="" aria-describedby="rank-season-range"><option value="current">{t('現在のシーズン','Current season')}</option></select><button type="button" data-rank-refresh="">{t('更新','Refresh')}</button></div></div>
   </div>
   <div className="rank-season-band"><div><span className="rank-caption">{t('シーズン期間（日本時間）','Season dates (JST)')}</span><strong id="rank-season-range" data-rank-range="">{t('毎月4日 00:00 ～ 翌月3日 23:59','4th, 00:00 – next month 3rd, 23:59')}</strong></div><div><span className="rank-caption">{t('参加人数','Ranked players')}</span><strong data-rank-participants="">—</strong></div><div><span className="rank-caption">{t('最終更新','Last updated')}</span><strong data-rank-updated="">—</strong></div></div>
   <div className="rank-state" data-rank-state="" role="status" aria-live="polite"><span className="rank-state-icon" aria-hidden="true"/><p data-rank-message="">{t('ランキングを読み込んでいます…','Loading the leaderboard…')}</p></div>
   <div className="rank-podium" data-rank-podium="" aria-hidden="true" hidden/>
   <div className="rank-table-wrap" data-rank-table="" hidden><table><caption className="sr-only">{t('レート上位100名のランキング','Top 100 players by rating')}</caption><thead><tr><th scope="col">{t('順位','Rank')}</th><th scope="col">{t('プレイヤー','Player')}</th><th scope="col">{t('レート','Rating')}</th><th scope="col">{t('勝','W')}</th><th scope="col">{t('敗','L')}</th></tr></thead><tbody data-rank-body=""/></table></div>
   <noscript><p className="rank-noscript">{t('ランキングの表示にはJavaScriptを有効にしてください。','Enable JavaScript to view the leaderboard.')}</p></noscript>
   <p className="rank-footnote">{t('第1回の確定ランキングは2027年3月4日から公開します。CPU・LAN戦は対象外。ニックネームと匿名のシーズンIDを表示します。','Season 1 final rankings become available from March 4, 2027. CPU and LAN matches are not ranked. Game nicknames and anonymous seasonal IDs are displayed.')}</p>
  </div>}
 </section>
}

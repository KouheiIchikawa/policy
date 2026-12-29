const ja=[
 ['端末に保存するもの','物語の進み具合、設定、研究記録と対戦記録を端末内に保存します。開発者へのアカウント登録は不要です。Androidでは設定からアプリのストレージを消去、iOS・iPadOSでは設定のストレージ画面から「Appを削除」すると、端末内の記録を削除できます。「Appを取り除く」は記録を保持します。端末のバックアップから復元した場合は記録が戻ることがあります。端末内の削除だけでは、サーバーの当月ランキングや公開済みの過去ランキングは削除されません。'],
 ['LAN対戦','同じネットワークの相手を見つけるため、ゲーム内ニックネーム、一時識別子、ローカルIPアドレスや接続情報を近くの端末とやり取りします。招待と承認を経て対戦します。LAN内は暗号化を保証していません。信頼できるWi-Fiでご利用ください。'],
 ['インターネット対戦','相手探しと対戦進行のため、Cloudflareの通信基盤を利用します。接続元IPアドレスなどの通信情報が同社に処理されます。対戦サービスでは一時的な接続ID、選択ルール、キャラクター、盤面、操作、勝敗を処理します。対戦状態は一時保存し、通常は対戦終了後約30秒で解放します。通信事業者の運用ログとは別です。'],
 ['月間レートとランキング','インターネットの対人対戦では、シーズンごとの匿名ID、ゲーム内のニックネーム、レート、勝敗数、順位をランキングの集計に利用します。上位100名のニックネーム、匿名ID、成績は公式Webサイトで公開され、確定した月間ランキングは履歴として公開保存されます（プレシーズンを除く）。前月のサーバー内の成績・匿名IDは新シーズンに切り替わる際に削除されます。ニックネームには本名や連絡先などの個人情報を含めないでください。CPU対戦・LAN対戦は月間ランキングの対象外です。'],
 ['セキュリティポリシー','インターネット対戦では通信をTLSで暗号化し、サーバーで手番・合法手・操作順を検証します。LAN対戦では一時トークンを使って接続先を照合します。問題を見つけた場合は、個人情報や悪用につながる詳細を公開せず、下記の公式Xにご連絡ください。影響を確認し、必要な修正やお知らせを行います。'],
 ['広告・外部サイト','現在の開発版には広告配信SDKを組み込んでいません。広告配信を始める場合は、配信事業者・送信項目・利用目的を本ページに反映します。外部リンク先では各事業者のポリシーが適用されます。'],
 ['お問い合わせ・変更','本方針はゲームと本サイトが対象です。変更は本ページに掲載します。データの取り扱い、削除、セキュリティに関するお問い合わせは下記の公式Xで受け付けます。']
]
const english=[
 ['Device storage','Progress, settings and match records are stored locally. No developer account is required. On Android, clear the app storage in Settings. On iOS and iPadOS, choose Delete App in device storage settings to remove local records; Offload App retains them. Records may be restored from a device backup. Removing local records does not delete current server standings or previously published rankings.'],
 ['Local network','Nearby devices exchange in-game nicknames, temporary identifiers, local IP addresses and connection details for discovery and play. Invitations require acceptance. LAN encryption is not guaranteed. Use a trusted network.'],
 ['Internet play','Cloudflare processes connection information including IP addresses. Our service uses temporary connection IDs, selected rules, characters, board positions, moves and results for matching and gameplay. Temporary match state is normally released about 30 seconds after a match ends. Provider operational logs are separate.'],
 ['Monthly rating and leaderboard','For internet matches against human players, seasonal anonymous identifiers, in-game nicknames, ratings, wins, losses and ranks are used to calculate standings. The official website publishes the top 100 players’ nicknames, anonymous seasonal IDs and results, and retains final monthly rankings as public history (excluding the preseason). The previous season’s server-side results and anonymous IDs are removed at the start of the next season. Do not include your real name, contact details or other personal information in your nickname. CPU and LAN matches do not count toward monthly rankings.'],
 ['Security policy','Internet matches use TLS. The server validates turns, moves and their order. LAN invitations use temporary tokens. Please contact us via the official X account below without posting sensitive details publicly. We investigate reports, address issues and provide updates as appropriate.'],
 ['Ads and external sites','The current development build does not include an ad SDK. Before introducing ads we will disclose the provider, data transmitted and purposes here. External sites apply their own policies.'],
 ['Contact and updates','This policy applies to the game and this site. Changes are published here. Contact the official X account below about security, data handling or deletion.']
]
export default function Policy({en}){
 return <main className="policy"><h1>{en?'Privacy & Security Policy':'プライバシー・セキュリティポリシー'}</h1>
 <p>{en?'Shinso Gakuen – The Fluffy Scarf':'シンソウ学園 もふもふのマフラー'}<br/>Kohei Elimi Lab　2026-12-29</p>
 {(en?english:ja).map(([h,p])=><section key={h}><h2>{h}</h2><p>{p}</p></section>)}
 <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare Privacy Policy ↗</a></main>
}

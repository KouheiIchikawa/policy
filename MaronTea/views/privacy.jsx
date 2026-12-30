const sections=[
['端末内で扱う情報','On your device',
'ゲームの進行、設定、戦績を端末に保存します。保護者確認で入力する生年月日は端末内で成人かどうかの判定にだけ使い、保存も送信もしません。許可はアプリ終了時に失効し、カフェ設定から途中で停止できます。',
'Progress, settings and game records are stored on your device. The adult check uses the birth date only on the device and does not save or transmit it. Permission expires when the app closes and can be withdrawn earlier in Café Settings.'],
['オンライン対戦と月間ランキング','Online matches and monthly rankings',
'対戦と順位集計のため、月間ID、認証用のキー、登録名、選択キャラ、対戦操作、定型文の選択、対戦結果をサーバーで処理します。月間IDとキーは自動発行されます。登録名や戦績は対戦相手やランキング利用者に見え、公開用IDもランキングに含まれます。登録名に本名、学校名、連絡先を使わないでください。',
'The server processes an automatically issued monthly ID and authentication key, nickname, character choice, game actions, preset messages and match results to run matches and calculate rankings. Opponents and leaderboard viewers can see nicknames and results. Rankings include a public ID. Never use a real name, school or contact details as a nickname.'],
['通信と外部サービス','Connections and service providers',
'オンライン通信は暗号化し、運営に利用するCloudflareが接続元IPアドレスなどの通信情報を処理します。近くの友達との対戦では同じネットワーク上の端末を検出し、対戦データを端末間で交換します。アプリ内広告はなく、利用者情報を販売しません。',
'Online connections are encrypted. Cloudflare provides the online service and processes connection information such as IP addresses. Nearby play discovers devices on the local network and exchanges game data between them. The app has no ads. We do not sell player information.'],
['保存期間と削除','Retention and deletion',
'サーバーの月間ID、認証キー、登録名、月間戦績は毎月4日午前0時（日本時間）を区切りとし、区切り後の最初の月間データ処理時に削除します。利用停止だけでは即時削除されません。端末の保存データはアプリのデータ削除で消去できます。早期削除や情報の取扱いのご相談は公式Xへお寄せください。認証キーや生年月日を送らないでください。',
'The server deletes monthly IDs, authentication keys, nicknames and monthly results on the first monthly data operation after midnight on the fourth of each month (Japan time). Disabling access does not immediately delete records. Clearing app data removes local saves. Contact us on X for earlier deletion or privacy questions. Do not send authentication keys or birth dates.']]
export default function Privacy({en=false}){
 return <main><nav><a href="./">{en?'MaronTea home':'公式サイトへ'}</a><a href={en?'../privacy.html':'en/privacy.html'}>{en?'日本語':'English'}</a></nav>
 <h1>{en?'Privacy Policy':'プライバシーポリシー'}</h1>
 <p>{en?'Kohei Elimi Lab operates MaronTea for players aged 13 and older.':'Kohei Elimi Lab は「シンソウ学園 放課後マロンティー」を13歳以上の方に提供しています。'}</p>
 {sections.map(row=><section key={row[1]}><h2>{row[en?1:0]}</h2><p>{row[en?3:2]}</p></section>)}
 <h2>{en?'Contact':'お問い合わせ'}</h2><a href="https://x.com/sio_sio_bull">Kohei Elimi Lab · X (@sio_sio_bull)</a>
 <p>{en?'Effective December 31, 2026':'2026年12月31日 制定'}</p></main>
}

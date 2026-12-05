# 聖書図鑑 引き継ぎメモ（2026-11-29 時点）

次のチャットでは、このファイルと `docs/early_church_list.md`（第一候補）、`docs/christian_figures_list.md` を最初に読んでください。

## 基本ルール
- 回答は**必ず日本語**で。
- 変更したら **GitHub と アーティファクトの両方** を更新する。
- 聖書の引用は **口語訳（JA1955）を一字一句そのまま**。出典は bible.com `/ja/bible/1820/{BOOK}.{章}.JA1955`。確認できない箇所は引用せず、要約＋章節表記にする。
- 画像は **ChatGPT で作成**。ユーザーがスマホから ChatGPT に頼み、チャットに貼ってくれる流れが今の基本。Claude はプロンプトを出し、届いた画像を切り抜き・webp 化して組み込む。
  - AI 画像の文字（地名など）は必ずチェックしてから使う。
- 人物キャラの大きさは、実際の身長に対して全員同じ倍率（サイト全体のリアリティ）。
- スマホ表示（360〜390px）とPC表示の両方を Playwright でスクショ確認してから公開する。

## 公開先
| | 旧約 Vol.1 | 新約 Vol.2 |
|---|---|---|
| GitHub Pages | https://galyea2.github.io/bible-zukan/ | https://galyea2.github.io/bible-zukan/nt/ |
| リポジトリ内 | ルート直下 | `nt/` |
| アーティファクト | `aa79e9c9-8893-4d70-9807-20d7ff2f5ab9`（公開・public） | `04695894-cae5-4221-b39a-245d9ffdac63`（非公開） |

- 初代教会 Vol.3：GitHub Pages https://galyea2.github.io/bible-zukan/ec/ （リポジトリ `ec/`）、アーティファクト `4c86e505-5a3e-4680-92ea-cab74a20cdd3`（非公開）。publish_files で ec 内のファイルを送る（as は ec からの相対パス）。

- リポジトリ: `galyea2/bible-zukan`（main）。push は `git -c push.negotiate=true push -q origin main`。
- 旧約アーティファクトの再公開は `shared_live:"public"`, `artifact_title:"聖書図鑑 Vol.1 旧約聖書"` を付ける。変更したファイルだけを publish_files で送る（patch）。

## 旧約サイト（ルート）の構成
- `index.html`：本体（CSS・JS 一体）。
- `data.js`：人物データ。
- `audio.js`：音声。
- `links.js`：人物どうしの関係文。
- `tour.js`：音声ツアー。
- まんが（Pick UP 形式）：`noah.js` / `abraham.js` / `isaac.js`。描画は `noahStory()`、画像は `img/noah` などに置いている。
- `ezekiel.js`：**エゼキエル特集（文章版）**。データ `window.EZF`、描画 `window.ezFeature({esc,byId,picS})`。
  - 構成：生涯8項目、年表、同時代の人、ChatGPT製の絵地図 `img/ezekiel/x-map.webp`、バビロンの都 `x-babylon.webp`、捕囚の暮らし、まめ知識。
  - 捕囚の列の絵は `x-march.webp`。
- トップ（表紙）
  - 4つのボタンは看板画像 `img/w/btn_{era,map,audio,note}.webp` を2列×2段（`.ibtns`）。
  - その下に「今週のPICK UP」サムネイル（`.wkpick`）。キャラ `img/w/c_ezekiel.webp` を枠からはみ出す形で重ねている。
  - 開いたときのポップアップは削除済み。
- フォント
  - 見出し用の **Tomoshibi（`fonts/tomoshibi.woff2`）はサブセット**で、無い字がある（例：「特」「涯」）。見出しに使う字は fontTools で収録を確認すること。
  - それ以外の見出しは Mochiy Pop One、本文は Noto Sans JP。
- 横はみ出し対策として `html{overflow-x:hidden}` を入れている。

## 新約サイト（nt/）の構成
- 人物56人：`data.js`（NT_PEOPLE ほか）と `detail.js` / `detail2.js`（NT_DETAIL）。
- 音声：Style-Bert-VITS2（声「千曲川さかき」、itoolsjp/Style-Bert-VITS2-Voice-Assets）。ファイルは `media/v_{id}.mp3` と `.json`（7区切りの開始秒）。2026-12-04 に jvnv-M1 → 上田菅平 → 月見山須磨 → 千曲川さかき（明るい女性・アナウンス風）→ 同じ声の「図書館の案内人」設定に差しかえ。
- KV：5人（ヨハネ・ペテロ・イエス・ステパノ・パウロ）。鳩のアニメーションと五旬節の風・金色のオーラ付き。

## 初代教会サイト（ec/・Vol.3）※2026-11-29 骨組みを作成
- 公開先：https://galyea2.github.io/bible-zukan/ec/ ／ アーティファクト `4c86e505-5a3e-4680-92ea-cab74a20cdd3`（非公開）。
- 旧約・新約サイトから Vol.3 へリンク済み（2026-11-30）。ec 側からは Vol.1・Vol.2 へリンク済み。
- 色：カタコンベのランプの灯をイメージした、テラコッタ・こげ茶・金。構成：KV／Story（漫画6話・24コマ）／6章の人物／テーマ特集／迫害した皇帝たち／About。
- `ec/data.js`：EC_ERAS（6章）、EC_PEOPLE（32項目。st:1＝★基本セット、trad:1＝伝承が多い、link＝新約へ飛ぶ、doc:1＝資料コラム）、EC_EMPERORS、EC_TIMELINE、EC_SIZE、EC_WORD、EC_ASSETS／EC_HASIMG（画像が届いたら名前を足す）。
- `ec/detail.js`：31項目のくわしい紹介（主の兄弟ヤコブは新約へリンク）（生没年・場所・ことば〔意訳〕・どんな人・あゆみ・つながり・まめ知識・クイズ）。生没年と事績は Web で裏取り済み。
  - 「ことば」は本人の文書などの**意訳**で、聖書の引用はしていない（聖書は章節表記のみ）。
  - つながりの `'nt:peter'` などは新約サイトの人物へリンク。
- 人物画像はまだ無く、仮のシルエット（`img/ph_m.svg` / `ph_f.svg` / `ph_doc.svg`）を背の高さだけ反映して表示。KV背景も仮（`img/ph_kv.svg`）。
- 画像プロンプト：`docs/ec_image_prompts.md`（人物21・KV・章背景6・帯）。画像は `img/c_{id}.webp`（モーダル用）と `img/c_{id}_s.webp`（一覧用）。
- フォント：Shippori Mincho B1 のサブセット（`ec/fonts/smb1-500/700.woff2`）。**文章を足したら再サブセットが必要**（元のTTFは google/fonts の raw.githubusercontent から取得、pyftsubset で ec の全テキストから作る）。

### Vol.3 の次の作業
1. 全32項目の画像と紹介文は 2026-11-29 にそろった（ChatGPTの会話「ポリュカルポス画像作成」で同じ画風。主の兄弟ヤコブは新約の画像をコピー）。★のしるしは表示から外した。
   - 切り抜きは rembg（isnet-general-use）で背景を消し、足もとにうすい楕円の影を足して `c_{id}.webp`（高さ1000）と `c_{id}_s.webp`（高さ340）を作る。`EC_HASIMG` に id を足す。
   - 内蔵ブラウザで chatgpt.com を開いて生成し、ページ内の blob をダウンロード → ダウンロードフォルダから取り込む方法も使える（保存ダイアログで止まっても .tmp を直接取り込める）。
3. テーマ特集5本（地図・カタコンベと信仰のしるし・礼拝と暮らし・新約聖書ができるまで・ニカイア信条）は 2026-11-30 に作成済み。`ec/features.js`（`EC_FEAT`）、絵は `img/f_{map,signs,life,canon,creed}.webp`、`#f/{id}` で開く。
4. 旧約・新約サイトから Vol.3 へのリンクは追加済み。
5. 漫画「国の宗教へ」（2026-11-30）：表紙のすぐ下の #story に、6話の白黒漫画（旧 Story 文と年表は外した。EC_TIMELINE は data.js に残っている）。
   - 2026-11-30 にコマ割りを作り直し（ユーザーの好きなカグラバチ・HUNTER×HUNTERの研究をふまえた）。方針：見せ場のコマには言葉を入れない／迫害は闇を使う。話ごとの型：1=タチキリ＋差しこみ、2=寄っていく3連＋黒ゴマ、3=均等な横長4段、4=黒いページで斜めゴマの連打→余白に灯、5=小ゴマの「ため」→1ページ1コマ、6=はみ出し→黒ゴマ→1ページ1コマ。
   - データ：`ec/manga.js`（`EC_MANGA`）。各コマ＝q（紙の横幅=100の座標で多角形。0/100まで出すとタチキリ）、k（txt=黒いコマに言葉／cap=枠なし文字／free=枠なし絵）、ins（直前のコマへ差しこみ）、grp（スマホでも横並び）、fig（枠からはみ出す切り抜き人物）、nar/np、say（[口語訳そのまま, 出典, 位置]）、new、mar（スマホの縦横比）、pos。
   - **ふきだしの聖書の言葉は口語訳（1820）を bible.com で確認済み**。一部だけ引く場合も文字は変えない。詩篇の半角スペース（行分け）は表示で改行にしている。
   - 絵：ChatGPTの会話「白黒漫画描写」で生成（文字・吹き出しなしの白黒）。`img/m/{id}.webp`（長辺1200、グレースケール）。はみ出し用の人物（e6h1）は白背景で描かせて rembg で切り抜き、左右反転。プロンプトの共通部分は `docs/ec_image_prompts.md` の末尾。
   - 表示：PC（幅1280px以上）は q の形で clip-path を使ってページに配置し、初登場の人物カードはページの左右に（重ならないよう自動でずらす）。1280px未満は1列表示（ナレーションはコマの上に横書き、カードはコマの下）。
   - 初登場の人物はスクロールでカラーの絵が飛び出し、`#p/{id}` で紹介がひらく。
   - 内蔵ブラウザのダウンロードは .tmp で届く（ファイル名はランダム）。サイズで照合して取り込む。ChatGPTの会話は古いメッセージが画面から消える（仮想化）ので、生成画像を探す前に会話を一番下までスクロールする。1枚5〜10分かかることがある。

### 2026-11-30 デザインを作り直し（年表サイト）
- ユーザーの指示で、参考サイト（さくらプロダクション「ももこの話」https://sakuraproduction.jp/history）の構成をまねて `ec/index.html` を作り直した。ロゴや絵・文章はまねていない（構成と雰囲気だけ）。
- 構成：ヘッダー（白・固定）→ ヒーロー（手書き風の大見出し「初代教会のはなし」＋水彩の絵 `img/h_hero.webp`）→ ティールの帯「初代教会ってなに？」（波形の飾りはCSS）→ スクロールで止まる「HISTORY」帯（左右に `img/o_tile.svg` のタイル、ピンクのしま）→ 年表 → 人物図鑑 → テーマ特集 → 漫画へのリンク → フッター。
- 年表データ：`ec/history.js`（`EC_HISTORY`）。y=年、g=「ごろ」など、c=章（EC_ERAS の番号）、t=できごと、img（s=場面の絵 `img/s_*.webp`、p=人物の切り抜き）、ppl=紹介へのチップ、key=大事な年。章が変わるところに章の見出しが自動で入る。年と事績は detail.js とそろえた。
- 場面の絵（ChatGPT「ポリュカルポス画像作成」の会話で生成、水彩）：s30 五旬節／s64 ローマ大火／s70 神殿の崩壊／s313 ミラノ勅令。
- フォント：見出し＝Yusei Magic（`fonts/ym.woff2`）、本文＝Zen Kaku Gothic New（`fonts/zkg-500/700.woff2`）、英数字＝Quicksand 500（`fonts/qs.woff2`）。どれも google/fonts の raw から取り、文章を変えたら再サブセット（ym は見出しの文字だけ）。
- 旧デザインのページ（漫画つき）は `ec/manga.html` に移した。新トップの「漫画」から `manga.html#story` へ飛ぶ。
- 人物・特集の紹介モーダル（#p/id, #f/id）は旧ページと同じJSを使い、見た目だけ明るく変えた。
- 飾りの絵（ChatGPT）：HISTORY帯の左右の鳩のモザイクタイル `img/o_dove.webp`、紹介の帯のランプとパンの静物 `img/o_lamp.webp`（rembgで切り抜き）、380年の場面 `img/s380.webp`（バシリカ）。2026-12-01 に差し替え済み。

### 2026-12-01 表紙を集合写真に／年表を鉛筆で描かれる演出に
- 表紙 #kv：旧約・新約と同じ題字の組み方（The Illustrated Bible／聖書図鑑／Vol.3 初代教会）。31人を `EC_SIZE` の同じ縮尺で3段（後ろ＝皇帝・監督、前＝子ども・女性・ポリュカルポス）に並べた集合写真。背景 `img/kv_bg.webp`（ChatGPT：朝日のバシリカと石段、人物なし）。並び順は index.html の `ROWS`、大きさは `RK`。
- 年表の絵：`drawArt()` が SVG を作る。鉛筆の下がき `img/k/*.webp`（/home/claude/sketch.py で元の絵から自動生成）をジグザグのマスクで描き、スクロールに合わせて色（元の絵）を重ねる。鉛筆は `img/t_pencil.webp`。人物の縦横比は `dims.js`（EC_AR）。年表に絵を足したら sketch.py と dims.js を作り直す。
- 年表の飾り（ChatGPT）：紙 `t_paper`、章バッジの月桂冠 `t_wreath`（左半分を反転してつないだ）、年の点のオリーブ `t_sprig`、章見出しの羊皮紙 `t_banner`。
- 年号は「30年ごろ」「150年代」「326〜328年」の形で表示（history.js の g から組み立て）。

### 2026-12-04 音声ガイド
- 表紙の「音声ガイドで聞く（約9分）」か右下の「音声ガイド」で開始。ナレーションに合わせて、ページを上から下へ自動でスクロールし、いま話している年表の行を光らせる。下に字幕・前へ／次へ・速さ（1.0／1.25／0.85）・閉じる。
- 台本：`ec/guide.js`（EC_GUIDE。to=表示する場所、t=字幕＝読み上げ文。数字は漢数字で書く）。
- 音声：`ec/audio/g00〜g43.mp3`。`tools/guide_tts.py` で作る。声は Kokoro-82M（Apache-2.0、無料・オフラインで動く音声合成、huggingface の onnx-community/Kokoro-82M-v1.0-ONNX、声 jf_alpha、速さ0.95）＋読み方変換 misaki[ja]。読み間違いは guide_tts.py の YOMI で直す。台本を変えたら再生成。
- 確認：faster-whisper で書き起こして読みを点検した（五旬節・主の兄弟・女奴隷などは YOMI で修正済み）。
- 他の候補：Edge の音声（ネットワークで使えない）、VOICEVOX（キャラクターごとに利用規約があり宗教的な内容の扱いが不明なため見送り）、Style-Bert-VITS2（この環境でビルドできず）。

## 次にやること
- 第一候補だった「初代教会図鑑」は ec/ に骨組みができた（上記）。人物はすべて古代の人なので、肖像権の心配がほぼない。候補は `docs/early_church_list.md`。
- その先の候補として「クリスチャンの偉人図鑑」（全時代）。候補は `docs/christian_figures_list.md`。20世紀の人物は肖像・パブリシティ権に注意（キング牧師の遺族管理、マザー・テレサのサリー商標など）。写真は参考にしない。
- 旧約・新約と同じ世界観（水彩・羊皮紙・木の看板・オリーブ）で作り、Vol.3 として両サイトからつなぐ想定。
- 偉人は聖書の人物と違って歴史上の事実（年・できごと）が多いので、生没年や事績は Web で裏取りしてから書く。

## 音声の声（2026-12-04 作り直し）
- 旧約（`media/voice_*.mp3/json`・ツアー含む）も新約（`nt/media/v_*`）も「千曲川さかき」（明るく若い女性）。ユーザーの希望の変遷：落ち着いた温かい女性（月見山須磨）→もっと明るく元気に（合唱コンクールのアナウンス）→もう少し落ち着いた「図書館の案内人の女性」。現行＝`gen.py lib`：length 1.08・聖句 1.12・sdp 0.35・intonation 0.92・pitch 0.9、図書館の案内の文を assist_text（重み0.7）。出力先は環境変数 OUT。アナウンス版は `gen.py sakaki`。前の案（月見山須磨＝落ち着いた女性 `gen.py suma`）も残してある。男性版（東部湯の丸・上田菅平）も gen.py に残してある。どちらも Style-Bert-VITS2 2.7 JP-Extra、HuggingFace `itoolsjp/Style-Bert-VITS2-Voice-Assets`（実在の人の声を使わない合成音声。個人・商用可、激しい政治・宗教の宣伝は禁止）。
- 作り方：`tools/voice/`。`node export.js` で台本を jobs.json に → `python3 gen.py tobu` / `gen.py ueda`（出力 out/）。読み方の直しは audio.js の YOMI ＋ `extra.json`（先に適用）。BERT は ku-nlp/deberta-v2-large-japanese-char-wwm（`.float()` が必要）。インストールは `CMAKE_POLICY_VERSION_MINIMUM=3.5 pip install style-bert-vits2`。
- 速さ：旧約 length 1.05・聖句 1.12、新約 1.0・聖句 1.06。読み方は pyopenjtalk の読みを一覧にして確認、whisper で抜き取り確認。
- 聞きくらべページ（アーティファクト 91feb6f0-d2f4-4604-b843-2c4dabc2002d）に候補8種の見本あり。
- キャッシュ対策で旧約は `?v=5`、新約は `?v=6` を付けた。声を作り直したら数字を上げる。

### 2026-12-05 Irodori-TTS へ切りかえ（現行）
- ユーザーの希望：「もっと落ち着いた聴き心地の良い声」。無料の音声を調べ直し、日本語専用で最新の Irodori-TTS v4.1-Small-MF（Aratako、MIT、4ステップの速い版）を採用。
- 声は言葉で注文して作った：「優しく包み込むような声の女性ナレーター。子どもにお話を読み聞かせるように、明るさを少し含んだ落ち着いた声で語っている。」この声の見本4本（`tools/voice/irodori/ref/`）を手本にして全部を同じ声で読ませる。
- 作り方：`tools/voice/irodori/gen_iro2.py`（`irs.py` で読みこみ）。環境は /home/claude/iro/venv（dacvae・silentcipher・peft、audioop-lts、setuptools<81）。SilentCipher の透かし入り。
- 短い見出し（「あゆみ。」など）は単独だと余計な音がまざるので、次の文とつなげて読ませる。15字以下の文と速さが不自然な文は whisper で文字起こしして照合し、ずれていれば最大4回作り直す（記録は qa.log）。
- CPU 2コアで全63本に約7時間。1文ずつ cache/ に保存するので、読み方を直したときは該当する文だけ作り直しになる。
- キャッシュ対策：旧約 `?v=6`、新約 `?v=7`。

### 2026-12-06 旧約の全65人に音声
- 残り59人の台本は `tools/voice/ot_auto.js` が data.js（one・q/qr・life・fam・tri・quiz）から作り、`audio2.js` に書き出す（SCRIPTS に追加＋VOICE_FILES に追加＋AU_LEN＝「約1分半」などの表示）。data.js の文を変えたら ot_auto.js → vg/export.js → gen_iro2.py の順で作り直す（変わった文だけが作り直しになる）。
- 読み方の直しを追加（extra.json）：互に・都に・石投げ・額に・列王紀上/下・記下・過越の祭・高ぶり・養父・銀の杯。

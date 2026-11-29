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
- 音声：Style-Bert-VITS2（jvnv-M1-jp、CC BY-SA 4.0）。ファイルは `media/v_{id}.mp3` と `.json`。
- KV：5人（ヨハネ・ペテロ・イエス・ステパノ・パウロ）。鳩のアニメーションと五旬節の風・金色のオーラ付き。

## 次にやること
- 第一候補は「初代教会図鑑（キリスト教の始まり〜国教化）」。人物はすべて古代の人なので、肖像権の心配がほぼない。候補は `docs/early_church_list.md`。
- その先の候補として「クリスチャンの偉人図鑑」（全時代）。候補は `docs/christian_figures_list.md`。20世紀の人物は肖像・パブリシティ権に注意（キング牧師の遺族管理、マザー・テレサのサリー商標など）。写真は参考にしない。
- 旧約・新約と同じ世界観（水彩・羊皮紙・木の看板・オリーブ）で作り、Vol.3 として両サイトからつなぐ想定。
- 偉人は聖書の人物と違って歴史上の事実（年・できごと）が多いので、生没年や事績は Web で裏取りしてから書く。

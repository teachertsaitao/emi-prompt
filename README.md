# EMI 課堂指令提示

手機上用的 EMI 課堂英語提詞 App（PWA）：依上課情境分類句子，點一下放大提詞、左右滑換句，可以聽發音、打星號置頂，也能自己新增或批次貼上句子。

「備忘區」用來暫存臨時請 AI 翻譯的句子：按「從剪貼簿貼上」或貼進輸入框，App 會從 AI 的回覆中挑出英文句子和中文意思（略過開場白、選項標題等），之後可以移到正式情境或刪掉。

## 檔案

- `index.html`：整個 App（介面、程式和預設句庫都在這一個檔案）
- `manifest.json`、`sw.js`、`icon-192.png`、`icon-512.png`：PWA 設定，加到主畫面後可離線使用
- `fonts/`：Carlito 字型（SIL Open Font License 1.1，授權見 `fonts/OFL.txt`）
- `vendor/sortable.min.js`：SortableJS 1.15.7（MIT 授權），用來拖曳排序
- `icon.svg`：圖示原始檔

## 資料存放

- 句子存在使用者手機的瀏覽器裡（localStorage），不會上傳到任何伺服器。
- 設定頁可以「匯出備份檔」和「匯入備份檔」，換手機或換瀏覽器時用來搬資料。

## 更新句庫

- 預設句庫寫在 `index.html` 的 `<script id="defaults">` 裡。
- 更新時把 `version` 調高；已經在用的人只會加入新的句子，不會覆蓋自己新增或修改過的內容。
- 每次更新都要重新產生 `sw.js`（新的時間戳），使用者打開 App 時會看到「有新版本可用」。

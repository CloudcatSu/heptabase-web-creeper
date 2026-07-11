# 介紹

Heptabase Web Creeper 是一個瀏覽器擴充功能,可以完整擷取網頁內容,直接存進 [Heptabase](https://heptabase.com) 成為一張筆記卡——放上你選的白板、加上你選的標籤,LaTeX 數學式也會保留成真正的數學區塊。

它 fork 自 [Obsidian Web Clipper](https://github.com/obsidianmd/obsidian-clipper)(MIT),把存檔對象從 Obsidian 改成 Heptabase 桌面版。上游的螢光筆功能被刻意移除,讓工具保持單純:按下去就是爬整頁。

這是一個設計師與 Claude Code 協作 Vibe-Coding 出來的工具,肯定還有許多不足,如有發現任何問題或者有任何建議,都還請不吝賜教。

Safari 版本開發進度等待中。

## 使用需求

Web Creeper 透過 **Heptabase 桌面版的本機 API** 溝通,所以需要 Heptabase 桌面版開著並啟用 CLI。目前是開發版,需自行從原始碼安裝。

### 安裝步驟

以下以 macOS + Chrome 為例:

1. **啟用 Heptabase 的本機 API**:打開 Heptabase 桌面版,在設定裡啟用 CLI / 本機 API 存取,並保持 App 開著。
2. **建置擴充功能**(需要 [Node.js](https://nodejs.org)):在專案資料夾執行
   ```
   npm install
   npm run build:chrome
   ```
   會產生一個 `dist/` 資料夾。
3. **安裝 native messaging host**(讓擴充功能自動連上 Heptabase):
   ```
   ./native-host/install-chrome-host.sh
   ```
   它會自動讀取本機伺服器的連接埠和通行證,所以你永遠不用手動輸入 token,Heptabase 重開後也會自動重新連上。
4. **把擴充功能載入 Chrome**:開 `chrome://extensions` → 打開右上角「開發人員模式」→ 點「載入未封裝項目」→ 選 `dist` 資料夾。
5. **完全關閉 Chrome 再重開**,讓它讀到剛註冊的 native messaging host。

如果 Heptabase 沒開,擴充功能仍會開啟,但會顯示提示,不會顯示白板和標籤選單。

## 功能

- **存進 Heptabase**——按一下就在卡片庫建立一張筆記卡。
- **白板**——把卡片放上一張或多張白板(也可以不放)。
- **標籤**——一次加多個標籤,也能即時建立新標籤。
- **數學式**——行內(`$...$`)和區塊(`$$...$$`)LaTeX 會變成 Heptabase 原生的數學區塊,連表格裡的也沒問題。
- **表格**——有合併儲存格的表格會攤平成正常的 markdown 表格,不會變成一堆原始 HTML。
- **純文字輸出**——一個可選的開關,把圖片轉成 `[Alt文字](網址)` 連結,輸出就是純文字。

## 怎麼用

- [擷取網頁](clipping.md)——彈出視窗、存檔動作、白板、標籤。
- [範本](templates.md)——針對不同網站設定預設的存檔動作、白板、標籤、卡片標題。
- [變數與過濾器](variables-filters.md)——在範本中帶入並轉換頁面資料。
- [解譯器](interpreter.md)——可選的自然語言擷取,使用你自己的 AI 供應商。
- [疑難排解](troubleshooting.md)——常見問題。

## 隱私

Web Creeper 把內容直接存到你本機的 Heptabase App,不會收集你的資料,也不做使用統計。程式碼[開源](https://github.com/CloudcatSu/heptabase-web-creeper)可稽核。本專案與 Obsidian、Heptabase 均無隸屬關係。

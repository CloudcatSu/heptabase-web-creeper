# 介紹

Heptabase Web Creeper 是一個瀏覽器擴充功能,可以完整擷取網頁內容,直接存進 [Heptabase](https://heptabase.com) 成為一張筆記卡——放上你選的白板、加上你選的標籤,LaTeX 數學式也會保留成真正的數學區塊。

它 fork 自 [Obsidian Web Clipper](https://github.com/obsidianmd/obsidian-clipper)(MIT),把存檔對象從 Obsidian 改成 Heptabase 桌面版。上游的螢光筆功能被刻意移除,讓工具保持單純:按下去就是爬整頁。

這是一個設計師與 Claude Code 協作 Vibe-Coding 出來的工具,肯定還有許多不足,如有發現任何問題或者有任何建議,都還請不吝賜教。

Safari 版本開發進度等待中。

## 安裝教學(給沒有程式背景的人)

Web Creeper 目前還沒上架 Chrome 線上商店,所以要**手動安裝一次**(裝好之後就不用再弄了)。整個過程就是「複製貼上幾行指令」,照著做即可,不需要懂程式。以下分 **Mac** 和 **Windows** 兩種。

需要用到 Chrome 瀏覽器。安裝好之後,每次使用時 **Heptabase 桌面版都要開著**。

### 第一步:三個共同的準備(Mac、Windows 都要做)

**A. 開啟 Heptabase 的本機連線**
打開 Heptabase 桌面版 →進到設定 →啟用「CLI / 本機 API」存取 →讓 Heptabase 保持開著。

**B. 安裝 Node.js(一個讓小工具能運作的免費軟體,裝一次就好)**
到 [nodejs.org](https://nodejs.org) →下載標示 **LTS** 的版本 →打開下載的安裝檔 →一路按「下一步 / Next」裝到底。

**C. 下載本專案的檔案**
到 [專案頁面](https://github.com/CloudcatSu/heptabase-web-creeper) →點綠色的 **Code** 按鈕 →選 **Download ZIP** →下載後**解壓縮**,把資料夾放到你找得到的地方(例如「桌面」)。

---

### Mac 安裝步驟

1. 打開「**終端機**」:按 `⌘ + 空白鍵`,輸入「終端機」,按 Enter 打開。
2. 在終端機輸入 `cd`,**再打一個空格**,然後把剛剛解壓縮的資料夾**直接拖進終端機視窗**,按 Enter。(這一步是切換到專案資料夾)
3. 複製下面這行貼上,按 Enter,等它跑完(可能要一兩分鐘):
   ```
   npm install
   ```
4. 再複製這行貼上,按 Enter,等它跑完:
   ```
   npm run build:chrome
   ```
5. 再複製這行貼上,按 Enter:
   ```
   ./native-host/install-chrome-host.sh
   ```
6. 打開 Chrome,在網址列輸入 `chrome://extensions` 按 Enter →打開右上角的「**開發人員模式**」→點「**載入未封裝項目**」→選專案資料夾裡的 **`dist`** 資料夾。
7. **完全關閉 Chrome 再重新打開**(整個 Chrome 都關掉,不是只關分頁)。

完成!之後點工具列上的圖示就能用了。

---

### Windows 安裝步驟

1. 打開剛剛解壓縮的專案資料夾,在資料夾內的**空白處**按住 `Shift` + 滑鼠右鍵 →選「**在終端機中開啟**」或「**在這裡開啟 PowerShell 視窗**」。
2. 複製下面這行貼上,按 Enter,等它跑完(可能要一兩分鐘):
   ```
   npm install
   ```
3. 再複製這行貼上,按 Enter,等它跑完:
   ```
   npm run build:chrome
   ```
4. 再複製這行貼上,按 Enter:
   ```
   powershell -ExecutionPolicy Bypass -File .\native-host\install-chrome-host.ps1
   ```
5. 打開 Chrome,在網址列輸入 `chrome://extensions` 按 Enter →打開右上角的「**開發人員模式**」→點「**載入未封裝項目**」→選專案資料夾裡的 **`dist`** 資料夾。
6. **完全關閉 Chrome 再重新打開**(整個 Chrome 都關掉,不是只關分頁)。

完成!之後點工具列上的圖示就能用了。

---

安裝時的那個小工具會自動讀取 Heptabase 本機伺服器的連接埠和通行證,所以你**永遠不用手動輸入任何 token**,Heptabase 重開後也會自動重新連上。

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

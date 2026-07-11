# Heptabase Web Creeper

[English](README.md)

Heptabase Web Creeper 是一個瀏覽器擴充功能，可以完整擷取網頁內容並直接存進 [Heptabase](https://heptabase.com)——存檔時就能指定要放上哪些白板、加哪些標籤，數學式也會保留成真正的數學區塊，而不是圖片。

> 本專案 fork 自 Obsidian 官方的 [Obsidian Web Clipper](https://github.com/obsidianmd/obsidian-clipper)（MIT 授權），將存檔對象從 Obsidian 改為 Heptabase 桌面版的本機 API。Obsidian 的商標、圖示與行銷素材不包含在本專案中。
>
> 🤖 這是一個與 [Claude Code](https://claude.com/claude-code) 協作完成的 **Vibe-Coding** 專案。

## 功能特色

- **存進 Heptabase**——按一下就在你的卡片庫建立一張筆記卡
- **白板選單**——可以一次選多張白板（也可以不放），會記住上次的選擇
- **標籤選單**——可以一次加多個標籤，直接輸入新名稱就能建立新標籤
- **數學式不陣亡**——LaTeX 數學式（`$...$` 和 `$$...$$`）會轉成 Heptabase 原生的數學區塊，包括維基百科的公式，連表格裡的也沒問題
- **複雜表格也能轉**——有合併儲存格（colspan/rowspan）的表格會自動攤平成一般的 markdown 表格，不會變成一堆原始 HTML 文字
- **純文字輸出**——儲存按鈕上方有一個滑動開關，開啟後圖片會轉成 `[Alt文字](圖片網址)` 的超連結形式，輸出就是純粹的文字
- **儲存成功提示**——卡片存好後會跳出一個小提示框告訴你已完成
- **只做完整擷取**——本 fork 刻意移除了上游的螢光筆（highlighter）功能，讓擴充功能保持單純：按下去就是爬整頁

## 運作原理

擴充功能透過 **Heptabase 桌面版的本機 HTTP 伺服器** 溝通（跟 Heptabase CLI 用的是同一個），這代表：

- 使用時 Heptabase 桌面版必須開著，並在設定中啟用 CLI 存取。
- 隨附一個小型的 native messaging host（原生訊息幫手程式），會自動從 `~/.heptabase/local-server-token` 讀取本機伺服器的連接埠和通行證——不需要手動設定 token，Heptabase 重開後也會自動重新連上。

## 安裝方式

目前還沒上架 Chrome 線上商店,需要手動安裝一次。文件裡有給**沒有程式背景的人**看的完整 **Mac 與 Windows** 圖文教學:**[安裝教學](docs/zh-TW/introduction.md#安裝教學給沒有程式背景的人)**（[English](docs/en/introduction.md#install-guide-no-coding-background-needed)）。

簡述:先裝 [Node.js](https://nodejs.org),接著 `npm install`、`npm run build:chrome`,再依系統跑 native-host 安裝腳本(macOS 用 `native-host/install-chrome-host.sh`、Windows 用 `native-host/install-chrome-host.ps1`),然後在 `chrome://extensions` 打開開發人員模式、載入 `dist` 資料夾,最後重開 Chrome。

Safari 版在規劃中，但目前尚未推出。

## 說明文件

完整說明(繁體中文與英文)在 [`docs/`](docs/README.md)——介紹、擷取網頁、範本、變數與過濾器、解譯器、疑難排解。

## 使用的第三方函式庫

- [webextension-polyfill](https://github.com/mozilla/webextension-polyfill)——瀏覽器相容層
- [defuddle](https://github.com/kepano/defuddle)——網頁內容抽取與 Markdown 轉換
- [dayjs](https://github.com/iamkun/dayjs)——日期解析與格式化
- [lz-string](https://github.com/pieroxy/lz-string)——壓縮模板以節省儲存空間
- [lucide](https://github.com/lucide-icons/lucide)——圖示
- [dompurify](https://github.com/cure53/DOMPurify)——HTML 消毒

## 致謝與授權

Heptabase Web Creeper 以 [MIT 授權](LICENSE) 開源。

本專案基於 [Obsidian Web Clipper](https://github.com/obsidianmd/obsidian-clipper)（Copyright (c) 2024 Obsidian，MIT 授權）。依上游專案的條款，Obsidian 的所有商標、圖示、行銷文案與其他行銷素材均不在 MIT 授權範圍內，本專案亦未使用。

由 [蘇聖峰 Cloud](https://sushengfeng.wixsite.com/cloud-su-portfolio) 與 Claude Code 以 Vibe-Coding 方式協作打造。

本專案與 Obsidian、Heptabase 均無隸屬或背書關係。

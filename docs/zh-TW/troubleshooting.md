# 疑難排解

## 白板和標籤選單沒出現,顯示 Heptabase 沒有執行

Web Creeper 透過 Heptabase 桌面版的本機 API 溝通。請確認:

1. Heptabase 桌面版**有開著**。
2. Heptabase 設定中**啟用了** CLI / 本機 API 存取。
3. 已安裝 native messaging host——執行 `./native-host/install-chrome-host.sh`(見 [README](../../README.zh-TW.md#安裝方式開發版))。
4. 安裝 host 後有重新啟動 Chrome。

擴充功能會自動更新本機伺服器的 token,所以出現 token 錯誤通常只代表 Heptabase 沒開,或 host 沒安裝。

## 儲存失敗

確認 Heptabase 桌面版正在執行,再試一次。如果一直失敗,打開擴充功能的 service worker 主控台(`chrome://extensions` → Web Creeper → **service worker**)查看錯誤。

## 頁面擷取成一堆原始 HTML 或看起來壞掉

Web Creeper 會擷取主要文章內容。如果某頁結構特殊:

- 選取你要的部分,擷取選取範圍(`Ctrl/Cmd+A` 可全選)。
- 為該網站建立一個用選擇器變數的[範本](templates.md)。

有合併儲存格的表格和維基百科式的數學式會自動處理;如果你發現還是會壞的頁面,值得回報。

## 數學式變成純文字或圖片

Web Creeper 會把 LaTeX(`$...$`、`$$...$$`)轉成 Heptabase 原生數學區塊。如果數學式仍不正確,檢查 **純文字輸出** 是否關閉(它會刻意把所有東西變成純文字)。

## 回報問題

到 [GitHub](https://github.com/CloudcatSu/heptabase-web-creeper/issues) 開 issue,附上頁面網址和你預期的結果。

# 疑難排解

## 白板和標籤選單沒出現,顯示 Heptabase 沒有執行

Web Creeper 透過 Heptabase 桌面版的本機 API 溝通。請確認:

1. Heptabase 桌面版**有開著**。
2. Heptabase 設定中**啟用了** CLI / 本機 API 存取。
3. 已安裝 native messaging host——完整安裝步驟見[介紹頁的安裝教學](introduction.md#安裝教學給沒有程式背景的人)。
4. 安裝 host 後有重新啟動 Chrome。

擴充功能會自動更新本機伺服器的 token,所以出現 token 錯誤通常只代表 Heptabase 沒開,或 host 沒安裝。

## 儲存失敗

確認 Heptabase 桌面版正在執行,再試一次。如果一直失敗,打開擴充功能的 service worker 主控台(`chrome://extensions` → Web Creeper → **service worker**)查看錯誤。

## 某頁擷取起來怪怪的、缺內容或格式跑掉

Web Creeper 會自動抓取頁面的主要內容。有合併儲存格的表格和維基百科式的數學式都會自動處理,大多數頁面沒問題。

如果某個頁面結構特殊、擷取結果不理想,通常是內容抽取的問題——歡迎[回報](https://github.com/CloudcatSu/heptabase-web-creeper/issues)並附上該頁網址,我再看怎麼處理。

## 數學式變成純文字或圖片

Web Creeper 會把 LaTeX(`$...$`、`$$...$$`)轉成 Heptabase 原生數學區塊。如果數學式仍不正確,檢查 **純文字輸出** 是否關閉(它會刻意把所有東西變成純文字)。

## 回報問題

到 [GitHub](https://github.com/CloudcatSu/heptabase-web-creeper/issues) 開 issue,附上頁面網址和你預期的結果。

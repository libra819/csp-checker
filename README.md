[English](README.en.md)

# CSP 檢測器

檢查目前網頁的 Content Security Policy，規則與 [CSP Evaluator](https://csp-evaluator.withgoogle.com/) 相同，使用 Google 開源的 [`csp_evaluator`](https://github.com/google/csp-evaluator)（Apache 2.0）。此套件並非 Google 官方產品。

## 安裝（Chrome / Edge 123 以上）

1. 開啟 `chrome://extensions`（Edge 為 `edge://extensions`）
2. 開啟「開發人員模式」
3. 按「載入未封裝項目」，選擇本專案的 `extension` 資料夾

安裝前已開啟的分頁需重新載入一次。

## 圖示徽章

| 徽章 | 意義 |
| --- | --- |
| 紅色數字 | 高風險項目數（多條政策時，取高風險最少的一條） |
| 綠色 ✓ | 沒有高風險項目 |
| RO | 只有 Report-Only 政策 |
| 無（英文介面為 –） | 沒有 CSP |

## 語言

支援中文與英文。預設跟隨瀏覽器介面語言（通常就是系統語言），中文以外的語言顯示英文；也可在視窗右上角手動切換。擴充功能管理頁上的名稱一律跟隨瀏覽器語言。

## 權限與隱私

需要讀取所有網站的權限，才能取得主頁面的回應標頭與 `<meta>` CSP。分析在本機進行，結果只存在記憶體中，關閉瀏覽器即清除；只有語言設定會保存在本機。只有在輸入網址並按「檢查 CSP」時才會主動連線到該網址，且不帶 Cookie。

## 開發

```
npm install
npm test
npm run build
```

原始碼在 `src/`，建置結果在 `extension/`。

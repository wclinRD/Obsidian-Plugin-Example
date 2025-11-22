# Obsidian 的 Hello World 外掛

這是一個為 Obsidian 製作的簡單「Hello World」範例外掛，展示了基本的外掛結構、設定、自訂視圖以及與工具檔案的整合。

## 功能特色

-   **功能區圖標 (Ribbon Icon)**：在 Obsidian 的功能區側邊欄中添加一個自訂圖標，可快速開啟外掛的視圖。
-   **自訂視圖 (Custom View)**：一個簡單的視圖，顯示「Hello World」訊息及其設定值。
-   **設定分頁 (Settings Tab)**：包含一個基本設定分頁，您可以在其中設定自訂訊息。
-   **工具整合 (Utility Integration)**：示範如何使用來自獨立 `utils.js` 檔案中的函數。

## 安裝

### 從 GitHub 安裝

1.  將此儲存庫複製到您的 Obsidian 外掛資料夾（例如：`.obsidian/plugins/`）。
    ```bash
    git clone <此儲存庫網址> .obsidian/plugins/hello-world-plugin
    ```
2.  導航到外掛目錄：
    ```bash
    cd .obsidian/plugins/hello-world-plugin
    ```
3.  安裝依賴項：
    ```bash
    npm install
    ```
4.  建置外掛：
    ```bash
    npm run build
    ```
5.  在 Obsidian 中，前往 `設定` -> `社群外掛`。
6.  如果「限制模式」已開啟，請將其關閉。
7.  啟用「Hello World 外掛」。

## 使用方式

1.  **開啟視圖**：點擊左側功能區側邊欄中的「骰子」圖標。一個新的面板將會開啟，顯示「Hello World」訊息和您的自訂設定。
2.  **設定選項**：前往 `設定` -> `Hello World 外掛`。您可以在此處更改「我的自訂設定」，重新開啟或刷新視圖後，更改將會反映在外掛的視圖中。

## 開發

本專案是一個標準的 Node.js 專案。

1.  **複製儲存庫**：
    ```bash
    git clone <此儲存庫網址>
    cd hello-world-plugin
    ```
2.  **安裝依賴項**：
    ```bash
    npm install
    ```
3.  **建置外掛**：
    ```bash
    npm run build
    ```
    這會將 `src/main.js` 編譯到根目錄的 `main.js` 中。
4.  **監聽更改 (開發模式)**：
    ```bash
    npm run dev
    ```
    當您更改 `src` 檔案時，這將自動重新編譯外掛。

## 專案結構

```
.
├───.obsidian/plugins/ai-talk/ (或您的外掛資料夾名稱)
│   ├───data.json (外掛資料)
│   ├───main.js (編譯後的外掛入口)
│   ├───manifest.json (外掛元數據)
│   ├───package-lock.json
│   ├───package.json
│   └───src/
│       ├───main.js (主要外掛邏輯 - JavaScript)
│       └───utils.js (工具函數 - JavaScript)
├───README.md (此檔案)
```
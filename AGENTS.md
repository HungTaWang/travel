# Travel Atlas（旅圖集）Workspace 指南

> 繼承根目錄 `../AGENTS.md` 與 `../.agents/rules/` 的共用規範；本檔案補充「旅圖集 Travel Atlas」特有的結構、驗證指令與限制。

本專案為純靜態 HTML/CSS/JS 旅行規劃網站，**不需建置步驟**（維持 IIFE 與 `window.TravelAtlas` 全域註冊機制，請勿改寫為需要打包器才能執行的架構）。

## 1. 專案結構與職責

- `index.html`：頁面外殼（導覽列、頁尾、AI 對話框）。
- `assets/js/catalog.js`：全站目錄設定（`regions` 地區清單與 `tripFiles` 行程清單）。
- `trips/_template.js`：標準行程範本。
- `trips/<region>/<trip-id>.js`：各旅程資料檔，透過 `TravelAtlas.registerTrip({...})` 註冊。
- `assets/js/app.js`：路由與頁面渲染邏輯（除非調整 UI 版面或互動邏輯，否則不輕易改動）。
- `assets/js/chat.js`：AI 旅遊顧問介面邏輯（維持無寫死 API key 的安全規範）。

## 2. 自動化與驗證規範

1. **完成的定義（`npm run check`）**：
   修改任何檔案後，必須通過統一檢查：
   ```powershell
   npm run check
   ```
   依序包含 `format:check`（Prettier）、`lint`（ESLint 零警告）與 `test`（`validate-trips.js`）。
2. **新增或修改行程後必跑驗證**：
   每次新增、修改 `trips/**/*.js` 或 `assets/js/catalog.js` 後，執行：
   ```powershell
   node .agents/skills/trip-workflow/scripts/validate-trips.js
   ```
3. **即時狀態報告**：
   本工作區於 `.agents/hooks.json` 設定了 `PostToolUse` 自動驗證鉤子；每當編輯行程或目錄檔時，會自動更新 `.agents/validation-report.md`（已忽略不進版控）以便隨時檢視全站健康度。
4. **保護範本與既有註解**：
   - 請勿刪除 `trips/_template.js` 或修改其範本結構，除非同步更新專案文件。
   - 保留檔案中既有的說明註解與 HTML 格式片段。

## 3. 易檢視性（Observability）與回報標準

- **多步驟任務**：超過 3 個步驟的工作（例如規劃全新多日行程、批次重構），應拆解並維護清楚的步驟清單。
- **大型規劃或審查**：撰寫複雜行程草案或系統盤點時，優先整理為結構化 Markdown 報告或 Artifact，並善用表格與 Mermaid 圖表呈現移動軌跡與結構關聯。
- **完成回報**：修改檔案後，簡明列出變更檔案路徑、`npm run check` 與驗證腳本執行結果（通過／警告／錯誤數），以及如何在本機檢視頁面（例如 `index.html#/trip/<id>`）。

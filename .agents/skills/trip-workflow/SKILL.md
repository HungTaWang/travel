---
name: trip-workflow
description: >-
  Use this skill when adding, updating, auditing, or validating travel itineraries
  and regions in the Travel Atlas (旅圖集) workspace.
---

# Travel Atlas 行程管理與驗證工作流

本 Skill 用於標準化「旅圖集 Travel Atlas」的行程新增、修改與自動檢查流程。

## 步驟

1. **檢查現有目錄設定**：
   - 讀取 [catalog.js](../../../assets/js/catalog.js) 確認目標地區 `regions[].id` 與現有 `tripFiles`。
   - 若要新增旅程，先參考範本 [\_template.js](../../../trips/_template.js)。
2. **建立或編輯行程檔**：
   - 檔名路徑為 `trips/<region>/<trip-id>.js`。
   - 確保 `TravelAtlas.registerTrip({ ... })` 內的 `id` 與檔名一致、全站唯一，且 `region`、`status`、`days` 等欄位符合規範。
   - 若為新行程，務必將檔案路徑加入 `assets/js/catalog.js` 的 `tripFiles` 陣列中（若為新地區，亦須加入 `regions`）。
3. **執行自動化驗證腳本**：
   執行 [validate-trips.js](./scripts/validate-trips.js) 檢查所有行程、目錄註冊與本地封面圖片：
   ```powershell
   node .agents/skills/trip-workflow/scripts/validate-trips.js
   ```
   （若需輸出 Markdown 報告，可加上 `--markdown` 參數。）
4. **確認驗證結果與可檢視產出**：
   - 確認驗證腳本回傳退出碼 `0` 且無任何 Error。
   - 若有未註冊的孤兒行程檔或缺失圖片（Warning），一併向使用者回報。
   - 回報完成的頁面路徑格式：`index.html#/trip/<id>`。

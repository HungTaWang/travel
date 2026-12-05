---
description: Travel Atlas 行程資料格式與欄位規範（編輯 trips/ 或 catalog.js 時適用）
---

# 行程資料格式規範 (`trips/**/*.js`)

1. **註冊方式與命名**：
   - 檔案路徑格式為 `trips/<region>/<trip-id>.js`，並需加入 `assets/js/catalog.js` 的 `tripFiles` 陣列中。
   - 必須呼叫 `TravelAtlas.registerTrip({ ... })`。
   - `id` 需全站唯一，採小寫英數字與連字號（例如 `kyoto-autumn-5d`）。
2. **必要欄位**：
   - `id`、`region`（必須對應 `catalog.js` 的 `regions[].id`）、`status`（`'published'` 或 `'planning'`）。
   - `title`、`duration`、`summary`、`days`（非空陣列）。
   - `days` 內每個物件需具備 `id`、`tab`、`title`、`items`（陣列，每項至少包含 `title` 與 `desc`）。
3. **視覺與地圖設定**：
   - `color` 建議使用既定色票識別：`accent1`、`accent2`、`accent3`、`accent4`。
   - `icon` 使用 Font Awesome 6 免費圖示名稱（例如 `'fa-train'`、`'-utensils'` 前綴為 `fa-`）。
   - `mapMode`：可依地區需求使用 `'interactive'`（搭配 `mapProvider: 'naver'`）或 `'google-embed'`。
   - `cover` 若為本機相對路徑（非 `http://` 或 `https://`），該圖片檔案必須實際存在於專案內。
4. **一目瞭然強化欄位（選填，強烈建議提供）**：
   - `snapshot`：陣列，最多 4 張 Hero 下方速查卡 `{ icon, label, value, note, color }`。
   - `days[].overview`：`{ slots: ['早', '午', '晚'], transport, pace, alert }`，用於渲染「全程行程總覽表」與每日摘要條。
   - `days[].items[]`：可補充 `category`（`'景點'|'美食'|'交通'|'購物'|'體驗'|'咖啡'`）、`transport`、`booking` 與 `mapUrl`。
   - **規劃原則**：全站已移除「嚴選清單」(`curated`) 區塊，行程規劃亦無須考慮住宿飯店選擇、入住退房與位置安排（不使用 `stay` 欄位）。

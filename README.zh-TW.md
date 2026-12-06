<div align="center">
  <h1>旅圖集 Travel Atlas</h1>
  <p>純靜態個人旅行規劃網站，依地區彙整旅程總覽、每日行程、互動地圖與自動化結構驗證。</p>

  <p>
    <a href="https://github.com/HungTaWang/travel/actions/workflows/ci.yml">
      <img src="https://github.com/HungTaWang/travel/actions/workflows/ci.yml/badge.svg" alt="CI" />
    </a>
    <a href="LICENSE">
      <img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="License: MIT" />
    </a>
    <a href="https://hungtawang.github.io/travel/">
      <img src="https://img.shields.io/badge/demo-live-brightgreen.svg" alt="線上 Demo" />
    </a>
  </p>

  <p>
    <a href="https://hungtawang.github.io/travel/">線上 Demo</a>
    &middot;
    <a href="#快速開始">快速開始</a>
    &middot;
    <a href="README.md">English</a>
  </p>
</div>

## 功能特色

- **依地區分類目錄** — 將台灣、日本、韓國行程依地區分組呈現，支援 Hash 路由（`#/` 與 `#/region/<id>`）。
- **行程速覽與每日明細** — 提供旅程重點速查卡、全程行程總表與每日活動、交通和預約資訊。
- **互動地圖整合** — 支援 Leaflet 路線地圖與內嵌 Google Maps 導航。
- **自動化行程驗證** — 透過驗證腳本檢查行程 `id` 唯一性、地區對應、必要欄位、孤兒檔案與本地封面圖路徑。
- **零建置靜態部署** — 直接以原生 HTML、CSS、JavaScript 運作，不需打包工具即可開啟或部署。

## 快速開始

### 環境需求

- 任一現代瀏覽器（檢視頁面）
- Node.js 22+（見 `.nvmrc`，僅執行格式檢查、Lint 與行程驗證時需要）

### 本機執行

```bash
git clone https://github.com/HungTaWang/travel.git
cd travel

# 啟動本機靜態伺服器
npx --yes serve .
```

或直接在瀏覽器開啟 `index.html`。

執行格式檢查、靜態檢查與行程驗證：

```bash
npm ci
npm run check
```

## 使用方式

### 新增一段旅程

1. 複製 `trips/_template.js` 到 `trips/<地區>/<行程代號>.js`（例如 `trips/japan/kyoto-autumn-5d.js`）。
2. 填入行程內容（`id` 需全站唯一、`region` 需對應 `assets/js/catalog.js` 的地區 id）；尚未完成的行程可設 `status: 'planning'`。
3. 在 `assets/js/catalog.js` 的 `tripFiles` 加入該檔案路徑。
4. 執行 `npm test` 確認欄位結構與本地圖片路徑皆通過驗證。

### 新增國家／地區

在 `assets/js/catalog.js` 的 `regions` 新增一筆資料：

```js
{
  id: 'thailand',
  name: '泰國',
  en: 'Thailand',
  icon: 'fa-umbrella-beach',
  blurb: '熱帶海島與夜市',
  cover: 'assets/images/region-thailand.jpg',
}
```

沒有行程的地區會自動顯示「規劃中」預留區塊。

### 網址對照

| 網址                                  | 頁面                     |
| ------------------------------------- | ------------------------ |
| `index.html#/`                        | 首頁（全部地區）         |
| `index.html#/region/korea`            | 首頁，只看韓國           |
| `index.html#/trip/busan-family-5d4n`  | 釜山六天五夜經典海港漫旅 |
| `index.html#/trip/yilan-hualien-3d2n` | 宜花三天兩夜鐵道漫遊     |

## 系統架構

```mermaid
flowchart LR
    Index["index.html"] --> Catalog["assets/js/catalog.js（地區與行程目錄）"]
    Catalog --> Trips["trips/<region>/<id>.js（TravelAtlas.registerTrip）"]
    Index --> App["assets/js/app.js（Hash 路由與頁面渲染）"]
    Index --> Chat["assets/js/chat.js（AI 顧問介面）"]
    Trips --> App
```

```text
travel/
├── index.html                                  頁面外殼（導覽列、頁尾、AI 對話框）
├── assets/
│   ├── css/style.css                           共用樣式
│   ├── js/catalog.js                           地區清單與行程檔案目錄
│   ├── js/app.js                               Hash 路由與頁面渲染邏輯
│   ├── js/chat.js                              AI 旅遊顧問介面
│   └── images/                                 本地封面圖片
├── trips/
│   ├── _template.js                            行程範本
│   ├── japan/                                  日本行程
│   ├── korea/                                  韓國行程
│   └── taiwan/                                 台灣行程
├── .agents/
│   ├── hooks.json                              PostToolUse 自動驗證鉤子
│   ├── rules/trip-schema.md                    行程資料格式規範
│   └── skills/trip-workflow/                   行程工作流與 validate-trips.js
└── .github/workflows/ci.yml                    執行 npm run check 的 CI 工作流程
```

## 技術棧

| 層級       | 技術                                          |
| ---------- | --------------------------------------------- |
| 介面樣式   | HTML5、Tailwind CSS (CDN)、Font Awesome 6.4.0 |
| 地圖       | Leaflet 1.9.4、Google Maps Embed              |
| 應用邏輯   | Vanilla JavaScript（IIFE / 全域註冊機制）     |
| 品質與驗證 | ESLint 9、Prettier 3、Node 行程結構驗證腳本   |
| CI         | GitHub Actions                                |

## 開發指令

所有檢查統一於 `npm run check`：

| 指令                   | 說明                                                   |
| ---------------------- | ------------------------------------------------------ |
| `npm run format`       | 使用 Prettier 自動格式化 JS、CSS、HTML、JSON、Markdown |
| `npm run format:check` | 檢查格式是否符合規範（不修改檔案）                     |
| `npm run lint`         | 執行 ESLint 靜態檢查（零警告）                         |
| `npm test`             | 驗證所有已註冊行程、孤兒檔案與本地封面圖               |
| `npm run check`        | 依序執行 `format:check`、`lint`、`test`                |

## 部署

GitHub Pages 直接從 `main` 分支根目錄提供靜態檔案服務。每次 push 或 PR 到 `main` 時，`.github/workflows/ci.yml` 會自動執行 `npm run check`。

## 授權

採用 [MIT License](LICENSE) 授權。

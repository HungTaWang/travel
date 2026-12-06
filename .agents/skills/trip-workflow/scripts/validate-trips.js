#!/usr/bin/env node
/**
 * Travel Atlas（旅圖集）自動化行程驗證腳本
 * 檢查項目：
 *   1. assets/js/catalog.js 是否可正確載入並定義 regions / tripFiles
 *   2. tripFiles 內每個行程檔是否存在、語法正確且成功呼叫 registerTrip()
 *   3. 檢查 trips/ 目錄下是否有未註冊於 catalog.js 的孤兒行程檔
 *   4. 檢查每個行程的必填欄位、唯一 id、有效 region、status、days 結構與本地 cover 圖片
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const args = process.argv.slice(2);
const outputJson = args.includes('--json');
const outputMarkdown = args.includes('--markdown');
const rootArgIdx = args.indexOf('--root');
const rootDir =
  rootArgIdx !== -1 && args[rootArgIdx + 1]
    ? path.resolve(args[rootArgIdx + 1])
    : path.resolve(__dirname, '..', '..', '..', '..');

const errors = [];
const warnings = [];
const tripResults = [];

function relPath(absPath) {
  return path.relative(rootDir, absPath).replace(/\\/g, '/');
}

function collectJsFiles(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectJsFiles(full));
    } else if (entry.isFile() && entry.name.endsWith('.js')) {
      results.push(full);
    }
  }
  return results;
}

function runValidation() {
  const catalogPath = path.join(rootDir, 'assets', 'js', 'catalog.js');
  if (!fs.existsSync(catalogPath)) {
    errors.push(`找不到目錄檔案：${relPath(catalogPath)}`);
    return;
  }

  const sandbox = {
    window: {},
    console: {
      log: () => {},
      warn: (msg, ...rest) => warnings.push(`[console.warn] ${msg} ${rest.join(' ')}`.trim()),
      error: (msg, ...rest) => errors.push(`[console.error] ${msg} ${rest.join(' ')}`.trim()),
    },
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  const context = vm.createContext(sandbox);

  try {
    const catalogCode = fs.readFileSync(catalogPath, 'utf8');
    vm.runInContext(catalogCode, context, { filename: catalogPath });
  } catch (err) {
    errors.push(`載入 ${relPath(catalogPath)} 失敗：${err.message}`);
    return;
  }

  const atlas = context.TravelAtlas;
  if (!atlas || !Array.isArray(atlas.regions) || !Array.isArray(atlas.tripFiles)) {
    errors.push(`${relPath(catalogPath)} 缺少有效的 TravelAtlas.regions 或 TravelAtlas.tripFiles`);
    return;
  }

  const validRegions = new Set(atlas.regions.map((r) => r && r.id).filter(Boolean));
  const registeredByFile = new Map();
  const seenIds = new Set();

  // 包裝 registerTrip 以精確追蹤每個檔案註冊的行程
  const originalRegister = atlas.registerTrip.bind(atlas);
  let currentFile = null;
  atlas.registerTrip = function (trip) {
    originalRegister(trip);
    if (currentFile) {
      if (!registeredByFile.has(currentFile)) registeredByFile.set(currentFile, []);
      registeredByFile.get(currentFile).push(trip);
    }
  };

  for (const tripRel of atlas.tripFiles) {
    const normalizedRel = tripRel.replace(/\\/g, '/');
    const tripAbs = path.join(rootDir, normalizedRel);

    if (!fs.existsSync(tripAbs)) {
      errors.push(`catalog.js 列出的行程檔不存在：${normalizedRel}`);
      continue;
    }

    currentFile = normalizedRel;
    try {
      const code = fs.readFileSync(tripAbs, 'utf8');
      vm.runInContext(code, context, { filename: tripAbs });
    } catch (err) {
      errors.push(`執行行程檔 ${normalizedRel} 時發生語法或執行期錯誤：${err.message}`);
      currentFile = null;
      continue;
    }
    currentFile = null;

    const tripsInFile = registeredByFile.get(normalizedRel) || [];
    if (tripsInFile.length === 0) {
      errors.push(`行程檔 ${normalizedRel} 未呼叫 TravelAtlas.registerTrip(...)`);
      continue;
    }

    for (const trip of tripsInFile) {
      const fileErrors = [];
      const fileWarnings = [];

      if (!trip || typeof trip !== 'object') {
        fileErrors.push('註冊內容不是有效的物件');
      } else {
        if (!trip.id || typeof trip.id !== 'string') {
          fileErrors.push('缺少必填字串欄位 id');
        } else {
          if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(trip.id)) {
            fileWarnings.push(`id "${trip.id}" 建議使用小寫英數字與連字號（例如 kyoto-autumn-5d）`);
          }
          if (seenIds.has(trip.id)) {
            fileErrors.push(`行程 id 重複："${trip.id}"`);
          }
          seenIds.add(trip.id);
        }

        if (!trip.region || !validRegions.has(trip.region)) {
          fileErrors.push(`region "${trip.region}" 不存在於 catalog.js 的 regions 清單中`);
        }

        if (!['published', 'planning'].includes(trip.status)) {
          fileErrors.push(`status "${trip.status}" 無效，必須為 'published' 或 'planning'`);
        }

        for (const reqField of ['title', 'duration', 'summary']) {
          if (!trip[reqField] || typeof trip[reqField] !== 'string') {
            fileErrors.push(`缺少必填字串欄位 ${reqField}`);
          }
        }

        if (trip.cover && typeof trip.cover === 'string') {
          const isRemote = /^https?:\/\//i.test(trip.cover);
          if (!isRemote) {
            const coverAbs = path.join(rootDir, trip.cover);
            if (!fs.existsSync(coverAbs)) {
              fileWarnings.push(`本地封面圖片不存在：${trip.cover}`);
            }
          }
        } else {
          fileWarnings.push('建議提供 cover 封面圖片路徑');
        }

        if (!Array.isArray(trip.days) || trip.days.length === 0) {
          fileErrors.push('days 必須為非空陣列');
        } else {
          trip.days.forEach((day, idx) => {
            const dayLabel = `days[${idx}]`;
            if (!day || typeof day !== 'object') {
              fileErrors.push(`${dayLabel} 不是有效物件`);
              return;
            }
            for (const f of ['id', 'tab', 'title']) {
              if (!day[f]) fileErrors.push(`${dayLabel} 缺少 ${f}`);
            }
            if (!Array.isArray(day.items) || day.items.length === 0) {
              fileErrors.push(`${dayLabel}.items 必須為非空陣列`);
            } else {
              day.items.forEach((item, itemIdx) => {
                if (!item || !item.title || !item.desc) {
                  fileErrors.push(`${dayLabel}.items[${itemIdx}] 缺少 title 或 desc`);
                }
              });
            }
          });
        }
      }

      fileErrors.forEach((e) => errors.push(`[${normalizedRel}] ${e}`));
      fileWarnings.forEach((w) => warnings.push(`[${normalizedRel}] ${w}`));

      tripResults.push({
        file: normalizedRel,
        id: trip?.id || '(unknown)',
        region: trip?.region || '(unknown)',
        status: trip?.status || '(unknown)',
        title: trip?.title || '(untitled)',
        daysCount: Array.isArray(trip?.days) ? trip.days.length : 0,
        ok: fileErrors.length === 0,
      });
    }
  }

  // 檢查未註冊於 catalog.js 的孤兒行程檔
  const registeredSet = new Set(atlas.tripFiles.map((f) => f.replace(/\\/g, '/')));
  const tripsDir = path.join(rootDir, 'trips');
  for (const abs of collectJsFiles(tripsDir)) {
    const rel = relPath(abs);
    if (path.basename(abs) === '_template.js') continue;
    if (!registeredSet.has(rel)) {
      warnings.push(`偵測到未註冊於 catalog.js 的行程檔：${rel}`);
    }
  }
}

runValidation();

if (outputJson) {
  console.log(
    JSON.stringify(
      {
        ok: errors.length === 0,
        trips: tripResults,
        errors,
        warnings,
      },
      null,
      2,
    ),
  );
} else if (outputMarkdown) {
  const now = new Date().toISOString();
  const statusBadge = errors.length === 0 ? '✅ PASS' : '❌ FAIL';
  const lines = [
    `# Travel Atlas Workspace 驗證報告`,
    ``,
    `- **狀態**：${statusBadge}`,
    `- **檢查時間**：\`${now}\``,
    `- **已註冊行程數**：${tripResults.length}`,
    `- **錯誤數**：${errors.length} ｜ **警告數**：${warnings.length}`,
    ``,
    `## 行程總覽`,
    ``,
    `| 行程 ID | 標題 | 地區 | 狀態 | 天數 | 檔案路徑 | 驗證 |`,
    `| :--- | :--- | :--- | :--- | :---: | :--- | :---: |`,
    ...tripResults.map(
      (t) =>
        `| \`${t.id}\` | ${t.title} | \`${t.region}\` | \`${t.status}\` | ${t.daysCount} | \`${t.file}\` | ${
          t.ok ? '✅' : '❌'
        } |`,
    ),
  ];

  if (errors.length > 0) {
    lines.push('', '## ❌ 錯誤清單', '', ...errors.map((e) => `- ${e}`));
  }
  if (warnings.length > 0) {
    lines.push('', '## ⚠️ 警告清單', '', ...warnings.map((w) => `- ${w}`));
  }

  console.log(lines.join('\n'));
} else {
  console.log(`=== Travel Atlas 行程驗證結果 ===`);
  console.log(`已檢查行程數：${tripResults.length}`);
  for (const t of tripResults) {
    console.log(
      `  ${t.ok ? '[PASS]' : '[FAIL]'} ${t.id} (${t.region}, ${t.status}, ${t.daysCount}天) <- ${t.file}`,
    );
  }
  if (warnings.length > 0) {
    console.log(`\n警告 (${warnings.length})：`);
    warnings.forEach((w) => console.log(`  - ${w}`));
  }
  if (errors.length > 0) {
    console.log(`\n錯誤 (${errors.length})：`);
    errors.forEach((e) => console.log(`  - ${e}`));
  } else {
    console.log(`\n所有檢查通過！`);
  }
}

process.exit(errors.length === 0 ? 0 : 1);

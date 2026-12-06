/**
 * Antigravity PostToolUse Hook
 * 當編輯 trips/ 下的檔案或 assets/js/catalog.js 時，自動執行驗證並更新 .agents/validation-report.md
 * 嚴格遵守 PostToolUse 合約：永遠輸出合法 JSON (`{}`) 到 stdout，不中斷工具流程。
 */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

function finish() {
  process.stdout.write('{}');
  process.exit(0);
}

try {
  const rawInput = fs.readFileSync(0, 'utf8');
  if (!rawInput.trim()) finish();

  const payload = JSON.parse(rawInput);
  const args = payload?.toolCall?.args || {};
  const targetPath = String(args.Path || args.TargetFile || '').replace(/\\/g, '/');

  const isTripOrCatalog =
    /(?:^|\/)trips\/.+\.js$/i.test(targetPath) ||
    /(?:^|\/)assets\/js\/catalog\.js$/i.test(targetPath);

  if (!isTripOrCatalog) {
    finish();
  }

  const agentsDir = path.resolve(__dirname, '..');
  const rootDir = path.resolve(agentsDir, '..');
  const validatorPath = path.join(
    agentsDir,
    'skills',
    'trip-workflow',
    'scripts',
    'validate-trips.js',
  );
  const reportPath = path.join(agentsDir, 'validation-report.md');

  let reportContent = '';
  try {
    reportContent = execFileSync(
      process.execPath,
      [validatorPath, '--root', rootDir, '--markdown'],
      {
        encoding: 'utf8',
      },
    );
  } catch (execErr) {
    // 驗證腳本偵測到錯誤時會以 exit code 1 結束，但 stdout 仍包含完整 Markdown 報告
    reportContent = execErr.stdout
      ? String(execErr.stdout)
      : `# Travel Atlas 驗證失敗\n\n\`\`\`\n${execErr.message}\n\`\`\`\n`;
  }

  if (reportContent) {
    fs.writeFileSync(reportPath, reportContent.trimEnd() + '\n', 'utf8');
  }
} catch {
  // 靜默容錯，避免鉤子影響正常檔案操作
}

finish();

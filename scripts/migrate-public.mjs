#!/usr/bin/env node
/**
 * public/ 定点移植（小寻宝 SeekPal 版）：复制 prototypes/v0.2 → 定点替换，不手抄。
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const SRC = join(ROOT, 'prototypes/v0.2');
const OUT = join(ROOT, 'public');
const CHECK = process.argv.includes('--check');
const FILES = [
  'index.html',
  'app.js',
  'style.css',
  'demo-data.js',
  'trial-match.js',
  'primer-data.js',
  'primer.js',
  'primer.css',
  'page-view.js',
  'page-view.css',
  'buttons-pill-system.css'
];

function sub(src, oldStr, newStr, label) {
  if (!src.includes(oldStr)) throw new Error(`migrate-public 替换未命中：${label}`);
  return src.replace(oldStr, () => newStr);
}

const BOOT_BLOCK = `
/* ── 开发版数据源（scripts/migrate-public.mjs 注入点；原型无此块）── */
;(function () {
  var apiBase = "__API_BASE__";
  if (location.protocol === 'file:') return;
  var resolvedBase = (apiBase && apiBase !== "__" + "API_BASE__") ? apiBase : (location.pathname.indexOf('/occult-primary') === 0 ? '/api/occult-primary' : '');
  window.__OCCULT_PRIMARY_API_BASE__ = resolvedBase;
  fetch(resolvedBase + '/bootstrap').then(function (r) {
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return r.json();
  }).then(function (b) {
    if (!b || !b.profiles) return;
    var app = window.__OCCULT_PRIMARY_APP__;
    if (b.snapshotMeta) window.DEMO_DATA.SNAPSHOT_META = b.snapshotMeta;
    if (Array.isArray(b.realSample)) window.DEMO_DATA.REAL_SAMPLE_TRIALS = b.realSample;
    if (app && app.state) {
      app.state.profiles = b.profiles;
      if (b.dataDir) {
        app.state.dataDir = b.dataDir;
        app.state.dataDirSource = b.dataDirPersisted ? 'sqlite' : 'host';
      }
      if (!app.state.profiles[app.state.activeProfileKey]) {
        var keys = Object.keys(app.state.profiles);
        if (keys.length) app.state.activeProfileKey = keys[0];
      }
      app.render();
    }
  }).catch(function (e) {
    console.warn('[occult-primary] bootstrap 不可用，继续使用演示数据：', String((e && e.message) || e));
  });
})();`;

function transformHtml(html) {
  let out = sub(html, '<title>小寻宝（SeekPal）· 原发不明肿瘤患者工作台</title>', '<title>小寻宝（SeekPal）· 原发不明肿瘤患者工作台</title>\n  <meta name="robots" content="noindex,nofollow">', 'noindex');
  out = sub(out, '<script>window.SHOW_STYLE_PICKER = true;</script>', '<script>window.SHOW_STYLE_PICKER = false;</script>', 'SHOW_STYLE_PICKER');
  out = sub(out, '  <script src="style-picker.js"></script>\n', '', 'remove style-picker.js');
  if (out.includes('style-picker.js') || out.includes('SHOW_STYLE_PICKER = true')) {
    throw new Error('migrate-public 断言失败：public/index.html 仍含风格选择器');
  }
  return out;
}

function transformApp(js) {
  let out = js + BOOT_BLOCK;
  return out;
}

function main() {
  mkdirSync(OUT, { recursive: true });
  for (const f of FILES) {
    const raw = readFileSync(join(SRC, f), 'utf8');
    let out = raw;
    if (f === 'index.html') out = transformHtml(raw);
    else if (f === 'app.js') out = transformApp(raw);
    const dest = join(OUT, f);
    if (CHECK) {
      const cur = readFileSync(dest, 'utf8');
      if (cur !== out) throw new Error(`public/${f} 与原型派生产物不一致，请运行 npm run build`);
    } else {
      writeFileSync(dest, out, 'utf8');
    }
  }
  console.log(CHECK ? 'PASS migrate-public --check' : `BUILT public/ (${FILES.length} files, SHOW_STYLE_PICKER=false)`);
}

main();

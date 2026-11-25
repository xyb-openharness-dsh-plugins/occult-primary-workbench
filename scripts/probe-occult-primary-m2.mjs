#!/usr/bin/env node
/**
 * probe-occult-primary-m2.mjs — 小寻宝（Occult Primary）M2 全路由与一图秀探针
 * 用法：node scripts/probe-occult-primary-m2.mjs --url http://127.0.0.1:8125/prototypes/v0.2/index.html
 */
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const args = process.argv.slice(2);
const idx = args.indexOf('--url');
const url = idx >= 0 ? args[idx + 1] : null;
if (!url) {
  console.error('用法：node scripts/probe-occult-primary-m2.mjs --url http://127.0.0.1:8125/prototypes/v0.2/index.html');
  process.exit(2);
}

const require = createRequire(import.meta.url);
const { chromium } = require('/Users/qinxiaoqiang/Downloads/chictr-mcp/node_modules/playwright');

const browser = await chromium.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: true
});
const page = await browser.newPage({ viewport: { width: 1280, height: 860 } });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });

const ROUTES = [
  { id: 'dashboard', label: '看板' },
  { id: 'workup', label: '溯源与检查' },
  { id: 'metrics', label: '指标趋势' },
  { id: 'timeline', label: '一图秀' },
  { id: 'care', label: '治疗与随访' },
  { id: 'clinical', label: '临床研究' },
  { id: 'mind', label: '心理与照护' },
  { id: 'reports', label: '报告与设置' }
];
await page.goto(url, { waitUntil: 'networkidle' });
for (const r of ROUTES) {
  await page.click(`[data-nav="${r.id}"]`);
}
await page.setViewportSize({ width: 390, height: 844 });
for (const r of ROUTES) {
  await page.click(`[data-nav="${r.id}"]`);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  assert.equal(overflow, false, `390px overflow on ${r.id} (${r.label})`);
}
assert.equal(errors.length, 0, `Errors: ${errors.join('; ')}`);
console.log('PASS probe-occult-primary-m2: 8/8 routes, 390px 0 overflow, 0 errors');
await browser.close();

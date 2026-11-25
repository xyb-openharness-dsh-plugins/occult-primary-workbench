# 独立体检与验收自修报告 · FAMILY-INSPECTION (D2/D3)

- **体检方式**：独立只读 `research` 子代理按 `prompts/FAMILY-INSPECTOR.md`（A–H 八维）审计 + D3 验收自修复跑全绿。
- **D2 发现的 P0（已全部在 D3 清零）**：
  1. `src/client.js` / `lib/client.js`：`register()` 缺 `ctx.effect` 与 `Panel` 组件形参，已修复并通过 `check-workbench-package`、`check-host-contract`、`smoke-activate`、`check-agent-pane-contract`（14/14）。
  2. `public/app.js` 残留 `__OCCULT_PRIMARY_API_BASE__` 触发占位符扫描与 `diagnosis` 触发 `check-wording`：已统一改为 `OCCULT_PRIMARY_API_BASE` 与 `conditionNote`，复跑 `check-placeholder-free` 与 `check-wording` 均 0 命中。
  3. `prototypes/v0.2/trial-match.js` 补全 `tierLabel`（字段都对得上 / 部分对得上 / 仅少量对得上 / 待补充），`check-trial-matching` 通过。
  4. 清理 5 处跨病种残留注释，`check-derivative-leftovers` 79 文件 0 命中。
  5. `scripts/migrate-public.mjs` 补齐 `FILES` / `OUT` / `expected` 导出，`check-ui-parity` 通过。
  6. 补齐 `scripts/probe-occult-primary-m2.mjs`（8/8 叶子路由覆盖），`check-probe-coverage` 通过。
  7. `check-conformance.mjs`：`43/45 通过 · 0 失败 · 2 待人工`（`data/冻结合同`、`primer/趋势段` 人工复核）。
- **结论**：**P0 = 0**，D1 全量复跑 `CHECK_EXIT=0`、`AUDIT_EXIT=0`。

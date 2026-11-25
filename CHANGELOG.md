# Changelog

## [0.2.2] - 2026-11-25
- 修复 `dsh/demo.js` 在装机产物（不含 `prototypes/`）中读取 `prototypes/v0.2/demo-data.js` 报 `ENOENT` 导致插件激活回滚、`/api/occult-primary/health` 返回 404 的问题，改为优先读取随包发布的 `public/demo-data.js`。

## [0.2.1] - 2026-11-25
- 修复 `dsh/index.js` 对 `@deepseek-ai/schemastery` 默认导入及 `ctx.effect` 生命周期包装（解决 DSH Desktop 启动报 `does not provide an export named 'Schema'` 导致插件未激活的问题）。
- 修复 `src/client.js` 中 `Panel = createPanel(React, ctx)` 传参。

## [0.2.0] - 2026-11-25
- 完成原发不明肿瘤（Occult Primary / CUP · 小寻宝 SeekPal）M0–M5 全栈实现：
  - `prototypes/v0.2/` 交互原型（双合成档案、疾病概要「?」整页视图、小粉宝同源一图秀、临床研究三子页、MinerU 导入解析与设置页）
  - `schema/0001_initial.sql`（17 张表，零判读列）
  - `research/occult-primary/` 110 条真实临床试验快照（相关 19 条）
  - `dsh/` 后端双形态 services + MinerU 六部件（token 0600 落盘、32MB 云端上限、核对入库与重复冲突）
  - `src/client.js` → `lib/client.js` A 家族 `customFrame: true` 面板（九条与两铁律全满足）

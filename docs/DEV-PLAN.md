# 开发计划 · DEV-PLAN

## 一、选型理由（BACKLOG 自动领取）
- 选中 NCCN #52 **原发不明肿瘤（Occult Primary / CUP）**：
  1. 仓库与认领 Issue 均为 0，无碰撞；
  2. 临床路径天然高度结构化（活检→IHC 阶梯→90 基因/NGS→有利/不利亚型→治疗与多指标随访），患者信息差极高；
  3. 与现有单瘤种工作台（乳腺、宫颈、肺等）有明显差异化，核心痛点在于“诊断溯源期信息碎片整理”与“跨瘤种靶点/CUP 临床试验线索匹配”。

## 二、里程碑计划（M0–M9）
- **M0**：认领 Issue #123、私有仓、`init.mjs` 净起盘、M0 九件文档与基线 `npm run check`
- **M1**：10 主题医学约束调研、家族结构对比（小粉宝/小橙宝）、DIFF-MATRIX、HVT-REVIEW、G1 自动签认
- **M2**：`prototypes/v0.2` 四件套 + 双合成档案 + 疾病概要「?」+ 一图秀（对标小粉宝）+ 临床三子页 + MinerU UI + G2 自动签认
- **M3**：`schema/0001_initial.sql` + 内存建库 + 判读列零命中断言 + G3 自动签认
- **M4**：`fetch-occult-primary-trials-2026.mjs` 四通道实跑 + `research/occult-primary/` 四件套 + 快照强门禁
- **M5**：`dsh/` 后端双形态 services + MinerU 六部件 + `src/client.js` 九条两铁律面板 + 5 套单测 + V1 校验
- **M6 & D1–D4**：七件门禁 + `--self-test` + 三套探针 + 独立只读体检 + 验收自修 + 本机 DSH Desktop profile 装机核验
- **M7–M9**：冻结发布/回填草稿至 `docs/release-draft/` + 经验回流至 starter `LESSONS.md` / `CHANGELOG.md` + 八段交付报告

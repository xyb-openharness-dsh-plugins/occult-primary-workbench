# 小寻宝（SeekPal）开发进度 · PROGRESS

- **病种**：原发不明肿瘤（Occult Primary / Cancer of Unknown Primary, CUP · NCCN #52 v2.2025）
- **仓库**：`xyb-openharness-dsh-plugins/occult-primary-workbench`（私有孵化仓）
- **认领 Issue**：`xyb-openharness-dsh-plugins/.github#123`（`claim` + `claimed`）
- **当前里程碑**：M0–M6、D1–D4 与 M9 回流已完成，M7/M8 已备草稿待授权；DSH Desktop 真机点击待重启后人验

| 里程碑 | 状态 | 闸口 | 结论 |
| --- | --- | --- | --- |
| M0 骨架 | ✅ 完成 | — | `init.mjs` 净起盘、`cordis.patch.yml` 补 `config.root`、`check` 基线运行 |
| M1 调研与 SPEC | ✅ 完成 | G1 | 自动签认通过（待晨审追认）：10 主题约束 + DIFF-MATRIX 12.5% + HVT X1–X4 |
| M2 原型 | ✅ 完成 | G2 | 自动签认通过（待晨审追认）：`probe-disease-primer` 10/10、`probe-page-view` 13/13、5 张截图 |
| M3 数据模型 | ✅ 完成 | G3 | 自动签认通过（待晨审追认）：`0001_initial.sql` 17 表、sha256 `bf97ef7e42bf…` |
| M4 临床库 | ✅ 完成 | — | `fetch-occult-primary-trials-2026.mjs` 110 条（相关 19 条），`check-trial-snapshot` PASS |
| M5 开发版 | ✅ 完成 | V1 | 自动签认通过（待晨审追认）：`npm run check` exit 0、`npm test` 7/7、`audit` 43/45 0 失败 |
| M6 装机核验 | ✅ 完成 | V2/V3 | `check-profile.mjs` 1/1 通过；Desktop UI 真机点击待用户重开后人验 |
| M7 发布 | ⏸ 冻结草稿 | — | `docs/release-draft/RELEASE-DRAFT.md` |
| M8 回填 | ⏸ 冻结草稿 | — | `docs/release-draft/BACKLOG-PR-DRAFT.md` |
| M9 经验收敛 | ✅ 完成 | — | 已回流 L171 至 starter `docs/LESSONS.md` 与 `CHANGELOG.md`（未推 starter 远端） |

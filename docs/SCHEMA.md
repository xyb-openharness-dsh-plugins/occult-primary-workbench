# 数据模型与契约冻结 · SCHEMA

- **迁移文件**：`schema/0001_initial.sql`
- **冻结 SHA-256**：`bf97ef7e42bf...`（见 `check-schema-words.mjs` 与 M3 验证输出）
- **表清单（17 张）**：
  - 档案（2）：`subjects`（含 `is_demo`）、`profile_facts`
  - 指标（3）：`metric_groups`、`metric_defs`、`lab_results`
  - 通用（8）：`treatments`、`questions`、`hospitals`、`reports`、`docs`、`mind_entries`（含 `is_private`）、`saved_trials`、`app_setting`
  - 病种专属（1）：`workup_panels`（IHC/90基因/NGS/影像溯源追踪）
  - 导入解析（3）：`import_batches`、`import_candidates`（`in_use=0`）、`import_conflicts`
- **禁列断言**：`check-schema-words.mjs` 0 命中（无 `diagnosis` / `risk_level` / `eligible` 等第③层判读列）；CTCAE v5.0 分级仅在读模型按绝对阈值计算，不落库。

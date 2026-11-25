# 临床数据与采集口径 · CLINICAL-DATA

## 一、临床试验采集口径（M4 执行）
- **唯一入口**：`unified-trial-mcp`（MCP stdio，`scripts/fetch-occult-primary-trials-2026.mjs`）
- **四在线通道**：`chinadrugtrials`、`ctv`（ClinicalTrials.gov）、`ictrp`、`chictr_online`
- **检索关键词**：
  1. `原发不明肿瘤`
  2. `原发不明癌`
  3. `Cancer of Unknown Primary`
  4. `Occult Primary`
  5. `Carcinoma of Unknown Primary`
- **相关性判定**：标题或适应症字段命中 `CUP|unknown primary|occult primary|原发不明` 计入 `relevant`；若某通道 `FAILED`/`TIMEOUT`，严禁计入“已查过”。

## 二、指标与参考口径（CTCAE v5.0 绝对阈值）
- **肿瘤标志物组**：CEA（ng/mL）、CA19-9（U/mL）、CA125（U/mL）、LDH（U/L）
- **血常规组（含 CTCAE v5.0 绝对界限）**：白细胞 WBC（10^9/L）、中性粒细胞 ANC（10^9/L，CTCAE 绝对阈值：<1.5 / <1.0 / <0.5）、血小板 PLT（10^9/L，CTCAE 绝对阈值：<75 / <50 / <25）、血红蛋白 Hb（g/L，CTCAE 绝对阈值：<100 / <80）
- **肝肾功能组**：白蛋白 Alb（g/L）、谷丙转氨酶 ALT（U/L）、肌酐 Cr（μmol/L）
- **生活影响/症状自评组（仅离散节点，不连线）**：乏力/疼痛评分（0–10）、心理负担等级
- **原则**：凡涉及 `×ULN` 的项目在未取得结构化机构参考上限前不近似套用；CTCAE v5.0 仅在读时对照，不写入数据库。

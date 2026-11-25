# 里程碑证据台账 · MILESTONE-EVIDENCE

> 原则：没有证据不算完成。每项结论必须回指到具体文件、提交号、命令输出或探针结果。

## M0 骨架
- **交付物**：
  - 认领 Issue：`xyb-openharness-dsh-plugins/.github#123`（含 `claim` 与 `claimed` 标签）
  - 私有孵化仓：`xyb-openharness-dsh-plugins/occult-primary-workbench`
  - `init.mjs` 净起盘生成 285 文件；`cordis.patch.yml` 补全 `config.root: !!js dshHomePath('occult-primary')`
  - `scripts/check-derivative-leftovers.mjs` 词表已扩展覆盖最近前序与并列病种
  - M0 原创文档套件：`docs/DEV-REQUIREMENTS.md`、`docs/SPEC.md`、`docs/DIFF-MATRIX.md`、`docs/PATIENT-FLOW.md`、`docs/SCENARIOS.md`、`docs/USER-RESEARCH.md`、`docs/INTERACTION-DESIGN.md`、`docs/CLINICAL-DATA.md`、`docs/DEV-PLAN.md`、`PROGRESS.md`
- **验证命令与输出**：
  - `npm run check`（M0 基线）：exit 0（`prototypes/v0.2` 尚未生成，M2 后将全面覆盖前端语法与 CSS 类校验）
- **未验证项及原因**：
  - 0 患者访谈 / 0 临床审核（无人值守自动起盘，已于 `docs/USER-RESEARCH.md` 与 `docs/DEV-REQUIREMENTS.md` §五如实声明）

## M1 调研与 SPEC
- **交付物**：
  - `docs/DIFF-MATRIX.md`（一级导航重名率 12.5%，差异化矩阵 3 条）
  - `docs/HVT-REVIEW.md`（10 主题医学约束 + X1–X4 场景五层映射，0 个 B 级缺口）
  - `docs/SPEC.md`（K1–K6 红线）与 `docs/UI-DESIGN.md`（C keycap + 治愈暖纸默认值）
  - `docs/signoffs/G1-自动签认.md`（自动签认通过，待晨审追认）
- **验证命令与输出**：
  - 指南与文献链接核验：`https://www.nccn.org/guidelines/guidelines-detail?category=1&id=1451`（HTTP 200 hub）、`https://pubmed.ncbi.nlm.nih.gov/39096923/`（HTTP 203）、`https://pubmed.ncbi.nlm.nih.gov/39102833/`（HTTP 203）
- **未验证项及原因**：
  - ESMO 2023 Annals of Oncology 全文页返回 HTTP 403（已如实记为未取得原件，仅据公开摘要条目引用）

## M2 交互原型
- **交付物**：
  - `prototypes/v0.2/` 全套（`index.html`, `style.css`, `app.js`, `demo-data.js`, `trial-match.js`, `primer-data.js`, `primer.js`, `primer.css`, `page-view.js`, `page-view.css`, `style-picker.js`, `buttons-pill-system.css`）
  - 5 张实渲截图：`docs/screenshots/{dashboard,timeline,care-collapsed,care-expanded,clinical-match}.png`，已嵌入 `README.md`
  - `docs/signoffs/G2-自动签认.md`
- **验证命令与输出**：
  - `node scripts/check-primer-links.mjs`：9/9 PASS
  - `node scripts/probe-disease-primer.mjs --url http://127.0.0.1:8125/prototypes/v0.2/index.html`：10/10 PASS（`--self-test` 7/10 FAIL）
  - `node scripts/probe-page-view.mjs`：13/13 PASS（`--self-test` 9/13 FAIL）
  - Playwright M2 走查：`M2_PROBE_PASS: 8/8 tabs, 390px 0 overflow, path[d] byte-identical, 4th checkbox bounced, 5 screenshots`

## M3 数据模型与契约冻结
- **交付物**：`schema/0001_initial.sql`（17 张表，sha256 `bf97ef7e42bf1083f58cb363fee0e470c5f3f1898437b0aab96e8f20cb3ebf84`）、`docs/SCHEMA.md`、`docs/signoffs/G3-自动签认.md`
- **验证命令与输出**：`node:sqlite` 内存全表创建 17 张表成功；`node scripts/check-schema-words.mjs .` 返回 `pass: true`

## M4 临床试验快照
- **交付物**：`scripts/fetch-occult-primary-trials-2026.mjs`、`research/occult-primary/{manifest.json,trials-2026.jsonl,occult-primary_trials_2026.sqlite,README.md}`
- **验证命令与输出**：
  - `HOME=/Users/qinxiaoqiang node scripts/fetch-occult-primary-trials-2026.mjs`：总计 110 条，标题相关 19 条；通道终态 `ctv:SUCCESS`、`ictrp:SUCCESS`、`chinadrugtrials:DENIED`、`chictr_online:NEEDS_SETUP`
  - `node scripts/check-trial-snapshot.mjs .`：`CHECK ... records=110/110 sourceStatuses=30` → `PASS snapshot consistency: 1 snapshot(s)`

## M5 开发版全栈实现
- **交付物**：`dsh/{store,demo,readmodels,mineru,extract,workbench,server,index}.js`、`lib/{layout,zip,version,client}.js`、`src/client.js`、`scripts/{dev-server,migrate-public}.mjs`、`public/`（11 文件，`SHOW_STYLE_PICKER=false`）、5 套单测（`test/*.test.mjs`）
- **验证命令与输出**：
  - `npm run build:version && npm run build`：v0.2.0、`lib/client.js` 404 行、`public/` 11 文件
  - `npm test`：**7/7 PASS**
  - Playwright 真实 `dev-server` E2E：`M5_DEV_E2E_PASS: PR1-PR4 (reload persisted), TR1-TR7, CFG/MINERU, 0 errors`

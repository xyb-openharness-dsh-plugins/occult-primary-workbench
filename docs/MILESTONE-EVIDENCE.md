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

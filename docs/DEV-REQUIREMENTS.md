# 开发需求与可回退默认值 · DEV-REQUIREMENTS

## 一、项目定位
- **产品名称**：小寻宝（SeekPal）· 原发不明肿瘤患者工作台
- **包名**：`@xyb-community/occult-primary-workbench`（`slug: occult-primary`）
- **目标人群**：原发不明肿瘤（Occult Primary / Cancer of Unknown Primary, CUP）成年患者及其主要照护者（家属）。
- **核心边界**：第 ① 层事实记录 + 第 ② 层患者向解释；**不输出第 ③ 层诊断、预后推断、分期或选药结论**。所有「选哪个方案 / 是否能用」固定出口为「这一句需要问你的医生」。

## 二、四条不可让步（红线）
1. **配置目录真入口**：顶栏「配置目录」调用 `uiWorkspace.pickDirectory()`（无宿主能力才降级 `showDirectoryPicker`）；客户端与服务端双端硬拒主目录、桌面、下载根目录、`/tmp`；`cordis.patch.yml` 配 `config.root: !!js dshHomePath('occult-primary')` 且 `dsh/index.js` 真读；选完写入 `app_setting` 重开仍在。
2. **临床试验四段链路完整可用**：建档（仅已确认字段）→ 检索（按条件排不掺分）→ 匹配（`pct = 符合 ÷ 已对照`、待确认按 0 计、`<2` 不给百分数、四档分层）→ 呈现/收藏（`saved_trial`，拒收零副作用）。
3. **demo 之外可新建真实患者并落 SQLite**：档案管理支持「新建我的档案」→ `POST /api/occult-primary/profiles` → `subjects(..., is_demo=0)`；多档案切换隔离会话、草稿与私密状态；demo 带 `is_demo=1` 不可删改。
4. **模块全量上线，零功能占位**：含 MinerU 六部件（密钥 0600 落盘+掩码 / 导入登记 / 本机抽取+云链实装 / 候选 `in_use=0` / 核对入库+重复进 `conflicts` / 状态回显）全链路打通。

## 三、数据与隐私原则
- 事实与派生分离：CTCAE v5.0 分级仅在读时对照计算，不落库；不建 `diagnosis`、`risk_level`、`eligible` 等判定列。
- 隐私三出口（导出、摘要、AI 草稿）：代码级默认排除 `is_private=1` 记录。

## 四、患者访谈与临床审核声明
- **患者访谈数**：0（未开展一手患者/家属访谈，所有场景均标明为基于公开指南与临床路径的设计假设，演示数据均为合成示例）。
- **临床审核数**：0（未经过临床医生逐条审核，所有医学阈值与解释文案标注待临床审核）。

## 五、无人值守可回退默认值（待晨审追认）
1. **服务主体**：成年 CUP 患者及主要照护者（家属）。
2. **病程覆盖**：涵盖「待溯源/检查期（Profile A）」与「多周期治疗/长期随访期（Profile B）」。
3. **风格默认值**：按钮效果 **C keycap**，色调 **治愈暖纸（warm-paper）**（`SHOW_STYLE_PICKER=true` 仅在原型保留，`migrate-public` 构建期置 `false`）。
4. **MinerU 接入**：全量接入六部件；无有效云端 Token 时如实标注「云端成功路径未实测」。
5. **对外发布冻结**：M7 tag/Release、M8 BACKLOG PR 与 starter 远端推送仅生成草稿存 `docs/release-draft/`，待用户授权后执行。

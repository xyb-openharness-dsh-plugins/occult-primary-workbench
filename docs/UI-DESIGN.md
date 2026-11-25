# 视觉与交互设计定稿 · UI-DESIGN

- **基准对照**：首页 hero、五+Tab 结构、分类眉题、3D 翻转指标卡（固定高度 `194px` + `preserve-3d`）及最近报告表对齐 `breast-cancer-workbench`（小粉宝）；心理与家庭负担页（双主体+私密）对齐 `aml-workbench`（小橙宝 `#mind/mind-burden`）。
- **风格互动确认默认值（无人值守，待晨审追认）**：
  - 按钮效果：**C keycap**
  - 色调母题：**治愈暖纸（healing-paper / warm-paper）**
  - 构建期门禁：原型 `prototypes/v0.2` 保留 `style-picker.js`（`SHOW_STYLE_PICKER = true`）；正式发布由 `migrate-public.mjs` 在构建期将 `SHOW_STYLE_PICKER` 置为 `false` 并断言 `public/` 产物无选择器。
- **一图秀基准**：
  - `<svg class="chart">` 全期各指标独立 min/max 归一化 + Fritsch–Carlson 单调三次 `smoothPath` + 白边立体节点 + 末点避让；
  - 单点与自评仅画离散节点不连线；
  - 治疗/活检事件置于顶部独立泳道，开关治疗轨时数值曲线 `path[d]` 坐标字节不变；超限选择自动回弹。

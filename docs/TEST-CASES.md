# 核心端到端测试用例 · TEST-CASES

| 用例 | 前置与操作步骤 | 应该（预期） | 现实（实测与证据） | 判定 |
| --- | --- | --- | --- | --- |
| **TC-01**：新建真实患者档案 + 心理记录 + 私密切换 + 刷新持久化 | 启动 `dev-server`；打开档案管理新建「赵实测」（`is_demo=0`）；切到「心理与照护」新增记录并点「设为私密」；执行 `page.reload()` 刷新页面 | 新档案、新记录及 `is_private=true` 均落 SQLite 并在刷新后完整保留，且导出接口自动排除私密记录 | Playwright 实测 `M5_DEV_E2E_PASS: PR1-PR4 (reload persisted), TR1-TR7, CFG/MINERU, 0 errors`；`test/write-api.test.mjs` 断言导出排除 `is_private=1` 通过 | **一致** |
| **TC-02**：MinerU 密钥 0600 落盘 + 本机抽取 + 核对入库 + 重复进冲突 | 隔离 `tokenFile` 保存 Token；导入 `lab.md`（含 CEA 33.2、PLT 180）并本机抽取；核对入库；再用同一份数据重复核对入库 | Token 文件权限为 `0600`、回显掩码 `****9876`；首次核对 `lab_results` +2；重复核对 `inserted=0, conflicts=2` | `test/mineru.test.mjs` 实测通过（7/7 全绿，`npm test` exit 0） | **一致** |

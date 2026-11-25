# M7 发布草稿（冻结待用户授权 · 请勿未授权真发）

- **目标版本**：`v0.2.0`
- **包名**：`@xyb-community/occult-primary-workbench`
- **产物文件**：`xyb-community-occult-primary-workbench-0.2.0.tgz`
- **SHA-256**：`70545ba6502b4003810752a634e7e22306cb9530fac6a8f032eb2846cdeacfa4`
- **拟执行命令（需用户授权后执行）**：
  ```bash
  git tag -a v0.2.0 -m "release: occult-primary-workbench v0.2.0"
  git push origin v0.2.0
  gh release create v0.2.0 ./xyb-community-occult-primary-workbench-0.2.0.tgz --title "v0.2.0" --notes-file CHANGELOG.md
  ```

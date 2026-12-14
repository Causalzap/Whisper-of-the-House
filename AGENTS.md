# Whisper 攻略 URL 规范

本规则适用于整个 Whisper of the House 仓库。除网站根路径 `/` 外，所有正式攻略 URL 均不带尾斜杠。站内链接、Sitemap 和 Canonical 必须指向同一个最终地址。正式主机为 `https://www.whisperofthehouse.com`。

## 编写与迁移

- 内链使用最终路径，例如 `/exodus/choices`。保留原有查询参数、锚点和编码，例如 `/exodus/choices?ref=hub#chapter`。同页可用 `#chapter`，确保目标 id 存在。不要在 `?` 或 `#` 前添加斜杠。
- 检查 TSX、MDX、Markdown、导航、相关推荐、攻略清单、`gameHref`、`detailHref` 和 `whisperGuide(...)`。直接在源头生成规范地址，不依赖 Next Link 或托管平台纠正。
- 只处理本站页面路径。不得无差别改写外部链接、静态资源、目录、API 或历史重定向来源。确认永久迁移关系后，旧入口用精确 301 直接到最终有效页面。不得为修复旧地址重新发布已淘汰的第三方嵌入小游戏。

## 发布前检查

1. 在仓库根目录按锁文件安装包含开发依赖的环境（干净环境使用 `npm ci`）。执行 `npm run build`，静态导出后会自动运行 `npm run check:urls`。直接调用 `next build` 时须另外执行该检查。
2. 执行 `npx --no-install tsc --noEmit`。审查源码链接、导出 HTML 的站内落点和锚点、图片告警、Sitemap 与 Canonical。对照基线确认路由及搜索信号变化都在任务范围内。
3. 改动历史地址时，用 Pages 本地模拟器验证两种旧地址及带参数请求，确认单跳到最终 200 页面，无循环、无新增 404。确认根路径保持可访问，正式路径无斜杠直达 200，带斜杠变体跳到规范地址。
4. 检查失败时修复具体来源并重新构建。单独重跑检查器会读取现有 `out`，不能替代新构建。提交验收结果时区分本地与生产验证，并说明既有告警。按 Owner 授权执行发布。

# Decepticon 站点

基于 [Nimbus](https://github.com/cloudflare/nimbus)（Cloudflare 的 Astro 文档框架）构建的 Decepticon 站点：落地页 + 32 篇中文文档，内容译自官方 [README](https://github.com/BitterSecurity/Decepticon/blob/main/README.md) 与 [docs.decepticon.red](https://docs.decepticon.red/en/introduction/overview)。

- 技术栈：Astro 7 + Nimbus（`@cloudflare/nimbus-docs`）+ Tailwind CSS v4 + pnpm
- 落地页：`/`（`src/pages/index.astro` + `src/components/landing/*`）
- 文档：`/introduction`、`/getting-started`、`/vision`、`/concepts`、`/features`、`/architecture`、`/cli-reference`、`/contributing`
- AI 友好：自动输出每页 Markdown（`<path>.md`）、`/llms.txt`、`/llms-full.txt` 与各分区 `llms.txt`、每页 OG 卡片

## 本地开发

```bash
pnpm install
pnpm dev          # http://localhost:4321
pnpm build        # 生产构建 → dist/
pnpm preview      # 预览构建产物
pnpm typecheck    # astro check
pnpm lint:docs    # Nimbus 内容检查（frontmatter、内部链接等）
pnpm exec nimbus-docs check   # 环境 + 结构 + 内容 + 类型预检
```

## 目录结构

```
astro.config.ts              # Nimbus 配置：站点信息、侧边栏分组、校验规则
src/
├── pages/
│   ├── index.astro          # 落地页（自定义路由，不属于 docs 集合）
│   └── [...slug].astro ...  # Nimbus 文档路由、Markdown、llms.txt、OG 卡片等
├── components/
│   ├── landing/             # 落地页组件（Hero、Terminal、Architecture、Agents…）
│   ├── logo.ts / Logo.astro # Decepticon 品牌图形（页头、OG 卡片共用）
│   └── ui/                  # Nimbus 组件（Aside、Steps、Tabs、Card…）
├── content/docs/            # 中文文档（MDX）
│   ├── introduction/        # 介绍：概览、路线图、历史、渗透测试 vs 红队
│   ├── getting-started/     # 快速开始、配置、库与 SDK
│   ├── vision/              # 自主黑客、核心哲学、为什么开源、目标架构
│   ├── concepts/            # 生命周期、威胁仿真、ATT&CK、角色与单元、战术与 OPSEC
│   ├── features/            # 交战规划、OPPLAN、自主执行、动态基础设施、C2…
│   ├── architecture/        # 基础设施、智能体、中间件栈
│   ├── cli-reference.mdx    # CLI 参考
│   └── contributing/        # 贡献指南、开发者环境
├── data/landing.ts          # 落地页数据（特性、智能体、基准、路线图、命令表）
├── scripts/landing.ts       # 落地页交互（滚动导航、移动菜单、复制、OS 标签）
└── styles/globals.css       # 主题令牌（Decepticon 暗色 + 绯红强调色）与落地页样式
```

## 修改指南

- **改站点 URL / 标题 / 侧边栏**：编辑 `astro.config.ts` 中的 `SITE` 与 `nimbusConfig`。当前 `site` 为占位地址 `https://decepticon-cn.pages.dev`，发布前请改为真实域名。
- **新增文档页**：在 `src/content/docs/<分组>/` 下新建 `.mdx`，写上 `title` 即可自动进入侧边栏；`sidebar.order` 控制排序。
- **改落地页文案**：多数列表数据在 `src/data/landing.ts`，版式在 `src/components/landing/*.astro`。
- **改配色**：`src/styles/globals.css` 末尾的 `:root` / `[data-mode="dark"]` 覆盖块（文档主题）与 `@theme` 中的 `--color-dc-*`（落地页）。
- **图标**：文档里用 Phosphor 图标 `<Icon name="ph:..." />`；落地页图标在 `src/components/landing/icons.ts`。

## 部署

推送到 `main` 后由 GitHub Actions（`.github/workflows/deploy.yml`）自动构建并发布到 GitHub Pages，线上地址 https://decepticon.ndjp.net 。

- 仓库 Pages 设置：Source = GitHub Actions（`build_type: workflow`）
- 自定义域：`public/CNAME` 写入 `decepticon.ndjp.net`；DNS 将 `decepticon.ndjp.net` 指向 GitHub Pages（CNAME `bbylw.github.io` 或 A 记录 `185.199.108.153 / .109.153 / .110.153 / .111.153`）
- 站点 canonical URL：`astro.config.ts` 中的 `SITE`
- 本地等价命令：`pnpm build` 生成 `dist/`，可部署到任意静态托管

## 免责声明

本站内容译自 Decepticon 官方仓库与文档，如有出入以英文原版为准。Decepticon 是 Bitter Security 的开源项目（Apache-2.0）。未经系统所有者明确书面授权，请勿在任何系统或网络上使用 Decepticon。

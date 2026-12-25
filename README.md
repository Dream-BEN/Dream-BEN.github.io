# 拾光 · 个人博客

基于 Astro 7 的静态中文博客。文章使用 Markdown / MDX 编写，构建后不依赖数据库或服务器端程序。

## 本地运行

需要 Node.js 22.23.4 或更高版本。

```bash
npm install
npm run dev
```

`npm run dev` 会先构建一次 Pagefind 搜索索引，再启动开发服务器，因此本地搜索可以直接使用。

```bash
npm run check    # 类型与内容检查
npm run build    # 构建页面并生成全文搜索索引
npm run preview  # 预览 dist/ 中的生产版本
```

## 修改站点信息

- 站名、摘要和作者：`src/consts.ts`
- 关于页：`src/pages/about.astro`
- 颜色、字体与全局排版：`src/styles/global.css`
- 示例文章：`src/content/blog/`，可替换为自己的内容

## 写一篇新文章

在 `src/content/blog/` 新建 `my-post.md`：

```markdown
---
title: '文章标题'
description: '用于文章列表、搜索引擎和 RSS 的简短摘要'
pubDate: '2026-12-25'
tags: ['写作', '生活']
featured: false
draft: false
---

正文从二级标题 `## 小节标题` 开始。
```

字段说明：

- `pubDate`：发布日期，文章按它倒序排列。
- `updatedDate`：可选的最近更新日期。
- `tags`：标签数组，会自动生成对应标签页。
- `featured`：设为 `true` 的文章会在首页推荐。
- `draft`：设为 `true` 时不生成公开页面，也不进入 RSS 和搜索索引。
- 文件名决定 URL，例如 `my-post.md` 对应 `/posts/my-post/`；也可在 frontmatter 中用 `slug` 自定义。

修改文章后，开发服务器会更新页面；搜索索引会在下一次 `npm run dev` 或 `npm run build` 时重新生成。

## 构建与 GitHub Pages 发布

- 构建命令：`npm run build`
- 发布目录：`dist/`
- 不需要 Node 服务、数据库或环境密钥。
- 默认站点地址已在 `astro.config.mjs` 中设为 `https://www.yildat.top`，也可用 `SITE_URL` 环境变量临时覆盖。

```bash
SITE_URL=https://www.yildat.top npm run build
```

真实域名会用于 canonical、Open Graph、RSS、Sitemap 和 robots.txt。

项目已包含 `.github/workflows/deploy.yml`，使用 Astro 官方 GitHub Action 完成检查、构建和发布。推送到 `main` 分支或手动运行工作流都会触发部署。

### 首次发布

1. 在 GitHub 创建公开仓库；使用账号主页时，仓库名为 `dream-ben.github.io`。
2. 将完整项目推送到仓库的 `main` 分支，不要只上传 `dist/`。
3. 打开仓库的 **Settings → Pages**，将 **Source** 设为 **GitHub Actions**。
4. 在同一页面的 **Custom domain** 中填写 `www.yildat.top` 并保存。
5. 打开 **Actions**，等待 `Deploy to GitHub Pages` 工作流完成。
6. 证书签发后，在 Pages 设置中勾选 **Enforce HTTPS**；证书可能需要一段时间才能就绪。

`public/CNAME` 已包含 `www.yildat.top`。使用自定义域名时不要设置 `base`，站内链接和静态资源均从域名根路径加载。

### 域名 DNS

所需记录为：

| 记录类型 | 主机记录 | 记录值 |
| --- | --- | --- |
| CNAME | `www` | `dream-ben.github.io` |

该记录已配置并能解析到 GitHub Pages。若同时使用根域名 `yildat.top`，应再按 GitHub 官方文档配置根域名记录；不要在未确认需求时添加其他记录。

## 主要功能

- 响应式首页、文章列表、详情、归档、标签、关于与 404 页面
- 深色 / 浅色模式，本地记忆选择
- Pagefind 静态全文搜索，包含加载、结果与空结果状态
- Markdown / MDX、草稿、推荐文章、阅读时长、相邻文章导航
- RSS、Sitemap、robots.txt、canonical 与 Open Graph 元数据
- 键盘焦点、跳转正文、移动导航 Esc 关闭、减少动态效果偏好支持

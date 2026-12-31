# xrak

Astro 静态个人博客，包含 Markdown 文章、项目展示、站内搜索、标签筛选、RSS 和雨夜和白昼两套赛博都市像素插画。

## 本地预览

使用 Node.js 24，在项目根目录运行以下命令。

```sh
npm ci
npm run dev
```

打开 <http://localhost:4321/>。开发服务在后台运行时，使用 `npx astro dev status` 查看状态，使用 `npx astro dev stop` 停止。

## 项目展示与隐私

公开署名统一使用 `xrak`。GitHub 主页为 [xianrenak](https://github.com/xianrenak)，X 账号为 [@xianrenak](https://x.com/xianrenak)，个人 Pages 地址为 `https://xianrenak.github.io/`。项目只从该 GitHub 账号确认可公开展示的仓库中挑选。不展示本站自身或其源码仓库，不在页面中介绍建站过程。

首页只展示个人简介和最新文章，GitHub 主页链接放在全站页脚。项目页和搜索索引共用 `src/lib/blog.ts` 中的 `projects` 清单，目前只展示 `vim-im-auto-switch`。只手动添加用户同意公开的作品，不从登录的 GitHub 账号自动导入仓库。私有来源的仓库、链接和统计信息不得出现在站点、文章、RSS 或预览截图中。

维护前请查阅本地的 `docs/private-projects.md`，其中列出用户指定的排除来源。该文件不随仓库发布。若本地没有这份文件，继续使用现有清单，不自动补充仓库。

## 换成自己的内容

- 在 `src/lib/blog.ts` 修改署名、简介与项目列表。
- 在 `src/pages/about.astro` 修改关于页。
- 文章由作者自行撰写，放在 `src/content/posts/`。不添加示例文章。首页「最新文章」按发布时间倒序展示最多十篇文章，宽屏按从左到右、从上到下的顺序分两栏，窄屏改为单栏。
- 封面放在 `public/images/`，推荐宽幅构图，主视觉居中。插画说明保存在本地的 `docs/artwork.md`，不随仓库发布。

在 `src/content/posts/` 新建 `hello.md`，正文从第二条分隔线之后开始。

```markdown
---
title: 第一篇文章
date: "2026-12-31T15:30:00+08:00"
summary: 写在新博客的开头。
cover: forge/city.png
tags: [随笔]
draft: true
---

你好，世界！
```

首次发布时将 `date` 设为带时区的发布时间，精确到秒，后续修改正文或封面时保留原值。首页、文章列表和 RSS 按发布时间倒序排列，页面按北京时间显示日期。

把 `draft` 改成 `false` 或删掉这一行，文章就会出现在列表、搜索和 RSS 中。草稿文件如果提交到公开仓库，源码依然公开。

## 构建和发布

运行 `npm run check` 检查类型，运行 `npm run build` 生成静态文件到 `dist/`。规范链接与 RSS 默认使用 `https://xianrenak.github.io/`。如需手动构建子目录版本，可用环境变量 `SITE_URL` 指定完整站点地址。

个人 Pages 对应仓库为 `xianrenak/xianrenak.github.io`。工作流仅在 `xianrenak` 名下运行。发布时，在 Settings → Pages → Build and deployment 选择 GitHub Actions。推送到 main 分支或手动触发 Publish blog 后，工作流通过 configure-pages 读取站点地址。无需提交 dist 目录。

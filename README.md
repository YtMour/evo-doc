# Evo 使用文档

本仓库是 [Evo](https://github.com/Evo-Apex/Evo)（开源、轻量的战绩记录器 · for Apex Legends）的官方文档站点源码，基于 [VitePress](https://vitepress.dev/) 构建。

## 本地预览与构建

确保本机已安装 Node.js（建议 20+）：

```bash
# 安装依赖
npm install

# 本地开发预览（实时热更新）
npm run docs:dev

# 构建静态文件（输出到 docs/.vitepress/dist）
npm run docs:build

# 预览构建结果
npm run docs:preview
```

## 目录说明

- `docs/`：所有文档的 Markdown 源文件
- `docs/.vitepress/config.mts`：网站导航栏、侧边栏、搜索和基础配置
- `.github/workflows/deploy.yml`：推送到 `main` 分支后自动构建并部署到 GitHub Pages

## 部署路径说明

`config.mts` 的 `base` 默认 `/evo-doc/`，与 GitHub Pages 项目页仓库名（小写 `evo-doc`）严格一致，部署后站点位于 `https://<用户名>.github.io/evo-doc/`。

若以后绑定自定义域名或子路径（如 `evotracker.cn/docs`），构建前用 `DOCS_BASE` 环境变量覆盖，无需改代码：

```powershell
# Windows PowerShell
$env:DOCS_BASE = "/docs/"
npm run docs:build
```

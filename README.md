# AI Agent 面试题库

面向 AI Agent / LLM 应用工程师的面试题库网站，基于 **VitePress + GitHub Pages + GitHub Actions** 构建。

## 快速开始

```bash
pnpm install
pnpm docs:dev      # 本地开发
pnpm validate      # 发布前内容校验
pnpm docs:build    # 生产构建
pnpm docs:preview  # 预览生产构建
```

## 目录结构

- `docs/question-bank/`：唯一题库内容目录，按 10 个一级主题分类，每个 Markdown 文件对应一道题。
- `templates/question-template.md`：题目固定模板。
- `scripts/validate/`：发布前内容校验脚本（构建前拦截不符合规范的内容）。
- `data/`：题源登记、题目标引与重复候选等元数据。
- `raw/`：内部原始资料（PDF、HTML、中间 Markdown），不进入公开站点。
- `.github/workflows/deploy.yml`：推送到 `main` 后自动构建并部署到 GitHub Pages。

## 部署说明

- GitHub Pages 构建来源应设置为 **GitHub Actions**。
- 站点 `base` 为 `/ai-agent-interview-guide/`（对应仓库名 `ai-agent-interview-guide`）。
- 若改用 `用户名.github.io` 作为发布子域，则 `base` 需改为对应的子路径或 `/`。

# Repository Guidelines

## Project Structure & Module Organization

This repository builds an **AI Agent interview question bank website** using **VitePress + GitHub Pages + GitHub Actions**.

```
.
├── raw/                         # Source materials (not published directly)
│   ├── data/                    # Markdown question banks (cleaned & raw)
│   ├── content/                 # In-depth agent topic articles (Markdown)
│   ├── Agent求职面试全攻略/      # Full interview guide (HTML + PDF)
│   └── 大模型应用开发面试题库200题/ # 200-question bank (HTML + PDF)
├── docs/                        # VitePress site source (Markdown)
├── .github/workflows/           # GitHub Actions deploy workflow
└── AI Agent 面试题库网站执行计划.md # Project execution plan
```

- Place all publishable Markdown content under `docs/`.
- Keep raw source materials in `raw/` — they are never served directly.
- Add new question categories under `raw/data/` for cleaning before moving to `docs/`.

## Build, Test, and Development Commands

```bash
# Install dependencies
pnpm install

# Start local dev server
pnpm docs:dev

# Build for production
pnpm docs:build

# Preview production build locally
pnpm docs:preview
```

The site is auto-deployed to GitHub Pages via `.github/workflows/deploy.yml` on pushes to `main`.

## Coding Style & Naming Conventions

- **Markdown**: Use `kebab-case` for filenames (e.g., `react-pattern-flow.md`).
- **Frontmatter**: Always include `title`, `description`, `category`, `difficulty`, and `tags` in YAML frontmatter.
- **Headings**: Use sentence case for `##` headings within articles.
- **Formatting**: Prefer one sentence per line in Markdown for cleaner diffs.
- **Chinese content**: Use fullwidth punctuation (，、。？「」) for Chinese text; halfwidth for English and code snippets.

## Content Contribution Guidelines

- **One topic per file**: Each Markdown file covers a single question or concept.
- **Structure each file** consistently: Question → Core Answer → Deep Dive → Related Questions.
- **Cite sources**: When referencing external papers or documentation, add a `## References` section with links.
- **No duplicate content**: Check `raw/` and `docs/` before adding new questions. Merge or link related topics.
- **SEO**: Every page must have a unique `title` and `description` in frontmatter.

## Testing Guidelines

- There are no automated tests currently. Content correctness is verified through manual review.
- Before opening a PR, verify the site builds without errors (`pnpm docs:build`).
- Check that all internal links resolve correctly after building.

## Commit & Pull Request Guidelines

- **Commit messages**: Write in Chinese or English, but keep them descriptive and imperative (e.g., `Add RAG advanced optimization questions` or `Fix broken link in agent-loop-prevention`).
- **Scope prefix**: Optionally prefix with scope like `content:`, `config:`, `fix:`.
- **PRs**: Include a brief description of changes, link related issues if any, and attach a local build screenshot when modifying layout or styling.
- Keep PRs focused — one logical change per PR.

## Agent-Specific Instructions

When editing files under `raw/` or `docs/`:
- Do not modify raw PDF or HTML files in `raw/` (they are source snapshots).
- If you add a new topic directory under `raw/content/`, also create a corresponding import or link in `docs/`.
- Respect existing frontmatter schemas — do not remove fields used by the build pipeline.

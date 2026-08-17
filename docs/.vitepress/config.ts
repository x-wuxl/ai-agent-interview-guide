import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig } from 'vitepress'

const base = '/ai-agent-interview-guide/'
const qbDir = 'question-bank'

// 每个分类目录 -> 该分类下的题目文件（index.md 除外）
function categoryItems(dir) {
  try {
    return readdirSync(join(__dirname, '..', qbDir, dir))
      .filter((f) => f.endsWith('.md') && f !== 'index.md')
      .sort()
      .map((f) => {
        const slug = f.replace(/\.md$/, '')
        let text = slug
        try {
          const raw = readFileSync(
            join(__dirname, '..', qbDir, dir, f),
            'utf8',
          )
          const m = raw.match(/^title:\s*(.+)$/m)
          if (m) text = m[1].replace(/["'`]/g, '').trim()
        } catch {
          /* fallback to slug */
        }
        return { text, link: `/${qbDir}/${dir}/${slug}` }
      })
  } catch {
    return []
  }
}

const categories = [
  { text: 'LLM 基础', dir: 'fundamentals' },
  { text: 'Agent 设计', dir: 'agent-design' },
  { text: '工具与 MCP', dir: 'tools-mcp' },
  { text: 'RAG', dir: 'rag' },
  { text: '记忆', dir: 'memory' },
  { text: '多 Agent', dir: 'multi-agent' },
  { text: '评估', dir: 'evaluation' },
  { text: '工程实践', dir: 'engineering' },
  { text: '安全', dir: 'security' },
  { text: '系统设计', dir: 'system-design' },
]

const categoryLinks = categories.map((c) => ({
  text: c.text,
  link: `/${qbDir}/${c.dir}/`,
}))

// 侧边栏：每个分类作为分组，其下挂该分类的实际题目
const sidebar = [
  { text: '首页', link: '/' },
  ...categories.map((c) => ({
    text: c.text,
    collapsed: true,
    items: categoryItems(c.dir),
  })),
]

export default defineConfig({
  title: 'AI Agent 面试题库',
  description: 'AI Agent、RAG、MCP 与 LLM 应用工程师面试题库',
  base,
  lang: 'zh-CN',
  cleanUrls: true,
  sitemap: {
    hostname: 'https://xwuxl.com',
  },
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      ...categoryLinks.slice(0, 4),
      { text: '更多分类', items: categoryLinks.slice(4) },
    ],
    sidebar,
    search: {
      provider: 'local',
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/x-wuxl/ai-agent-interview-guide' },
    ],
    footer: {
      message: 'AI Agent 面试题库 · 内容仅用于学习与求职准备',
      copyright: 'Copyright © 2026',
    },
    docFooter: {
      prev: '上一题',
      next: '下一题',
    },
    lastUpdated: {
      text: '最后更新',
    },
  },
})


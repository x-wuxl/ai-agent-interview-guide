import { defineConfig } from 'vitepress'

const base = '/ai-agent-interview-guide/'

const categories = [
  { text: 'LLM 基础', link: '/question-bank/fundamentals/' },
  { text: 'Agent 设计', link: '/question-bank/agent-design/' },
  { text: '工具与 MCP', link: '/question-bank/tools-mcp/' },
  { text: 'RAG', link: '/question-bank/rag/' },
  { text: '记忆', link: '/question-bank/memory/' },
  { text: '多 Agent', link: '/question-bank/multi-agent/' },
  { text: '评估', link: '/question-bank/evaluation/' },
  { text: '工程实践', link: '/question-bank/engineering/' },
  { text: '安全', link: '/question-bank/security/' },
  { text: '系统设计', link: '/question-bank/system-design/' },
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
      ...categories.slice(0, 4),
      { text: '更多分类', items: categories.slice(4) },
    ],
    sidebar: [
      { text: '首页', link: '/' },
      {
        text: '题库',
        items: categories.map((c) => ({ text: c.text, link: c.link })),
      },
    ],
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

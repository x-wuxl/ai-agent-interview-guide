import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '../..')
const qbDir = path.join(root, 'docs', 'question-bank')

// slug -> { links: [{text, url}], related: [slug] }
const REFS = {
  'rag-basics': {
    links: [
      { text: 'Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks', url: 'https://arxiv.org/abs/2005.11401' },
      { text: 'LangChain 文档：Retrieval-Augmented Generation', url: 'https://python.langchain.com/docs/tutorials/rag/' },
    ],
    related: ['rag-pipeline', 'vector-database-for-rag'],
  },
  'rag-pipeline': {
    links: [
      { text: 'Retrieval-Augmented Generation for Large Language Models: A Survey', url: 'https://arxiv.org/abs/2312.10997' },
      { text: 'LangChain 文档：RAG 流程', url: 'https://python.langchain.com/docs/tutorials/rag/' },
    ],
    related: ['rag-basics', 'chunk-size-strategy'],
  },
  'chunk-size-strategy': {
    links: [
      { text: 'LangChain 文档：Text Splitters', url: 'https://python.langchain.com/docs/concepts/text_splitters/' },
      { text: 'Contextual Retrieval（Anthropic）', url: 'https://www.anthropic.com/news/contextual-retrieval' },
    ],
    related: ['semantic-chunking', 'rag-pipeline'],
  },
  'semantic-chunking': {
    links: [
      { text: 'LangChain Semantic Chunker', url: 'https://python.langchain.com/docs/how_to/semantic-chunker/' },
      { text: 'Contextual Retrieval（Anthropic）', url: 'https://www.anthropic.com/news/contextual-retrieval' },
    ],
    related: ['chunk-size-strategy'],
  },
  'embedding-model-selection': {
    links: [
      { text: 'MTEB 榜单', url: 'https://github.com/embeddings-benchmark/mteb' },
      { text: 'OpenAI Embeddings 文档', url: 'https://platform.openai.com/docs/guides/embeddings' },
      { text: 'Hugging Face 文档：Sentence Transformers', url: 'https://www.sbert.net/' },
    ],
    related: ['vector-database-for-rag'],
  },
  'vector-database-for-rag': {
    links: [
      { text: '向量数据库对比（维基）', url: 'https://en.wikipedia.org/wiki/Vector_database' },
      { text: 'LangChain 文档：Vector stores', url: 'https://python.langchain.com/docs/concepts/vectorstores/' },
    ],
    related: ['rag-pipeline', 'embedding-model-selection'],
  },
  'hybrid-search-rerank': {
    links: [
      { text: 'Reciprocal Rank Fusion for Out-of-Domain Question Answering', url: 'https://arxiv.org/abs/2403.19899' },
      { text: 'Elastic 文档：Hybrid Search & RRF', url: 'https://www.elastic.co/guide/en/elasticsearch/reference/current/reciprocal-rank-fusion.html' },
    ],
    related: ['rag-basics', 'query-rewriting-hyde'],
  },
  'rag-fusion': {
    links: [
      { text: 'RAG-Fusion 博客（LangChain 官方示例）', url: 'https://github.com/langchain-ai/langchain/blob/master/cookbook/rag_fusion.ipynb' },
      { text: 'Reciprocal Rank Fusion (RRF)', url: 'https://arxiv.org/abs/2403.19899' },
    ],
    related: ['query-rewriting-hyde', 'hybrid-search-rerank'],
  },
  'query-rewriting-hyde': {
    links: [
      { text: 'Precise Zero-Shot Dense Retrieval without Relevance Labels (HyDE)', url: 'https://arxiv.org/abs/2212.10496' },
      { text: 'Query Rewriting for Retrieval-Augmented Large Language Models', url: 'https://arxiv.org/abs/2305.14283' },
    ],
    related: ['rag-basics'],
  },
  'graphrag': {
    links: [
      { text: 'From Local to Global: A Graph RAG Approach to Query-Focused Summarization', url: 'https://arxiv.org/abs/2404.16130' },
      { text: 'Microsoft GraphRAG', url: 'https://github.com/microsoft/graphrag' },
    ],
    related: ['rag-basics'],
  },
  'agentic-rag': {
    links: [
      { text: 'Self-RAG: Learning to Retrieve, Generate, and Critique through Self-Reflection', url: 'https://arxiv.org/abs/2310.11511' },
      { text: 'LangGraph 文档：Agentic RAG', url: 'https://langchain-ai.github.io/langgraph/tutorials/rag/langgraph_agentic_rag/' },
    ],
    related: ['rag-basics', 'rag-pipeline'],
  },
  'context-compression': {
    links: [
      { text: 'LLMLingua: Compressing Prompts for Accelerated Inference of Large Language Models', url: 'https://arxiv.org/abs/2310.05736' },
      { text: 'LangChain 文档：Contextual Compression', url: 'https://python.langchain.com/docs/how_to/contextual_compression/' },
    ],
    related: ['rag-pipeline'],
  },
  'semantic-cache': {
    links: [
      { text: 'GPTCache', url: 'https://github.com/zilliztech/GPTCache' },
      { text: 'Redis 文档：语义缓存', url: 'https://redis.io/docs/data-types/vector-cache/' },
    ],
    related: ['rag-basics'],
  },
  'rag-evaluation-ragas': {
    links: [
      { text: 'RAGAS: Automated Evaluation of Retrieval Augmented Generation', url: 'https://arxiv.org/abs/2309.15217' },
      { text: 'RAGAS 文档', url: 'https://docs.ragas.io/' },
      { text: 'OpenAI Evals', url: 'https://github.com/openai/evals' },
    ],
    related: ['rag-basics'],
  },
  'rag-troubleshooting-hallucination': {
    links: [
      { text: 'Retrieval-Augmented Generation for Large Language Models: A Survey', url: 'https://arxiv.org/abs/2312.10997' },
      { text: 'LangChain 文档：归因与引用', url: 'https://python.langchain.com/docs/how_to/agents_attributions/' },
    ],
    related: ['rag-evaluation-ragas'],
  },
  'ai-agent-core-components': {
    links: [
      { text: 'Anthropic：Building Effective Agents', url: 'https://www.anthropic.com/research/building-effective-agents' },
      { text: 'OpenAI：Agents 指南', url: 'https://platform.openai.com/docs/guides/agents' },
    ],
    related: ['react-pattern-flow', 'function-calling-principles'],
  },
  'react-pattern-flow': {
    links: [
      { text: 'ReAct: Synergizing Reasoning and Acting in Language Models', url: 'https://arxiv.org/abs/2210.03629' },
      { text: 'LangChain 文档：ReAct Agent', url: 'https://python.langchain.com/docs/how_to/agent_executor/' },
    ],
    related: ['agent-loop-prevention', 'plan-and-execute-vs-react'],
  },
  'agent-loop-prevention': {
    links: [
      { text: 'ReAct 原论文（循环/停止条件部分）', url: 'https://arxiv.org/abs/2210.03629' },
      { text: 'LangGraph 文档：Recursion Limit', url: 'https://langchain-ai.github.io/langgraph/reference/errors/' },
    ],
    related: ['react-pattern-flow'],
  },
  'plan-and-execute-vs-react': {
    links: [
      { text: 'Plan-and-Solve Prompting', url: 'https://arxiv.org/abs/2305.04091' },
      { text: 'ReAct: Synergizing Reasoning and Acting', url: 'https://arxiv.org/abs/2210.03629' },
    ],
    related: ['react-pattern-flow', 'react-limitations-rewoo'],
  },
  'react-limitations-rewoo': {
    links: [
      { text: 'ReWOO: Decoupling Reasoning from Observations for Efficient Augmented Language Models', url: 'https://arxiv.org/abs/2305.18323' },
      { text: 'ReAct 原论文（局限讨论）', url: 'https://arxiv.org/abs/2210.03629' },
    ],
    related: ['react-pattern-flow', 'plan-and-execute-vs-react'],
  },
  'function-calling-principles': {
    links: [
      { text: 'OpenAI 文档：Function Calling', url: 'https://platform.openai.com/docs/guides/function-calling' },
      { text: 'Anthropic 文档：Tool Use', url: 'https://docs.anthropic.com/en/docs/build-with-claude/tool-use' },
    ],
    related: ['ai-agent-core-components'],
  },
  'multi-agent-collaboration-design': {
    links: [
      { text: 'AutoGen（Microsoft）', url: 'https://microsoft.github.io/autogen/' },
      { text: 'CrewAI 文档', url: 'https://docs.crewai.com/' },
      { text: 'LangGraph 文档：Multi-agent', url: 'https://langchain-ai.github.io/langgraph/concepts/multi_agent/' },
    ],
    related: ['a2a-vs-mcp-hybrid-architecture'],
  },
  'a2a-vs-mcp-hybrid-architecture': {
    links: [
      { text: 'Model Context Protocol（MCP）', url: 'https://modelcontextprotocol.io/' },
      { text: 'Agent2Agent 协议（A2A）', url: 'https://a2a-protocol.org/' },
    ],
    related: ['multi-agent-collaboration-design', 'function-calling-principles'],
  },
  'agent-memory-design': {
    links: [
      { text: 'MemGPT: Towards LLMs as Operating Systems', url: 'https://arxiv.org/abs/2310.08560' },
      { text: 'LangChain 文档：Memory', url: 'https://python.langchain.com/docs/concepts/memory/' },
    ],
    related: ['ai-agent-core-components'],
  },
  'agent-observability-metrics': {
    links: [
      { text: 'OpenTelemetry LLM Semantic Conventions', url: 'https://opentelemetry.io/docs/specs/semconv/gen-ai/' },
      { text: 'LangSmith Trace 文档', url: 'https://docs.smith.langchain.com/observability/how_to_guides/tracing' },
      { text: 'Langfuse', url: 'https://langfuse.com/' },
    ],
    related: ['agent-loop-prevention'],
  },
  'agent-self-evolution': {
    links: [
      { text: 'Reflexion: Language Agents with Verbal Reinforcement Learning', url: 'https://arxiv.org/abs/2303.11366' },
      { text: 'Voyager: An Open-Ended Embodied Agent with Large Language Models', url: 'https://arxiv.org/abs/2305.16291' },
    ],
    related: ['agent-observability-metrics', 'agent-memory-design'],
  },
  'copilot-vs-agent-planning-reflection': {
    links: [
      { text: 'Anthropic：Building Effective Agents（Copilot vs Agent）', url: 'https://www.anthropic.com/research/building-effective-agents' },
      { text: 'ReAct 原论文', url: 'https://arxiv.org/abs/2210.03629' },
    ],
    related: ['react-pattern-flow', 'react-limitations-rewoo'],
  },
  'agent-maturity-l1-l5': {
    links: [
      { text: 'Anthropic：Building Effective Agents（分级）', url: 'https://www.anthropic.com/research/building-effective-agents' },
      { text: 'OpenAI：Agents 指南', url: 'https://platform.openai.com/docs/guides/agents' },
    ],
    related: ['enterprise-agent-platform'],
  },
  'enterprise-agent-platform': {
    links: [
      { text: 'Anthropic：Building Effective Agents', url: 'https://www.anthropic.com/research/building-effective-agents' },
      { text: 'LangChain：Enterprise 参考架构', url: 'https://python.langchain.com/docs/tutorials/' },
    ],
    related: ['agent-maturity-l1-l5', 'agent-observability-metrics'],
  },
  'enterprise-agent-security-controls': {
    links: [
      { text: 'OWASP Top 10 for LLM Applications', url: 'https://owasp.org/www-project-top-10-for-large-language-model-applications/' },
      { text: 'OWASP LLM Agent Security', url: 'https://genai.owasp.org/llm-top-10/' },
    ],
    related: ['function-calling-principles', 'enterprise-agent-platform'],
  },
}

function walk(dir) {
  const out = []
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name)
    if (e.isDirectory()) out.push(...walk(full))
    else if (e.name.endsWith('.md') && e.name !== 'index.md') out.push(full)
  }
  return out
}

// 已知的 slug -> 分类目录 映射（用于构造站内链接与校验 related）
const filesBySlug = new Map()
for (const f of walk(qbDir)) {
  filesBySlug.set(path.basename(f, '.md'), path.relative(qbDir, path.dirname(f)))
}

if (Object.keys(REFS).length === 0) {
  console.log('empty refs')
  process.exit(1)
}

function ensureRelated(baseName) {
  const related = REFS[baseName]?.related || []
  return related.filter((s) => !filesBySlug.has(s))
}

let count = 0
for (const file of walk(qbDir)) {
  const baseName = path.basename(file, '.md')
  const ref = REFS[baseName]
  if (!ref) { console.warn(`[skip] 无参考资料映射: ${baseName}`); continue }

  const raw = fs.readFileSync(file, 'utf8')
  const missing = ensureRelated(baseName)
  if (missing.length) {
    console.warn(`[skip] ${baseName} 有缺失 related: ${missing.join(',')}`)
    continue
  }

  // 构造官方链接块
  const linkLines = ref.links.map((l) => `- [${l.text}](${l.url})`)
  const relatedLines = (ref.related || []).map((s) => {
    const relDir = filesBySlug.get(s)
    return `- [${s}](/question-bank/${relDir}/${s})`
  })

  const block = [
    '## 参考资料',
    '',
    ...linkLines,
  ]
  if (relatedLines.length) {
    block.push('')
    block.push('**相关题目：**')
    block.push(...relatedLines)
  }

  // 替换从 ## 参考资料 到文件末尾
  const refIdx = raw.indexOf('## 参考资料')
  if (refIdx === -1) {
    console.warn(`[warn] ${baseName} 缺少 ## 参考资料 板块`)
    continue
  }
  const front = raw.slice(0, refIdx).replace(/[\s]+$/, '')
  const newRaw = front + '\n\n' + block.join('\n') + '\n'
  fs.writeFileSync(file, newRaw, 'utf8')
  count++
}

console.log(`\n已更新 ${count} 篇参考资料`)






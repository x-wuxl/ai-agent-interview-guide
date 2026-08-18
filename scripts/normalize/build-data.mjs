import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '../..')
const qb = path.join(root, 'docs', 'question-bank')
const dataDir = path.join(root, 'data')
fs.mkdirSync(dataDir, { recursive: true })

const CATS = new Map([['fundamentals','LLM 基础'],['agent-design','Agent 设计'],['tools-mcp','工具与 MCP'],['rag','RAG'],['memory','记忆'],['multi-agent','多 Agent'],['evaluation','评估'],['engineering','工程实践'],['security','安全'],['system-design','系统设计']])

const entries = []
for (const e of fs.readdirSync(qb, { withFileTypes: true })) {
  if (!e.isDirectory()) continue
  const dir = path.join(qb, e.name)
  for (const f of fs.readdirSync(dir)) {
    if (!f.endsWith('.md') || f === 'index.md') continue
    const raw = fs.readFileSync(path.join(dir, f), 'utf8')
    const gm = (k) => { const m = raw.match(new RegExp(`^${k}:\\s*(.*)$`, 'm')); return m ? m[1].trim().replace(/^['"]|['"]$/g,'') : null }
    const gList = (k) => { const idx = raw.split('\n').findIndex(l => new RegExp(`^${k}:\\s*$`).test(l)); if (idx===-1) return []; const out=[]; for (let i=idx+1;i<raw.split('\n').length;i++){ const m=raw.split('\n')[i].match(/^\s*-\s+(.+)$/); if(!m) break; out.push(m[1].trim()) } return out }
    entries.push({
      slug: f.replace(/\.md$/,''),
      title: gm('title'),
      category: e.name,
      categoryName: CATS.get(e.name),
      difficulty: gm('difficulty'),
      description: gm('description'),
      tags: gList('tags'),
      updated: gm('updated'),
      url: `/question-bank/${e.name}/${f.replace(/\.md$/,'')}`,
      file: `docs/question-bank/${e.name}/${f}`,
    })
  }
}
entries.sort((a,b)=>a.category.localeCompare(b.category)||a.slug.localeCompare(b.slug))
fs.writeFileSync(path.join(dataDir,'question-index.json'), JSON.stringify({ generated: new Date().toISOString().slice(0,10), count: entries.length, questions: entries }, null, 2), 'utf8')

// source-registry.csv：登记原始素材来源（内部登记）
const lines = ['source_id,file_name,file_type,acquired_at,source_url,usage_note,status']
const srcs = [
  ['SRC-001','raw/data/cleaned_data/LLM_基础与原理.md','md','2026-07-29','','internal-only,processed'],
  ['SRC-002','raw/data/cleaned_data/Prompt_与工程落地.md','md','2026-07-29','','internal-only,processed'],
  ['SRC-003','raw/data/cleaned_data/AI_综合与其它.md','md','2026-07-29','','internal-only,processed'],
  ['SRC-004','raw/data/cleaned_data/Agent_智能体架构.md','md','2026-07-29','','internal-only,processed'],
  ['SRC-005','raw/data/cleaned_data/RAG_检索增强生成.md','md','2026-07-29','','internal-only,processed'],
  ['SRC-006','raw/data/raw_data/（26 个题目文件）','md','2026-07-29','','internal-only,reference'],
  ['SRC-007','raw/Agent求职面试全攻略/','html+pdf','2026-07-29','','internal-only,not-published'],
  ['SRC-008','raw/大模型应用开发面试题库200题（8讲47页）/','html+pdf','2026-07-29','','internal-only,not-published'],
]
for (const r of srcs) lines.push(r.join(','))
fs.writeFileSync(path.join(dataDir,'source-registry.csv'), lines.join('\n')+'\n', 'utf8')

// duplicate-candidates.csv 占位
fs.writeFileSync(path.join(dataDir,'duplicate-candidates.csv'), 'question_a,question_b,similarity,duplicate_type,decision\n', 'utf8')

console.log(`✓ data/question-index.json（${entries.length} 题）`)
console.log(`✓ data/source-registry.csv`)
console.log(`✓ data/duplicate-candidates.csv`)

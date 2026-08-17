import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '../..')
const srcRoot = path.join(root, 'raw', 'content')
const dstRoot = path.join(root, 'docs', 'question-bank')

const CATEGORY_MAP = { Agent: 'agent-design', RAG: 'rag' }
const SECTION_WANTED_ORDER = ['考察点', '参考答案', '深入追问', '常见误区', '参考资料']
const planToRaw = {
  参考答案: ['面试速答', '核心考点', '原理解析', '工程实践', '示例代码', '面试表达话术'],
  考察点: ['核心考点'],
  深入追问: ['常见追问'],
  参考资料: ['延伸阅读'],
  常见误区: [],
}
const BUF_MARK = /\[\s*(源|推理)\s*\]/g
// 清理内部资料引用：raw_data/NN、cleaned_data/...、孤立 /NN
const SENSITIVE_REFS = [
  /\sraw_data\/[^\s,\]]+/g,
  /\s+cleaned_data\/[^\s,\]]+/g,
  /raw_data\/[^\s,\]]+/g,
  /cleaned_data\/[^\s,\]]+/g,
  /(?<![\d:])\/(\d{1,2})(?![\d])/g,
  /大模型应用开发\s*200\s*题/g,
  /Agent 求职指南/g,
  /\.pdf/g,
]
const MISCONCEPTION_HINTS = /(不是|不能|不要|不应该|误区|错误地|容易|常常误以为|⛔|踩坑)/

function deepClean(text) {
  let out = text.replace(BUF_MARK, '')
  for (const re of SENSITIVE_REFS) out = out.replace(re, ' ')
  // 合并残留空格/空段落
  out = out.replace(/[ \t]{2,}/g, ' ').replace(/\n[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n')
  return out.trim()
}

// 处理代码块内的内容（不去缩进），非代码块内容逐行清理
function processBlock(text) {
  const lines = text.replace(/^\n+|\n+$/g, '').split('\n')
  const out = []
  let inCode = false
  for (const line of lines) {
    const t = line.trim()
    if (t.startsWith('```')) {
      inCode = !inCode
      out.push(line)
      continue
    }
    if (inCode) {
      out.push(line) // 保留代码缩进
    } else {
      out.push(deepClean(line))
    }
  }
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trim()
}

function getField(fm, key) {
  const m = fm.match(new RegExp(`^${key}:\\s*(.*)$`, 'm'))
  return m ? m[1].trim().replace(/^['"]|['"]$/g, '') : null
}
function getList(fm, key) {
  const lines = fm.split('\n')
  const idx = lines.findIndex((l) => new RegExp(`^${key}:\\s*$`).test(l))
  if (idx === -1) return []
  const out = []
  for (let i = idx + 1; i < lines.length; i++) {
    const m = lines[i].match(/^\s*-\s+(.+)$/)
    if (!m) break
    out.push(m[1].replace(/^['"]|['"]$/g, '').trim())
  }
  return out
}

const srcFiles = []
;(function walk(dir) {
  if (!fs.existsSync(dir)) return
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name)
    if (e.isDirectory()) walk(full)
    else if (e.name === 'index.md') srcFiles.push(full)
  }
})(srcRoot)

function yamlList(items) {
  return [...new Set(items.map(String).map((i) => i.trim()).filter(Boolean))]
    .map((i) => '  - ' + i).join('\n')
}
function buildDescription(title) {
  const q = title.replace(/[？?]$/, '')
  return `${q}？问答涵盖原理、工程实践、权衡边界、常见误区与失败场景，帮助系统掌握考点，从容应对面试。`
}

for (const f of srcFiles) {
  const raw = fs.readFileSync(f, 'utf8')
  const endFm = raw.indexOf('\n---', 3)
  const fmRaw = raw.slice(3, endFm)
  const bodyRaw = raw.slice(endFm + 4)

  const title = getField(fmRaw, 'title')
  const rawSlug = getField(fmRaw, 'slug')
  const rawCat = getField(fmRaw, 'category')
  const tags = getList(fmRaw, 'tags')
  const difficulty = getField(fmRaw, 'difficulty')
  const updated = getField(fmRaw, 'updated') || '2026-07-05'
  const subcategory = getField(fmRaw, 'subcategory') || ''

  const catDir = CATEGORY_MAP[rawCat]
  if (!catDir) { console.warn(`跳过无分类映射: ${f}`); continue }

  const blocks = []
  let current = null
  for (const line of bodyRaw.split('\n')) {
    const m = line.match(/^## (.+)$/)
    if (m) { current = { title: m[1].trim(), lines: [] }; blocks.push(current) }
    else if (current) current.lines.push(line)
  }
  const byRawTitle = {}
  for (const b of blocks) byRawTitle[b.title] = processBlock(b.lines.join('\n'))

  const planBlocks = {}
  for (const [planSection, rawTitles] of Object.entries(planToRaw)) {
    const pieces = rawTitles.filter((t) => byRawTitle[t]).map((t) => byRawTitle[t])
    if (pieces.length) planBlocks[planSection] = pieces.join('\n\n')
  }

  // 常见误区：从候选文本段提炼带否定/易错语气的点
  if (!planBlocks['常见误区']) {
    const pool = [
      byRawTitle['核心考点'], byRawTitle['原理解析'], byRawTitle['工程实践'],
      byRawTitle['面试表达话术'], byRawTitle['面试速答'],
    ].filter(Boolean).join('\n')
    const sentences = pool.split('\n').map((l) => l.trim()).filter((l) => l && MISCONCEPTION_HINTS.test(l))
    if (sentences.length) {
      planBlocks['常见误区'] = sentences
        .map((s) => '- ' + s.replace(/^[-*•]\s*/, '').replace(/[。；;：:]\s*$/, '').trim())
        .slice(0, 4).join('\n')
    }
  }

  const slug = rawSlug || path.basename(path.dirname(f))
  const desc = buildDescription(title)
  const keywords = [title.replace(/[？?].*$/, '').trim(), ...tags.slice(0, 3)].filter(Boolean)
  const headTitle = title.replace(/[？?]$/, '')

  const out = []
  out.push('---')
  out.push(`title: ${title}`)
  out.push(`slug: ${slug}`)
  out.push(`description: ${desc}`)
  if (keywords.length) out.push(`keywords:\n${yamlList(keywords.slice(0, 5))}`)
  out.push(`category: ${catDir}`)
  if (subcategory) out.push(`subcategory: ${subcategory}`)
  out.push(`tags:\n${yamlList(tags)}`)
  out.push(`difficulty: ${['初级','中级','高级','专家'].includes(difficulty) ? difficulty : '中级'}`)
  out.push(`status: reviewed`)
  out.push(`updated: ${updated}`)
  out.push('head:')
  out.push('  - - meta')
  out.push('    - name: robots')
  out.push('      content: index,follow')
  out.push('  - - meta')
  out.push('    - property: og:title')
  out.push(`      content: ${headTitle}`)
  out.push('  - - meta')
  out.push('    - property: og:description')
  out.push(`      content: ${headTitle}，覆盖原理、工程实践与常见误区。`)
  out.push('---')
  out.push('')
  out.push(`# ${title}`)
  out.push('')

  for (const section of SECTION_WANTED_ORDER) {
    const body = planBlocks[section]
    if (!body || !body.trim()) continue
    out.push(`## ${section}`)
    out.push('')
    out.push(body)
    out.push('')
  }

  const outFile = path.join(path.join(dstRoot, catDir), `${slug}.md`)
  fs.mkdirSync(path.dirname(outFile), { recursive: true })
  fs.writeFileSync(outFile, out.join('\n'), 'utf8')
  console.log(`✓ ${path.relative(root, outFile)}`)
}
console.log(`\n共处理 ${srcFiles.length} 篇`)

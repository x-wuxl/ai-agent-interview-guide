import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '../..')
const docsDir = path.join(root, 'docs')
const qbDir = path.join(docsDir, 'question-bank')

const CATEGORIES = [
  'fundamentals', 'agent-design', 'tools-mcp', 'rag', 'memory',
  'multi-agent', 'evaluation', 'engineering', 'security', 'system-design',
]
const DIFFICULTIES = ['入门', '初级', '中级', '高级', '专家']

const REQUIRED_BODY_SECTIONS = ['考察点', '参考答案', '深入追问', '常见误区', '参考资料']
const REQUIRED_FIELDS = [
  'title', 'description', 'keywords', 'category', 'tags', 'updated',
]
const PLACEHOLDER_PATTERNS = [
  /TODO:/i,
  /待补充/,
  /待完善/,
  /TBD/i,
  /此处待填/,
]
const SENSITIVE_PATTERNS = [
  /raw[/\\]data[/\\]raw_data/i,
  /cleaned_data/i,
  /\.pdf/i,
  /大模型应用开发 200 题/i,
  /Agent 求职指南/,
]

const errors = []
const warnings = []
const titles = new Map()
const slugs = new Map()

function walk(dir) {
  if (!fs.existsSync(dir)) return []
  const out = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) out.push(...walk(full))
    else if (entry.name.endsWith('.md')) out.push(full)
  }
  return out
}

function parseFrontmatter(raw) {
  if (!raw.startsWith('---')) return null
  const end = raw.indexOf('\n---', 3)
  if (end === -1) return null
  const fm = raw.slice(3, end)
  const body = raw.slice(end + 4)
  return { fm, body }
}

function deref(yamlLine) {
  return yamlLine.replace(/^[^:]+:\s*/, '').replace(/^['"]|['"]$/g, '')
}

function readYamlField(fm, field) {
  const re = new RegExp(`^${field}:\\s*(.*)$`, 'm')
  const m = fm.match(re)
  return m ? deref(m[1]) : null
}

function readYamlList(fm, field) {
  const re = new RegExp(`^${field}:\\s*$`, 'm')
  if (!re.test(fm)) return []
  const lines = fm.split('\n')
  const idx = lines.findIndex((l) => new RegExp(`^${field}:\\s*$`).test(l))
  const out = []
  for (let i = idx + 1; i < lines.length; i++) {
    const l = lines[i]
    if (!/^\s*-\s+/.test(l)) break
    out.push(l.replace(/^\s*-\s+/, '').replace(/^['"]|['"]$/g, ''))
  }
  return out
}

const files = walk(qbDir).filter((f) => path.basename(f) !== 'index.md')

for (const file of files) {
  const raw = fs.readFileSync(file, 'utf8')
  const rel = path.relative(root, file).replace(/\\/g, '/')
  const parsed = parseFrontmatter(raw)

  if (!parsed) {
    errors.push(`[${rel}] 缺少 YAML Frontmatter`)
    continue
  }
  const { fm, body } = parsed

  // 唯一一级标题
  const h1s = body.match(/^# .+$/gm) || []
  if (h1s.length !== 1) {
    errors.push(`[${rel}] 是否包含唯一一级标题（当前 ${h1s.length} 个）`)
  } else {
    const h1Text = h1s[0].replace(/^#\s+/, '').trim()
    const title = readYamlField(fm, 'title')
    if (title && h1Text !== title) {
      warnings.push(`[${rel}] 一级标题与 title 不一致：${h1Text} vs ${title}`)
    }
  }

  // 必填字段
  for (const f of REQUIRED_FIELDS) {
    const v = readYamlField(fm, f) ?? readYamlList(fm, f)
    if (!v || (Array.isArray(v) && v.length === 0)) {
      errors.push(`[${rel}] 缺少必需字段 ${f}`)
    }
  }

  // category 值
  const category = readYamlField(fm, 'category')
  if (category && !CATEGORIES.includes(category)) {
    errors.push(`[${rel}] category ${category} 不属于预设分类`)
  }

  const difficulty = readYamlField(fm, 'difficulty')
  if (difficulty && !DIFFICULTIES.includes(difficulty)) {
    errors.push(`[${rel}] difficulty ${difficulty} 不属于预设值`)
  }

  // 必填正文板块
  for (const sect of REQUIRED_BODY_SECTIONS) {
    if (!new RegExp(`^## ${sect}$`, 'm').test(body)) {
      errors.push(`[${rel}] 缺少正文板块：## ${sect}`)
    }
  }

  // description 长度
  const description = readYamlField(fm, 'description') || ''
  if (description) {
    const zh = (description.match(/[\u4e00-\u9fff]/g) || []).length
    if (zh < 20 || zh > 200) {
      warnings.push(`[${rel}] description 中文字符数 ${zh}，建议 80-160`)
    }
  }

  // 标题、slug 唯一性
  const title = readYamlField(fm, 'title')
  if (title) {
    if (titles.has(title)) errors.push(`[${rel}] title 与 ${titles.get(title)} 重复`)
    else titles.set(title, rel)
  }
  const basename = path.basename(rel, '.md')
  if (slugs.has(basename)) errors.push(`[${rel}] slug 与 ${slugs.get(basename)} 重复`)
  else slugs.set(basename, rel)

  // 占位文本 / 敏感路径
  for (const p of PLACEHOLDER_PATTERNS) {
    if (p.test(raw)) { errors.push(`[${rel}] 命中占位文本模式：${p}`); break }
  }
  for (const p of SENSITIVE_PATTERNS) {
    if (p.test(raw)) { errors.push(`[${rel}] 命中不应公开的内容模式：${p}`); break }
  }

  // 引用内部链接解析
  const internalLinks = body.match(/\]\((\/[^)]+)\)/g) || []
  for (const link of internalLinks) {
    const target = link.match(/\]\((\/[^)]+)\)/)[1]
    const cleaned = target.split('#')[0].replace(/\/$/, '')
    const mdPath = path.join(docsDir, cleaned.endsWith('.md') ? cleaned : cleaned + '.md')
    const orDirIndex = path.join(docsDir, cleaned, 'index.md')
    if (!fs.existsSync(mdPath) && !fs.existsSync(orDirIndex)) {
      errors.push(`[${rel}] 内部链接无法解析：${target}`)
    }
  }
}

// 外部参考链接（递归抓取所有文档页，排除 raw）
function walkDocs(dir) {
  if (!fs.existsSync(dir)) return []
  const out = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) out.push(...walkDocs(full))
    else if (entry.name.endsWith('.md')) out.push(full)
  }
  return out
}
for (const file of walkDocs(qbDir)) {
  const raw = fs.readFileSync(file, 'utf8')
  // 校验内部链接（已在上面做）；外部链接不做网络校验，避免离线误报，
  // 但标记 http 出现但未解析 head 的页面可后续补。
}

// ---------- 输出 ----------
console.log(`=== 内容校验报告 ===`)
console.log(`题目文件数：${files.length}`)
if (warnings.length) {
  console.log(`\n[告警 ${warnings.length}]`)
  for (const w of warnings) console.log(`  ⚠ ${w}`)
}
if (errors.length) {
  console.log(`\n[错误 ${errors.length}] 构建会被阻断：`)
  for (const e of errors) console.log(`  ✗ ${e}`)
  process.exit(1)
}
if (!errors.length) {
  console.log(`\n[通过] 无阻断性错误${warnings.length ? `（${warnings.length} 条告警）` : ''}`)
  if (warnings.length) for (const w of warnings) console.log(`  ⚠ ${w}`)
  process.exit(0)
}


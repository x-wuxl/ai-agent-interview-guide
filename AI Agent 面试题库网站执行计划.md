# AI Agent 面试题库网站执行计划

## 目标

基于已有的 PDF、Markdown、HTML 等题库资料（文件目录 raw），完成一个可公开访问的 **AI Agent 面试题库网站**。

技术方案：**VitePress + GitHub Pages + GitHub Actions**。
网站以 Markdown 为唯一发布内容格式；所有题目统一整理、去重、补全并添加 SEO 元信息后发布。VitePress 支持在每个 Markdown 文件中使用 YAML Frontmatter 进行页面级配置，也支持基于浏览器索引的本地全文搜索。[[vitepress](https://vitepress.dev/reference/frontmatter-config)]

------

## 范围

## 纳入

- 一个统一的“题库”目录
- 全部已有题目资料的导入、清洗、去重与整理
- 题目答案补全、修订和结构化
- 按主题、难度、题型等维度分类
- 站内搜索
- SEO 基础配置
- GitHub Pages 自动部署

## 不纳入

- 学习路线、刷题计划、初中高级题单
- 用户系统、收藏、答题记录、评论
- 在线编辑后台
- 原始题库文件的公开下载或展示
- 将原始题库文件作为网页中的参考资料来源

------

## 内容原则

- **Markdown 为唯一发布源**：PDF、HTML 等仅作为内部原始材料，不直接公开。
- **一题一文件**：每个题目独立维护，便于搜索、修订、去重和 SEO 收录。
- **题目优先于资料结构**：不按原始文件目录发布，而是按题目主题重新组织。
- **答案可追溯但不暴露原始题库**：参考资料优先使用官方文档、论文、技术博客、框架文档等公开链接。
- **自动化辅助、人工定稿**：AI 可用于提取、切分、去重候选、生成初稿；最终题目合并、答案正确性和公开可用性由人工确认。
- **全量发布**：V1 的目标是处理并发布全部题目，而非达到某个最低题数。

------

## 目录结构

```
textai-agent-interview-bank/
├── docs/
│   ├── index.md
│   ├── question-bank/
│   │   ├── fundamentals/
│   │   ├── agent-design/
│   │   ├── tools-mcp/
│   │   ├── rag/
│   │   ├── memory/
│   │   ├── multi-agent/
│   │   ├── evaluation/
│   │   ├── engineering/
│   │   ├── security/
│   │   └── system-design/
│   └── .vitepress/
│       ├── config.ts
│       └── theme/
├── scripts/
│   ├── extract/
│   ├── normalize/
│   ├── deduplicate/
│   └── validate/
├── data/
│   ├── source-registry.csv
│   ├── question-index.json
│   └── duplicate-candidates.csv
├── templates/
│   └── question-template.md
├── .github/
│   └── workflows/
│       └── deploy.yml
├── package.json
└── README.md
```

`docs/question-bank/` 是唯一题库内容目录；其子目录仅用于主题分类。VitePress 采用文件路由，Markdown 的目录结构会对应生成页面的访问路径。[[vitepress](https://vitepress.dev/guide/routing)]

------

## 分类体系

第一版使用固定的一级主题，避免标签和目录无限膨胀。

| 目录            | 覆盖内容                                       |
| --------------- | ---------------------------------------------- |
| `fundamentals`  | LLM 基础、Prompt、Context、Token、结构化输出   |
| `agent-design`  | ReAct、规划、反思、工作流、状态机、任务分解    |
| `tools-mcp`     | Function Calling、工具调用、MCP、工具治理      |
| `rag`           | 检索、切分、Embedding、重排、引用、知识库      |
| `memory`        | 短期记忆、长期记忆、用户画像、记忆写入与检索   |
| `multi-agent`   | 多 Agent 协作、角色分工、通信、编排            |
| `evaluation`    | 离线评测、线上评测、LLM Judge、Trace、指标     |
| `engineering`   | 并发、缓存、成本、延迟、可观测性、可靠性       |
| `security`      | Prompt Injection、越权调用、数据泄露、权限控制 |
| `system-design` | Agent 系统设计、架构设计、故障处理、扩展性     |

题目允许拥有多个标签，但只放入一个主目录，避免同一题目在多个目录中重复维护。

------

## 题目文件规范

每道题对应一个独立 Markdown 文件，文件名使用英文短横线形式：

```
texthow-to-evaluate-rag-agent.md
mcp-vs-function-calling.md
agent-memory-design.md
```

## 固定模板

```
text---
title: 如何评估一个 RAG Agent 的回答质量？
description: 从检索、生成和端到端任务三个层面，说明 RAG Agent 的评估指标、常见误区与工程实践。
keywords:
  - RAG Agent 面试题
  - RAG 评估
  - LLM Agent Evaluation
  - AI Agent 面试
category: evaluation
tags:
  - RAG
  - Agent
  - Evaluation
difficulty: 中等
question_type: 原理与工程实践
status: reviewed
updated: 2026-07-29
head:
  - - meta
    - name: robots
      content: index,follow
  - - meta
    - property: og:title
      content: 如何评估一个 RAG Agent 的回答质量？
  - - meta
    - property: og:description
      content: 从检索、生成和端到端任务三个层面理解 RAG Agent 评估。
---

# 如何评估一个 RAG Agent 的回答质量？

## 考察点

- 是否能区分检索质量、生成质量与端到端任务质量
- 是否理解离线评测、线上监控与人工评审的作用
- 是否能定位 Agent 回答错误发生的具体环节

## 参考答案

从检索层、生成层和任务层进行评估：

1. 检索层：评估召回率、排序质量、上下文相关性和覆盖率。
2. 生成层：评估事实正确性、答案相关性、引用一致性和幻觉情况。
3. 任务层：评估任务成功率、工具调用成功率、完成时延和单任务成本。

对于具备工具调用能力的 Agent，还应记录完整执行轨迹，用于判断问题来自检索、规划、工具调用还是最终生成。

## 深入追问

- 最终回答错误时，如何区分检索失败与模型推理失败？
- LLM-as-a-Judge 有哪些局限？
- 如何监控知识库更新后带来的质量变化？

## 常见误区

- 只评估最终回答，不评估中间检索和工具调用过程
- 将文本相似度指标作为开放式问答的唯一评价标准
- 忽略回答引用与原始上下文之间的一致性

## 参考资料

- [OpenAI 文档：Evals](https://platform.openai.com/docs/guides/evals)
- [LangSmith 文档：Evaluation](https://docs.smith.langchain.com/evaluation)
```

VitePress 支持在 Markdown 顶部使用 YAML Frontmatter，并允许页面通过 `head` 字段覆盖或增加页面级 HTML Head 配置，因此可用于题目的 title、description、robots 与 Open Graph 元信息。[[vitepress](https://vitepress.dev/guide/frontmatter)]

------

## SEO 规范

## 必填字段

每道题必须包含：

- `title`：直接包含核心问题或核心关键词，避免空泛标题
- `description`：80 至 160 个中文字符，概括题目覆盖范围和用户收益
- `keywords`：3 至 6 个高相关关键词，不堆砌
- `category`：唯一主分类
- `tags`：2 至 5 个具体技术标签
- `updated`：最后实质性修订日期
- Open Graph 标题与描述

## 标题规则

- 使用用户可能搜索的表达，例如“什么是 MCP”“RAG 如何评估”“Agent Memory 如何设计”
- 一个页面只回答一个核心问题
- 标题避免“面试题 001”“高级题”“必看题”等无搜索价值的命名
- 同义题合并后，主标题采用搜索量和语义更明确的问法；其他问法可放在正文首段说明

## 页面规则

- 每页只保留一个一级标题
- 题目正文必须有明确结论，不发布只有问题、没有可用答案的页面
- 对变化快的框架、模型 API 或协议内容标记更新时间
- 参考资料仅引用公开可访问的官方文档、论文或技术资料
- 不在公开页面暴露原始题库文件名、路径、下载地址或内部备注

------

## 数据处理流程

```
text原始资料
  → 文本提取
  → 题目切分
  → 标准化
  → 重复题识别
  → 人工合并确认
  → 答案补全与核验
  → Markdown 生成
  → 校验与构建
  → 发布
```

## 原始资料登记

为每份原始材料建立内部登记，不公开：

```
textsource_id,file_name,file_type,acquired_at,source_url,usage_note,status
SRC-001,agent-interview.pdf,pdf,2026-07-29,,internal-only,processed
```

要求：

- 原始资料存放在私有目录或私有仓库
- 每份资料具有唯一 `source_id`
- 记录文件格式、获取日期、来源信息和使用限制
- 公开仓库不提交无法确认授权或不适合公开的原始材料

## 文本提取

- PDF：提取可复制文本；扫描 PDF 使用 OCR。
- HTML：提取正文，移除导航、广告、页脚和无关页面元素。
- Markdown：保留原始结构，同时统一编码、标题层级和列表格式。
- 输出统一保存为 UTF-8 纯文本或中间 Markdown，供后续脚本和 AI Agent 处理。

## 题目切分

每条候选题至少包含：

```
json{
  "source_id": "SRC-001",
  "raw_question": "原始题干",
  "raw_answer": "原始答案",
  "source_location": "页码、章节或段落位置",
  "topic_guess": "rag",
  "processing_status": "pending"
}
```

切分目标是“一个明确问题对应一个候选条目”。同一段内容中的多个独立问题必须拆开；同一问题的补充说明应保留在同一候选条目中。

------

## 去重与合并

## 候选识别

通过以下方式生成重复候选，而不是直接自动删除：

- 标题规范化后的完全匹配
- 关键词重叠匹配
- 向量语义相似度匹配
- 同主题内的相近问题匹配
- AI Agent 辅助判断题目意图、考察点和答案覆盖范围

输出 `duplicate-candidates.csv`：

```
textquestion_a,question_b,similarity,duplicate_type,decision
Q-001,Q-037,0.93,possible-duplicate,pending
```

## 人工决策规则

| 情况                   | 处理方式                               |
| ---------------------- | -------------------------------------- |
| 题干与考察点相同       | 合并为一题，整合更完整的答案           |
| 问法不同但问题本质相同 | 保留主标题，在正文补充“常见问法”       |
| 基础题与深入题         | 不合并，分别保留                       |
| 原理相同但工程场景不同 | 不合并，按场景分别保留                 |
| 答案互补               | 合并答案，删除重复表述                 |
| 答案冲突               | 重新核验，以可靠公开资料和工程实践为准 |

禁止直接根据相似度阈值自动删除题目。

------

## 答案补全规范

每道正式发布的题目至少包含：

- `考察点`
- `参考答案`
- `深入追问`
- `常见误区`
- `参考资料`

答案按照以下顺序组织：

1. **结论**：先直接回答问题。
2. **原理**：解释技术原因或机制。
3. **工程实践**：说明实现方式、关键组件或处理流程。
4. **权衡与边界**：说明成本、延迟、准确性、安全性或复杂度取舍。
5. **失败场景**：指出常见失效条件与规避策略。

涉及 API、框架行为、协议规范或易变化的技术结论时，必须优先核对官方文档；不确定的内容不得写成绝对结论。

------

## 网站实现

## 必需功能

- 首页：站点介绍、主题入口、题目总数和最近更新时间
- 题库侧边栏：按一级主题导航
- 题目详情页：渲染标准 Markdown 模板
- 本地全文搜索：覆盖标题、正文和标签
- 深色模式与移动端适配
- GitHub 仓库入口
- 自动构建与部署
- 构建前内容校验

VitePress 的默认主题支持基于 MiniSearch 的浏览器端模糊全文搜索，适合静态题库站点，不需要额外部署搜索服务。[[vitepress](https://vitepress.dev/reference/default-theme-search)]

## 非必需功能

- 不开发登录系统和数据库
- 不接入后端 API
- 不做在线答题、评分和学习进度
- 不做后台管理页面
- 不在首版接入外部搜索服务

------

## 内容校验

在 `npm run build` 前执行校验脚本，阻止不符合规范的内容发布。

## 校验项

- 文件名是否重复
- 题目 `title` 是否重复
- 是否缺少 `description`、`keywords`、`category`、`tags`、`updated`
- `category` 是否属于预设分类
- `difficulty` 是否属于预设值
- 是否包含唯一一级标题
- 是否包含“考察点、参考答案、深入追问、常见误区、参考资料”
- 参考资料链接是否有效
- 内部链接是否有效
- 是否存在未处理的 `TODO`、`待补充`、占位文本
- 是否存在重复 `id` 或重复 slug
- 是否存在不应公开的原始资料路径或备注

建议将校验结果输出为清晰的终端报告；发现错误时使构建失败，避免不完整题目进入线上站点。

------

## 部署

部署方式使用 GitHub Actions：

```
textmain 分支提交
  → 安装 Node.js 依赖
  → 执行内容校验
  → 执行 VitePress build
  → 发布构建产物到 GitHub Pages
```

GitHub Pages 的构建来源应设置为 **GitHub Actions**；VitePress 官方部署文档提供了 GitHub Pages 的 Actions 部署方式。若站点使用项目仓库地址，例如 `用户名.github.io/仓库名/`，必须在 VitePress 中设置对应的 `base` 路径。[[vitepress](https://vitepress.dev/guide/deploy)]

我的 `用户名.github.io/` 已经绑定了自己的域名：xwuxl.com

```
ts// docs/.vitepress/config.ts
import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'AI Agent 面试题库',
  description: 'AI Agent、RAG、MCP 与 LLM 应用工程师面试题库',
  base: '/ai-agent-interview-bank/',

  themeConfig: {
    search: {
      provider: 'local'
    }
  }
})
```

如果使用 `用户名.github.io` 作为仓库名，则 `base` 应设为 `/`。

------

## 执行清单

## 项目初始化

- 创建 GitHub 仓库
- 初始化 VitePress
- 建立 `docs/question-bank`、`scripts`、`data`、`templates` 目录
- 配置导航、侧边栏、搜索和基础主题
- 配置 GitHub Actions 与 GitHub Pages
- 完成空站首次部署

## 规范建立

- 确定一级分类与允许标签
- 创建题目 Markdown 固定模板
- 创建 SEO 字段规范
- 创建原始资料登记表
- 创建重复题处理规则
- 创建发布前校验规则

## 数据整理

- 盘点全部 PDF、HTML、Markdown 原始资料
- 为每份资料分配唯一 `source_id`
- 提取并统一原始文本
- 切分为候选题目
- 完成题目标准化与主题归类
- 生成重复候选列表
- 人工确认合并、保留或删除方案
- 为全部题目补齐结构化答案
- 为全部题目补充公开参考资料和 SEO 信息
- 生成最终 Markdown 文件

## 发布前检查

- 执行内容完整性校验
- 执行重复标题与重复 slug 校验
- 检查站内链接与外部参考链接
- 检查移动端页面与搜索效果
- 检查题目分类与侧边栏归属
- 检查公开仓库不包含原始题库文件
- 本地构建无错误后推送 `main`

------

## 完成标准

项目满足以下条件即视为 V1 完成：

- 全部原始题目已完成提取、清洗、去重与结构化整理
- 每道发布题目均符合固定 Markdown 模板
- 每道题具有完整 SEO 基础信息
- 每道题都有可用答案、追问、误区和公开参考资料
- 原始题库文件及其内部信息未进入公开站点
- 站点可按主题浏览，并可进行全文搜索
- 推送到 `main` 后可自动部署至 GitHub Pages
- 内容校验失败时，构建和发布流程会被阻断
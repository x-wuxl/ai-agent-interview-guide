---
title: RAG 的完整流程是什么？包含哪些核心步骤？
slug: rag-pipeline
category: RAG
subcategory: 系统流程
tags:
  - RAG流程
  - 索引流水线
  - 查询流水线
difficulty: 初级
variants:
  - RAG 系统的索引流水线和查询流水线分别做什么？
  - 介绍一下 RAG 的 6 个核心步骤？
key_points:
  - RAG 有离线索引流水线和在线查询流水线。
  - 索引流水线包括加载、切分、向量化、存储。
  - 查询流水线包括问题向量化、检索、生成答案。
status: published
date: 2026-06-21
updated: 2026-07-05
source:
  - raw_data/03
  - cleaned_data/RAG_检索增强生成
related:
  - rag-basics
  - chunk-size-strategy
roadmap: rag-foundation
draft: false
---

## 面试速答

::: tip 面试速答
RAG 有两条流水线：离线索引流水线把文档加载、切分、向量化并存入向量库；在线查询流水线把用户问题向量化、检索相关 chunk，再让 LLM 基于检索内容生成答案。[源]
:::

常见 6 个步骤是：加载、切分、向量化、存储、检索、生成。[源]

## 核心考点

- 加载：从 PDF、Markdown、网页等来源读取文档。[源]
- 切分：把长文档切成适合检索的小 chunk。[源]
- 向量化：用 Embedding 模型把文本转成向量。[源]
- 存储：把向量和 metadata 存入向量数据库。[源]
- 检索：计算相似度，返回 top-k chunk。[源]
- 生成：LLM 基于检索内容生成答案。[源]

## 原理解析

索引流水线是离线的，目标是把知识库变成可检索结构。[源] 查询流水线是在线的，目标是在用户提问时快速找到相关上下文并生成答案。[源]

```text
Indexing: Documents -> Load -> Split -> Embed -> Vector DB
Query: Question -> Embed -> Retrieve -> Generate
```

两条流水线的优化点不同。索引侧关注文档清洗、切分、metadata 和 embedding；查询侧关注 query 改写、top-k、rerank、上下文压缩和生成约束。[推理]

## 工程实践

上线前要给每个步骤加可观测性：加载失败多少、切分后 chunk 数、embedding 是否成功、检索耗时、top-k 命中质量、生成是否引用来源。[推理]

不要把 RAG 当成一次性导入。文档会更新、删除、过期，所以索引流水线还要处理增量更新、版本号和缓存失效。[推理]

## 示例代码

```python
def build_index(documents, vector_store):
    for document in documents:
        chunks = split_document(document, chunk_size=800, overlap=100)
        for chunk in chunks:
            vector_store.add(embed(chunk.text), text=chunk.text, metadata=chunk.metadata)

def query_rag(question, vector_store, llm):
    query_vector = embed(question)
    chunks = vector_store.search(query_vector, top_k=5)
    return llm.answer(question, context=chunks)
```

## 面试表达话术

简答版：RAG 分离线索引和在线查询。离线把文档加载、切分、向量化、存入向量库；在线把问题向量化、检索、交给 LLM 生成答案。[源]

详答版：完整流程是加载、切分、向量化、存储、检索、生成。索引侧决定知识库质量，查询侧决定召回和生成质量。[源][推理]

加分版：生产 RAG 还要考虑增量索引、文档版本、metadata 过滤、rerank、上下文压缩和引用校验，否则 Demo 能跑但线上很难稳定。[推理]

## 常见追问

**追问 1：索引流水线多久跑一次？**

取决于知识更新频率。[推理] 静态文档可以定期全量或增量更新，实时业务数据更适合通过 API 或数据库查询进入上下文。

**追问 2：top-k 怎么选？**

top-k 要在召回率、噪声和 token 成本之间权衡。通常先召回较多候选，再通过 rerank 或压缩精选给模型。[推理]

## 延伸阅读

- 建议继续阅读：`vector-database-for-rag`，理解向量库在索引和检索中的作用。
- 建议继续阅读：`chunk-size-strategy`，理解切分为什么影响召回质量。

### 事实清单 / 规格表

| 陈述 | 来源 | 核验状态 |
| --- | --- | --- |
| RAG 包含索引流水线和查询流水线 | [源] raw_data/03、cleaned_data/RAG_检索增强生成 | 已抽检 |
| 6 个核心步骤是加载、切分、向量化、存储、检索、生成 | [源] raw_data/03、cleaned_data/RAG_检索增强生成 | 已抽检 |
| 通用 chunk 大小在源材料中给出 500-1000 tokens | [源] raw_data/03、cleaned_data/RAG_检索增强生成 | 待人工抽检 |

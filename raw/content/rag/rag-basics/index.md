---
title: 什么是 RAG？为什么需要 RAG？
slug: rag-basics
category: RAG
subcategory: 基础概念
tags:
  - RAG
  - 检索增强生成
  - 基础概念
difficulty: 初级
variants:
  - RAG 的核心思想是什么？
  - RAG 相比纯 LLM 有什么优势？
key_points:
  - RAG 是检索增强生成，先检索相关知识，再让 LLM 基于检索内容回答。
  - RAG 主要解决知识过时、私有数据、幻觉和可追溯性问题。
  - RAG 的核心价值是把模型生成约束到可检索、可引用的外部知识上。
status: published
date: 2026-06-21
updated: 2026-07-05
source:
  - raw_data/03
  - cleaned_data/RAG_检索增强生成
related:
  - rag-pipeline
  - vector-database-for-rag
roadmap: rag-foundation
draft: false
---

## 面试速答

::: tip 面试速答
RAG = Retrieval-Augmented Generation，检索增强生成。它的核心思想是：先从知识库检索和问题相关的内容，再让 LLM 基于这些内容生成答案。[源]
:::

RAG 主要解决纯 LLM 的四类问题：知识过时、无法访问私有数据、容易幻觉、答案缺少可追溯来源。[源]

## 核心考点

- RAG 不是替代 LLM，而是给 LLM 增加外部知识检索能力。[推理]
- 检索阶段负责找证据，生成阶段负责组织答案。[源]
- 对企业知识库、产品文档、法规制度等场景，RAG 比纯 prompt 更可控。[推理]
- 引用来源是 RAG 的重要优势，能让答案更容易核验。[源]
- RAG 效果取决于文档质量、切分、向量化、检索、重排和生成约束。[推理]

## 原理解析

纯 LLM 的知识主要来自训练阶段，无法天然知道企业内部文档或训练后更新的信息。[源] RAG 把外部知识库接入回答流程，用户提问后先检索相关片段，再把片段作为上下文交给模型生成答案。[源]

```text
User Question -> Retriever -> Relevant Context -> LLM -> Answer with Sources
```

RAG 不是“检索到什么就直接拼给用户”。检索结果可能有噪声，LLM 也可能忽略证据。因此系统要做 chunk 设计、top-k 控制、rerank、上下文压缩和引用约束。[推理]

## 工程实践

做 RAG 的第一步不是选向量库，而是整理知识源。[推理] 文档如果重复、过期、缺少结构，后面的 embedding 和检索再强也会召回低质量内容。

一个最小可用 RAG 可以先包含：文档加载、切分、embedding、向量存储、相似度检索、基于检索内容回答。[源]

::: warning 踩坑提醒
RAG 不能自动消灭幻觉。它只是提供可检索证据，仍需要提示词约束模型“只基于检索内容回答”，并在证据不足时允许拒答。[推理]
:::

## 示例代码

```python
def answer_with_rag(question, vector_store, llm):
    query_vector = embed(question)
    chunks = vector_store.search(query_vector, top_k=5)
    context = "\n\n".join(chunk.text for chunk in chunks)
    return llm.generate(
        f"请只基于以下资料回答问题。\n资料：{context}\n问题：{question}"
    )
```

## 面试表达话术

简答版：RAG 是先检索再生成，让 LLM 基于外部知识回答，解决知识过时、私有数据、幻觉和可追溯性问题。[源]

详答版：RAG 通常把企业文档切分、向量化并存入向量库。用户提问时，系统先检索相关 chunk，再把检索内容交给 LLM 生成答案，并尽量给出引用来源。[源]

加分版：RAG 的难点不在“接一个向量库”，而在检索质量和生成约束。需要处理文档清洗、chunk 粒度、召回、rerank、上下文压缩和拒答策略。[推理]

## 常见追问

**追问 1：RAG 能完全解决幻觉吗？**

不能。[推理] RAG 能降低幻觉概率，但如果检索错、上下文噪声大或 prompt 没有限制，模型仍可能编造。

**追问 2：什么时候不用 RAG？**

如果问题不依赖外部知识、知识变化很少、或任务主要是格式转换和推理，RAG 不一定必要。[推理]

## 延伸阅读

- 建议继续阅读：`rag-pipeline`，理解 RAG 的索引和查询流水线。
- 建议继续阅读：`hybrid-search-rerank`，理解如何提升召回和精排质量。

### 事实清单 / 规格表

| 陈述 | 来源 | 核验状态 |
| --- | --- | --- |
| RAG = Retrieval-Augmented Generation，先检索再生成 | [源] raw_data/03、cleaned_data/RAG_检索增强生成 | 已抽检 |
| RAG 解决知识过时、私有数据、幻觉、可追溯性问题 | [源] raw_data/03、cleaned_data/RAG_检索增强生成 | 已抽检 |
| RAG 不能自动完全消灭幻觉 | [推理] | 已按工程建议保守化 |

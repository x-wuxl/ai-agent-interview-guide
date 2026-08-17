---
title: 什么是 Query 改写？HyDE 和多查询生成如何提升检索？
slug: query-rewriting-hyde
category: RAG
subcategory: 查询优化
tags:
  - Query改写
  - HyDE
  - 查询扩展
  - 多查询生成
difficulty: 高级
variants:
  - HyDE（假设性文档嵌入）是什么？
  - 多查询生成（Multi-Query）如何提升检索效果？
key_points:
  - Query 改写是把用户原始问题改成更适合检索的查询。
  - 常见策略包括补充上下文、查询扩展、HyDE 和多查询生成。
  - HyDE 先生成假设答案，再用假设答案的向量去检索真实文档。
status: published
date: 2026-06-21
updated: 2026-07-05
source:
  - raw_data/03
  - raw_data/20
  - cleaned_data/RAG_检索增强生成
related:
  - embedding-model-selection
  - hybrid-search-rerank
roadmap: rag-optimization
draft: false
---

## 面试速答

::: tip 面试速答
Query 改写是把用户原始问题优化成更适合检索的查询。典型策略包括补充上下文、查询扩展、HyDE 和 Multi-Query。[源]
:::

HyDE 的核心是让 LLM 先写一个“假设性答案”，再用这个答案的向量检索真实文档，因为长答案通常比短问题更接近文档表达风格。[源]

## 核心考点

- 多轮对话补全：把“它怎么实现”改写成完整问题。[源]
- 查询扩展：生成同义词、相关术语和多个表达。[源]
- Multi-Query：从多个视角生成子查询，分别检索后合并。[源]
- HyDE：生成假设答案，用假设答案 embedding 检索。[源]
- 改写后还要去重、融合和 rerank，避免噪声扩大。[推理]

## 原理解析

用户问题经常不适合直接检索：可能太短、缺主语、依赖上下文、口语化或和文档表述风格差异大。[源] Query 改写的目标是让检索系统看到更明确、更贴近文档语义的查询。[推理]

HyDE 的关键不是假答案真实，而是假答案更像文档片段，embedding 后可能更容易召回相关文档。[源] 但最终回答仍应基于真实检索文档，而不是基于假答案本身。[推理]

## 工程实践

Query 改写适合放在检索前，但要可控：[推理]

1. 保留原始 query，方便追踪和回退。
2. 对改写 query 做数量限制，避免召回噪声激增。
3. 多查询结果需要融合和去重。
4. HyDE 的假设答案只用于检索，不直接作为事实来源。

## 示例代码

```python
def hyde_retrieve(query, llm, vector_store, k=5):
    hypothetical_doc = llm.generate(
        f"请用技术文档风格写一段可能回答，不要求真实：{query}"
    )
    query_vector = embed(hypothetical_doc)
    return vector_store.search(query_vector, top_k=k)
```

## 面试表达话术

简答版：Query 改写是把用户原始问题改成更适合检索的表达。HyDE 是先生成假设答案，再用假设答案去检索真实文档。[源]

详答版：常见策略包括多轮上下文补全、查询扩展、多查询生成和 HyDE。它们的共同目标是提高召回质量，减少因为问题太短或表达不匹配导致的漏召回。[源]

加分版：我会强调 HyDE 的假答案不能当事实。它只是检索探针，最终回答必须回到真实文档和引用来源。[推理]

## 常见追问

**追问 1：Query 改写会不会引入错误？**

会。[推理] 改写可能改变用户意图，所以要保留原始 query，控制改写数量，并通过 rerank 和答案引用约束降低风险。

**追问 2：HyDE 适合什么场景？**

适合用户问题短、口语化、和文档风格差异大的场景，也适合需要深层语义理解而关键词不足的问题。[源]

## 延伸阅读

- 建议继续阅读：`hybrid-search-rerank`，理解多查询结果如何融合和精排。
- 建议继续阅读：`embedding-model-selection`，理解为什么假设答案的向量可能更适合检索。

### 事实清单 / 规格表

| 陈述 | 来源 | 核验状态 |
| --- | --- | --- |
| Query 改写策略包括补充上下文、查询扩展、HyDE、多查询生成 | [源] raw_data/03、cleaned_data/RAG_检索增强生成 | 已抽检 |
| HyDE = 生成假设答案并用其向量检索真实文档 | [源] raw_data/20、cleaned_data/RAG_检索增强生成 | 已抽检 |
| HyDE 提升召回率数字为源材料经验项 | [源] cleaned_data/RAG_检索增强生成、raw_data/20 | 待外部核验 |

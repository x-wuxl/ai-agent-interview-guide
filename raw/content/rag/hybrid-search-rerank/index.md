---
title: 什么是混合检索和 Rerank？为什么 RAG 需要召回后重排序？
slug: hybrid-search-rerank
category: RAG
subcategory: 检索优化
tags:
  - 混合检索
  - BM25
  - Rerank
  - 重排序
  - RRF融合
difficulty: 中级
variants:
  - 向量检索和关键词检索各有什么优缺点？
  - RRF 融合是什么？
  - Rerank 和向量检索的区别是什么？
key_points:
  - 混合检索结合向量检索和 BM25，兼顾语义匹配与关键词精确匹配。
  - Rerank 用更精细的模型对候选结果重新排序，提高最终上下文质量。
  - 常见流程是先召回较多候选，再 Rerank 精选少量结果给 LLM。
status: published
date: 2026-06-21
updated: 2026-07-05
source:
  - cleaned_data/RAG_检索增强生成
  - raw_data/20
related:
  - vector-database-for-rag
  - chunk-size-strategy
roadmap: rag-retrieval
draft: false
---

## 面试速答

::: tip 面试速答
混合检索 = 向量检索 + 关键词检索。向量检索擅长语义理解，BM25 擅长精确关键词匹配。Rerank 是在召回候选后，用更精细的模型重新排序，选出最相关的少量上下文给 LLM。[源]
:::

一个常见流程是：先用向量检索和 BM25 分别召回候选，融合结果，再用 Reranker 从候选中选 top-k。[源]

## 核心考点

- 向量检索：语义匹配强，但对精确词、编号、专有名词可能不稳定。[推理]
- BM25：关键词匹配强，适合精确词和术语，但语义泛化弱。[源][推理]
- Hybrid Search：把两类召回结果融合。[源]
- RRF：Reciprocal Rank Fusion，用排名融合多路结果。[源]
- Rerank：Cross-Encoder 联合看 query-doc 对，精度高但速度慢。[源]

## 原理解析

RAG 检索一般分两段：召回和排序。召回阶段要尽量别漏，排序阶段要尽量把最有用的证据放前面。[推理]

向量检索可以找到语义相近的内容，但有时会错过关键词完全匹配的文档；BM25 能抓住精确术语，但不理解同义表达。[推理] 混合检索把两者结合，降低单一路径漏召回的风险。[源]

Rerank 则解决“召回到了但顺序不好”的问题。向量检索通常是双编码器，query 和 doc 分别编码，速度快但交互弱；Reranker 通常是交叉编码器，联合编码 query-doc 对，精度更高但成本更高。[源]

## 工程实践

不要把 top-k 直接交给 LLM 当最终上下文。更稳的链路是：[推理]

1. Vector search 召回一批候选。
2. BM25 召回另一批候选。
3. 用加权分数或 RRF 融合。
4. Rerank 精排。
5. 取 top-3/top-5 并做上下文压缩后交给 LLM。

::: warning 踩坑提醒
Rerank 能提高相关性，但会增加延迟和成本。候选集不要无限放大，要结合 SLA 和答案质量评估调参。[推理]
:::

## 示例代码

```python
def hybrid_retrieve(question):
    vector_hits = vector_store.search(embed(question), top_k=30)
    keyword_hits = bm25.search(question, top_k=30)
    candidates = reciprocal_rank_fusion([vector_hits, keyword_hits])
    reranked = reranker.score(question, candidates[:50])
    return reranked[:5]
```

## 面试表达话术

简答版：混合检索把向量检索和 BM25 结合，先提高召回；Rerank 再对候选结果精排，提高给 LLM 的上下文质量。[源]

详答版：向量检索擅长语义，BM25 擅长精确关键词，两者互补。召回后再用 Cross-Encoder Reranker 联合判断 query-doc 相关性，从几十个候选中筛 top-5。[源]

加分版：我会把检索看成两阶段优化：召回阶段宁可多召回一点，排序阶段通过 Rerank 和压缩控制噪声。最终看答案质量、延迟和成本，不只看相似度分数。[推理]

## 常见追问

**追问 1：混合检索一定要用加权公式吗？**

不一定。可以用加权分数，也可以用 RRF 这类排名融合方法。关键是把不同召回通道的结果合并到同一候选池。[源]

**追问 2：为什么 Rerank 不直接替代向量检索？**

Rerank 更精细但慢，适合对少量候选精排；向量检索适合从大规模语料里快速召回候选。[源][推理]

## 延伸阅读

- 建议继续阅读：`vector-database-for-rag`，理解向量召回的基础。
- 建议继续阅读：`chunk-size-strategy`，理解 chunk 粒度为什么影响召回和重排。

### 事实清单 / 规格表

| 陈述 | 来源 | 核验状态 |
| --- | --- | --- |
| 混合检索 = 向量检索 + BM25 关键词检索 | [源] cleaned_data/RAG_检索增强生成 | 已抽检 |
| RRF 是常用融合算法 | [源] cleaned_data/RAG_检索增强生成、raw_data/20 | 已抽检 |
| Rerank 通常用 Cross-Encoder 对候选结果重排序 | [源] cleaned_data/RAG_检索增强生成 | 已抽检 |

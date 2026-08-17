---
title: 什么是 RAG-Fusion？它和 Multi-Query 检索有什么区别？
slug: rag-fusion
category: RAG
subcategory: 检索优化
tags:
  - RAG-Fusion
  - Multi-Query
  - RRF
  - 查询改写
difficulty: 高级
variants:
  - RAG-Fusion 如何解决语义孤岛问题？
  - RRF 在 RAG-Fusion 里起什么作用？
key_points:
  - RAG-Fusion 先生成多个查询，从不同语义角度召回候选文档。
  - 它和普通 Multi-Query 的关键区别是引入 RRF 做排序融合。
  - RRF 用各结果在不同查询下的排名综合打分，降低单一查询偏差。
status: published
date: 2026-06-21
updated: 2026-07-05
source:
  - raw_data/20
  - cleaned_data/RAG_检索增强生成
related:
  - query-rewriting-hyde
  - hybrid-search-rerank
roadmap: rag-optimization
draft: false
---

## 面试速答

::: tip 面试速答
RAG-Fusion 是一种多查询检索增强方法：先把用户问题改写成多个语义相关查询，分别检索，再用 RRF 这类排序融合方法合并结果，缓解单一查询带来的“语义孤岛”问题。[源]
:::

它和普通 Multi-Query 的区别在于：Multi-Query 重点是多路召回，RAG-Fusion 还强调对多路结果做排名融合，而不是简单拼接或去重。[源]

## 核心考点

- Query Rewriting：把原问题扩展成多个不同角度的查询。[源]
- Multi-Query Retrieval：每个查询独立检索候选文档。[源]
- RRF：按文档在各查询结果中的排名进行融合打分。[源]
- 语义孤岛：单一 query 只覆盖一种表达，可能漏掉相关但表述不同的资料。[源]
- 去重与截断：融合后仍要控制最终上下文规模。[推理]

## 原理解析

用户问题往往表达不完整，单一向量检索会被这一次表达方式限制。[推理] RAG-Fusion 的思路是让模型生成多个改写查询，比如定义型、原因型、实现型、对比型，从多个语义入口去检索。[源][推理]

多路检索后不能简单把结果拼起来，因为不同查询会返回重复文档，也会产生相关性强弱不一的候选。[推理] RRF 的价值是用排名而不是原始分数融合结果，避免不同查询、不同检索器的分数不可比问题。[源][推理]

源材料给出的 RRF 形式是 `Σ(1/(k+rank_i))`：某个文档在多个查询里排名越靠前，累积分越高；只在一个查询中偶然出现且排名靠后的文档，得分会低一些。[源]

## 工程实践

RAG-Fusion 适合用于问题表达不稳定、同义词多、知识库覆盖面广的场景。[推理]

1. 先用 LLM 生成 3 到 5 个改写查询。
2. 每个查询独立检索 top-k 候选。
3. 对候选按文档 ID 或 chunk ID 去重。
4. 用 RRF 融合排名，得到统一候选列表。
5. 再接 rerank 或上下文压缩，控制最终输入质量。

::: warning 踩坑提醒
RAG-Fusion 会增加检索次数和延迟。只有当单查询召回确实不足时才值得启用；高频简单 FAQ 可以先用普通检索或语义缓存。[推理]
:::

## 示例代码

```python
def reciprocal_rank_fusion(result_lists, k=60):
    scores = {}
    docs = {}
    for results in result_lists:
        for rank, doc in enumerate(results, start=1):
            docs[doc.id] = doc
            scores[doc.id] = scores.get(doc.id, 0.0) + 1.0 / (k + rank)
    return [docs[doc_id] for doc_id, _ in sorted(scores.items(), key=lambda item: item[1], reverse=True)]


def rag_fusion(question, rewriter, retriever):
    queries = rewriter.expand(question)
    result_lists = [retriever.search(query, top_k=10) for query in queries]
    return reciprocal_rank_fusion(result_lists)[:8]
```

## 面试表达话术

简答版：RAG-Fusion 是多查询检索加排序融合，用多个改写查询扩大召回，再用 RRF 合并排序。[源]

详答版：它先生成多个语义相关 query，每个 query 独立检索，然后按文档在各结果列表中的排名做融合。相比简单 Multi-Query，它多了融合排序这一步，能减少重复和单一路径偏差。[源]

加分版：RAG-Fusion 不是无脑开启的功能。它会增加检索开销，所以我会先用评测集证明单查询漏召回明显，再看 RAG-Fusion 是否提升 context recall 和最终答案质量。[推理]

## 常见追问

**追问 1：RRF 为什么不用原始相似度分数？**

因为不同查询或检索器下的分数可能不在同一尺度，直接相加容易失真。[推理] RRF 使用排名信息，工程上更稳定。[源][推理]

**追问 2：RAG-Fusion 后还需要 rerank 吗？**

通常仍然建议接 rerank。[推理] RRF 负责融合多路检索排名，rerank 负责针对原始问题精排最终证据，两者解决的问题不同。

## 延伸阅读

- 建议继续阅读：`query-rewriting-hyde`，理解查询改写如何扩大召回空间。
- 建议继续阅读：`hybrid-search-rerank`，理解融合召回后为什么还要精排。

### 事实清单 / 规格表

| 陈述 | 来源 | 核验状态 |
| --- | --- | --- |
| RAG-Fusion 流程包括 Query Rewriting、Multi-Query Retrieval、RRF、输出 | [源] raw_data/20、cleaned_data/RAG_检索增强生成 | 已抽检 |
| RRF 公式可写作 `Σ(1/(k+rank_i))` | [源] raw_data/20、cleaned_data/RAG_检索增强生成 | 已抽检 |
| RAG-Fusion 与 Multi-Query 的核心区别是增加 RRF 排名融合 | [源] cleaned_data/RAG_检索增强生成 | 已抽检 |

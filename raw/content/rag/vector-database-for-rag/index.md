---
title: 为什么 RAG 要用向量数据库？和传统数据库有什么区别？
slug: vector-database-for-rag
category: RAG
subcategory: 向量检索
tags:
  - 向量数据库
  - 选型
  - ANN索引
difficulty: 中级
variants:
  - 向量数据库为什么比 MySQL 快？
  - 小项目有必要用向量数据库吗？
key_points:
  - 传统数据库擅长精确匹配，向量数据库擅长语义相似度检索。
  - RAG 需要根据语义找相关文本，而不只是匹配关键词。
  - 向量数据库通常提供 ANN 索引、top-k 检索和 metadata 过滤能力。
status: published
date: 2026-06-21
updated: 2026-07-05
source:
  - raw_data/03
  - cleaned_data/RAG_检索增强生成
related:
  - rag-pipeline
  - hybrid-search-rerank
roadmap: rag-foundation
draft: false
---

## 面试速答

::: tip 面试速答
RAG 用向量数据库，是因为它需要做语义匹配：用户问题和文档不一定有相同关键词，但语义可能相关。传统数据库主要做精确匹配，向量数据库通过 embedding 相似度返回 top-k 相关内容。[源]
:::

向量数据库的核心能力包括向量存储、相似度检索、ANN 索引和 metadata 过滤。[源][推理]

## 核心考点

- 传统数据库：精确匹配，例如 `=`、`LIKE`，适合结构化查询。[源]
- 向量数据库：语义匹配，用向量相似度找相关文本。[源]
- ANN 索引：用于加速近似最近邻检索。[源]
- top-k：返回最相似的若干 chunk。[源]
- 小项目可以考虑 pgvector 等轻量方案，不一定一开始上专用向量库。[源]

## 原理解析

Embedding 会把文本转成向量，语义相近的文本在向量空间里距离更近。[推理] RAG 查询时，会把用户问题也转成向量，再在向量库中找相似 chunk。[源]

传统数据库也能存文本，但它擅长的是结构化字段过滤和关键词匹配。用户问“怎么降低模型回答瞎编”，文档里写的是“幻觉防护”，关键词不完全一致，向量检索更容易召回相关内容。[推理]

## 工程实践

选型不要只看速度。还要看数据规模、过滤能力、部署方式、权限隔离、备份恢复、增量更新和运维成本。[推理]

源材料给了性能示例和 ANN 索引方向，但这些数字适合作为面试素材，不应脱离数据集、硬件和索引参数写成绝对结论。[源][推理]

## 示例代码

```python
def index_chunk(vector_db, chunk):
    vector_db.add(
        vector=embed(chunk.text),
        metadata={"doc_id": chunk.doc_id, "section": chunk.section},
        text=chunk.text,
    )

def retrieve(vector_db, question):
    return vector_db.search(
        vector=embed(question),
        top_k=5,
        filters={"tenant_id": "team-a"},
    )
```

## 面试表达话术

简答版：RAG 要做语义检索，向量数据库能按 embedding 相似度找相关 chunk，传统数据库更适合精确匹配。[源]

详答版：文档和问题先被转成向量，查询时计算相似度返回 top-k。向量库还提供 ANN 索引和 metadata 过滤，能在较大规模下做语义召回。[源][推理]

加分版：小项目不一定直接上 Milvus 或 Qdrant，可以先用 pgvector；当数据规模、召回延迟、过滤和多租户要求提高后，再切专用向量库。[源][推理]

## 常见追问

**追问 1：向量数据库为什么可能比传统数据库快？**

因为向量库通常内置 ANN 索引，面向相似度检索做了优化；传统数据库如果只用 `LIKE` 做语义搜索，既不准也不适合大规模相似度计算。[源][推理]

**追问 2：只用 Elasticsearch 行不行？**

可以处理很多关键词检索场景，但纯语义召回通常还需要向量检索。实际工程常用混合检索，把 BM25 和向量检索结合起来。[推理]

## 延伸阅读

- 建议继续阅读：`hybrid-search-rerank`，理解向量检索为什么常与 BM25 和 Rerank 组合。
- 建议继续阅读：`rag-pipeline`，理解向量数据库在 RAG 流程中的位置。

### 事实清单 / 规格表

| 陈述 | 来源 | 核验状态 |
| --- | --- | --- |
| 传统数据库做精确匹配，向量数据库做语义匹配 | [源] raw_data/03、cleaned_data/RAG_检索增强生成 | 已抽检 |
| 向量数据库常用 ANN 索引加速相似度检索 | [源] cleaned_data/RAG_检索增强生成 | 已抽检 |
| 小项目可使用 pgvector 等轻量方案 | [源] cleaned_data/RAG_检索增强生成 | 待人工抽检 |

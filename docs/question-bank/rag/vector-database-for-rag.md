---
title: 为什么 RAG 要用向量数据库？和传统数据库有什么区别？
slug: vector-database-for-rag
description: 为什么 RAG 要用向量数据库？和传统数据库有什么区别？问答涵盖原理、工程实践、权衡边界、常见误区与失败场景，帮助系统掌握考点，从容应对面试。
keywords:
  - 为什么 RAG 要用向量数据库
  - 向量数据库
  - 选型
  - ANN索引
category: rag
subcategory: 向量检索
tags:
  - 向量数据库
  - 选型
  - ANN索引
difficulty: 中级
status: reviewed
updated: 2026-07-05
head:
  - - meta
    - name: robots
      content: index,follow
  - - meta
    - property: og:title
      content: 为什么 RAG 要用向量数据库？和传统数据库有什么区别
  - - meta
    - property: og:description
      content: 为什么 RAG 要用向量数据库？和传统数据库有什么区别，覆盖原理、工程实践与常见误区。
---

# 为什么 RAG 要用向量数据库？和传统数据库有什么区别？

## 考察点

- 传统数据库：精确匹配，例如 `=`、`LIKE`，适合结构化查询。
- 向量数据库：语义匹配，用向量相似度找相关文本。
- ANN 索引：用于加速近似最近邻检索。
- top-k：返回最相似的若干 chunk。
- 小项目可以考虑 pgvector 等轻量方案，不一定一开始上专用向量库。

## 参考答案

::: tip 面试速答
RAG 用向量数据库，是因为它需要做语义匹配：用户问题和文档不一定有相同关键词，但语义可能相关。传统数据库主要做精确匹配，向量数据库通过 embedding 相似度返回 top-k 相关内容。
:::

向量数据库的核心能力包括向量存储、相似度检索、ANN 索引和 metadata 过滤。

- 传统数据库：精确匹配，例如 `=`、`LIKE`，适合结构化查询。
- 向量数据库：语义匹配，用向量相似度找相关文本。
- ANN 索引：用于加速近似最近邻检索。
- top-k：返回最相似的若干 chunk。
- 小项目可以考虑 pgvector 等轻量方案，不一定一开始上专用向量库。

Embedding 会把文本转成向量，语义相近的文本在向量空间里距离更近。 RAG 查询时，会把用户问题也转成向量，再在向量库中找相似 chunk。

传统数据库也能存文本，但它擅长的是结构化字段过滤和关键词匹配。用户问“怎么降低模型回答瞎编”，文档里写的是“幻觉防护”，关键词不完全一致，向量检索更容易召回相关内容。

选型不要只看速度。还要看数据规模、过滤能力、部署方式、权限隔离、备份恢复、增量更新和运维成本。

源材料给了性能示例和 ANN 索引方向，但这些数字适合作为面试素材，不应脱离数据集、硬件和索引参数写成绝对结论。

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

简答版：RAG 要做语义检索，向量数据库能按 embedding 相似度找相关 chunk，传统数据库更适合精确匹配。

详答版：文档和问题先被转成向量，查询时计算相似度返回 top-k。向量库还提供 ANN 索引和 metadata 过滤，能在较大规模下做语义召回。

加分版：小项目不一定直接上 Milvus 或 Qdrant，可以先用 pgvector；当数据规模、召回延迟、过滤和多租户要求提高后，再切专用向量库。

## 深入追问

**追问 1：向量数据库为什么可能比传统数据库快？**

因为向量库通常内置 ANN 索引，面向相似度检索做了优化；传统数据库如果只用 `LIKE` 做语义搜索，既不准也不适合大规模相似度计算。

**追问 2：只用 Elasticsearch 行不行？**

可以处理很多关键词检索场景，但纯语义召回通常还需要向量检索。实际工程常用混合检索，把 BM25 和向量检索结合起来。

## 常见误区

- 传统数据库也能存文本，但它擅长的是结构化字段过滤和关键词匹配。用户问“怎么降低模型回答瞎编”，文档里写的是“幻觉防护”，关键词不完全一致，向量检索更容易召回相关内容
- 选型不要只看速度。还要看数据规模、过滤能力、部署方式、权限隔离、备份恢复、增量更新和运维成本

## 参考资料

- [向量数据库对比（维基）](https://en.wikipedia.org/wiki/Vector_database)
- [LangChain 文档：Vector stores](https://python.langchain.com/docs/concepts/vectorstores/)

**相关题目：**
- [rag-pipeline](/question-bank/rag/rag-pipeline)
- [embedding-model-selection](/question-bank/rag/embedding-model-selection)

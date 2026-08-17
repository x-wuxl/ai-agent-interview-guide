---
title: RAG 的完整流程是什么？包含哪些核心步骤？
slug: rag-pipeline
description: RAG 的完整流程是什么？包含哪些核心步骤？问答涵盖原理、工程实践、权衡边界、常见误区与失败场景，帮助系统掌握考点，从容应对面试。
keywords:
  - RAG 的完整流程是什么
  - RAG流程
  - 索引流水线
  - 查询流水线
category: rag
subcategory: 系统流程
tags:
  - RAG流程
  - 索引流水线
  - 查询流水线
difficulty: 初级
status: reviewed
updated: 2026-07-05
head:
  - - meta
    - name: robots
      content: index,follow
  - - meta
    - property: og:title
      content: RAG 的完整流程是什么？包含哪些核心步骤
  - - meta
    - property: og:description
      content: RAG 的完整流程是什么？包含哪些核心步骤，覆盖原理、工程实践与常见误区。
---

# RAG 的完整流程是什么？包含哪些核心步骤？

## 考察点

- 加载：从 PDF、Markdown、网页等来源读取文档。
- 切分：把长文档切成适合检索的小 chunk。
- 向量化：用 Embedding 模型把文本转成向量。
- 存储：把向量和 metadata 存入向量数据库。
- 检索：计算相似度，返回 top-k chunk。
- 生成：LLM 基于检索内容生成答案。

## 参考答案

::: tip 面试速答
RAG 有两条流水线：离线索引流水线把文档加载、切分、向量化并存入向量库；在线查询流水线把用户问题向量化、检索相关 chunk，再让 LLM 基于检索内容生成答案。
:::

常见 6 个步骤是：加载、切分、向量化、存储、检索、生成。

- 加载：从 PDF、Markdown、网页等来源读取文档。
- 切分：把长文档切成适合检索的小 chunk。
- 向量化：用 Embedding 模型把文本转成向量。
- 存储：把向量和 metadata 存入向量数据库。
- 检索：计算相似度，返回 top-k chunk。
- 生成：LLM 基于检索内容生成答案。

索引流水线是离线的，目标是把知识库变成可检索结构。 查询流水线是在线的，目标是在用户提问时快速找到相关上下文并生成答案。

```text
Indexing: Documents -> Load -> Split -> Embed -> Vector DB
Query: Question -> Embed -> Retrieve -> Generate
```

两条流水线的优化点不同。索引侧关注文档清洗、切分、metadata 和 embedding；查询侧关注 query 改写、top-k、rerank、上下文压缩和生成约束。

上线前要给每个步骤加可观测性：加载失败多少、切分后 chunk 数、embedding 是否成功、检索耗时、top-k 命中质量、生成是否引用来源。

不要把 RAG 当成一次性导入。文档会更新、删除、过期，所以索引流水线还要处理增量更新、版本号和缓存失效。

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

简答版：RAG 分离线索引和在线查询。离线把文档加载、切分、向量化、存入向量库；在线把问题向量化、检索、交给 LLM 生成答案。

详答版：完整流程是加载、切分、向量化、存储、检索、生成。索引侧决定知识库质量，查询侧决定召回和生成质量。

加分版：生产 RAG 还要考虑增量索引、文档版本、metadata 过滤、rerank、上下文压缩和引用校验，否则 Demo 能跑但线上很难稳定。

## 深入追问

**追问 1：索引流水线多久跑一次？**

取决于知识更新频率。 静态文档可以定期全量或增量更新，实时业务数据更适合通过 API 或数据库查询进入上下文。

**追问 2：top-k 怎么选？**

top-k 要在召回率、噪声和 token 成本之间权衡。通常先召回较多候选，再通过 rerank 或压缩精选给模型。

## 常见误区

- 不要把 RAG 当成一次性导入。文档会更新、删除、过期，所以索引流水线还要处理增量更新、版本号和缓存失效

## 参考资料

- [Retrieval-Augmented Generation for Large Language Models: A Survey](https://arxiv.org/abs/2312.10997)
- [LangChain 文档：RAG 流程](https://python.langchain.com/docs/tutorials/rag/)

**相关题目：**
- [rag-basics](/question-bank/rag/rag-basics)
- [chunk-size-strategy](/question-bank/rag/chunk-size-strategy)

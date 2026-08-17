---
title: GraphRAG 是什么？与普通向量 RAG 的核心区别？
slug: graphrag
description: GraphRAG 是什么？与普通向量 RAG 的核心区别？问答涵盖原理、工程实践、权衡边界、常见误区与失败场景，帮助系统掌握考点，从容应对面试。
keywords:
  - GraphRAG 是什么
  - GraphRAG
  - 知识图谱
  - 多跳推理
category: rag
subcategory: 图谱增强
tags:
  - GraphRAG
  - 知识图谱
  - 多跳推理
difficulty: 高级
status: reviewed
updated: 2026-07-05
head:
  - - meta
    - name: robots
      content: index,follow
  - - meta
    - property: og:title
      content: GraphRAG 是什么？与普通向量 RAG 的核心区别
  - - meta
    - property: og:description
      content: GraphRAG 是什么？与普通向量 RAG 的核心区别，覆盖原理、工程实践与常见误区。
---

# GraphRAG 是什么？与普通向量 RAG 的核心区别？

## 考察点

- 向量 RAG：检索单元是文本片段。
- GraphRAG：检索单元是实体、关系和子图。
- 优势：多跳推理、关系理解、可解释路径。
- 代价：实体抽取、关系抽取、实体消歧和图数据库维护成本更高。
- 混合方案：向量召回 + 图谱精排或图谱补充。

## 参考答案

::: tip 面试速答
GraphRAG 是知识图谱增强的 RAG。普通向量 RAG 把知识组织成文本 chunk 和向量，GraphRAG 把知识组织成实体和关系，用图结构支持多跳推理和关系路径追踪。
:::

它适合“谁和谁有什么关系”“多个实体如何关联”“跨文档多跳推理”这类问题，但构建成本比普通向量 RAG 更高。

- 向量 RAG：检索单元是文本片段。
- GraphRAG：检索单元是实体、关系和子图。
- 优势：多跳推理、关系理解、可解释路径。
- 代价：实体抽取、关系抽取、实体消歧和图数据库维护成本更高。
- 混合方案：向量召回 + 图谱精排或图谱补充。

向量 RAG 主要靠语义相似度找文档片段。如果问题需要跨多个实体和关系推理，纯向量召回可能只能找到一堆相关片段，却无法显式串起关系路径。

GraphRAG 会先从文档中抽取实体和关系，形成类似 `(实体)-[关系]->(实体)` 的结构。 查询时，不只是找相似文本，而是找相关子图和关系路径，再让 LLM 基于这些证据生成答案。

构建 GraphRAG 通常包含四步：

1. 实体抽取：识别人名、机构、地点、产品、事件等。
2. 关系抽取：抽取 CEO、投资、合作、位于等关系。
3. 实体链接：处理同名、别名和消歧。
4. 图谱存储：写入图数据库或图结构索引。

::: warning 踩坑提醒
不要为了高级而上 GraphRAG。如果问题主要是单文档事实查询，普通向量 RAG 加 rerank 往往更简单。
:::

```text
Document -> Entity Extraction -> Relation Extraction -> Entity Linking -> Graph Store

Question -> Entity/Intent Parse -> Subgraph Retrieval -> Path Reasoning -> Answer
```

```python
subgraph = graph.query(
    "MATCH (a:Company)-[r]->(b) WHERE a.name = $company RETURN a,r,b",
    company="苹果公司",
)
answer = llm.answer(question, context=subgraph)
```

简答版：GraphRAG 是用知识图谱增强 RAG，把文档里的实体和关系抽出来，用图结构做检索和多跳推理。

详答版：普通向量 RAG 检索文本 chunk，GraphRAG 检索实体关系子图。它能给出关系路径，所以适合复杂实体关系、多跳推理和可解释性要求高的问题。

加分版：我会优先用向量 RAG 解决单跳事实查询；只有当业务确实有多实体、多关系、多跳问题时，再引入 GraphRAG，因为它的构建和维护成本明显更高。

## 深入追问

**追问 1：GraphRAG 一定要替代向量 RAG 吗？**

不一定。很多系统会混合使用：向量召回提供语义覆盖，图谱提供关系约束和路径解释。

**追问 2：GraphRAG 最大难点是什么？**

实体和关系抽取质量、实体消歧、图谱更新和查询复杂度。图谱错了，后续推理也会被带偏。

## 常见误区

- ::: warning 踩坑提醒
- 不要为了高级而上 GraphRAG。如果问题主要是单文档事实查询，普通向量 RAG 加 rerank 往往更简单

## 参考资料

- [From Local to Global: A Graph RAG Approach to Query-Focused Summarization](https://arxiv.org/abs/2404.16130)
- [Microsoft GraphRAG](https://github.com/microsoft/graphrag)

**相关题目：**
- [rag-basics](/question-bank/rag/rag-basics)

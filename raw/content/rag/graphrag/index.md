---
title: GraphRAG 是什么？与普通向量 RAG 的核心区别？
slug: graphrag
category: RAG
subcategory: 图谱增强
tags:
  - GraphRAG
  - 知识图谱
  - 多跳推理
difficulty: 高级
variants:
  - 什么时候应该选择 GraphRAG？
  - GraphRAG 如何实现多跳推理？
key_points:
  - GraphRAG = 知识图谱 + RAG，用实体和关系组织知识。
  - 向量 RAG 检索文本片段，GraphRAG 检索实体关系子图。
  - GraphRAG 更适合多跳推理、关系追踪和可解释性要求高的问题。
status: published
date: 2026-06-21
updated: 2026-07-05
source:
  - raw_data/20
  - cleaned_data/RAG_检索增强生成
related:
  - vector-database-for-rag
  - query-rewriting-hyde
roadmap: rag-advanced
draft: false
---

## 面试速答

::: tip 面试速答
GraphRAG 是知识图谱增强的 RAG。普通向量 RAG 把知识组织成文本 chunk 和向量，GraphRAG 把知识组织成实体和关系，用图结构支持多跳推理和关系路径追踪。[源]
:::

它适合“谁和谁有什么关系”“多个实体如何关联”“跨文档多跳推理”这类问题，但构建成本比普通向量 RAG 更高。[源]

## 核心考点

- 向量 RAG：检索单元是文本片段。[源]
- GraphRAG：检索单元是实体、关系和子图。[源]
- 优势：多跳推理、关系理解、可解释路径。[源]
- 代价：实体抽取、关系抽取、实体消歧和图数据库维护成本更高。[源]
- 混合方案：向量召回 + 图谱精排或图谱补充。[源][推理]

## 原理解析

向量 RAG 主要靠语义相似度找文档片段。如果问题需要跨多个实体和关系推理，纯向量召回可能只能找到一堆相关片段，却无法显式串起关系路径。[源]

GraphRAG 会先从文档中抽取实体和关系，形成类似 `(实体)-[关系]->(实体)` 的结构。[源] 查询时，不只是找相似文本，而是找相关子图和关系路径，再让 LLM 基于这些证据生成答案。[源]

## 工程实践

构建 GraphRAG 通常包含四步：[源]

1. 实体抽取：识别人名、机构、地点、产品、事件等。
2. 关系抽取：抽取 CEO、投资、合作、位于等关系。
3. 实体链接：处理同名、别名和消歧。
4. 图谱存储：写入图数据库或图结构索引。

::: warning 踩坑提醒
不要为了高级而上 GraphRAG。如果问题主要是单文档事实查询，普通向量 RAG 加 rerank 往往更简单。[推理]
:::

## 示例代码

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

## 面试表达话术

简答版：GraphRAG 是用知识图谱增强 RAG，把文档里的实体和关系抽出来，用图结构做检索和多跳推理。[源]

详答版：普通向量 RAG 检索文本 chunk，GraphRAG 检索实体关系子图。它能给出关系路径，所以适合复杂实体关系、多跳推理和可解释性要求高的问题。[源]

加分版：我会优先用向量 RAG 解决单跳事实查询；只有当业务确实有多实体、多关系、多跳问题时，再引入 GraphRAG，因为它的构建和维护成本明显更高。[源][推理]

## 常见追问

**追问 1：GraphRAG 一定要替代向量 RAG 吗？**

不一定。很多系统会混合使用：向量召回提供语义覆盖，图谱提供关系约束和路径解释。[推理]

**追问 2：GraphRAG 最大难点是什么？**

实体和关系抽取质量、实体消歧、图谱更新和查询复杂度。图谱错了，后续推理也会被带偏。[推理]

## 延伸阅读

- 建议继续阅读：`query-rewriting-hyde`，理解查询如何改写成更适合检索的表达。
- 建议继续阅读：`hybrid-search-rerank`，理解向量召回和图谱检索如何组合。

### 事实清单 / 规格表

| 陈述 | 来源 | 核验状态 |
| --- | --- | --- |
| GraphRAG = 知识图谱 + RAG | [源] raw_data/20、cleaned_data/RAG_检索增强生成 | 已抽检 |
| GraphRAG 数据组织为实体和关系，普通向量 RAG 为文本 chunk 和向量 | [源] cleaned_data/RAG_检索增强生成 | 已抽检 |
| GraphRAG 多跳准确率提升数字为源材料经验项 | [源] cleaned_data/RAG_检索增强生成 | 待外部核验 |

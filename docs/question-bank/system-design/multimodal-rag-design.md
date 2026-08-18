---
title: 如何设计一个多模态 RAG 系统（图文检索）？
slug: multimodal-rag-design
description: 如何设计一个多模态 RAG 系统（图文检索）？问答涵盖原理、工程实践、权衡边界、常见误区与失败场景，帮助系统掌握考点，从容应对面试。
keywords:
  - 多模态
  - RAG
  - 图文检索
category: system-design
tags:
  - 多模态
  - RAG
  - 图文检索
  - CLIP
difficulty: 高级
status: reviewed
updated: 2026-07-29
head:
  - - meta
    - name: robots
      content: index,follow
  - - meta
    - property: og:title
      content: 如何设计一个多模态 RAG 系统（图文检索）
  - - meta
    - property: og:description
      content: 说明多模态 RAG 的跨模态对齐、检索与生成流程。
---

# 如何设计一个多模态 RAG 系统（图文检索）？

## 考察点

说明多模态 RAG 的跨模态对齐、检索与生成流程。

## 参考答案

多模态 RAG 核心是跨模态对齐。用 CLIP 建立图片与文字的联合编码空间，用户的图片和文字问题都映射到同一向量空间做相似度匹配。

流程：用户上传图片 + 文字 → 多模态 Encoder（视觉 + 文本编码）→ 融合向量 → 跨模态检索 → 多模态生成（LLaVA 等 VLM 基于图片 + 检索结果生成）。融合策略可对图文各取一定权重，图文混合查询准确率通常优于纯文本检索。

## 深入追问

追问会聚焦在概念的边界、成本权衡与实际生产中的失效场景，考察是否真正理解了机制而不仅是背结论。

## 常见误区

- 只做文本侧向量化，把图片丢弃或降级为纯 OCR，损失跨模态语义。
- 融合权重写死，不按查询类型动态调整图文各自贡献。

## 参考资料

- [CLIP 论文](https://arxiv.org/abs/2103.00020)
- [LangChain：Multi-modal RAG](https://python.langchain.com/docs/tutorials/rag/)

**相关题目：**
- [multimodal-input-processing](/question-bank/fundamentals/multimodal-input-processing)
- [vector-database-for-rag](/question-bank/rag/vector-database-for-rag)

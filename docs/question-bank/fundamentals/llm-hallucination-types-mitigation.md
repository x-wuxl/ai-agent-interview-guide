---
title: LLM 的幻觉（Hallucination）有哪些类型？如何缓解？
slug: llm-hallucination-types-mitigation
description: LLM 的幻觉（Hallucination）有哪些类型？如何缓解？问答涵盖原理、工程实践、权衡边界、常见误区与失败场景，帮助系统掌握考点，从容应对面试。
keywords:
  - 幻觉
  - Hallucination
  - RAG
category: fundamentals
tags:
  - 幻觉
  - Hallucination
  - RAG
difficulty: 中级
status: reviewed
updated: 2026-07-29
head:
  - - meta
    - name: robots
      content: index,follow
  - - meta
    - property: og:title
      content: LLM 的幻觉（Hallucination）有哪些类型？如何缓解
  - - meta
    - property: og:description
      content: 区分幻觉的类型与严重程度，并给出从生成端到检索端的缓解策略。
---

# LLM 的幻觉（Hallucination）有哪些类型？如何缓解？

## 考察点

区分幻觉的类型与严重程度，并给出从生成端到检索端的缓解策略。

## 参考答案

幻觉类型：事实错误（错误日期/人名）、逻辑错误（前后矛盾）、无中生有（编造信息）。

缓解方法：RAG 检索增强（推荐）、指令约束（“不知道就说不知道”）、温度调低（<0.3）、引用溯源（要求在回答中标注来源）、关键场景人工审核。偏见可通过数据平衡、RLHF 对齐、Prompt 公平性约束与后处理过滤缓解。

## 深入追问

追问会聚焦在概念的边界、成本权衡与实际生产中的失效场景，考察是否真正理解了机制而不仅是背结论。

## 常见误区

- 把幻觉只归因于模型能力，忽略检索上下文缺失或冲突这一根因。
- 完全依赖 Prompt 约束，缺少引用溯源和人工复核兜底。

## 参考资料

- [Retrieval-Augmented Generation for Large Language Models: A Survey](https://arxiv.org/abs/2312.10997)

**相关题目：**
- [rag-troubleshooting-hallucination](/question-bank/rag/rag-troubleshooting-hallucination)

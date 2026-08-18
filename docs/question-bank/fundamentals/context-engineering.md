---
title: 什么是 Context Engineering（上下文工程）？
slug: context-engineering
description: 什么是 Context Engineering（上下文工程）？问答涵盖原理、工程实践、权衡边界、常见误区与失败场景，帮助系统掌握考点，从容应对面试。
keywords:
  - Context Engineering
  - 上下文工程
  - 信息编排
category: fundamentals
tags:
  - Context Engineering
  - 上下文工程
  - 信息编排
difficulty: 高级
status: reviewed
updated: 2026-07-29
head:
  - - meta
    - name: robots
      content: index,follow
  - - meta
    - property: og:title
      content: 什么是 Context Engineering（上下文工程）
  - - meta
    - property: og:description
      content: 说明上下文工程超越 Prompt Engineering 之处及其核心策略。
---

# 什么是 Context Engineering（上下文工程）？

## 考察点

说明上下文工程超越 Prompt Engineering 之处及其核心策略。

## 参考答案

Context Engineering 系统化设计 LLM 上下文的信息组织。上下文组成：System Prompt、Long-term Memory、Working Memory、RAG 检索结果、对话历史、当前输入。

核心策略：① 压缩（LLM 摘要旧对话，节省大量 token）；② 选择性注入（按相关性动态注入而非全塞）；③ 重排（最相关放首尾，解决 Lost in the Middle）。

## 深入追问

追问会聚焦在概念的边界、成本权衡与实际生产中的失效场景，考察是否真正理解了机制而不仅是背结论。

## 常见误区

- 把上下文工程等同于写更好的 Prompt，忽略信息组织这一层。
- 不加控制地把全部历史塞进上下文，成本高且注意力稀释。

## 参考资料

- [Anthropic：Effective Context Engineering](https://www.anthropic.com/news/context-engineering)

**相关题目：**
- [lost-in-the-middle](/question-bank/fundamentals/lost-in-the-middle)
- [context-window-overflow](/question-bank/fundamentals/context-window-overflow)

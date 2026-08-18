---
title: 什么是上下文窗口（Context Window）？超出限制怎么办？
slug: context-window-overflow
description: 什么是上下文窗口（Context Window）？超出限制怎么办？问答涵盖原理、工程实践、权衡边界、常见误区与失败场景，帮助系统掌握考点，从容应对面试。
keywords:
  - 上下文窗口
  - Context Window
  - 长文本处理
category: fundamentals
tags:
  - 上下文窗口
  - Context Window
  - 长文本处理
difficulty: 中级
status: reviewed
updated: 2026-07-29
head:
  - - meta
    - name: robots
      content: index,follow
  - - meta
    - property: og:title
      content: 什么是上下文窗口（Context Window）？超出限制怎么办
  - - meta
    - property: og:description
      content: 解释上下文窗口含义，对比截断、滑动窗口、递归摘要、RAG 分块等超限方案。
---

# 什么是上下文窗口（Context Window）？超出限制怎么办？

## 考察点

解释上下文窗口含义，对比截断、滑动窗口、递归摘要、RAG 分块等超限方案。

## 参考答案

上下文窗口是 LLM 一次能处理的总 token 数（输入 + 输出）。超限时可选：截断、滑动窗口、递归摘要、RAG 分块检索、长上下文模型。

RAG 分块检索是推荐方案：支持长文档、只检索相关部分、节省 token、可追溯来源。递归摘要适用于只需概览的场景；滑动窗口适合对话但会丢失早期信息，通常配合分层（最近几轮保留原文，历史做摘要）。

## 深入追问

追问会聚焦在概念的边界、成本权衡与实际生产中的失效场景，考察是否真正理解了机制而不仅是背结论。

## 常见误区

- 遇到长文档就直接硬塞进超长上下文模型，成本高且仍有 Lost in the Middle 风险。
- 忽略“超限是输入 + 输出合计”的含义，低估实际消耗。

## 参考资料

- [OpenAI 文档：Context window 与 max tokens](https://platform.openai.com/docs/guides/prompt-engineering)

**相关题目：**

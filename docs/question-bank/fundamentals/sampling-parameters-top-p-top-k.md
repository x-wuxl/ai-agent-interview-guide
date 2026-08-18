---
title: Temperature、Top-P、Top-K 分别是什么？不同场景如何调参？
slug: sampling-parameters-top-p-top-k
description: Temperature、Top-P、Top-K 分别是什么？不同场景如何调参？问答涵盖原理、工程实践、权衡边界、常见误区与失败场景，帮助系统掌握考点，从容应对面试。
keywords:
  - 采样参数
  - Temperature
  - Top-P
category: fundamentals
tags:
  - 采样参数
  - Temperature
  - Top-P
  - Top-K
difficulty: 初级
status: reviewed
updated: 2026-07-29
head:
  - - meta
    - name: robots
      content: index,follow
  - - meta
    - property: og:title
      content: Temperature、Top-P、Top-K 分别是什么？不同场景如何调参
  - - meta
    - property: og:description
      content: 说明三种采样参数的机制差异，并给出 RAG、代码、创意等场景的调参建议。
---

# Temperature、Top-P、Top-K 分别是什么？不同场景如何调参？

## 考察点

说明三种采样参数的机制差异，并给出 RAG、代码、创意等场景的调参建议。

## 参考答案

Temperature 控制输出随机性（0=确定，1=随机）；Top-P 从累积概率大于 P 的词集合中采样；Top-K 从概率最高的 K 个词中采样。

推荐配置：RAG/问答用低温（0-0.3），代码生成用低温（0.2-0.3），创意写作用高温（0.7-1.0）。做 Self-Consistency 多次投票时 Temperature 必须大于 0，否则多轮结果完全相同，投票无意义。

## 深入追问

追问会聚焦在概念的边界、成本权衡与实际生产中的失效场景，考察是否真正理解了机制而不仅是背结论。

## 常见误区

- 为了追求“稳定”把所有场景都设成 0，导致创意类任务输出死板。
- 不清楚 Top-P 与 Top-K 同时设置时的生效优先级，调参混乱。

## 参考资料

- [OpenAI API 参考：sampling parameters](https://platform.openai.com/docs/api-reference/chat/create)

**相关题目：**

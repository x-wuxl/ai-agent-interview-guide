---
title: Few-shot Learning 是什么？好 Prompt 有哪些要素？
slug: few-shot-prompt-design
description: Few-shot Learning 是什么？好 Prompt 有哪些要素？问答涵盖原理、工程实践、权衡边界、常见误区与失败场景，帮助系统掌握考点，从容应对面试。
keywords:
  - Few-shot
  - 示例学习
  - Prompt 设计
category: fundamentals
tags:
  - Few-shot
  - 示例学习
  - Prompt 设计
difficulty: 初级
status: reviewed
updated: 2026-07-29
head:
  - - meta
    - name: robots
      content: index,follow
  - - meta
    - property: og:title
      content: Few-shot Learning 是什么？好 Prompt 有哪些要素
  - - meta
    - property: og:description
      content: 说明 Few-shot 的作用与好 Prompt 的五要素。
---

# Few-shot Learning 是什么？好 Prompt 有哪些要素？

## 考察点

说明 Few-shot 的作用与好 Prompt 的五要素。

## 参考答案

Few-shot 通过给几个示例让模型模仿，作用是提升格式一致性、让模型理解任务、减少幻觉。

好 Prompt 五要素：① 明确角色；② 清晰任务；③ 提供示例；④ 指定输出格式（JSON/Markdown）；⑤ 设置约束（“不要编造信息”）。

## 深入追问

追问会聚焦在概念的边界、成本权衡与实际生产中的失效场景，考察是否真正理解了机制而不仅是背结论。

## 常见误区

- 示例堆得越多越好，导致超出上下文且引入噪声。
- 示例与目标输入分布差异大，Few-shot 收益下降。

## 参考资料

- [Language Models are Few-Shot Learners（GPT-3）](https://arxiv.org/abs/2005.14165)

**相关题目：**
- [chain-of-thought-cot](/question-bank/fundamentals/chain-of-thought-cot)

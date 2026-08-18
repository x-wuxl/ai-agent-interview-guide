---
title: 什么是 Chain of Thought（CoT）？如何提升推理能力？
slug: chain-of-thought-cot
description: 什么是 Chain of Thought（CoT）？如何提升推理能力？问答涵盖原理、工程实践、权衡边界、常见误区与失败场景，帮助系统掌握考点，从容应对面试。
keywords:
  - CoT
  - Chain of Thought
  - 推理
category: fundamentals
tags:
  - CoT
  - Chain of Thought
  - 推理
difficulty: 中级
status: reviewed
updated: 2026-07-29
head:
  - - meta
    - name: robots
      content: index,follow
  - - meta
    - property: og:title
      content: 什么是 Chain of Thought（CoT）？如何提升推理能力
  - - meta
    - property: og:description
      content: 解释 CoT 的原理、触发方式与 Zero-shot/Few-shot 两种形态。
---

# 什么是 Chain of Thought（CoT）？如何提升推理能力？

## 考察点

解释 CoT 的原理、触发方式与 Zero-shot/Few-shot 两种形态。

## 参考答案

CoT 让模型“一步步思考”，适用于数学、逻辑推理、复杂任务分解。在 Prompt 中加入“请一步步思考”即可触发，复杂推理准确率可提升 30%+。

Zero-shot CoT 不给示例直接让模型推理（“Let’s think step by step”）；Few-shot CoT 给几个推理示例让模型模仿。

## 深入追问

追问会聚焦在概念的边界、成本权衡与实际生产中的失效场景，考察是否真正理解了机制而不仅是背结论。

## 常见误区

- 对简单任务也强制 CoT，增加 token 成本且收益有限。
- 把 CoT 当成绝对有效，忽视其在小模型上可能失效。

## 参考资料

- [Chain-of-Thought Prompting Elicits Reasoning in Large Language Models](https://arxiv.org/abs/2201.11903)

**相关题目：**

---
title: 什么是涌现能力（Emergent Abilities）？其核心特征是什么？
slug: emergent-abilities
description: 什么是涌现能力（Emergent Abilities）？其核心特征是什么？问答涵盖原理、工程实践、权衡边界、常见误区与失败场景，帮助系统掌握考点，从容应对面试。
keywords:
  - 涌现能力
  - Emergent Abilities
  - 规模效应
category: fundamentals
tags:
  - 涌现能力
  - Emergent Abilities
  - 规模效应
difficulty: 中级
status: reviewed
updated: 2026-07-29
head:
  - - meta
    - name: robots
      content: index,follow
  - - meta
    - property: og:title
      content: 什么是涌现能力（Emergent Abilities）？其核心特征是什么
  - - meta
    - property: og:description
      content: 说明涌现能力的概念、三个核心特征与典型表现。
---

# 什么是涌现能力（Emergent Abilities）？其核心特征是什么？

## 考察点

说明涌现能力的概念、三个核心特征与典型表现。

## 参考答案

涌现能力指模型规模达到某阈值后突然出现、而非逐步提升的能力（如上下文学习、复杂推理、代码生成）。

三个核心特征：非线性出现（质变而非渐进）、不可预测（训练前无法预知）、规模依赖（需要足够参数量和训练数据）。典型表现为 GPT-3(175B) 相比 GPT-2(1.5B) 的能力跃升。

## 深入追问

追问会聚焦在概念的边界、成本权衡与实际生产中的失效场景，考察是否真正理解了机制而不仅是背结论。

## 常见误区

- 把涌现片面理解成“参数越大越聪明”，忽略数据质量和训练方法的作用。
- 用个别样例断言某模型具备/不具备涌现能力。

## 参考资料

- [Emergent Abilities of Large Language Models（Wei et al., 2022）](https://arxiv.org/abs/2206.07682)

**相关题目：**

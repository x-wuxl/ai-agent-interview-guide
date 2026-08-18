---
title: RLHF 和 DPO 分别是什么？有什么区别？
slug: rlhf-vs-dpo
description: RLHF 和 DPO 分别是什么？有什么区别？问答涵盖原理、工程实践、权衡边界、常见误区与失败场景，帮助系统掌握考点，从容应对面试。
keywords:
  - RLHF
  - DPO
  - 对齐
category: fundamentals
tags:
  - RLHF
  - DPO
  - 对齐
  - 人类反馈
difficulty: 高级
status: reviewed
updated: 2026-07-29
head:
  - - meta
    - name: robots
      content: index,follow
  - - meta
    - property: og:title
      content: RLHF 和 DPO 分别是什么？有什么区别
  - - meta
    - property: og:description
      content: 对比 RLHF 与 DPO 的训练流程、优劣与适用场景。
---

# RLHF 和 DPO 分别是什么？有什么区别？

## 考察点

对比 RLHF 与 DPO 的训练流程、优劣与适用场景。

## 参考答案

RLHF（人类反馈强化学习）：收集偏好数据 → 训练奖励模型 → 用 PPO 优化策略模型。DPO（直接偏好优化）：直接从偏好数据优化策略模型，无需训练奖励模型，更简单稳定。

DPO 优势：去掉奖励模型、训练更稳定、超参更少；RLHF 优势：可利用在线反馈持续优化。答案是各有取舍，生产简单对齐常用 DPO。

## 深入追问

追问会聚焦在概念的边界、成本权衡与实际生产中的失效场景，考察是否真正理解了机制而不仅是背结论。

## 常见误区

- 误把 DPO 当作一律更优，忽略其在对齐质量上限上的限制。
- 混淆“偏好数据”与“奖励模型”在两者流程中的角色。

## 参考资料

- [Direct Preference Optimization: Your Language Model is Secretly a Reward Model](https://arxiv.org/abs/2305.18290)
- [InstructGPT（RLHF 原论文）](https://arxiv.org/abs/2203.02155)

**相关题目：**
- [full-finetune-vs-peft](/question-bank/fundamentals/full-finetune-vs-peft)

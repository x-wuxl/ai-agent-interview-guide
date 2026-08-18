---
title: 什么是灾难性遗忘（Catastrophic Forgetting）？如何解决？
slug: catastrophic-forgetting-lora
description: 什么是灾难性遗忘（Catastrophic Forgetting）？如何解决？问答涵盖原理、工程实践、权衡边界、常见误区与失败场景，帮助系统掌握考点，从容应对面试。
keywords:
  - 灾难性遗忘
  - Catastrophic Forgetting
  - LoRA
category: fundamentals
tags:
  - 灾难性遗忘
  - Catastrophic Forgetting
  - LoRA
difficulty: 中级
status: reviewed
updated: 2026-07-29
head:
  - - meta
    - name: robots
      content: index,follow
  - - meta
    - property: og:title
      content: 什么是灾难性遗忘（Catastrophic Forgetting）？如何解决
  - - meta
    - property: og:description
      content: 解释模型学习新任务时遗忘旧知识的问题，并对比各类缓解方案。
---

# 什么是灾难性遗忘（Catastrophic Forgetting）？如何解决？

## 考察点

解释模型学习新任务时遗忘旧知识的问题，并对比各类缓解方案。

## 参考答案

灾难性遗忘指模型学习新任务时遗忘旧任务知识。常用解法：混合训练（效果好成本高）、正则化（如 EWC，效果一般）、LoRA 微调（推荐）、持续学习。

LoRA 的优势：只训练约 0.1% 参数不破坏原模型，可同时保留多个适配器推理时动态切换，生产环境首选。

## 深入追问

追问会聚焦在概念的边界、成本权衡与实际生产中的失效场景，考察是否真正理解了机制而不仅是背结论。

## 常见误区

- 盲目全量微调导致原有中文/通用能力大幅下降。
- 把 LoRA 当成万能方案，忽略低秩瓶颈对某些任务的限制。

## 参考资料

- [LoRA: Low-Rank Adaptation of Large Language Models](https://arxiv.org/abs/2106.09685)

**相关题目：**
- [emergent-abilities](/question-bank/fundamentals/emergent-abilities)

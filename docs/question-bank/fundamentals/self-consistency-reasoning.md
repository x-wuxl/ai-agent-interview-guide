---
title: 什么是 Self-Consistency？如何提升推理准确率？
slug: self-consistency-reasoning
description: 什么是 Self-Consistency？如何提升推理准确率？问答涵盖原理、工程实践、权衡边界、常见误区与失败场景，帮助系统掌握考点，从容应对面试。
keywords:
  - Self-Consistency
  - 多次推理
  - 投票
category: fundamentals
tags:
  - Self-Consistency
  - 多次推理
  - 投票
difficulty: 高级
status: reviewed
updated: 2026-07-29
head:
  - - meta
    - name: robots
      content: index,follow
  - - meta
    - property: og:title
      content: 什么是 Self-Consistency？如何提升推理准确率
  - - meta
    - property: og:description
      content: 说明多次推理投票的原理、收益与成本权衡。
---

# 什么是 Self-Consistency？如何提升推理准确率？

## 考察点

说明多次推理投票的原理、收益与成本权衡。

## 参考答案

Self-Consistency 多次推理 + 投票选最优解，利用“正确答案路径多、错误路径单一”的特点。GSM8K 上从 65% 提升到 83%（+18%）。

优化：加权投票（按推理质量打分）、早停（达到一定一致性即停止）、并行推理降低延迟。成本是 N 次 API 调用，建议只在高价值任务使用，且 Temperature 需大于 0。

## 深入追问

追问会聚焦在概念的边界、成本权衡与实际生产中的失效场景，考察是否真正理解了机制而不仅是背结论。

## 常见误区

- 把 Temperature 设为 0 导致多次推理结果完全相同，投票失效。
- 不加区分地对所有请求做 N 次推理，成本失控。

## 参考资料

- [Self-Consistency Improves Chain of Thought Reasoning](https://arxiv.org/abs/2203.11171)

**相关题目：**
- [chain-of-thought-cot](/question-bank/fundamentals/chain-of-thought-cot)
- [sampling-parameters-top-p-top-k](/question-bank/fundamentals/sampling-parameters-top-p-top-k)

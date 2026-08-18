---
title: 什么是 Transformer？为什么要引入 Transformer？
slug: transformer-intro-self-attention
description: 什么是 Transformer？为什么要引入 Transformer？问答涵盖原理、工程实践、权衡边界、常见误区与失败场景，帮助系统掌握考点，从容应对面试。
keywords:
  - Transformer
  - Self-Attention
  - 多头注意力
category: fundamentals
tags:
  - Transformer
  - Self-Attention
  - 多头注意力
  - 位置编码
difficulty: 高级
status: reviewed
updated: 2026-07-29
head:
  - - meta
    - name: robots
      content: index,follow
  - - meta
    - property: og:title
      content: 什么是 Transformer？为什么要引入 Transformer
  - - meta
    - property: og:description
      content: 说明 Transformer 相较 RNN/LSTM 解决的核心问题及其四大创新机制。
---

# 什么是 Transformer？为什么要引入 Transformer？

## 考察点

说明 Transformer 相较 RNN/LSTM 解决的核心问题及其四大创新机制。

## 参考答案

Transformer 是基于自注意力机制的序列模型，解决 RNN/LSTM 三大问题：串行计算（无法并行）、长程依赖（梯度消失/爆炸）、信息瓶颈（压缩到隐状态）。

核心创新：① Self-Attention（每个 token 都能“看到”所有 token，复杂度 O(n²) 但可并行）；② Multi-Head Attention（多个头捕捉不同关系）；③ 位置编码（sin/cos 注入序列位置）；④ 残差连接 + Layer Norm（稳定训练）。

## 深入追问

追问会聚焦在概念的边界、成本权衡与实际生产中的失效场景，考察是否真正理解了机制而不仅是背结论。

## 常见误区

- 只记得 O(n²) 复杂度，忽略自注意力带来的可并行性这一关键收益。
- 把位置编码当作可有可无，实际上它提供了序列顺序信息。

## 参考资料

- [Attention Is All You Need](https://arxiv.org/abs/1706.03762)

**相关题目：**

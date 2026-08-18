---
title: BERT 和 GPT 有什么区别？各自适合什么任务？
slug: bert-vs-gpt
description: BERT 和 GPT 有什么区别？各自适合什么任务？问答涵盖原理、工程实践、权衡边界、常见误区与失败场景，帮助系统掌握考点，从容应对面试。
keywords:
  - BERT
  - GPT
  - 预训练模型
category: fundamentals
tags:
  - BERT
  - GPT
  - 预训练模型
  - Decoder-only
difficulty: 中级
status: reviewed
updated: 2026-07-29
head:
  - - meta
    - name: robots
      content: index,follow
  - - meta
    - property: og:title
      content: BERT 和 GPT 有什么区别？各自适合什么任务
  - - meta
    - property: og:description
      content: 从注意力方向与架构角度对比 BERT 与 GPT，并说明现代 LLM 的选型趋势。
---

# BERT 和 GPT 有什么区别？各自适合什么任务？

## 考察点

从注意力方向与架构角度对比 BERT 与 GPT，并说明现代 LLM 的选型趋势。

## 参考答案

BERT 是 Encoder-only（双向注意力，适合分类/NER/问答等理解任务）；GPT 是 Decoder-only（单向注意力，自回归生成，适合文本/对话/代码生成）。核心区别在于注意力方向：BERT 看全文，GPT 只看前面的 token。

现代 LLM 主流是 Decoder-only（GPT-4/Claude/LLaMA），因为生成能力更通用，可通过 Prompt 实现理解任务。

## 深入追问

追问会聚焦在概念的边界、成本权衡与实际生产中的失效场景，考察是否真正理解了机制而不仅是背结论。

## 常见误区

- 把模型按参数规模而非架构能力归因，忽视架构差异。
- 误以为 Encoder-only 无法生成，Decoder-only 无法理解。

## 参考资料

- [BERT 论文](https://arxiv.org/abs/1810.04805)
- [Illustrating Reinforcement Learning from Human Feedback（GPT 参考）](https://huggingface.co/blog/rlhf)

**相关题目：**
- [transformer-intro-self-attention](/question-bank/fundamentals/transformer-intro-self-attention)

---
title: 全量微调 vs 参数高效微调（PEFT）有什么区别？
slug: full-finetune-vs-peft
description: 全量微调 vs 参数高效微调（PEFT）有什么区别？问答涵盖原理、工程实践、权衡边界、常见误区与失败场景，帮助系统掌握考点，从容应对面试。
keywords:
  - 微调
  - Fine-tuning
  - LoRA
category: fundamentals
tags:
  - 微调
  - Fine-tuning
  - LoRA
  - PEFT
difficulty: 中级
status: reviewed
updated: 2026-07-29
head:
  - - meta
    - name: robots
      content: index,follow
  - - meta
    - property: og:title
      content: 全量微调 vs 参数高效微调（PEFT）有什么区别
  - - meta
    - property: og:description
      content: 对比全量微调与 PEFT 的成本、效果与选择决策。
---

# 全量微调 vs 参数高效微调（PEFT）有什么区别？

## 考察点

对比全量微调与 PEFT 的成本、效果与选择决策。

## 参考答案

全量微调更新 100% 参数（效果好但成本高）；PEFT 只更新 0.1%-1% 参数（效果接近全量，成本低）。PEFT 主要方法：LoRA（推荐）、Adapter、Prompt Tuning、Prefix Tuning。

以 7B 模型为例：全量微调约需 80GB 显存，LoRA 约 20GB。选择：知识更新快/需引用溯源 → RAG；固定格式/风格迁移 → 微调；复杂场景 → RAG + 微调结合。

## 深入追问

追问会聚焦在概念的边界、成本权衡与实际生产中的失效场景，考察是否真正理解了机制而不仅是背结论。

## 常见误区

- 把微调当作“跟上新知识”的默认手段，而知识型更新更适合 RAG。
- 忽略全量微调的灾难性遗忘与显存占用成本。

## 参考资料

- [LoRA: Low-Rank Adaptation of Large Language Models](https://arxiv.org/abs/2106.09685)

**相关题目：**
- [catastrophic-forgetting-lora](/question-bank/fundamentals/catastrophic-forgetting-lora)
- [rag-troubleshooting-hallucination](/question-bank/rag/rag-troubleshooting-hallucination)

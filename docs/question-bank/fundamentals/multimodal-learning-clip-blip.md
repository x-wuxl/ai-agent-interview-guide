---
title: 什么是多模态学习？CLIP 和 BLIP 分别是什么？
slug: multimodal-learning-clip-blip
description: 什么是多模态学习？CLIP 和 BLIP 分别是什么？问答涵盖原理、工程实践、权衡边界、常见误区与失败场景，帮助系统掌握考点，从容应对面试。
keywords:
  - 多模态
  - CLIP
  - BLIP
category: fundamentals
tags:
  - 多模态
  - CLIP
  - BLIP
  - VLM
difficulty: 高级
status: reviewed
updated: 2026-07-29
head:
  - - meta
    - name: robots
      content: index,follow
  - - meta
    - property: og:title
      content: 什么是多模态学习？CLIP 和 BLIP 分别是什么
  - - meta
    - property: og:description
      content: 说明多模态学习的含义，并对比 CLIP、BLIP 与 VLM 的能力差异。
---

# 什么是多模态学习？CLIP 和 BLIP 分别是什么？

## 考察点

说明多模态学习的含义，并对比 CLIP、BLIP 与 VLM 的能力差异。

## 参考答案

多模态学习让模型同时理解图像、文本、音频、视频等。CLIP 用对比学习把图文对齐到同一向量空间，支持跨模态检索但不能生成文本；BLIP 在 CLIP 基础上增加生成能力，支持图文理解与生成；VLM（如 GPT-4V/LLaVA）能看图 + 文字理解并生成回答。

应用：OCR 增强、图表分析、商品识别、文档理解、视觉问答。挑战：模态对齐（对比学习）、模态融合（交叉注意力）、数据获取。

## 深入追问

追问会聚焦在概念的边界、成本权衡与实际生产中的失效场景，考察是否真正理解了机制而不仅是背结论。

## 常见误区

- 把 CLIP 当成能“看图写话”的生成模型，实际它主要做对齐与检索。
- 混淆多模态检索与多模态生成的能力边界。

## 参考资料

- [CLIP：Learning Transferable Visual Models From Natural Language Supervision](https://arxiv.org/abs/2103.00020)
- [BLIP：Bootstrapping Language-Image Pre-training](https://arxiv.org/abs/2201.12086)

**相关题目：**
- [multimodal-input-processing](/question-bank/fundamentals/multimodal-input-processing)

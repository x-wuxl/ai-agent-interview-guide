---
title: 如何评估 LLM 的输出质量？有哪些评估指标？
slug: llm-output-evaluation-metrics
description: 如何评估 LLM 的输出质量？有哪些评估指标？问答涵盖原理、工程实践、权衡边界、常见误区与失败场景，帮助系统掌握考点，从容应对面试。
keywords:
  - LLM 评估
  - RAGAS
  - BLEU
category: evaluation
tags:
  - LLM 评估
  - RAGAS
  - BLEU
  - ROUGE
  - BERTScore
difficulty: 中级
status: reviewed
updated: 2026-07-29
head:
  - - meta
    - name: robots
      content: index,follow
  - - meta
    - property: og:title
      content: 如何评估 LLM 的输出质量？有哪些评估指标
  - - meta
    - property: og:description
      content: 梳理自动评估与人工评估指标，并介绍 RAG 场景的专用评估框架。
---

# 如何评估 LLM 的输出质量？有哪些评估指标？

## 考察点

梳理自动评估与人工评估指标，并介绍 RAG 场景的专用评估框架。

## 参考答案

自动评估：BLEU（机器翻译）、ROUGE（摘要）、BERTScore（语义相似度，推荐）、Perplexity（语言模型质量）。人工评估维度：相关性、准确性、流畅性、完整性。

RAG 系统可用 RAGAS 框架评估：忠实度（Faithfulness）、答案相关性（Answer Relevancy）、上下文召回率（Context Recall）和上下文精确率（Context Precision）。

## 深入追问

追问会聚焦在概念的边界、成本权衡与实际生产中的失效场景，考察是否真正理解了机制而不仅是背结论。

## 常见误区

- 只拿文本相似度指标衡量开放式问答，无法反映语义层面的对错。
- 全人工评估导致成本高、尺度不稳定；全自动又忽略主观体验。

## 参考资料

- [RAGAS: Automated Evaluation of Retrieval Augmented Generation](https://arxiv.org/abs/2309.15217)
- [BERTScore 论文](https://arxiv.org/abs/1904.09675)

**相关题目：**
- [rag-evaluation-ragas](/question-bank/rag/rag-evaluation-ragas)
- [llm-hallucination-types-mitigation](/question-bank/fundamentals/llm-hallucination-types-mitigation)

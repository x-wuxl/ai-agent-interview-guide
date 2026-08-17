---
title: 什么是上下文压缩？如何减少 RAG 的无效 Token？
slug: context-compression
category: RAG
subcategory: 上下文优化
tags:
  - 上下文压缩
  - Token优化
  - LLMLingua
  - Lost in the Middle
difficulty: 高级
variants:
  - 检索返回的文档太多无关内容怎么处理？
  - 如何在不损失质量的前提下减少 RAG 的 Token 消耗？
key_points:
  - 上下文压缩是从检索结果中提取最相关信息，减少给 LLM 的无效输入。
  - 常见方法包括 LLM 提取、Embedding 过滤、Rerank + Top-K 选择和压缩工具。
  - 压缩目标不是越短越好，而是在保留证据的前提下降低噪声和成本。
status: published
date: 2026-06-21
updated: 2026-07-05
source:
  - raw_data/20
  - cleaned_data/RAG_检索增强生成
related:
  - hybrid-search-rerank
  - semantic-chunking
roadmap: rag-optimization
draft: false
---

## 面试速答

::: tip 面试速答
上下文压缩是从检索结果中提取最相关片段，减少 LLM 输入里的无效 token。它可以降低成本、减少噪声，并缓解长上下文中关键信息被淹没的问题。[源]
:::

常见做法包括：基于 LLM 的句子提取、基于 Embedding 的相似度过滤、Rerank + Top-K 精选，以及 LLMLingua 这类 prompt 压缩工具。[源]

## 核心考点

- LLM 提取：只保留与问题相关的句子。[源]
- Embedding 过滤：低相似度片段直接丢弃。[源]
- Rerank + Top-K：先精排，再取少量高相关片段。[源]
- Prompt 压缩：识别关键 token，去掉冗余内容。[源]
- Lost in the Middle：长上下文中间部分可能被模型关注较少。[源]

## 原理解析

RAG 很容易把“检索到的内容”误当成“应该全部喂给模型的内容”。[推理] 但检索结果里常有重复、无关、过长或互相冲突的片段。上下文越长，成本越高，噪声也越大。[推理]

上下文压缩的目标是保留回答所需证据，删除冗余内容。它不是摘要全部文档，而是围绕当前问题做定向裁剪。[推理]

## 工程实践

一个稳妥流程是：[推理]

1. 先通过混合检索召回候选。
2. 用 Rerank 精排，取 top-3/top-5。
3. 对每个 chunk 提取和问题直接相关的句子。
4. 保留来源 metadata，方便答案引用。
5. 如果仍然过长，再用压缩工具或模型做二次压缩。

::: warning 踩坑提醒
压缩不能丢引用和关键限定条件。比如时间、版本、否定词、例外条件一旦被删，答案可能变得错误。[推理]
:::

## 示例代码

```python
def compress_context(question, retrieved_chunks, reranker):
    ranked = reranker.rank(question, retrieved_chunks)
    selected = ranked[:3]
    compressed = []
    for chunk in selected:
        sentences = split_sentences(chunk.text)
        kept = [s for s in sentences if similarity(embed(question), embed(s)) > 0.55]
        compressed.append({"source": chunk.source, "text": " ".join(kept)})
    return compressed
```

## 面试表达话术

简答版：上下文压缩是把检索结果中和问题最相关的内容提出来，减少无效 token 和噪声。[源]

详答版：我会先 rerank 精排，再选 top-k，然后对每个 chunk 做句子级提取或 embedding 过滤。必要时用 LLMLingua 这类工具压缩 prompt，但保留来源和关键限定条件。[源][推理]

加分版：压缩不是为了短，而是为了证据密度更高。评估时要同时看成本、延迟、答案正确性和引用完整性，不能只看 token 下降比例。[推理]

## 常见追问

**追问 1：上下文压缩会不会损失答案质量？**

会有风险。[推理] 如果压缩删掉关键证据、限定条件或引用来源，答案会变差。所以要用真实 QA 集评估压缩前后的质量。

**追问 2：LLMLingua 的核心思想是什么？**

源材料描述为用小模型识别 prompt 中关键 token，压缩掉不重要但消耗 token 的内容，同时保留对答案贡献大的信息。[源]

## 延伸阅读

- 建议继续阅读：`hybrid-search-rerank`，理解为什么压缩前要先精排。
- 建议继续阅读：`semantic-chunking`，理解切分阶段如何减少后续压缩压力。

### 事实清单 / 规格表

| 陈述 | 来源 | 核验状态 |
| --- | --- | --- |
| 上下文压缩是从检索结果中提取最相关片段，减少 LLM 输入 | [源] cleaned_data/RAG_检索增强生成 | 已抽检 |
| 方法包括 LLM 提取、Embedding 过滤、Rerank + Top-K | [源] cleaned_data/RAG_检索增强生成 | 已抽检 |
| tokens 降低比例、成本降低比例、Late Chunking 提升数字为源材料经验项 | [源] cleaned_data/RAG_检索增强生成、raw_data/20 | 待外部核验 |

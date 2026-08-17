---
title: RAG 效果差如何排查？如何降低幻觉？
slug: rag-troubleshooting-hallucination
category: RAG
subcategory: 故障排查
tags:
  - RAG排查
  - 幻觉治理
  - 召回
  - Rerank
difficulty: 高级
variants:
  - RAG 回答不准确应该从哪里查？
  - 如何系统性降低 RAG 幻觉？
key_points:
  - RAG 效果差要按召回、排序、生成三层定位，而不是直接调 prompt。
  - 常见优化链路是 query rewrite、hybrid search、rerank、context compression。
  - 幻觉可分为检索幻觉、融合幻觉、过度推理幻觉和记忆幻觉。
status: published
date: 2026-06-21
updated: 2026-07-05
source:
  - raw_data/03
  - cleaned_data/RAG_检索增强生成
related:
  - query-rewriting-hyde
  - hybrid-search-rerank
  - context-compression
roadmap: rag-optimization
draft: false
---

## 面试速答

::: tip 面试速答
RAG 效果差要按三层排查：召回层看有没有找对资料，排序层看相关资料有没有排到前面，生成层看模型有没有忠实使用上下文。[源]
:::

降低幻觉不能只靠 prompt。更稳的组合是 query rewrite 扩展用户问题、hybrid search 提升召回、rerank 精排证据、context compression 去掉噪声，再用低温度和忠实性评估监控生成质量。[源]

## 核心考点

- 召回问题：embedding、chunk、query rewrite、hybrid search 都可能影响是否召回正确证据。[源]
- 排序问题：召回到了不等于排在前面，通常需要 rerank。[源]
- 生成问题：上下文太长、噪声太多、提示约束弱都会导致不忠实回答。[源]
- 幻觉分类：检索幻觉、融合幻觉、过度推理幻觉、记忆幻觉。[源]
- 评估闭环：用 Faithfulness 等指标监控答案是否受上下文支撑。[源]

## 原理解析

RAG 的错误通常不是单点错误，而是链路错误。[推理] 如果召回阶段没找到答案，生成阶段再强也只能猜；如果召回到了但排序靠后，模型看到的上下文仍然可能是噪声；如果证据充分但 prompt 没有限制，模型可能把参数记忆和检索证据混在一起。[推理]

所以排查顺序应该从左到右：先看检索结果，再看排序结果，最后看生成输出。这样能避免一上来改 prompt，却掩盖了真正的召回问题。[推理]

幻觉治理的目标不是让模型“更谨慎”这么抽象，而是让模型只能在证据范围内回答，并且当证据不足时明确拒答或要求补充信息。[推理]

## 工程实践

建议用一组带标准答案和标准证据的 QA 集做排查：[推理]

1. 对每个问题记录 top-k 召回文档，检查正确证据是否出现。
2. 对召回结果做 rerank，检查正确证据是否进入最终上下文。
3. 对最终 prompt 做快照，检查证据是否过长、重复或互相冲突。
4. 对答案做忠实性检查，标出没有证据支撑的句子。
5. 按错误归因回改 chunk、query rewrite、hybrid search、rerank 或 prompt。

::: warning 踩坑提醒
不要只看最终答案准确率。RAG 要保留中间链路日志，否则无法判断错误来自没召回、没排好，还是生成阶段过度发挥。[推理]
:::

## 示例代码

```python
def debug_rag_answer(question, expected_evidence, retriever, reranker, generator):
    recalled = retriever.search(question, top_k=20)
    recall_hit = any(doc.id in expected_evidence for doc in recalled)

    ranked = reranker.rank(question, recalled)[:5]
    rank_hit = any(doc.id in expected_evidence for doc in ranked)

    answer = generator.generate(question, context=ranked)
    unsupported = find_unsupported_claims(answer, ranked)

    return {
        "recall_hit": recall_hit,
        "rank_hit": rank_hit,
        "unsupported_claims": unsupported,
        "answer": answer,
    }
```

## 面试表达话术

简答版：我会按召回、排序、生成三层排查 RAG，而不是直接调 prompt。[源]

详答版：先看正确证据是否被召回；如果召回到了，再看 rerank 后是否进入最终上下文；如果上下文没问题，再看生成是否忠实引用证据。优化上常用 query rewrite、hybrid search、rerank 和 context compression 组合。[源]

加分版：我会把幻觉分型处理。检索幻觉优先修召回，融合幻觉优先处理上下文冲突，过度推理幻觉加强证据约束，记忆幻觉则要求模型只基于上下文回答并在证据不足时拒答。[源][推理]

## 常见追问

**追问 1：RAG 明明检索到了正确文档，为什么答案还是错？**

可能是正确文档没有排到最终上下文，也可能是上下文太长导致关键证据被噪声淹没，还可能是模型没有被约束为只基于证据回答。[推理]

**追问 2：如何判断是不是召回问题？**

把检索 top-k 结果直接打印出来，对照标准证据。如果正确证据完全没出现，优先修 embedding、chunk、query rewrite 或混合检索，而不是调生成模型。[源][推理]

## 延伸阅读

- 建议继续阅读：`query-rewriting-hyde`，理解如何改善用户问题表达不足带来的召回问题。
- 建议继续阅读：`hybrid-search-rerank`，理解召回和排序为什么要分层优化。
- 建议继续阅读：`context-compression`，理解如何减少生成阶段噪声。

### 事实清单 / 规格表

| 陈述 | 来源 | 核验状态 |
| --- | --- | --- |
| RAG 排查可分为召回、排序、生成三层 | [源] cleaned_data/RAG_检索增强生成、raw_data/03 | 已抽检 |
| 常见优化组合是 query rewrite、hybrid search、rerank、context compression | [源] cleaned_data/RAG_检索增强生成、raw_data/03 | 已抽检 |
| 源材料中的准确率提升数字为经验项 | [源] cleaned_data/RAG_检索增强生成 | 待外部核验 |

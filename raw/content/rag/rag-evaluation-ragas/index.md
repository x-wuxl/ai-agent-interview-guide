---
title: 如何评估 RAG 系统？RAGAS 的核心指标有哪些？
slug: rag-evaluation-ragas
category: RAG
subcategory: 评估体系
tags:
  - RAG评估
  - RAGAS
  - Faithfulness
  - Context Precision
difficulty: 高级
variants:
  - RAGAS 用哪些指标评估 RAG？
  - 如何设计 RAG 的离线评测集？
key_points:
  - RAG 评估要拆成答案质量和检索质量两部分，不能只看最终回答。
  - RAGAS 常见指标包括 Faithfulness、Answer Relevancy、Context Recall、Context Precision。
  - 评估要服务于定位问题：召回差、排序差、上下文噪声大还是生成不忠实。
status: published
date: 2026-06-21
updated: 2026-07-05
source:
  - raw_data/20
  - raw_data/03
related:
  - rag-troubleshooting-hallucination
  - context-compression
roadmap: rag-optimization
draft: false
---

## 面试速答

::: tip 面试速答
评估 RAG 不能只看答案对不对，还要看检索上下文是否召回了正确证据、上下文噪声是否太多、答案是否忠实于上下文。RAGAS 常见指标包括 Faithfulness、Answer Relevancy、Context Recall 和 Context Precision。[源]
:::

这几个指标分别对应不同问题：Faithfulness 看答案有没有上下文支撑，Answer Relevancy 看回答是否切题，Context Recall 看该召回的证据有没有召回，Context Precision 看召回上下文里有多少是有用证据。[源][推理]

## 核心考点

- Faithfulness：答案中的陈述是否能被上下文支持。[源]
- Answer Relevancy：答案是否回应了用户问题。[源]
- Context Recall：标准答案需要的证据是否被召回。[源]
- Context Precision：检索上下文中相关证据的比例和排序质量。[源]
- 评估闭环：指标要能反向指导改 chunk、检索、rerank、压缩或 prompt。[推理]

## 原理解析

RAG 系统由检索和生成两部分组成，单一“答案准确率”不足以定位问题。[推理] 如果答案错了，可能是没有召回证据，也可能是召回了但上下文噪声太多，还可能是证据充分但模型生成时没有忠实引用。[推理]

RAGAS 的价值在于把评估拆成可诊断的维度。[源][推理] 检索相关指标帮助判断知识是否进了上下文，生成相关指标帮助判断模型是否基于上下文正确回答。

评估集最好包含问题、参考答案、参考证据或标准上下文。只有这样，Context Recall 和 Context Precision 才能真正服务于检索链路优化。[推理]

## 工程实践

一个实用的 RAG 评估流程是：[推理]

1. 建立覆盖核心业务场景的 QA 集。
2. 为每个问题标注参考答案和必要证据。
3. 运行当前 RAG，保存检索上下文、最终 prompt 和答案。
4. 计算 Faithfulness、Answer Relevancy、Context Recall、Context Precision。
5. 按指标归因：召回低修 chunk/检索，precision 低修 rerank/压缩，faithfulness 低修 prompt/生成约束。

::: warning 踩坑提醒
不要把 RAGAS 分数当成唯一上线门槛。它适合做趋势监控和问题定位，但关键业务答案仍需要人工抽检和线上反馈闭环。[推理]
:::

## 示例代码

```python
def classify_rag_failure(metrics):
    if metrics["context_recall"] < 0.8:
        return "召回不足：优先检查 chunk、embedding、query rewrite 或 hybrid search"
    if metrics["context_precision"] < 0.8:
        return "上下文噪声高：优先检查 rerank、top-k 和 context compression"
    if metrics["faithfulness"] < 0.8:
        return "生成不忠实：优先检查 prompt 约束、引用要求和拒答策略"
    if metrics["answer_relevancy"] < 0.8:
        return "回答不切题：优先检查问题理解和答案结构"
    return "当前样本未暴露明显 RAG 链路问题"
```

## 面试表达话术

简答版：RAG 评估要拆开看检索质量和生成质量，RAGAS 常见指标是 Faithfulness、Answer Relevancy、Context Recall、Context Precision。[源]

详答版：Context Recall 和 Context Precision 更偏检索诊断，Faithfulness 和 Answer Relevancy 更偏生成诊断。答案错了以后，我会用这些指标判断问题来自召回、排序、上下文噪声还是生成不忠实。[源][推理]

加分版：我不会只追一个总分，而会把评估接到修复动作上：recall 低改召回，precision 低改 rerank 和压缩，faithfulness 低改 prompt 约束和拒答策略。[推理]

## 常见追问

**追问 1：Context Recall 和 Context Precision 有什么区别？**

Context Recall 关注该召回的证据有没有被召回；Context Precision 关注召回上下文里有多少是相关且排序靠前的证据。[源][推理]

**追问 2：Faithfulness 高是不是答案一定正确？**

不一定。[推理] Faithfulness 只说明答案受给定上下文支撑；如果上下文本身错了或缺证据，答案仍可能不符合真实世界事实。

## 延伸阅读

- 建议继续阅读：`rag-troubleshooting-hallucination`，理解评估指标如何指导排查。
- 建议继续阅读：`context-compression`，理解 Context Precision 低时如何减少噪声。

### 事实清单 / 规格表

| 陈述 | 来源 | 核验状态 |
| --- | --- | --- |
| RAGAS 常见指标包括 Faithfulness、Answer Relevancy、Context Recall、Context Precision | [源] raw_data/20、raw_data/03 | 已抽检 |
| 源材料中给出的指标阈值为经验阈值 | [源] raw_data/20 | 待外部核验 |
| RAGAS 分数适合趋势监控和问题定位，不应替代人工抽检 | [推理] | 待人工抽检 |

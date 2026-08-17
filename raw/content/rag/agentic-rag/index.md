---
title: 什么是 Agentic RAG？它和普通 RAG 有什么区别？
slug: agentic-rag
category: RAG
subcategory: Agentic RAG
tags:
  - Agentic RAG
  - 多跳检索
  - 检索策略
  - Agent
difficulty: 高级
variants:
  - Agent 如何决定是否检索和检索几轮？
  - Agentic RAG 适合什么场景？
key_points:
  - Agentic RAG 让 Agent 动态决定是否检索、检索什么、是否继续检索。
  - 它适合复杂问题、多跳问题和需要实时信息的问题。
  - 工程上必须设置轮次上限、质量评估和停止条件，避免无限循环。
status: published
date: 2026-06-21
updated: 2026-07-05
source:
  - raw_data/20
  - cleaned_data/RAG_检索增强生成
related:
  - rag-basics
  - graphrag
  - ai-agent-core-components
roadmap: rag-advanced
draft: false
---

## 面试速答

::: tip 面试速答
Agentic RAG 是把固定的“检索一次再生成”改成由 Agent 动态决策：是否需要检索、用什么检索策略、是否把复杂问题拆成子问题，以及检索结果是否足够回答。[源]
:::

普通 RAG 更像静态流水线，Agentic RAG 更像带反馈环的检索决策系统。它适合多跳推理、信息不足判断、实时搜索和复杂任务分解。[源][推理]

## 核心考点

- 动态检索：Agent 判断当前问题是否需要外部知识。[源]
- 策略选择：可以选择知识库检索、实时搜索或多轮检索。[源]
- 问题分解：复杂问题可拆成多个子问题分别检索。[源]
- 充分性评估：每轮检索后判断证据是否足够回答。[源]
- 停止条件：需要最大轮次限制，避免无限循环。[源]

## 原理解析

普通 RAG 通常假设每个问题都走同一条链路：检索、拼上下文、生成答案。[推理] 但真实问题并不总是这样。有些问题模型本身能答，有些问题需要最新信息，有些问题必须先拆解再逐步检索。[源][推理]

Agentic RAG 的核心变化是把“检索”变成可决策动作。Agent 先判断自己是否掌握足够信息；如果不够，就选择检索工具，拿到结果后再评估是否需要继续检索。[源]

多跳问题中，上一轮检索结果还可以成为下一轮检索输入。例如先查某个概念的定义，再用定义里的实体继续查关联信息。[源][推理]

## 工程实践

Agentic RAG 的工程重点是可控性：[推理]

1. 明确工具集合，比如向量库检索、关键词搜索、Web 搜索、图谱查询。
2. 给每个工具定义输入、输出和失败处理。
3. 每轮检索后做 evidence sufficiency 判断。
4. 设置最大轮次，例如源材料提到用 3 轮上限防止无限循环。[源]
5. 保留每轮决策日志，便于排查错误和评估成本。

::: warning 踩坑提醒
Agentic RAG 的风险是链路变长、成本变高、行为更难复现。上线前要把最大轮次、超时、工具失败降级和最终拒答规则写清楚。[推理]
:::

## 示例代码

```python
def agentic_rag(question, agent, tools, max_rounds=3):
    evidence = []
    for _ in range(max_rounds):
        decision = agent.plan(question=question, evidence=evidence)
        if decision.action == "answer":
            return agent.answer(question, evidence)
        if decision.action == "retrieve":
            result = tools[decision.tool].run(decision.query)
            evidence.extend(result.documents)
            continue
        if decision.action == "stop":
            break
    return agent.answer_or_abstain(question, evidence)
```

## 面试表达话术

简答版：Agentic RAG 是让 Agent 决定检索策略和检索轮次，而不是每个问题都固定检索一次。[源]

详答版：它会先判断信息是否足够，不够就选择检索工具；复杂问题可以拆成子问题，多轮检索后再评估证据是否足够。工程上一定要有最大轮次和停止条件。[源]

加分版：我会把 Agentic RAG 用在复杂、多跳、实时性强的问题上，而不是替换所有 RAG 场景。简单稳定 FAQ 用普通 RAG 或语义缓存更便宜、更可控。[推理]

## 常见追问

**追问 1：Agentic RAG 为什么更容易失控？**

因为它引入了循环、工具选择和中间决策。[推理] 如果没有轮次上限、超时和充分性判断，Agent 可能反复检索，导致成本和延迟不可控。

**追问 2：Agentic RAG 和 Self-RAG 有什么关系？**

源材料里 Self-RAG 强调模型判断是否需要检索并评价检索质量；Agentic RAG 可以把这种自我判断扩展成更完整的工具决策和多轮检索流程。[源][推理]

## 延伸阅读

- 建议继续阅读：`rag-basics`，先建立普通 RAG 的基础链路。
- 建议继续阅读：`graphrag`，理解复杂关系问题为什么需要更强的检索结构。
- 建议继续阅读：`ai-agent-core-components`，理解 Agent 的规划、工具和记忆组件。

### 事实清单 / 规格表

| 陈述 | 来源 | 核验状态 |
| --- | --- | --- |
| Agentic RAG 由 Agent 决定检索策略、是否回答、是否继续检索 | [源] cleaned_data/RAG_检索增强生成 | 已抽检 |
| 源材料提到最大 3 轮用于避免无限循环 | [源] cleaned_data/RAG_检索增强生成 | 已抽检 |
| 源材料中的准确率提升数字为经验项 | [源] cleaned_data/RAG_检索增强生成 | 待外部核验 |

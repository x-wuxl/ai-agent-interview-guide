---
title: ReAct 模式是什么？完整流程是什么？
slug: react-pattern-flow
category: Agent
subcategory: 设计模式
tags:
  - ReAct
  - 推理行动循环
  - 设计模式
difficulty: 中级
variants:
  - ReAct 和 Plan-and-Execute 有什么区别？
  - ReAct 循环中如何防止死循环？
key_points:
  - ReAct 是 Reasoning + Acting。
  - 典型循环是 Thought -> Action -> Observation -> Final Answer。
  - ReAct 适合需要多步推理和外部工具的探索性任务。
status: published
date: 2026-06-21
updated: 2026-07-05
source:
  - raw_data/06
  - raw_data/22
  - cleaned_data/Agent_智能体架构
related:
  - agent-loop-prevention
  - plan-and-execute-vs-react
roadmap: agent-foundation
draft: false
---

## 面试速答

::: tip 面试速答
ReAct 是 Reasoning + Acting，也就是让模型在“思考、行动、观察”之间循环：先用 Thought 分析当前状态，再用 Action 调用工具，接着读取 Observation，并重复这个过程，直到可以输出 Final Answer。[源]
:::

它的价值是把推理过程和外部工具接起来，适合搜索、数据库查询、调试、信息收集这类需要边看结果边调整下一步的任务。[源]

## 核心考点

- Thought：模型说明当前判断和下一步意图。[源]
- Action：模型选择工具并给出参数。[源]
- Observation：系统把工具执行结果返回给模型。[源]
- Final Answer：模型在信息足够时结束循环并给出答案。[源]
- 风险：长链路可能上下文漂移、串行延迟高、规划与执行耦合。[源]

## 原理解析

ReAct 的关键是“观察会改变下一步”。[推理] 传统 Chain 是 Input -> Step A -> Step B -> Output，中间错了往往没有恢复机会。ReAct 则把工具结果重新放回上下文，让模型根据新观察继续推理。[源]

但 ReAct 也不是万能模式。raw_data/22 明确指出它有三个典型缺陷：上下文漂移、高延迟、规划与执行耦合。[源] 长任务里每一步 Thought 都可能只追求局部最优；多个无依赖工具调用也会被串行化；同一个 Prompt 同时负责“决定做什么”和“填工具参数”，认知负担更高。[源]

## 工程实践

ReAct 的工程重点不是把 Prompt 写得很长，而是控制循环质量：[推理]

- 限制最大轮次，避免无限 Thought/Action。
- 为工具参数做 schema 校验，避免幻觉参数直接进入执行层。
- 记录 trace，包括每轮 Thought、Action、Observation、耗时和错误。
- 对重复工具调用做去重，例如同一工具 + 同一参数连续失败时停止。
- 把最终答案生成和中间工具日志分开，避免把脏日志直接暴露给用户。

## 示例代码

```python
def react_loop(question, llm, tools, max_steps=8):
    transcript = [{"role": "user", "content": question}]

    for _ in range(max_steps):
        step = llm.plan_next(transcript)
        if step.type == "final":
            return step.answer

        tool = tools[step.tool_name]
        observation = tool.run(step.arguments)
        transcript.append({
            "thought": step.thought,
            "action": step.tool_name,
            "arguments": step.arguments,
            "observation": observation,
        })

    return "未完成：达到最大 ReAct 轮次。"
```

## 面试表达话术

简答版：ReAct 就是 Thought -> Action -> Observation 的循环，让 LLM 一边推理一边调用工具。[源]

详答版：它适合信息不确定、需要边查边判断的任务。比如搜索、数据库查询、调试，模型不能一次性知道答案，就通过工具观察结果，再决定下一步。[源]

加分版：ReAct 的短板是长链路容易漂移、天然串行、规划和参数填充耦合。所以生产里我会配最大轮次、工具去重、trace 监控；对步骤明确的任务，会考虑 Plan-and-Execute 或 REWOO。[源]

## 常见追问

**追问 1：ReAct 和 Chain-of-Thought 是一回事吗？**

不是。[推理] Chain-of-Thought 主要强调推理过程，ReAct 还包含 Action 和 Observation，也就是把外部工具结果纳入循环。

**追问 2：ReAct 什么时候不适合？**

当任务步骤明确、可并行、需要稳定上下文时，ReAct 可能不如先规划再执行。[源] 例如多源资料收集、批量查询、固定流程报告生成。

## 延伸阅读

- 建议继续阅读：`agent-loop-prevention`，理解 ReAct 为什么必须有停止条件。
- 建议继续阅读：`plan-and-execute-vs-react`，比较动态循环和先规划后执行。

### 事实清单 / 规格表

| 陈述 | 来源 | 核验状态 |
| --- | --- | --- |
| ReAct = Reasoning + Acting | [源] raw_data/06、cleaned_data/Agent_智能体架构 | 待人工抽检 |
| ReAct 流程包含 Thought、Action、Observation、Final Answer | [源] raw_data/06 | 待人工抽检 |
| ReAct 三个缺陷：上下文漂移、高延迟、规划执行耦合 | [源] raw_data/22 | 待人工核验 |

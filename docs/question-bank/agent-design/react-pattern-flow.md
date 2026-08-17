---
title: ReAct 模式是什么？完整流程是什么？
slug: react-pattern-flow
description: ReAct 模式是什么？完整流程是什么？问答涵盖原理、工程实践、权衡边界、常见误区与失败场景，帮助系统掌握考点，从容应对面试。
keywords:
  - ReAct 模式是什么
  - ReAct
  - 推理行动循环
  - 设计模式
category: agent-design
subcategory: 设计模式
tags:
  - ReAct
  - 推理行动循环
  - 设计模式
difficulty: 中级
status: reviewed
updated: 2026-07-05
head:
  - - meta
    - name: robots
      content: index,follow
  - - meta
    - property: og:title
      content: ReAct 模式是什么？完整流程是什么
  - - meta
    - property: og:description
      content: ReAct 模式是什么？完整流程是什么，覆盖原理、工程实践与常见误区。
---

# ReAct 模式是什么？完整流程是什么？

## 考察点

- Thought：模型说明当前判断和下一步意图。
- Action：模型选择工具并给出参数。
- Observation：系统把工具执行结果返回给模型。
- Final Answer：模型在信息足够时结束循环并给出答案。
- 风险：长链路可能上下文漂移、串行延迟高、规划与执行耦合。

## 参考答案

::: tip 面试速答
ReAct 是 Reasoning + Acting，也就是让模型在“思考、行动、观察”之间循环：先用 Thought 分析当前状态，再用 Action 调用工具，接着读取 Observation，并重复这个过程，直到可以输出 Final Answer。
:::

它的价值是把推理过程和外部工具接起来，适合搜索、数据库查询、调试、信息收集这类需要边看结果边调整下一步的任务。

- Thought：模型说明当前判断和下一步意图。
- Action：模型选择工具并给出参数。
- Observation：系统把工具执行结果返回给模型。
- Final Answer：模型在信息足够时结束循环并给出答案。
- 风险：长链路可能上下文漂移、串行延迟高、规划与执行耦合。

ReAct 的关键是“观察会改变下一步”。 传统 Chain 是 Input -> Step A -> Step B -> Output，中间错了往往没有恢复机会。ReAct 则把工具结果重新放回上下文，让模型根据新观察继续推理。

但 ReAct 也不是万能模式。 明确指出它有三个典型缺陷：上下文漂移、高延迟、规划与执行耦合。 长任务里每一步 Thought 都可能只追求局部最优；多个无依赖工具调用也会被串行化；同一个 Prompt 同时负责“决定做什么”和“填工具参数”，认知负担更高。

ReAct 的工程重点不是把 Prompt 写得很长，而是控制循环质量：

- 限制最大轮次，避免无限 Thought/Action。
- 为工具参数做 schema 校验，避免幻觉参数直接进入执行层。
- 记录 trace，包括每轮 Thought、Action、Observation、耗时和错误。
- 对重复工具调用做去重，例如同一工具 + 同一参数连续失败时停止。
- 把最终答案生成和中间工具日志分开，避免把脏日志直接暴露给用户。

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

简答版：ReAct 就是 Thought -> Action -> Observation 的循环，让 LLM 一边推理一边调用工具。

详答版：它适合信息不确定、需要边查边判断的任务。比如搜索、数据库查询、调试，模型不能一次性知道答案，就通过工具观察结果，再决定下一步。

加分版：ReAct 的短板是长链路容易漂移、天然串行、规划和参数填充耦合。所以生产里我会配最大轮次、工具去重、trace 监控；对步骤明确的任务，会考虑 Plan-and-Execute 或 REWOO。

## 深入追问

**追问 1：ReAct 和 Chain-of-Thought 是一回事吗？**

不是。 Chain-of-Thought 主要强调推理过程，ReAct 还包含 Action 和 Observation，也就是把外部工具结果纳入循环。

**追问 2：ReAct 什么时候不适合？**

当任务步骤明确、可并行、需要稳定上下文时，ReAct 可能不如先规划再执行。 例如多源资料收集、批量查询、固定流程报告生成。

## 常见误区

- 但 ReAct 也不是万能模式。 明确指出它有三个典型缺陷：上下文漂移、高延迟、规划与执行耦合。 长任务里每一步 Thought 都可能只追求局部最优；多个无依赖工具调用也会被串行化；同一个 Prompt 同时负责“决定做什么”和“填工具参数”，认知负担更高
- ReAct 的工程重点不是把 Prompt 写得很长，而是控制循环质量
- 详答版：它适合信息不确定、需要边查边判断的任务。比如搜索、数据库查询、调试，模型不能一次性知道答案，就通过工具观察结果，再决定下一步
- 加分版：ReAct 的短板是长链路容易漂移、天然串行、规划和参数填充耦合。所以生产里我会配最大轮次、工具去重、trace 监控；对步骤明确的任务，会考虑 Plan-and-Execute 或 REWOO

## 参考资料

- [ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629)
- [LangChain 文档：ReAct Agent](https://python.langchain.com/docs/how_to/agent_executor/)

**相关题目：**
- [agent-loop-prevention](/question-bank/agent-design/agent-loop-prevention)
- [plan-and-execute-vs-react](/question-bank/agent-design/plan-and-execute-vs-react)

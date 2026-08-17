---
title: 如何防止 Agent 进入死循环？
slug: agent-loop-prevention
description: 如何防止 Agent 进入死循环？问答涵盖原理、工程实践、权衡边界、常见误区与失败场景，帮助系统掌握考点，从容应对面试。
keywords:
  - 如何防止 Agent 进入死循环
  - 死循环防护
  - 迭代限制
  - 鲁棒性
category: agent-design
subcategory: 鲁棒性
tags:
  - 死循环防护
  - 迭代限制
  - 鲁棒性
difficulty: 中级
status: reviewed
updated: 2026-07-05
head:
  - - meta
    - name: robots
      content: index,follow
  - - meta
    - property: og:title
      content: 如何防止 Agent 进入死循环
  - - meta
    - property: og:description
      content: 如何防止 Agent 进入死循环，覆盖原理、工程实践与常见误区。
---

# 如何防止 Agent 进入死循环？

## 考察点

- 死循环原因：工具失败后重复尝试。
- 死循环原因：任务太复杂，Agent 无法完成。
- 死循环原因：Prompt 设计不好，模型理解错误。
- 防护措施：最大轮次限制，例如最多 10 轮。
- 防护措施：超时机制，例如一段时间无进展就停止。
- 防护措施：工具调用去重、反思机制、人工介入。

## 参考答案

::: tip 面试速答
防止 Agent 死循环不能只靠 Prompt，要在执行框架里加硬约束：最大轮次、超时、工具调用去重、反思检查和人工介入。 生产里还可以结合成本预算和高风险动作审批，降低循环消耗 token 或重复执行副作用操作的风险。
:::

- 死循环原因：工具失败后重复尝试。
- 死循环原因：任务太复杂，Agent 无法完成。
- 死循环原因：Prompt 设计不好，模型理解错误。
- 防护措施：最大轮次限制，例如最多 10 轮。
- 防护措施：超时机制，例如一段时间无进展就停止。
- 防护措施：工具调用去重、反思机制、人工介入。

Agent 死循环通常发生在“模型没有明确失败语义”的时候。 工具报错后，如果系统只把错误文本塞回上下文，模型可能会换个说法继续调用同一个工具；任务目标过大时，模型也可能不断分解、搜索、总结，却始终没有完成判定。

因此停止条件必须外置。LLM 可以参与反思，但不能成为唯一裁判。 执行器需要记录轮次、耗时、重复动作、成本和状态变化。当系统发现没有新信息、同一动作重复失败或预算耗尽时，应主动终止并给出可解释原因。

建议至少实现四类防护：

1. 轮次上限：每个任务最多 N 次模型-工具循环。
2. 时间上限：总耗时或单工具耗时超过阈值则中断。
3. 重复检测：同一工具 + 同一参数 + 同类错误连续出现时停止。
4. 进展评估：要求 Agent 周期性说明“已完成什么、缺什么、下一步为什么不同”。

对有副作用的工具，建议加入幂等键或审批门，降低重复发邮件、重复下单、重复写库的风险。

```python
max_iterations = 10
seen_actions = set()

for iteration in range(max_iterations):
    action = agent.think()
    signature = (action.tool_name, json.dumps(action.arguments, sort_keys=True))

    if signature in seen_actions:
        raise RuntimeError("检测到重复工具调用，停止执行")

    seen_actions.add(signature)
    result = agent.act(action)

    if result.is_final:
        break
else:
    raise TimeoutError("达到最大执行轮次")
```

简答版：我会用最大轮次、超时、工具调用去重、反思机制和人工介入来防止 Agent 死循环。

详答版：死循环通常来自工具失败重复尝试、任务太复杂或 Prompt 误解。工程上不能只提醒模型“不要循环”，而要在执行器里记录动作签名、轮次、耗时和进展，一旦重复失败或无进展就停止。

加分版：生产环境还要限制 token 成本和副作用动作。读操作可以自动重试，写操作要有审批门、幂等键和审计日志，否则死循环不只是浪费成本，还可能造成业务事故。

## 深入追问

**追问 1：最大轮次设多少合适？**

没有通用值。 简单问答可以很低，复杂工具任务可以更高。关键是按任务类型配置，并记录达到上限的比例来调参。

**追问 2：反思机制能完全解决死循环吗？**

不能。 反思仍由模型生成，可能继续误判。它适合作为软检查，硬停止条件仍应由执行框架负责。

## 常见误区

- 因此停止条件必须外置。LLM 可以参与反思，但不能成为唯一裁判。 执行器需要记录轮次、耗时、重复动作、成本和状态变化。当系统发现没有新信息、同一动作重复失败或预算耗尽时，应主动终止并给出可解释原因
- 详答版：死循环通常来自工具失败重复尝试、任务太复杂或 Prompt 误解。工程上不能只提醒模型“不要循环”，而要在执行器里记录动作签名、轮次、耗时和进展，一旦重复失败或无进展就停止
- 防止 Agent 死循环不能只靠 Prompt，要在执行框架里加硬约束：最大轮次、超时、工具调用去重、反思检查和人工介入。 生产里还可以结合成本预算和高风险动作审批，降低循环消耗 token 或重复执行副作用操作的风险

## 参考资料

- [ReAct 原论文（循环/停止条件部分）](https://arxiv.org/abs/2210.03629)
- [LangGraph 文档：Recursion Limit](https://langchain-ai.github.io/langgraph/reference/errors/)

**相关题目：**
- [react-pattern-flow](/question-bank/agent-design/react-pattern-flow)

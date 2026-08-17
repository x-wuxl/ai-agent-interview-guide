---
title: ReAct 有哪些局限性？Plan-and-Execute 和 REWOO 是什么？
slug: react-limitations-rewoo
description: ReAct 有哪些局限性？Plan-and-Execute 和 REWOO 是什么？问答涵盖原理、工程实践、权衡边界、常见误区与失败场景，帮助系统掌握考点，从容应对面试。
keywords:
  - ReAct 有哪些局限性
  - ReAct
  - REWOO
  - Plan-and-Execute
category: agent-design
subcategory: 规划优化
tags:
  - ReAct
  - REWOO
  - Plan-and-Execute
  - 规划优化
difficulty: 高级
status: reviewed
updated: 2026-07-05
head:
  - - meta
    - name: robots
      content: index,follow
  - - meta
    - property: og:title
      content: ReAct 有哪些局限性？Plan-and-Execute 和 REWOO 是什么
  - - meta
    - property: og:description
      content: ReAct 有哪些局限性？Plan-and-Execute 和 REWOO 是什么，覆盖原理、工程实践与常见误区。
---

# ReAct 有哪些局限性？Plan-and-Execute 和 REWOO 是什么？

## 考察点

- ReAct 局限：隧道视野、Token 浪费、误差累积。
- Plan-and-Execute：先规划，再执行，支持动态重规划。
- REWOO：Plan 阶段只生成计划，不包含 Observation。
- Execute 阶段：按计划执行工具，可并行处理无依赖步骤。
- Solve 阶段：用原始问题和执行结果生成答案。

## 参考答案

::: tip 面试速答
ReAct 的局限是走一步看一步：容易隧道视野、每轮重复理解上下文造成 Token 浪费，并且一步错可能步步错。Plan-and-Execute 和 REWOO 都是在把规划、执行、观察拆开，降低长链路任务的漂移和成本。
:::

Plan-and-Execute 是先由 Planner 做全局分解，再由 Executor 执行；REWOO 是 Reasoning Without Observation，Plan 阶段不读工具观察，先生成完整计划，再批量执行工具，最后 Solve。

- ReAct 局限：隧道视野、Token 浪费、误差累积。
- Plan-and-Execute：先规划，再执行，支持动态重规划。
- REWOO：Plan 阶段只生成计划，不包含 Observation。
- Execute 阶段：按计划执行工具，可并行处理无依赖步骤。
- Solve 阶段：用原始问题和执行结果生成答案。

ReAct 的优势是灵活，但长任务中每一步 Thought 都可能只看局部，导致偏离原始目标。 同时，Observation 不断追加进上下文，也会让 prompt 变长、噪声变多。

Plan-and-Execute 的思路是先把目标拆清楚，再执行步骤。这样计划可见，也更容易识别无依赖步骤并行执行。

REWOO 进一步把“推理”和“观察”拆开：Planner 不看工具结果，只生成带变量占位符的计划；Executor 执行工具；Solver 再把结果汇总成答案。

选择模式时看任务结构：

- 信息不确定、需要边查边改：用 ReAct。
- 步骤清晰、依赖明确、可并行：用 Plan-and-Execute。
- 多个工具调用可先规划后批量执行：考虑 REWOO。

需要注意的是，源材料里提到的 Token 或延迟优化数字应视为经验性素材；正式发布时更稳的表达是“可能降低 Token 消耗和延迟”，除非有项目内或官方基准支撑。

```text
REWOO:
Plan: E1 = search("iPhone"), E2 = search("Pixel")
Execute: run E1 and E2
Solve: compare #E1 and #E2, then answer
```

```python
plan = planner.create_symbolic_plan(question)
observations = executor.run(plan.steps)
answer = solver.solve(question, plan, observations)
```

简答版：ReAct 灵活但容易隧道视野、Token 浪费和误差累积。Plan-and-Execute 和 REWOO 都是在解耦规划和执行。

详答版：Plan-and-Execute 先做全局计划，再执行步骤，适合确定性任务。REWOO 则让 Planner 不读取 Observation，先生成完整工具计划，再由 Executor 执行，最后 Solver 汇总，减少中间反复调用模型。

加分版：我会按任务选择模式，而不是迷信某个框架。探索性任务用 ReAct；报表、资料收集、批量查询这类可规划任务，用 Plan-and-Execute 或 REWOO 更合适。

## 深入追问

**追问 1：REWOO 为什么能省 Token？**

因为 Plan 阶段不把每一步 Observation 追加进 prompt，减少了中间日志反复进入上下文的开销。

**追问 2：REWOO 的风险是什么？**

如果初始计划错了，执行阶段会按错误计划跑下去。因此需要失败检测和重规划机制。

## 常见误区

- Plan-and-Execute 的思路是先把目标拆清楚，再执行步骤。这样计划可见，也更容易识别无依赖步骤并行执行
- 简答版：ReAct 灵活但容易隧道视野、Token 浪费和误差累积。Plan-and-Execute 和 REWOO 都是在解耦规划和执行
- 加分版：我会按任务选择模式，而不是迷信某个框架。探索性任务用 ReAct；报表、资料收集、批量查询这类可规划任务，用 Plan-and-Execute 或 REWOO 更合适
- ReAct 的局限是走一步看一步：容易隧道视野、每轮重复理解上下文造成 Token 浪费，并且一步错可能步步错。Plan-and-Execute 和 REWOO 都是在把规划、执行、观察拆开，降低长链路任务的漂移和成本

## 参考资料

- [ReWOO: Decoupling Reasoning from Observations for Efficient Augmented Language Models](https://arxiv.org/abs/2305.18323)
- [ReAct 原论文（局限讨论）](https://arxiv.org/abs/2210.03629)

**相关题目：**
- [react-pattern-flow](/question-bank/agent-design/react-pattern-flow)
- [plan-and-execute-vs-react](/question-bank/agent-design/plan-and-execute-vs-react)

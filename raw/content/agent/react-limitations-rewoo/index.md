---
title: ReAct 有哪些局限性？Plan-and-Execute 和 REWOO 是什么？
slug: react-limitations-rewoo
category: Agent
subcategory: 规划优化
tags:
  - ReAct
  - REWOO
  - Plan-and-Execute
  - 规划优化
difficulty: 高级
variants:
  - ReAct 的隧道视野问题怎么解决？
  - REWOO 和 ReAct 有什么区别？
  - Plan-and-Execute 的完整流程是什么？
key_points:
  - ReAct 的主要局限是隧道视野、Token 浪费和误差累积。
  - Plan-and-Execute 先规划再执行，适合步骤明确且可并行的任务。
  - REWOO 把推理和观察分离，用一次性计划减少中间 LLM 调用。
status: published
date: 2026-06-21
updated: 2026-07-05
source:
  - raw_data/22
  - cleaned_data/Agent_智能体架构
related:
  - react-pattern-flow
  - plan-and-execute-vs-react
roadmap: agent-planning
draft: false
---

## 面试速答

::: tip 面试速答
ReAct 的局限是走一步看一步：容易隧道视野、每轮重复理解上下文造成 Token 浪费，并且一步错可能步步错。Plan-and-Execute 和 REWOO 都是在把规划、执行、观察拆开，降低长链路任务的漂移和成本。[源]
:::

Plan-and-Execute 是先由 Planner 做全局分解，再由 Executor 执行；REWOO 是 Reasoning Without Observation，Plan 阶段不读工具观察，先生成完整计划，再批量执行工具，最后 Solve。[源]

## 核心考点

- ReAct 局限：隧道视野、Token 浪费、误差累积。[源]
- Plan-and-Execute：先规划，再执行，支持动态重规划。[源]
- REWOO：Plan 阶段只生成计划，不包含 Observation。[源]
- Execute 阶段：按计划执行工具，可并行处理无依赖步骤。[源]
- Solve 阶段：用原始问题和执行结果生成答案。[源]

## 原理解析

ReAct 的优势是灵活，但长任务中每一步 Thought 都可能只看局部，导致偏离原始目标。[源] 同时，Observation 不断追加进上下文，也会让 prompt 变长、噪声变多。[源]

Plan-and-Execute 的思路是先把目标拆清楚，再执行步骤。这样计划可见，也更容易识别无依赖步骤并行执行。[源]

REWOO 进一步把“推理”和“观察”拆开：Planner 不看工具结果，只生成带变量占位符的计划；Executor 执行工具；Solver 再把结果汇总成答案。[源]

## 工程实践

选择模式时看任务结构：[推理]

- 信息不确定、需要边查边改：用 ReAct。
- 步骤清晰、依赖明确、可并行：用 Plan-and-Execute。
- 多个工具调用可先规划后批量执行：考虑 REWOO。

需要注意的是，源材料里提到的 Token 或延迟优化数字应视为经验性素材；正式发布时更稳的表达是“可能降低 Token 消耗和延迟”，除非有项目内或官方基准支撑。[推理]

## 示例代码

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

## 面试表达话术

简答版：ReAct 灵活但容易隧道视野、Token 浪费和误差累积。Plan-and-Execute 和 REWOO 都是在解耦规划和执行。[源]

详答版：Plan-and-Execute 先做全局计划，再执行步骤，适合确定性任务。REWOO 则让 Planner 不读取 Observation，先生成完整工具计划，再由 Executor 执行，最后 Solver 汇总，减少中间反复调用模型。[源]

加分版：我会按任务选择模式，而不是迷信某个框架。探索性任务用 ReAct；报表、资料收集、批量查询这类可规划任务，用 Plan-and-Execute 或 REWOO 更合适。[推理]

## 常见追问

**追问 1：REWOO 为什么能省 Token？**

因为 Plan 阶段不把每一步 Observation 追加进 prompt，减少了中间日志反复进入上下文的开销。[源]

**追问 2：REWOO 的风险是什么？**

如果初始计划错了，执行阶段会按错误计划跑下去。因此需要失败检测和重规划机制。[推理]

## 延伸阅读

- 建议继续阅读：`plan-and-execute-vs-react`，理解先规划再执行的基础模式。
- 建议继续阅读：`copilot-vs-agent-planning-reflection`，理解为什么复杂 Agent 需要规划和反思。

### 事实清单 / 规格表

| 陈述 | 来源 | 核验状态 |
| --- | --- | --- |
| ReAct 局限包括隧道视野、Token 浪费、误差累积 | [源] cleaned_data/Agent_智能体架构 | 已抽检 |
| REWOO = Reasoning Without Observation | [源] raw_data/22 | 已抽检 |
| REWOO 分 Plan、Execute、Solve 三阶段 | [源] raw_data/22 | 已抽检 |

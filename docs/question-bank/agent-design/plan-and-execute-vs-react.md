---
title: Plan-and-Execute 和 ReAct 有什么区别？
slug: plan-and-execute-vs-react
description: Plan-and-Execute 和 ReAct 有什么区别？问答涵盖原理、工程实践、权衡边界、常见误区与失败场景，帮助系统掌握考点，从容应对面试。
keywords:
  - Plan-and-Execute 和 ReAct 有什么区别
  - Plan-and-Execute
  - ReAct
  - 规划执行解耦
category: agent-design
subcategory: 规划模式
tags:
  - Plan-and-Execute
  - ReAct
  - 规划执行解耦
difficulty: 中级
status: reviewed
updated: 2026-07-05
head:
  - - meta
    - name: robots
      content: index,follow
  - - meta
    - property: og:title
      content: Plan-and-Execute 和 ReAct 有什么区别
  - - meta
    - property: og:description
      content: Plan-and-Execute 和 ReAct 有什么区别，覆盖原理、工程实践与常见误区。
---

# Plan-and-Execute 和 ReAct 有什么区别？

## 考察点

- 流程差异：ReAct 每一步动态规划；Plan-and-Execute 开始前先规划。
- 可控性：ReAct 更灵活但更难预测；Plan-and-Execute 计划可见，可审查。
- 并行性：ReAct 天然串行；Plan-and-Execute 可识别无依赖步骤并行执行。
- 上下文：ReAct 的 Observation 会不断追加；Plan-and-Execute 可只保留计划和结果。
- 适用场景：ReAct 适合探索，Plan-and-Execute 适合确定性流程。

## 参考答案

::: tip 面试速答
ReAct 是动态决策：Thought -> Action -> Observation 循环，适合探索性任务。 Plan-and-Execute 是先由 Planner 制定计划，再由 Executor 按步骤执行，适合步骤较明确、可解释性和可控性要求更高的任务。
:::

面试里可以用一句对比收束：ReAct 是“边走边看”，Plan-and-Execute 是“先画路线图再执行”。

- 流程差异：ReAct 每一步动态规划；Plan-and-Execute 开始前先规划。
- 可控性：ReAct 更灵活但更难预测；Plan-and-Execute 计划可见，可审查。
- 并行性：ReAct 天然串行；Plan-and-Execute 可识别无依赖步骤并行执行。
- 上下文：ReAct 的 Observation 会不断追加；Plan-and-Execute 可只保留计划和结果。
- 适用场景：ReAct 适合探索，Plan-and-Execute 适合确定性流程。

ReAct 把规划和执行耦合在同一轮模型调用里：模型既要判断下一步做什么，又要决定调用什么工具、填什么参数。 这种方式灵活，但长链路中容易出现上下文漂移和串行高延迟。

Plan-and-Execute 把职责拆开：Planner 先生成任务分解，Executor 再执行每个步骤，必要时 Solver 汇总结果。 这种解耦让计划可以被展示、审查、缓存和部分并行化。 代价是如果初始计划错了，系统需要重规划机制，否则会按错误路线稳定执行。

选择模式时可以按三个问题判断：

1. 任务是否明确？明确则优先 Plan-and-Execute，不明确则 ReAct。
2. 步骤是否可并行？可并行则 Plan-and-Execute 更有优势。
3. 是否需要边看外部结果边改变目标？需要则 ReAct 或带重规划的混合模式。

一种常见工程组合是：先用 Plan-and-Execute 生成主计划，单个不确定步骤内部再用 ReAct 处理；如果执行失败，再触发 Re-plan。

```python
plan = planner.create_plan(goal)

for step in plan.ready_steps():
    if step.can_run_in_parallel:
        executor.submit(step)

results = executor.collect()

if evaluator.plan_failed(results):
    plan = planner.replan(goal, previous_plan=plan, observations=results)
    results = executor.run(plan)

answer = solver.final_answer(goal, plan, results)
```

简答版：ReAct 是边思考边调用工具，Plan-and-Execute 是先规划再执行。前者灵活，后者可控。

详答版：ReAct 的优势是适合探索性任务，但缺点是上下文漂移、串行延迟高、规划执行耦合。Plan-and-Execute 把 Planner 和 Executor 拆开，计划可见、可审查，也更容易并行执行无依赖步骤。

加分版：真实系统里我不会二选一。主流程用 Plan-and-Execute 保证可控性，局部不确定步骤用 ReAct 探索；失败时触发 Re-plan。这样能同时保留可解释性和适应性。

## 深入追问

**追问 1：Plan-and-Execute 会不会太僵硬？**

会，所以需要动态重规划。 当工具失败、前提变化或结果不满足目标时，应把观察结果交回 Planner 更新计划。

**追问 2：REWOO 和 Plan-and-Execute 是什么关系？**

把 REWOO 描述为把工具调用和推理更彻底分离的模式：Plan 阶段只生成带变量占位符的计划，Execute 阶段批量执行工具，Solve 阶段再汇总回答。

## 常见误区

- ReAct 把规划和执行耦合在同一轮模型调用里：模型既要判断下一步做什么，又要决定调用什么工具、填什么参数。 这种方式灵活，但长链路中容易出现上下文漂移和串行高延迟
- 详答版：ReAct 的优势是适合探索性任务，但缺点是上下文漂移、串行延迟高、规划执行耦合。Plan-and-Execute 把 Planner 和 Executor 拆开，计划可见、可审查，也更容易并行执行无依赖步骤

## 参考资料

- [Plan-and-Solve Prompting](https://arxiv.org/abs/2305.04091)
- [ReAct: Synergizing Reasoning and Acting](https://arxiv.org/abs/2210.03629)

**相关题目：**
- [react-pattern-flow](/question-bank/agent-design/react-pattern-flow)
- [react-limitations-rewoo](/question-bank/agent-design/react-limitations-rewoo)

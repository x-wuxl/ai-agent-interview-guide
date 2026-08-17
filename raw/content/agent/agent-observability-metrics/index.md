---
title: 如何建立 Agent 的可观测性体系？有哪些核心指标？
slug: agent-observability-metrics
category: Agent
subcategory: 可观测性
tags:
  - 可观测性
  - 监控
  - LangSmith
  - OpenTelemetry
  - Tracing
difficulty: 高级
variants:
  - Agent 生产环境如何监控？
  - 什么是全链路追踪（Tracing）？
  - Agent 的成本如何监控？
key_points:
  - Agent 可观测性包括 Logging、Tracing、Metrics 三大支柱。
  - 核心指标覆盖任务级、模型级、工具级、Agent 级和成本级。
  - 每个请求应有 trace_id，串联模型调用、工具调用和最终结果。
status: published
date: 2026-06-21
updated: 2026-07-05
source:
  - raw_data/23
  - cleaned_data/Agent_智能体架构
related:
  - agent-loop-prevention
  - enterprise-agent-security-controls
roadmap: agent-production
draft: false
---

## 面试速答

::: tip 面试速答
Agent 可观测性要围绕 Logging、Tracing、Metrics 三大支柱建设。核心指标包括任务成功率、耗时、中断率、Token 消耗、TTFT、工具调用成功率、循环检测率和单任务成本。[源]
:::

生产级建议是每个请求都带 `trace_id`，从入口、规划、模型调用、工具调用到最终答案全链路串起来。[源]

## 核心考点

- Logging：结构化日志，记录 trace_id、span_id、event_type、工具调用和异常。[源]
- Tracing：用链路追踪串联 Agent run、planning、tool_call、final answer。[源]
- Metrics：聚合成功率、延迟、成本、工具错误率等指标。[源]
- 任务级指标：成功率、任务耗时、中断率。[源]
- 模型级指标：Token 消耗、TTFT、首 Token 延迟。[源]
- 工具级指标：调用成功率、响应时间、误调用率。[源]
- 成本级指标：单任务成本、日成本、月成本、ROI。[源]

## 原理解析

普通应用的可观测性主要看请求、服务和数据库；Agent 还要看推理链路。[推理] 一个失败答案可能不是接口错，而是规划错、工具选错、上下文膨胀、循环过多、模型输出不稳定或成本预算耗尽。[源]

因此 Agent 的 trace 需要比传统日志更细：最外层是一次 agent_run，里面有 planning span、model_call span、tool_call span、reflection span 等。[源] 这样线上出现错误时，可以追到“哪一步开始偏离目标”。[推理]

## 工程实践

建议先把所有 Agent 执行统一包装成 trace：[推理]

1. 请求进入时生成 trace_id。
2. 每次模型调用记录 model、token_count、latency、prompt_version。
3. 每次工具调用记录 tool_name、arguments_hash、success、duration、error_type。
4. 每次循环记录 iteration、plan_step、是否触发停止条件。
5. 最终记录任务状态、成本和用户反馈。

::: warning 踩坑提醒
不要只记录最终答案。Agent 出问题通常发生在中间步骤：错误工具、错误观察、重复循环或上下文污染。[推理]
:::

## 示例代码

```python
def run_agent_with_trace(goal, tracer):
    with tracer.start_as_current_span("agent_run") as span:
        span.set_attribute("goal", goal)
        plan = planner.create(goal)

        for step in plan.steps:
            with tracer.start_as_current_span("tool_call") as tool_span:
                tool_span.set_attribute("tool.name", step.tool)
                result = call_tool(step.tool, step.arguments)
                tool_span.set_attribute("tool.success", result.ok)

        span.set_attribute("agent.status", "completed")
        return solver.answer(plan)
```

## 面试表达话术

简答版：Agent 可观测性要做日志、链路追踪和指标，核心是用 trace_id 串联模型调用、工具调用、循环状态和最终结果。[源]

详答版：我会把指标分成五类：任务级看成功率、耗时、中断率；模型级看 Token、TTFT；工具级看调用成功率、响应时间、误调用率；Agent 级看循环检测率、规划步数、上下文膨胀率；成本级看单任务成本和 ROI。[源]

加分版：Agent 的线上问题往往不是单点异常，而是推理链路偏移。所以我会把每个 step 做成 span，记录输入、工具、观察和错误类型，出问题后能按 trace_id 还原完整决策链路。[源][推理]

## 常见追问

**追问 1：为什么传统日志不够？**

传统日志能告诉你接口报错，但很难告诉你 Agent 为什么选了某个工具、在哪一轮跑偏、哪段上下文污染了决策。[推理]

**追问 2：成本怎么监控？**

按任务记录模型调用次数、输入输出 token、工具调用成本和重试次数，再聚合到用户、项目、场景维度。[源][推理]

## 延伸阅读

- 建议继续阅读：`agent-loop-prevention`，理解循环检测率为什么是 Agent 指标。
- 建议继续阅读：`enterprise-agent-security-controls`，理解审计和权限如何接入 trace。

### 事实清单 / 规格表

| 陈述 | 来源 | 核验状态 |
| --- | --- | --- |
| 可观测性三大支柱是 Logging、Tracing、Metrics | [源] raw_data/23、cleaned_data/Agent_智能体架构 | 已抽检 |
| 核心指标分任务级、模型级、工具级、Agent 级、成本级 | [源] raw_data/23、cleaned_data/Agent_智能体架构 | 已抽检 |
| 每个请求带 trace_id 串联全链路 | [源] raw_data/23、cleaned_data/Agent_智能体架构 | 已抽检 |

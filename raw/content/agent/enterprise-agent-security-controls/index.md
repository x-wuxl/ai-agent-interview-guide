---
title: 企业级 Agent 如何做安全与权限控制？
slug: enterprise-agent-security-controls
category: Agent
subcategory: 安全治理
tags:
  - Agent安全
  - Policy Engine
  - 权限控制
  - 审计
difficulty: 高级
variants:
  - 为什么仅靠 Prompt 约束不够？
  - Policy Engine 的四层架构是什么？
  - 什么是事故驱动护栏？
key_points:
  - 企业级 Agent 的边界必须由系统结构强制执行，不能只靠 Prompt。
  - Policy Engine 可覆盖动作风险、资源预算、Scope 约束和审批门。
  - 高风险工具需要权限、审计、审批和可回滚设计。
status: published
date: 2026-06-21
updated: 2026-07-05
source:
  - cleaned_data/Agent_智能体架构
related:
  - function-calling-principles
  - agent-loop-prevention
roadmap: agent-foundation
draft: false
---

## 面试速答

::: tip 面试速答
企业级 Agent 安全的核心原则是：边界必须结构化执行，不能只靠 Prompt 建议。权限、预算、审批和审计都要放在系统控制层。[源]
:::

可以把控制面拆成四层：动作风险分类、资源预算控制、Scope 约束、审批门。[源] LLM 只生成文本或调用意图，不能承担最终安全边界。[源]

## 核心考点

- 动作风险分类：只读、可逆写入、不可逆写入、外部通信等。[源]
- 资源预算控制：API 次数、Token 消耗、成本上限、执行轮次。[源]
- Scope 约束：Agent 只能访问授权工具和数据。[源]
- 审批门：高风险操作必须人工审批或二次确认。[源]
- 审计：记录谁、在什么上下文、通过哪个 Agent、调用了什么工具。[推理]

## 原理解析

Prompt 可以告诉模型“不要做危险操作”，但它不是强制执行机制。[源] 一旦模型误解目标、被注入攻击影响，或工具描述不清，Prompt 约束就可能失效。[推理]

企业级 Agent 的安全边界应放在确定性代码里。模型输出的工具名和参数只是请求，真正执行前要经过 Policy Engine 判断：用户是否有权限、工具是否在 scope 内、动作风险等级是否允许、预算是否足够、是否需要审批。[推理]

## 工程实践

一个简单的 Policy Engine 可以按执行前检查和执行后审计两段设计：[推理]

1. 执行前：校验工具白名单、参数 schema、用户权限、风险等级、预算。
2. 执行中：限制超时、重试、并发和最大轮次。
3. 执行后：记录 trace、工具结果、审批人、失败原因和成本。

::: warning 踩坑提醒
不要把“模型说自己不会越权”当成安全能力。Agent 的安全性来自执行器、权限系统、审计系统和审批流程。[推理]
:::

## 示例代码

```python
def guarded_tool_call(user, tool_call, policy):
    policy.check_tool_allowed(user, tool_call.name)
    policy.validate_arguments(tool_call.name, tool_call.arguments)
    risk = policy.classify_risk(tool_call.name, tool_call.arguments)

    if risk.requires_approval:
        request_human_approval(user, tool_call, risk)

    policy.check_budget(user, tool_call)
    result = execute_tool(tool_call)
    audit_log(user, tool_call, result, risk)
    return result
```

## 面试表达话术

简答版：企业级 Agent 安全不能靠 Prompt，要靠 Policy Engine 强制执行权限、预算、Scope 和审批。[源]

详答版：我会把工具动作先分级，比如只读、写入、不可逆写入、外部通信。低风险动作可以自动执行，高风险动作要审批。执行前校验 scope 和权限，执行后记录审计日志。[源][推理]

加分版：Agent 安全的关键是把模型输出当成待审批请求，而不是最终命令。系统要能拒绝、降级、要求确认，并且事后能通过 trace 追溯完整链路。[推理]

## 常见追问

**追问 1：为什么 Prompt 约束不够？**

因为 Prompt 不能强制执行权限，模型也可能被误导或越狱。真正的权限边界必须由系统层判断。[源]

**追问 2：哪些动作必须审批？**

通常是不可逆写入、外部通信、支付、删除、权限变更、跨系统数据同步等高风险动作。[推理]

## 延伸阅读

- 建议继续阅读：`function-calling-principles`，理解工具调用为什么必须经过应用层校验。
- 建议继续阅读：`agent-loop-prevention`，理解预算和审批如何降低循环风险。

### 事实清单 / 规格表

| 陈述 | 来源 | 核验状态 |
| --- | --- | --- |
| Policy Engine 可包含动作风险、资源预算、Scope、审批门四层 | [源] cleaned_data/Agent_智能体架构 | 已抽检 |
| 仅靠 Prompt 约束不够，因为 LLM 只生成文本不强制执行 | [源] cleaned_data/Agent_智能体架构 | 已抽检 |
| 审计应记录工具调用链路和结果 | [推理] | 已按工程建议保守化 |

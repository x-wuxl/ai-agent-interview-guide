---
title: 多 Agent 协作怎么设计？有哪些主流框架？
slug: multi-agent-collaboration-design
category: Agent
subcategory: 多智能体协作
tags:
  - 多Agent
  - Multi-Agent
  - 协作架构
  - AutoGen
  - CrewAI
difficulty: 高级
variants:
  - AutoGen 和 CrewAI 有什么区别？
  - 什么场景需要多 Agent 架构？
  - 单 Agent 可以分配多个职能，为什么还要多 Agent？
key_points:
  - 多 Agent 的核心价值是分治，把复杂任务拆给专业化角色。
  - 常见结构是 Coordinator + Researcher + Writer + Reviewer 等角色。
  - 多 Agent 会带来上下文、协调成本和结果一致性问题。
status: published
date: 2026-06-21
updated: 2026-07-05
source:
  - raw_data/06
  - cleaned_data/Agent_智能体架构
related:
  - ai-agent-core-components
  - a2a-vs-mcp-hybrid-architecture
roadmap: agent-foundation
draft: false
---

## 面试速答

::: tip 面试速答
多 Agent 协作的核心是分治：把复杂任务拆成独立子任务，交给不同专业 Agent 处理，再由协调者聚合结果。[源]
:::

典型架构是 Coordinator 负责拆任务和分配，Researcher 负责信息收集，Writer 负责生成内容，Reviewer 负责质量检查，Executor 负责外部执行。[源] 它适合复杂、长链路、需要多个专业视角的任务。[源]

## 核心考点

- 多 Agent 不是为了“显得高级”，而是为了专业化、并行性和上下文隔离。[源]
- Coordinator 负责任务拆解、路由和结果聚合。[源]
- 专业 Agent 负责单一职责，降低单个 Prompt 的复杂度。[源]
- 框架上常见 AutoGen、CrewAI、MetaGPT 等方向。[源]
- 风险是协调成本、上下文窗口、结果冲突和责任边界不清。[源][推理]

## 原理解析

单 Agent 可以扮演多个角色，但所有职责都挤在一个上下文里，容易让 Prompt 变长、目标混乱、评审和执行互相污染。[推理] 多 Agent 把角色拆开，每个 Agent 只拿到自己需要的上下文和工具，更容易控制职责边界。[推理]

```text
User Goal
  -> Coordinator
      -> Researcher
      -> Writer
      -> Reviewer
      -> Executor
  -> Final Result
```

这个结构的代价是协调协议更复杂。谁能发任务、谁能改结果、冲突怎么解决、失败怎么重试，都需要系统层设计，而不是让几个 Agent 随便聊天。[推理]

## 工程实践

建议先从固定角色流水线开始，而不是一上来做完全自治的多 Agent 网络。[推理] 比如内容生产可以用 Researcher -> Writer -> Reviewer -> Publisher；代码任务可以用 Planner -> Coder -> Tester -> Reviewer。

如果使用框架，要看任务形态：对话式协作适合需要反复讨论的问题；角色驱动结构适合分工明确的业务流程；软件工程类任务可以采用更强的阶段化角色。[源]

## 示例代码

```python
class Coordinator:
    def run(self, goal):
        research = researcher.run(goal)
        draft = writer.run(goal, research)
        review = reviewer.run(draft)
        if review.approved:
            return draft
        return writer.revise(draft, review.comments)
```

## 面试表达话术

简答版：多 Agent 协作就是把复杂任务拆给多个专业 Agent，最后由协调者聚合结果。[源]

详答版：典型结构是 Coordinator 分配任务，Researcher 收集信息，Writer 生成内容，Reviewer 做质量审查，Executor 负责执行。它的价值是分治、专业化和并行，但要付出协调成本。[源]

加分版：我会先问是否真的需要多 Agent。如果单 Agent + 工具 + 明确 workflow 能解决，就不拆。只有当上下文、专业化或并行性成为瓶颈时，才引入多 Agent。[源][推理]

## 常见追问

**追问 1：单 Agent 多角色和多 Agent 有什么区别？**

单 Agent 多角色仍共享一个上下文和一个执行循环；多 Agent 可以隔离上下文、工具和权限，但要引入通信和协调机制。[推理]

**追问 2：多 Agent 最容易失败在哪里？**

最容易失败在协调：任务边界不清、结果互相冲突、重复工作、没有最终裁决者。[推理]

## 延伸阅读

- 建议继续阅读：`a2a-vs-mcp-hybrid-architecture`，理解 Agent 间通信和 Agent 调工具的区别。
- 建议继续阅读：`enterprise-agent-security-controls`，理解多 Agent 下权限边界如何收敛。

### 事实清单 / 规格表

| 陈述 | 来源 | 核验状态 |
| --- | --- | --- |
| 多 Agent 核心价值是分治、专业化和聚合结果 | [源] cleaned_data/Agent_智能体架构 | 已抽检 |
| 典型角色包括 Coordinator、Researcher、Writer、Reviewer | [源] raw_data/06、cleaned_data/Agent_智能体架构 | 已抽检 |
| AutoGen、CrewAI、MetaGPT 是常见多 Agent 框架方向 | [源] cleaned_data/Agent_智能体架构 | 待人工抽检 |

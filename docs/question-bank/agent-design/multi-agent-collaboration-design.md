---
title: 多 Agent 协作怎么设计？有哪些主流框架？
slug: multi-agent-collaboration-design
description: 多 Agent 协作怎么设计？有哪些主流框架？问答涵盖原理、工程实践、权衡边界、常见误区与失败场景，帮助系统掌握考点，从容应对面试。
keywords:
  - 多 Agent 协作怎么设计
  - 多Agent
  - Multi-Agent
  - 协作架构
category: agent-design
subcategory: 多智能体协作
tags:
  - 多Agent
  - Multi-Agent
  - 协作架构
  - AutoGen
  - CrewAI
difficulty: 高级
status: reviewed
updated: 2026-07-05
head:
  - - meta
    - name: robots
      content: index,follow
  - - meta
    - property: og:title
      content: 多 Agent 协作怎么设计？有哪些主流框架
  - - meta
    - property: og:description
      content: 多 Agent 协作怎么设计？有哪些主流框架，覆盖原理、工程实践与常见误区。
---

# 多 Agent 协作怎么设计？有哪些主流框架？

## 考察点

- 多 Agent 不是为了“显得高级”，而是为了专业化、并行性和上下文隔离。
- Coordinator 负责任务拆解、路由和结果聚合。
- 专业 Agent 负责单一职责，降低单个 Prompt 的复杂度。
- 框架上常见 AutoGen、CrewAI、MetaGPT 等方向。
- 风险是协调成本、上下文窗口、结果冲突和责任边界不清。

## 参考答案

::: tip 面试速答
多 Agent 协作的核心是分治：把复杂任务拆成独立子任务，交给不同专业 Agent 处理，再由协调者聚合结果。
:::

典型架构是 Coordinator 负责拆任务和分配，Researcher 负责信息收集，Writer 负责生成内容，Reviewer 负责质量检查，Executor 负责外部执行。 它适合复杂、长链路、需要多个专业视角的任务。

- 多 Agent 不是为了“显得高级”，而是为了专业化、并行性和上下文隔离。
- Coordinator 负责任务拆解、路由和结果聚合。
- 专业 Agent 负责单一职责，降低单个 Prompt 的复杂度。
- 框架上常见 AutoGen、CrewAI、MetaGPT 等方向。
- 风险是协调成本、上下文窗口、结果冲突和责任边界不清。

单 Agent 可以扮演多个角色，但所有职责都挤在一个上下文里，容易让 Prompt 变长、目标混乱、评审和执行互相污染。 多 Agent 把角色拆开，每个 Agent 只拿到自己需要的上下文和工具，更容易控制职责边界。

```text
User Goal
  -> Coordinator
      -> Researcher
      -> Writer
      -> Reviewer
      -> Executor
  -> Final Result
```

这个结构的代价是协调协议更复杂。谁能发任务、谁能改结果、冲突怎么解决、失败怎么重试，都需要系统层设计，而不是让几个 Agent 随便聊天。

建议先从固定角色流水线开始，而不是一上来做完全自治的多 Agent 网络。 比如内容生产可以用 Researcher -> Writer -> Reviewer -> Publisher；代码任务可以用 Planner -> Coder -> Tester -> Reviewer。

如果使用框架，要看任务形态：对话式协作适合需要反复讨论的问题；角色驱动结构适合分工明确的业务流程；软件工程类任务可以采用更强的阶段化角色。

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

简答版：多 Agent 协作就是把复杂任务拆给多个专业 Agent，最后由协调者聚合结果。

详答版：典型结构是 Coordinator 分配任务，Researcher 收集信息，Writer 生成内容，Reviewer 做质量审查，Executor 负责执行。它的价值是分治、专业化和并行，但要付出协调成本。

加分版：我会先问是否真的需要多 Agent。如果单 Agent + 工具 + 明确 workflow 能解决，就不拆。只有当上下文、专业化或并行性成为瓶颈时，才引入多 Agent。

## 深入追问

**追问 1：单 Agent 多角色和多 Agent 有什么区别？**

单 Agent 多角色仍共享一个上下文和一个执行循环；多 Agent 可以隔离上下文、工具和权限，但要引入通信和协调机制。

**追问 2：多 Agent 最容易失败在哪里？**

最容易失败在协调：任务边界不清、结果互相冲突、重复工作、没有最终裁决者。

## 常见误区

- 多 Agent 不是为了“显得高级”，而是为了专业化、并行性和上下文隔离
- 单 Agent 可以扮演多个角色，但所有职责都挤在一个上下文里，容易让 Prompt 变长、目标混乱、评审和执行互相污染。 多 Agent 把角色拆开，每个 Agent 只拿到自己需要的上下文和工具，更容易控制职责边界
- 这个结构的代价是协调协议更复杂。谁能发任务、谁能改结果、冲突怎么解决、失败怎么重试，都需要系统层设计，而不是让几个 Agent 随便聊天
- 建议先从固定角色流水线开始，而不是一上来做完全自治的多 Agent 网络。 比如内容生产可以用 Researcher -> Writer -> Reviewer -> Publisher；代码任务可以用 Planner -> Coder -> Tester -> Reviewer

## 参考资料

- [AutoGen（Microsoft）](https://microsoft.github.io/autogen/)
- [CrewAI 文档](https://docs.crewai.com/)
- [LangGraph 文档：Multi-agent](https://langchain-ai.github.io/langgraph/concepts/multi_agent/)

**相关题目：**
- [a2a-vs-mcp-hybrid-architecture](/question-bank/agent-design/a2a-vs-mcp-hybrid-architecture)

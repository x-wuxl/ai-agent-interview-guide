---
title: 什么是 AI Agent？核心组件是什么？
slug: ai-agent-core-components
description: 什么是 AI Agent？核心组件是什么？问答涵盖原理、工程实践、权衡边界、常见误区与失败场景，帮助系统掌握考点，从容应对面试。
keywords:
  - 什么是 AI Agent
  - AI Agent
  - 核心组件
  - 基础概念
category: agent-design
subcategory: 基础概念
tags:
  - AI Agent
  - 核心组件
  - 基础概念
difficulty: 初级
status: reviewed
updated: 2026-07-05
head:
  - - meta
    - name: robots
      content: index,follow
  - - meta
    - property: og:title
      content: 什么是 AI Agent？核心组件是什么
  - - meta
    - property: og:description
      content: 什么是 AI Agent？核心组件是什么，覆盖原理、工程实践与常见误区。
---

# 什么是 AI Agent？核心组件是什么？

## 考察点

- LLM：负责理解目标、推理下一步、生成工具调用意图。
- Tools：把模型意图连接到真实动作，例如 API、数据库、搜索、文件系统或业务系统。
- Memory：保存短期上下文和长期偏好，避免每轮都从零开始。
- Planning：把复杂任务拆成步骤，并在执行失败时反思或重规划。
- Agent 与普通 LLM 的区别：是否有目标驱动的行动闭环，而不只是一次性文本生成。

## 参考答案

::: tip 面试速答
AI Agent 是在 LLM 之上增加工具、记忆和规划能力的任务执行系统。 普通 LLM 更像“回答问题的模型”，Agent 更像“围绕目标行动的系统”：它先理解目标，再决定下一步，必要时调用 API、数据库、搜索或代码执行工具，最后根据观察结果继续迭代或给出答案。
:::

一句话可以说：LLM 只能说话，Agent 能干活。 这句话适合面试开场，但要补一句边界：Agent 的“能干活”不是模型天然具备的，而是外部工具协议、执行器、状态管理和权限控制共同提供的系统能力。

- LLM：负责理解目标、推理下一步、生成工具调用意图。
- Tools：把模型意图连接到真实动作，例如 API、数据库、搜索、文件系统或业务系统。
- Memory：保存短期上下文和长期偏好，避免每轮都从零开始。
- Planning：把复杂任务拆成步骤，并在执行失败时反思或重规划。
- Agent 与普通 LLM 的区别：是否有目标驱动的行动闭环，而不只是一次性文本生成。

Agent 的本质不是“更大的模型”，而是“模型 + 控制循环 + 外部执行环境”。 一个典型 Agent 会经历 Goal -> Thought/Plan -> Action -> Observation -> Next Step 的循环。LLM 在循环中承担大脑角色，但它不会直接修改数据库或调用接口；真正的副作用由工具执行层完成。

这也是为什么面试中不能只讲“Agent 很智能”。更准确的说法是：Agent 把 LLM 的自然语言推理能力嵌入到一个可执行、可观测、可约束的系统里。 如果没有工具，Agent 只能停留在建议层；如果没有记忆，长任务会丢上下文；如果没有规划，复杂任务会变成走一步看一步；如果没有权限控制，生产环境风险会失控。

实现一个最小 Agent 时，可以把模块边界拆成四层：

1. Prompt / Policy 层：定义角色、目标、可用工具和停止条件。
2. Planner 层：决定下一步做什么，或先生成完整计划。
3. Tool Executor 层：校验参数、执行工具、捕获错误。
4. State 层：保存对话、工具结果、预算、重试次数和审计日志。

生产环境里最容易被忽略的是“边界”。工具调用必须先经过 schema 校验和权限判断，高风险动作要有人审或审批门，不能只靠 Prompt 让模型“不要乱操作”。

```python
class Agent:
    def __init__(self, llm, tools, memory, planner):
        self.llm = llm
        self.tools = tools
        self.memory = memory
        self.planner = planner

    def run(self, goal: str):
        state = self.memory.load_recent(goal)
        for _ in range(10):
            step = self.planner.next_step(goal, state)
            if step.is_final:
                return step.answer

            tool = self.tools.get(step.tool_name)
            observation = tool.execute(step.arguments)
            state.append({"step": step, "observation": observation})

        return "任务未在最大轮次内完成，需要人工介入。"
```

简答版：AI Agent 是能围绕目标自主决策和调用工具的 LLM 应用系统，核心是 LLM、Tools、Memory、Planning 四件套。

详答版：我会把 Agent 理解成一个闭环系统。LLM 负责推理，Tools 负责连接真实世界，Memory 负责保存上下文，Planning 负责拆解和纠偏。和普通 LLM 最大的区别是，普通 LLM 只输出文本，Agent 可以通过工具把决策转化为动作。

加分版：生产级 Agent 不能只看“会不会调用工具”，还要看是否有预算、权限、审计、停止条件和失败恢复机制。否则 Demo 能跑，线上很容易出现死循环、越权调用或不可追踪的问题。

## 深入追问

**追问 1：Agent 一定需要长期记忆吗？**

不一定。 简单任务只需要短期上下文；跨会话偏好、项目知识和历史经验才需要长期记忆。长期记忆引入后，还要处理检索噪声、过期信息和冲突合并。

**追问 2：只给 LLM 一个很强的 Prompt，算 Agent 吗？**

通常不算生产意义上的 Agent。 Prompt 可以诱导模型按步骤思考，但没有工具执行、状态管理和反馈循环时，它仍然主要是一次性生成。

## 常见误区

- Agent 的本质不是“更大的模型”，而是“模型 + 控制循环 + 外部执行环境”。 一个典型 Agent 会经历 Goal -> Thought/Plan -> Action -> Observation -> Next Step 的循环。LLM 在循环中承担大脑角色，但它不会直接修改数据库或调用接口；真正的副作用由工具执行层完成
- 这也是为什么面试中不能只讲“Agent 很智能”。更准确的说法是：Agent 把 LLM 的自然语言推理能力嵌入到一个可执行、可观测、可约束的系统里。 如果没有工具，Agent 只能停留在建议层；如果没有记忆，长任务会丢上下文；如果没有规划，复杂任务会变成走一步看一步；如果没有权限控制，生产环境风险会失控
- 生产环境里最容易被忽略的是“边界”。工具调用必须先经过 schema 校验和权限判断，高风险动作要有人审或审批门，不能只靠 Prompt 让模型“不要乱操作”
- 加分版：生产级 Agent 不能只看“会不会调用工具”，还要看是否有预算、权限、审计、停止条件和失败恢复机制。否则 Demo 能跑，线上很容易出现死循环、越权调用或不可追踪的问题

## 参考资料

- [Anthropic：Building Effective Agents](https://www.anthropic.com/research/building-effective-agents)
- [OpenAI：Agents 指南](https://platform.openai.com/docs/guides/agents)

**相关题目：**
- [react-pattern-flow](/question-bank/agent-design/react-pattern-flow)
- [function-calling-principles](/question-bank/agent-design/function-calling-principles)

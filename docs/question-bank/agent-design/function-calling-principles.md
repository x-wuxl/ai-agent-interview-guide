---
title: Function Calling 的原理是什么？
slug: function-calling-principles
description: Function Calling 的原理是什么？问答涵盖原理、工程实践、权衡边界、常见误区与失败场景，帮助系统掌握考点，从容应对面试。
keywords:
  - Function Calling 的原理是什么
  - Function Calling
  - 工具调用
  - 结构化输出
category: agent-design
subcategory: 工具调用
tags:
  - Function Calling
  - 工具调用
  - 结构化输出
difficulty: 中级
status: reviewed
updated: 2026-07-05
head:
  - - meta
    - name: robots
      content: index,follow
  - - meta
    - property: og:title
      content: Function Calling 的原理是什么
  - - meta
    - property: og:description
      content: Function Calling 的原理是什么，覆盖原理、工程实践与常见误区。
---

# Function Calling 的原理是什么？

## 考察点

- 定义工具 Schema：函数名、描述、参数字段和类型。
- 注册工具：在模型调用时告诉模型可用工具集合。
- 解析调用：读取模型返回的函数名和参数。
- 执行工具：由业务代码调用真实 API、数据库或服务。
- 返回结果：把执行结果交回模型生成最终回答。

## 参考答案

::: tip 面试速答
Function Calling 的本质是把用户的自然语言需求转成结构化 JSON 参数，再由应用程序调用真实函数或 API。 模型负责“决定调用哪个函数、填哪些参数”，系统负责“校验参数、执行函数、把结果返回给模型”。
:::

所以它不是让模型真的执行代码，而是让模型生成一个可被程序解析和校验的调用意图。

- 定义工具 Schema：函数名、描述、参数字段和类型。
- 注册工具：在模型调用时告诉模型可用工具集合。
- 解析调用：读取模型返回的函数名和参数。
- 执行工具：由业务代码调用真实 API、数据库或服务。
- 返回结果：把执行结果交回模型生成最终回答。

普通 API 调用是程序员直接写代码调用接口；Function Calling 是模型根据自然语言上下文选择要不要调用某个函数，并生成结构化参数。 这解决的是“自然语言到结构化动作”的桥接问题。

需要强调的是，执行边界在应用程序，不在模型。 模型输出的函数名和参数应先经过白名单、schema 和业务规则校验；涉及敏感动作时，再叠加权限或审批流程。

让 Function Calling 稳定的关键做法：

- 工具描述要短而具体，避免多个工具职责重叠。
- 参数 schema 要表达必填、枚举、范围和格式约束。
- 执行前二次校验参数，不把模型输出直接传给业务系统。
- 工具返回结构化结果，避免模型从长文本日志里猜。
- 对失败类型做分类：参数错误、权限不足、外部服务失败、无结果。

```python
tools = {
    "query_customer_orders": {
        "description": "按客户 ID 查询订单列表",
        "schema": {
            "customer_id": "string",
            "limit": "integer"
        }
    }
}

tool_call = llm.choose_tool(user_question, tools)

if tool_call.name not in tools:
    raise ValueError("unknown tool")

validate(tool_call.arguments, tools[tool_call.name]["schema"])
result = query_customer_orders(**tool_call.arguments)
answer = llm.summarize_result(user_question, result)
```

简答版：Function Calling 是让 LLM 输出结构化函数调用，而不是直接输出一段自然语言答案。

详答版：流程是先定义工具 schema，再把工具注册给模型。模型判断需要调用工具时返回函数名和参数，应用程序解析后执行真实 API，再把结果交回模型生成最终回答。

加分版：我会强调执行权在系统侧。模型只产生调用意图，真正执行前必须做 schema 校验、权限校验、审计和错误处理，尤其是数据库写入、外部通知、支付这类高风险动作。

## 深入追问

**追问 1：Function Calling 和 Agent 是什么关系？**

Function Calling 是 Agent 调用工具的一种常见机制，但它本身不等于 Agent。 Agent 还需要目标管理、记忆、规划、循环控制和观察反馈。

**追问 2：如何避免模型调用错工具？**

可以减少工具重叠、改进工具描述、增加 few-shot 示例、执行前做参数校验，并在工具失败后返回清晰错误让模型修正。

## 常见误区

- 普通 API 调用是程序员直接写代码调用接口；Function Calling 是模型根据自然语言上下文选择要不要调用某个函数，并生成结构化参数。 这解决的是“自然语言到结构化动作”的桥接问题
- 简答版：Function Calling 是让 LLM 输出结构化函数调用，而不是直接输出一段自然语言答案
- 所以它不是让模型真的执行代码，而是让模型生成一个可被程序解析和校验的调用意图

## 参考资料

- [OpenAI 文档：Function Calling](https://platform.openai.com/docs/guides/function-calling)
- [Anthropic 文档：Tool Use](https://docs.anthropic.com/en/docs/build-with-claude/tool-use)

**相关题目：**
- [ai-agent-core-components](/question-bank/agent-design/ai-agent-core-components)

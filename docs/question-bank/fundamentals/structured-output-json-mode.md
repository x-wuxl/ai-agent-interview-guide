---
title: 如何让 LLM 稳定输出结构化 JSON？
slug: structured-output-json-mode
description: 如何让 LLM 稳定输出结构化 JSON？问答涵盖原理、工程实践、权衡边界、常见误区与失败场景，帮助系统掌握考点，从容应对面试。
keywords:
  - 结构化输出
  - JSON Mode
  - Schema
category: fundamentals
tags:
  - 结构化输出
  - JSON Mode
  - Schema
  - Pydantic
difficulty: 中级
status: reviewed
updated: 2026-07-29
head:
  - - meta
    - name: robots
      content: index,follow
  - - meta
    - property: og:title
      content: 如何让 LLM 稳定输出结构化 JSON
  - - meta
    - property: og:description
      content: 对比 Prompt 约束、JSON Mode 与 Structured Outputs 三种方式，给出生产实践建议。
---

# 如何让 LLM 稳定输出结构化 JSON？

## 考察点

对比 Prompt 约束、JSON Mode 与 Structured Outputs 三种方式，给出生产实践建议。

## 参考答案

三种方式：① Prompt 约束（最简单但不稳定）；② JSON Mode（保证语法合法但字段不受控）；③ Structured Outputs + Pydantic Schema（最可靠，类型和必填都有保证）。

生产环境用第三种，配合 tenacity 重试并兜底返回默认值，解析失败率可降到 0.1% 以下。

## 深入追问

追问会聚焦在概念的边界、成本权衡与实际生产中的失效场景，考察是否真正理解了机制而不仅是背结论。

## 常见误区

- 只用 Prompt 约束，未做 schema 校验与重试，解析偶发失败即系统崩溃。
- 混淆 JSON Mode 与 Structured Outputs，前者不保证字段符合 Schema。

## 参考资料

- [OpenAI 文档：Structured Outputs](https://platform.openai.com/docs/guides/structured-outputs)

**相关题目：**
- [few-shot-prompt-design](/question-bank/fundamentals/few-shot-prompt-design)
- [sampling-parameters-top-p-top-k](/question-bank/fundamentals/sampling-parameters-top-p-top-k)

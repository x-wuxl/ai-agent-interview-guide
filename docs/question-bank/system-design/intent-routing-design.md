---
title: 用户问题如何路由到 AI 系统？意图识别如何实现？
slug: intent-routing-design
description: 用户问题如何路由到 AI 系统？意图识别如何实现？问答涵盖原理、工程实践、权衡边界、常见误区与失败场景，帮助系统掌握考点，从容应对面试。
keywords:
  - 意图识别
  - 路由分发
  - 模型选型
category: system-design
tags:
  - 意图识别
  - 路由分发
  - 模型选型
difficulty: 中级
status: reviewed
updated: 2026-07-29
head:
  - - meta
    - name: robots
      content: index,follow
  - - meta
    - property: og:title
      content: 用户问题如何路由到 AI 系统？意图识别如何实现
  - - meta
    - property: og:description
      content: 说明意图识别与路由的实现方式及大模型选型逻辑。
---

# 用户问题如何路由到 AI 系统？意图识别如何实现？

## 考察点

说明意图识别与路由的实现方式及大模型选型逻辑。

## 参考答案

意图识别实现：用 LLM 做意图分类（简单问题用小模型，复杂问题用大模型），或用 FastText 等训练专用分类器。路由策略：根据意图直接调工具可省去 ReAct 推理，显著降低延迟与成本。

大模型选型逻辑：看任务复杂度（简单用小模型）、看语言（中文考虑 DeepSeek/Qwen）、看成本（预算有限用开源本地部署）、看延迟（实时场景需要流式输出）。

## 深入追问

追问会聚焦在概念的边界、成本权衡与实际生产中的失效场景，考察是否真正理解了机制而不仅是背结论。

## 常见误区

- 把所有请求都路由到大模型，浪费成本且延迟高。
- 意图分类覆盖不全，未定义兜底路由导致误转或死循环。

## 参考资料

- [OpenAI 文档：模型选择](https://platform.openai.com/docs/guides/model-selection)

**相关题目：**
- [ai-cost-optimization](/question-bank/engineering/ai-cost-optimization)
- [agentic-rag](/question-bank/rag/agentic-rag)

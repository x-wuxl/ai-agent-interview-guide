---
title: 如何实现 LLM 的流式输出？SSE 和 WebSocket 怎么选？
slug: llm-streaming-sse-websocket
description: 如何实现 LLM 的流式输出？SSE 和 WebSocket 怎么选？问答涵盖原理、工程实践、权衡边界、常见误区与失败场景，帮助系统掌握考点，从容应对面试。
keywords:
  - 流式输出
  - SSE
  - WebSocket
category: engineering
tags:
  - 流式输出
  - SSE
  - WebSocket
difficulty: 中级
status: reviewed
updated: 2026-07-29
head:
  - - meta
    - name: robots
      content: index,follow
  - - meta
    - property: og:title
      content: 如何实现 LLM 的流式输出？SSE 和 WebSocket 怎么选
  - - meta
    - property: og:description
      content: 说明流式输出的价值，并对比 SSE 与 WebSocket 的适用场景。
---

# 如何实现 LLM 的流式输出？SSE 和 WebSocket 怎么选？

## 考察点

说明流式输出的价值，并对比 SSE 与 WebSocket 的适用场景。

## 参考答案

流式输出降低首 token 延迟（TTFT），用户边看边思考，体验更好。SSE：简单、原生支持、单向通信，99% 的 AI 问答场景够用；WebSocket：双向通信、低延迟，但实现复杂（心跳、重连），适合需要客户端交互的场景。

AI 应用默认优先选 SSE，只有在需要服务端主动推送或双向交互时才引入 WebSocket。

## 深入追问

追问会聚焦在概念的边界、成本权衡与实际生产中的失效场景，考察是否真正理解了机制而不仅是背结论。

## 常见误区

- 为了“更现代”盲目上 WebSocket，增加复杂度却收益很小。
- 忽略前端的流式中断、重连与超时处理导致体验问题。

## 参考资料

- [OpenAI 文档：Streaming](https://platform.openai.com/docs/api-reference/streaming)

**相关题目：**
- [context-engineering](/question-bank/fundamentals/context-engineering)
- [llm-reasoning-optimization](/question-bank/engineering/llm-reasoning-optimization)

---
title: 什么是 MCP（Model Context Protocol）？它的三大核心原语是什么？
slug: mcp-core-concepts
description: 什么是 MCP（Model Context Protocol）？它的三大核心原语是什么？问答涵盖原理、工程实践、权衡边界、常见误区与失败场景，帮助系统掌握考点，从容应对面试。
keywords:
  - MCP
  - Model Context Protocol
  - 工具协议
category: tools-mcp
tags:
  - MCP
  - Model Context Protocol
  - 工具协议
difficulty: 中级
status: reviewed
updated: 2026-07-29
head:
  - - meta
    - name: robots
      content: index,follow
  - - meta
    - property: og:title
      content: 什么是 MCP（Model Context Protocol）？它的三大核心原语是什么
  - - meta
    - property: og:description
      content: 说明 MCP 的定位、三大核心原语及其与 Function Calling 的区别。
---

# 什么是 MCP（Model Context Protocol）？它的三大核心原语是什么？

## 考察点

说明 MCP 的定位、三大核心原语及其与 Function Calling 的区别。

## 参考答案

MCP 是 Anthropic 发布的开放标准，为 AI 模型与外部工具/数据源建立标准化连接，类比“AI 世界的 USB 接口”。三大核心原语：Tools（AI 可调用的外部功能）、Resources（AI 可读取的数据/文件）、Prompts（可复用的 Prompt 模板）。

与 Function Calling 的区别：Function Calling 是模型级 API，MCP 是协议级标准（支持工具发现、热插拔、鉴权、限流、审计）。调用链路：MCP Host（AI 应用）→ MCP Client（协议层）→ MCP Server（工具封装）→ 外部工具/数据源。安全机制：最小权限、OAuth 鉴权、审计日志。

## 深入追问

追问会聚焦在概念的边界、成本权衡与实际生产中的失效场景，考察是否真正理解了机制而不仅是背结论。

## 常见误区

- 把 MCP 与 Function Calling 混为一谈，忽视协议级 vs 模型级的差异。
- 只搭工具不治理，缺少鉴权、限流与审计导致安全失控。

## 参考资料

- [Model Context Protocol 官方文档](https://modelcontextprotocol.io/)
- [MCP 规范（GitHub）](https://github.com/modelcontextprotocol/modelcontextprotocol)

**相关题目：**
- [function-calling-principles](/question-bank/agent-design/function-calling-principles)
- [a2a-vs-mcp-hybrid-architecture](/question-bank/agent-design/a2a-vs-mcp-hybrid-architecture)

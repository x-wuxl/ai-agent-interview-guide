---
title: Agent 的 Memory 怎么设计？
slug: agent-memory-design
description: Agent 的 Memory 怎么设计？问答涵盖原理、工程实践、权衡边界、常见误区与失败场景，帮助系统掌握考点，从容应对面试。
keywords:
  - Agent 的 Memory 怎么设计
  - Agent记忆
  - Memory
  - 短期记忆
category: agent-design
subcategory: 记忆系统
tags:
  - Agent记忆
  - Memory
  - 短期记忆
  - 长期记忆
difficulty: 中级
status: reviewed
updated: 2026-07-05
head:
  - - meta
    - name: robots
      content: index,follow
  - - meta
    - property: og:title
      content: Agent 的 Memory 怎么设计
  - - meta
    - property: og:description
      content: Agent 的 Memory 怎么设计，覆盖原理、工程实践与常见误区。
---

# Agent 的 Memory 怎么设计？

## 考察点

- 短期记忆：最近 N 轮对话、工具结果、当前任务状态。
- 长期记忆：重要事实、用户偏好、项目知识，通常存入向量数据库。
- 压缩策略：短期上下文超过限制时总结、截断或分层压缩。
- 记忆治理：处理冲突合并、过期删除、权威晋级和项目隔离。
- 召回策略：按当前 query 检索相关记忆，而不是把所有记忆塞进上下文。

## 参考答案

::: tip 面试速答
Agent Memory 可以分成短期记忆和长期记忆。短期记忆保存最近几轮对话或任务状态，长期记忆把重要信息写入外部存储，并在需要时检索回来。
:::

短期记忆解决“当前任务不要断片”，长期记忆解决“跨任务、跨会话的信息复用”。但 Memory 不是越多越好，记忆越多，检索噪声、过期信息和冲突信息也越多。

- 短期记忆：最近 N 轮对话、工具结果、当前任务状态。
- 长期记忆：重要事实、用户偏好、项目知识，通常存入向量数据库。
- 压缩策略：短期上下文超过限制时总结、截断或分层压缩。
- 记忆治理：处理冲突合并、过期删除、权威晋级和项目隔离。
- 召回策略：按当前 query 检索相关记忆，而不是把所有记忆塞进上下文。

LLM 的上下文窗口是有限的，Agent 如果只靠当前 prompt，就很难完成长任务。 Memory 的作用是把“当前上下文”和“可复用经验”分开管理：当前任务需要完整、近因、低延迟；长期知识需要可检索、可更新、可删除。

短期记忆通常是列表、环形缓冲区或运行时 state，里面保存最近对话、工具调用和观察结果。 长期记忆更像一个外部知识库，常见做法是把摘要或事实片段写入向量库，再按任务语义召回。

真正难的不是存，而是治理。相同用户可能更新偏好，项目知识可能过期，低质量记忆可能污染结果。因此要有来源、时间、权威等级和隔离边界。

一个可落地的 Memory 设计可以按三层拆：

1. Session Memory：保存当前任务最近上下文。
2. Long-term Memory：保存跨会话事实、偏好、项目知识。
3. Memory Policy：决定什么能写入、何时压缩、怎样召回、何时删除。

写入长期记忆时，不建议把整段聊天原文全部塞进去。更稳的方式是抽取事实或摘要，并附上来源、时间和作用域。

```python
class AgentMemory:
    def __init__(self, vector_store, max_recent=10):
        self.recent = []
        self.vector_store = vector_store
        self.max_recent = max_recent

    def add_turn(self, message):
        self.recent.append(message)
        if len(self.recent) > self.max_recent:
            summary = summarize(self.recent[:5])
            self.vector_store.add(summary, metadata={"scope": "session"})
            self.recent = self.recent[5:]

    def load(self, query):
        recalled = self.vector_store.search(query, k=3)
        return recalled + self.recent
```

简答版：Agent Memory 分短期和长期。短期保存最近上下文，长期把重要信息写到外部存储，按需检索回来。

详答版：短期记忆通常用列表或环形缓冲区，超过窗口后总结或截断。长期记忆会把重要事实、用户偏好、项目知识写入向量数据库，执行任务时按 query 召回相关片段。

加分版：Memory 的难点不是存储，而是治理。要解决过期、冲突、低质量记忆污染、跨项目隔离和权威等级问题，否则长期记忆会把 Agent 带偏。

## 深入追问

**追问 1：所有对话都应该写入长期记忆吗？**

不应该。 长期记忆应该只保存可复用、稳定、对未来任务有价值的信息；临时闲聊和一次性工具日志更适合留在短期上下文或 trace 里。

**追问 2：长期记忆召回不准怎么办？**

可以改进切分粒度、增加 metadata 过滤、控制 k 值、加入时间衰减，并让模型判断召回内容是否真的相关。

## 常见误区

- 召回策略：按当前 query 检索相关记忆，而不是把所有记忆塞进上下文
- 真正难的不是存，而是治理。相同用户可能更新偏好，项目知识可能过期，低质量记忆可能污染结果。因此要有来源、时间、权威等级和隔离边界
- 加分版：Memory 的难点不是存储，而是治理。要解决过期、冲突、低质量记忆污染、跨项目隔离和权威等级问题，否则长期记忆会把 Agent 带偏
- 短期记忆解决“当前任务不要断片”，长期记忆解决“跨任务、跨会话的信息复用”。但 Memory 不是越多越好，记忆越多，检索噪声、过期信息和冲突信息也越多

## 参考资料

- [MemGPT: Towards LLMs as Operating Systems](https://arxiv.org/abs/2310.08560)
- [LangChain 文档：Memory](https://python.langchain.com/docs/concepts/memory/)

**相关题目：**
- [ai-agent-core-components](/question-bank/agent-design/ai-agent-core-components)

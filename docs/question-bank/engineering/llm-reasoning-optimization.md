---
title: LLM 推理优化有哪些关键技术？
slug: llm-reasoning-optimization
description: LLM 推理优化有哪些关键技术？问答涵盖原理、工程实践、权衡边界、常见误区与失败场景，帮助系统掌握考点，从容应对面试。
keywords:
  - 推理优化
  - vLLM
  - 量化
category: engineering
tags:
  - 推理优化
  - vLLM
  - 量化
  - KV Cache
difficulty: 高级
status: reviewed
updated: 2026-07-29
head:
  - - meta
    - name: robots
      content: index,follow
  - - meta
    - property: og:title
      content: LLM 推理优化有哪些关键技术
  - - meta
    - property: og:description
      content: 梳理 KV Cache、PagedAttention、量化、投机解码等推理优化技术及选型。
---

# LLM 推理优化有哪些关键技术？

## 考察点

梳理 KV Cache、PagedAttention、量化、投机解码等推理优化技术及选型。

## 参考答案

推理优化关键：① KV Cache（缓存已计算的 Key-Value 避免重复计算，但显存占用大）；② PagedAttention（vLLM 核心，像操作系统虚拟内存一样管理 KV Cache，吞吐提升 2-4 倍）；③ 量化（INT8/INT4，GPTQ/AWQ/GGUF，降精度换速度与内存）；④ 投机解码（小模型草稿 + 大模型验证）；⑤ Continuous Batching（动态批处理提升 GPU 利用率）。

选型：高吞吐 → vLLM，低延迟 → TensorRT-LLM，简单部署 → SGLang。

## 深入追问

追问会聚焦在概念的边界、成本权衡与实际生产中的失效场景，考察是否真正理解了机制而不仅是背结论。

## 常见误区

- 只盯吞吐而忽略首 token 延迟（TTFT）对交互体验的影响。
- 无脑上低比特量化，破坏输出质量后又回退，缺乏系统性评估。

## 参考资料

- [vLLM：PagedAttention 论文](https://arxiv.org/abs/2309.06180)

**相关题目：**

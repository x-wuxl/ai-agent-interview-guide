---
title: vLLM、SGLang、TensorRT-LLM 三大推理框架各自定位是什么？
slug: vllm-sglang-tensorrt-llm
description: vLLM、SGLang、TensorRT-LLM 三大推理框架各自定位是什么？问答涵盖原理、工程实践、权衡边界、常见误区与失败场景，帮助系统掌握考点，从容应对面试。
keywords:
  - 推理框架
  - vLLM
  - SGLang
category: engineering
tags:
  - 推理框架
  - vLLM
  - SGLang
  - TensorRT-LLM
difficulty: 高级
status: reviewed
updated: 2026-07-29
head:
  - - meta
    - name: robots
      content: index,follow
  - - meta
    - property: og:title
      content: vLLM、SGLang、TensorRT-LLM 三大推理框架各自定位是什么
  - - meta
    - property: og:description
      content: 对比三大推理框架的定位、核心技术与生产选型建议。
---

# vLLM、SGLang、TensorRT-LLM 三大推理框架各自定位是什么？

## 考察点

对比三大推理框架的定位、核心技术与生产选型建议。

## 参考答案

三大框架定位：vLLM（PagedAttention，均衡通用，高吞吐 + 易用性，业界最广泛）；SGLang（RadixAttention + 前缀复用，多轮对话与结构化输出场景首选）；TensorRT-LLM（NVIDIA 硬件深度优化，极致低延迟生产部署）。

PagedAttention 受 OS 虚拟内存启发，按“页”管理 KV Cache，显存利用率从约 20% 提升到 90%+，吞吐提升 2-10 倍。

选型：通用场景 → vLLM；多轮对话/结构化输出 → SGLang；极致低延迟生产 → TensorRT-LLM。

## 深入追问

追问会聚焦在概念的边界、成本权衡与实际生产中的失效场景，考察是否真正理解了机制而不仅是背结论。

## 常见误区

- 盲目跟风某一个框架，不按并发、延迟、硬件场景选型。
- 只对比吞吐，忽略 TTFT（首 token 延迟）与显存上限对实际部署的约束。

## 参考资料

- [vLLM GitHub](https://github.com/vllm-project/vllm)
- [SGLang 文档](https://docs.sglang.ai/)
- [TensorRT-LLM 文档](https://nvidia.github.io/TensorRT-LLM/)

**相关题目：**
- [llm-inference-training-prefill-decode](/question-bank/engineering/llm-inference-training-prefill-decode)
- [llm-reasoning-optimization](/question-bank/engineering/llm-reasoning-optimization)

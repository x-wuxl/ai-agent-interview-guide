---
title: 向量数据库有哪些索引类型？HNSW 和 IVF 有什么区别？
slug: vector-index-hnsw-ivf
description: 向量数据库有哪些索引类型？HNSW 和 IVF 有什么区别？问答涵盖原理、工程实践、权衡边界、常见误区与失败场景，帮助系统掌握考点，从容应对面试。
keywords:
  - 向量索引
  - HNSW
  - IVF
category: engineering
tags:
  - 向量索引
  - HNSW
  - IVF
  - 向量数据库
difficulty: 高级
status: reviewed
updated: 2026-07-29
head:
  - - meta
    - name: robots
      content: index,follow
  - - meta
    - property: og:title
      content: 向量数据库有哪些索引类型？HNSW 和 IVF 有什么区别
  - - meta
    - property: og:description
      content: 对比 HNSW、IVF、IVF-PQ、LSH 等向量索引的精度、速度与内存取舍。
---

# 向量数据库有哪些索引类型？HNSW 和 IVF 有什么区别？

## 考察点

对比 HNSW、IVF、IVF-PQ、LSH 等向量索引的精度、速度与内存取舍。

## 参考答案

主流索引：HNSW（多层图 + 贪心搜索，速度最快 O(log N)，精度高但内存占用高）、IVF（先聚类再在簇内搜索，速度中等、内存中等）、IVF-PQ（IVF + 向量压缩，内存最低，适合大数据量）、LSH（局部敏感哈希，超大规模近似）、Flat（暴力搜索，仅适合小数据量）。

选择：内存充足追求速度 → HNSW；数据量大可接受精度损失 → IVF；内存受限 → IVF-PQ。

## 深入追问

追问会聚焦在概念的边界、成本权衡与实际生产中的失效场景，考察是否真正理解了机制而不仅是背结论。

## 常见误区

- 把小项目也按超大规模的场景上 HNSW/PQ，过度设计。
- 忽略索引构建时间与增量更新的成本，只比查询速度。

## 参考资料

- [HNSW：Efficient and Robust Approximate Nearest Neighbor Search](https://arxiv.org/abs/1603.09320)

**相关题目：**
- [vector-database-for-rag](/question-bank/rag/vector-database-for-rag)
- [embedding-model-selection](/question-bank/rag/embedding-model-selection)

---
title: 如何选择 Chunk 大小？有什么影响？
slug: chunk-size-strategy
category: RAG
subcategory: 分块策略
tags:
  - Chunking
  - 文档切分
  - 分块策略
difficulty: 中级
variants:
  - 语义分块和固定长度分块有什么区别？
  - Parent-Child 索引是什么？
key_points:
  - Chunk 太小检索精确但语义可能不完整，太大语义完整但噪声更多。
  - 通用文档可从 500-1000 tokens 和 10-20% overlap 开始试验。
  - 进阶策略包括重叠切分、语义切分和父子文档索引。
status: published
date: 2026-06-21
updated: 2026-07-05
source:
  - raw_data/03
  - cleaned_data/RAG_检索增强生成
related:
  - rag-pipeline
  - hybrid-search-rerank
roadmap: rag-foundation
draft: false
---

## 面试速答

::: tip 面试速答
Chunk 大小是在检索精度和语义完整性之间权衡：小 chunk 更精确但可能缺上下文，大 chunk 更完整但容易带入噪声。通用文档可以从 500-1000 tokens、10-20% overlap 开始调。[源]
:::

Chunk 不是越小越好，也不是越大越好。要结合文档结构、问题类型、embedding 模型和 LLM 上下文预算一起调。[推理]

## 核心考点

- 小 chunk：定位精确，但可能丢失上下文。[源]
- 大 chunk：语义完整，但检索不够精确，token 成本更高。[源]
- overlap：缓解边界信息被切断的问题。[源]
- 语义切分：按标题、段落、语义边界切分。[源]
- Parent-Child：检索小 chunk，返回更大的父文档上下文。[源]

## 原理解析

RAG 检索的基本单位通常是 chunk。如果 chunk 切得不好，后续 embedding、向量检索和 rerank 都会受影响。[推理]

固定长度切分实现简单，但可能把一个完整语义段切断。语义切分更贴近文档结构，但实现复杂度更高。[源][推理] Parent-Child 索引则是折中：用小块保证召回精度，用父文档保证回答上下文完整。[源]

## 工程实践

建议先做离线评估：准备一组真实问题，比较不同 chunk size、overlap 和切分策略下的召回命中率、噪声比例和答案质量。[推理]

不要只看向量相似度分数。真正重要的是检索回来的 chunk 是否包含回答所需证据，以及给 LLM 的上下文是否足够但不过载。[推理]

## 示例代码

```python
def split_with_overlap(tokens, chunk_size=800, overlap=100):
    chunks = []
    start = 0
    while start < len(tokens):
        end = start + chunk_size
        chunks.append(tokens[start:end])
        start = end - overlap
    return chunks
```

## 面试表达话术

简答版：Chunk 大小要平衡精确性和完整性。小块准但容易断语义，大块完整但噪声和成本更高。[源]

详答版：通用文档可以从 500-1000 tokens、10-20% overlap 开始。进阶做法包括按标题段落做语义切分，以及 Parent-Child 索引：检索小 chunk，返回父文档上下文。[源]

加分版：我会用真实 QA 集离线评估不同切分策略，而不是拍脑袋定 chunk size。指标看召回命中、上下文噪声、最终答案质量和 token 成本。[推理]

## 常见追问

**追问 1：为什么需要 overlap？**

为了避免答案所需信息刚好落在两个 chunk 边界时被切断。overlap 能保留相邻上下文，但也会增加索引量和重复召回。[源][推理]

**追问 2：语义分块一定比固定长度好吗？**

不一定。语义分块更贴近文档结构，但实现成本更高；结构简单的文档用固定长度加 overlap 可能已经足够。[推理]

## 延伸阅读

- 建议继续阅读：`rag-pipeline`，理解切分在索引流水线中的位置。
- 建议继续阅读：`vector-database-for-rag`，理解 chunk 如何进入向量库。

### 事实清单 / 规格表

| 陈述 | 来源 | 核验状态 |
| --- | --- | --- |
| 小 chunk 精确但语义不完整，大 chunk 完整但检索不精确 | [源] cleaned_data/RAG_检索增强生成 | 已抽检 |
| 通用文档经验值 500-1000 tokens，overlap 10-20% | [源] cleaned_data/RAG_检索增强生成 | 待人工抽检 |
| Parent-Child 索引是检索小 chunk 返回大文档 | [源] cleaned_data/RAG_检索增强生成 | 已抽检 |

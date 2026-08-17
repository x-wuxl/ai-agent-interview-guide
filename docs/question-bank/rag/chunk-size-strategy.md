---
title: 如何选择 Chunk 大小？有什么影响？
slug: chunk-size-strategy
description: 如何选择 Chunk 大小？有什么影响？问答涵盖原理、工程实践、权衡边界、常见误区与失败场景，帮助系统掌握考点，从容应对面试。
keywords:
  - 如何选择 Chunk 大小
  - Chunking
  - 文档切分
  - 分块策略
category: rag
subcategory: 分块策略
tags:
  - Chunking
  - 文档切分
  - 分块策略
difficulty: 中级
status: reviewed
updated: 2026-07-05
head:
  - - meta
    - name: robots
      content: index,follow
  - - meta
    - property: og:title
      content: 如何选择 Chunk 大小？有什么影响
  - - meta
    - property: og:description
      content: 如何选择 Chunk 大小？有什么影响，覆盖原理、工程实践与常见误区。
---

# 如何选择 Chunk 大小？有什么影响？

## 考察点

- 小 chunk：定位精确，但可能丢失上下文。
- 大 chunk：语义完整，但检索不够精确，token 成本更高。
- overlap：缓解边界信息被切断的问题。
- 语义切分：按标题、段落、语义边界切分。
- Parent-Child：检索小 chunk，返回更大的父文档上下文。

## 参考答案

::: tip 面试速答
Chunk 大小是在检索精度和语义完整性之间权衡：小 chunk 更精确但可能缺上下文，大 chunk 更完整但容易带入噪声。通用文档可以从 500-1000 tokens、10-20% overlap 开始调。
:::

Chunk 不是越小越好，也不是越大越好。要结合文档结构、问题类型、embedding 模型和 LLM 上下文预算一起调。

- 小 chunk：定位精确，但可能丢失上下文。
- 大 chunk：语义完整，但检索不够精确，token 成本更高。
- overlap：缓解边界信息被切断的问题。
- 语义切分：按标题、段落、语义边界切分。
- Parent-Child：检索小 chunk，返回更大的父文档上下文。

RAG 检索的基本单位通常是 chunk。如果 chunk 切得不好，后续 embedding、向量检索和 rerank 都会受影响。

固定长度切分实现简单，但可能把一个完整语义段切断。语义切分更贴近文档结构，但实现复杂度更高。 Parent-Child 索引则是折中：用小块保证召回精度，用父文档保证回答上下文完整。

建议先做离线评估：准备一组真实问题，比较不同 chunk size、overlap 和切分策略下的召回命中率、噪声比例和答案质量。

不要只看向量相似度分数。真正重要的是检索回来的 chunk 是否包含回答所需证据，以及给 LLM 的上下文是否足够但不过载。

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

简答版：Chunk 大小要平衡精确性和完整性。小块准但容易断语义，大块完整但噪声和成本更高。

详答版：通用文档可以从 500-1000 tokens、10-20% overlap 开始。进阶做法包括按标题段落做语义切分，以及 Parent-Child 索引：检索小 chunk，返回父文档上下文。

加分版：我会用真实 QA 集离线评估不同切分策略，而不是拍脑袋定 chunk size。指标看召回命中、上下文噪声、最终答案质量和 token 成本。

## 深入追问

**追问 1：为什么需要 overlap？**

为了避免答案所需信息刚好落在两个 chunk 边界时被切断。overlap 能保留相邻上下文，但也会增加索引量和重复召回。

**追问 2：语义分块一定比固定长度好吗？**

不一定。语义分块更贴近文档结构，但实现成本更高；结构简单的文档用固定长度加 overlap 可能已经足够。

## 常见误区

- 不要只看向量相似度分数。真正重要的是检索回来的 chunk 是否包含回答所需证据，以及给 LLM 的上下文是否足够但不过载
- 简答版：Chunk 大小要平衡精确性和完整性。小块准但容易断语义，大块完整但噪声和成本更高
- 加分版：我会用真实 QA 集离线评估不同切分策略，而不是拍脑袋定 chunk size。指标看召回命中、上下文噪声、最终答案质量和 token 成本
- Chunk 大小是在检索精度和语义完整性之间权衡：小 chunk 更精确但可能缺上下文，大 chunk 更完整但容易带入噪声。通用文档可以从 500-1000 tokens、10-20% overlap 开始调

## 参考资料

- [LangChain 文档：Text Splitters](https://python.langchain.com/docs/concepts/text_splitters/)
- [Contextual Retrieval（Anthropic）](https://www.anthropic.com/news/contextual-retrieval)

**相关题目：**
- [semantic-chunking](/question-bank/rag/semantic-chunking)
- [rag-pipeline](/question-bank/rag/rag-pipeline)

---
title: 什么是 Semantic Chunking（语义分块）？与固定长度分块有什么区别？
slug: semantic-chunking
description: 什么是 Semantic Chunking（语义分块）？与固定长度分块有什么区别？问答涵盖原理、工程实践、权衡边界、常见误区与失败场景，帮助系统掌握考点，从容应对面试。
keywords:
  - 什么是 Semantic Chunking（语义分块）
  - Semantic Chunking
  - 语义分块
  - Context Cliff
category: rag
subcategory: 分块策略
tags:
  - Semantic Chunking
  - 语义分块
  - Context Cliff
  - Late Chunking
difficulty: 高级
status: reviewed
updated: 2026-07-05
head:
  - - meta
    - name: robots
      content: index,follow
  - - meta
    - property: og:title
      content: 什么是 Semantic Chunking（语义分块）？与固定长度分块有什么区别
  - - meta
    - property: og:description
      content: 什么是 Semantic Chunking（语义分块）？与固定长度分块有什么区别，覆盖原理、工程实践与常见误区。
---

# 什么是 Semantic Chunking（语义分块）？与固定长度分块有什么区别？

## 考察点

- 固定长度分块：按字符、token 或固定窗口切分。
- 语义分块：按语义单元和相似度边界切分。
- Context Cliff：chunk 边界处语义断裂导致检索质量下降。
- Late Chunking：先保留更完整上下文，再进行切分或表示处理。
- 语义分块需要评估，不是默认优于所有固定策略。

## 参考答案

::: tip 面试速答
Semantic Chunking 是按语义完整性切分文档，而不是按固定长度硬切。它通常用句子、段落、标题或 embedding 相似度判断边界，目标是避免把完整语义拆断。
:::

固定长度切分简单稳定，但可能在句子中间截断；语义分块更贴近文档结构，但实现和评估更复杂。

- 固定长度分块：按字符、token 或固定窗口切分。
- 语义分块：按语义单元和相似度边界切分。
- Context Cliff：chunk 边界处语义断裂导致检索质量下降。
- Late Chunking：先保留更完整上下文，再进行切分或表示处理。
- 语义分块需要评估，不是默认优于所有固定策略。

RAG 检索到的是 chunk。如果一个 chunk 恰好切断了定义、表格、步骤或因果关系，LLM 看到的证据就会不完整。 Semantic Chunking 试图让每个 chunk 更像完整语义单元。

源材料中给出的做法是：先按句子切分，再用 embedding 相似度判断新句子是否仍属于当前 chunk；相似度低时开始新 chunk。

落地语义分块时，建议先从文档结构做起：标题、段落、列表、表格和代码块通常比纯 embedding 阈值更可解释。 对结构弱的长文本，再用 embedding 相似度辅助切分。

需要注意阈值调参：阈值太高会切得过碎，阈值太低会把不相关内容粘在一起。

```python
def semantic_chunking(sentences, similarity_threshold=0.7):
    chunks = [[sentences[0]]]
    for sentence in sentences[1:]:
        similarity = cosine_sim(embed(sentence), embed(" ".join(chunks[-1])))
        if similarity > similarity_threshold:
            chunks[-1].append(sentence)
        else:
            chunks.append([sentence])
    return [" ".join(chunk) for chunk in chunks]
```

简答版：Semantic Chunking 是按语义边界切分文档，避免固定长度分块把完整语义拆断。

详答版：固定长度分块实现简单，但可能截断句子、段落或表格。语义分块会按标题、段落或 embedding 相似度判断边界，让 chunk 更完整，提高检索上下文质量。

加分版：我不会盲目上语义分块。会用真实 QA 集比较固定长度、结构化切分、语义切分和 Parent-Child 索引，看召回、噪声、延迟和成本。

## 深入追问

**追问 1：Context Cliff 是什么？**

Context Cliff 指 chunk 边界处语义突然断裂，导致检索到的片段缺少关键上下文，影响答案质量。

**追问 2：语义分块的缺点是什么？**

实现复杂、阈值敏感、索引不稳定，且需要额外 embedding 或结构解析成本。

## 常见误区

- 语义分块需要评估，不是默认优于所有固定策略
- Semantic Chunking 是按语义完整性切分文档，而不是按固定长度硬切。它通常用句子、段落、标题或 embedding 相似度判断边界，目标是避免把完整语义拆断

## 参考资料

- [LangChain Semantic Chunker](https://python.langchain.com/docs/how_to/semantic-chunker/)
- [Contextual Retrieval（Anthropic）](https://www.anthropic.com/news/contextual-retrieval)

**相关题目：**
- [chunk-size-strategy](/question-bank/rag/chunk-size-strategy)

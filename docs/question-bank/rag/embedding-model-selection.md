---
title: Embedding 模型如何选型？有哪些主流选择？
slug: embedding-model-selection
description: Embedding 模型如何选型？有哪些主流选择？问答涵盖原理、工程实践、权衡边界、常见误区与失败场景，帮助系统掌握考点，从容应对面试。
keywords:
  - Embedding 模型如何选型
  - Embedding
  - 向量化
  - 模型选型
category: rag
subcategory: 向量化
tags:
  - Embedding
  - 向量化
  - 模型选型
  - BGE
difficulty: 中级
status: reviewed
updated: 2026-07-05
head:
  - - meta
    - name: robots
      content: index,follow
  - - meta
    - property: og:title
      content: Embedding 模型如何选型？有哪些主流选择
  - - meta
    - property: og:description
      content: Embedding 模型如何选型？有哪些主流选择，覆盖原理、工程实践与常见误区。
---

# Embedding 模型如何选型？有哪些主流选择？

## 考察点

- Embedding 把文本转成一串数字向量。
- 维度表示用多少个数描述文本语义特征。
- 相似度常用余弦相似度衡量。
- 选型维度包括语言、成本、性能、部署和领域适配。
- 模型推荐和榜单会随时间变化，发布前应核验最新版本。

## 参考答案

::: tip 面试速答
Embedding 是把文本转成语义向量，用余弦相似度等方法衡量文本相关性。选型主要看语言覆盖、效果评测、成本、部署方式和领域适配。
:::

中文 RAG 可以优先关注中文或多语言表现好的模型；数据敏感场景更适合本地部署，预算充足且希望少运维时可以使用闭源 API。

- Embedding 把文本转成一串数字向量。
- 维度表示用多少个数描述文本语义特征。
- 相似度常用余弦相似度衡量。
- 选型维度包括语言、成本、性能、部署和领域适配。
- 模型推荐和榜单会随时间变化，发布前应核验最新版本。

RAG 中的向量检索依赖 Embedding 质量。问题和文档都会被映射到向量空间，语义相近的文本距离更近。 如果 Embedding 模型不适合当前语言或领域，再好的向量库也只能快速召回错误内容。

1536 维这类说法可以理解为：模型用 1536 个数描述文本的语义特征。 维度不是越高越好，真正要看检索效果、成本、延迟和存储开销。

选型建议用离线评测而不是只看榜单：

1. 准备真实 query 和标准相关文档。
2. 比较不同模型的 top-k 命中率和 MRR/NDCG 等检索指标。
3. 加入延迟、单次成本、部署复杂度和数据合规约束。
4. 对特定行业术语多的场景，考虑领域数据微调或补充词表策略。

```python
def evaluate_embedding_model(model, queries, gold_docs, vector_store):
    hits = 0
    for query, expected_doc_id in zip(queries, gold_docs):
        results = vector_store.search(model.embed(query), top_k=5)
        if expected_doc_id in [item.doc_id for item in results]:
            hits += 1
    return hits / len(queries)
```

简答版：Embedding 是语义的数学表示，RAG 用它把 query 和文档映射到向量空间，再按相似度检索。

详答版：我会从语言、效果、成本、部署和数据安全几方面选型。中文场景优先看中文或多语言模型表现；敏感数据倾向本地部署；预算充足、追求稳定可用 API。

加分版：Embedding 选型一定要用自己的业务 query 做离线评测。榜单只能做参考，真正影响线上效果的是领域术语、文档结构和查询分布。

## 深入追问

**追问 1：中文 RAG 用哪个模型最好？**

源材料推荐了 bge-large-zh-v1.5 和 BGE-M3 等方向，但模型版本变化快，发布前应以当前评测和业务集为准。

**追问 2：Embedding 要不要微调？**

当通用模型在领域术语、缩写、内部产品名上召回差时，可以考虑微调；如果问题主要来自切分或查询改写，先改 RAG 流程更划算。

## 常见误区

- 1536 维这类说法可以理解为：模型用 1536 个数描述文本的语义特征。 维度不是越高越好，真正要看检索效果、成本、延迟和存储开销
- 选型建议用离线评测而不是只看榜单

## 参考资料

- [MTEB 榜单](https://github.com/embeddings-benchmark/mteb)
- [OpenAI Embeddings 文档](https://platform.openai.com/docs/guides/embeddings)
- [Hugging Face 文档：Sentence Transformers](https://www.sbert.net/)

**相关题目：**
- [vector-database-for-rag](/question-bank/rag/vector-database-for-rag)

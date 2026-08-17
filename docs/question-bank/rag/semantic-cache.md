---
title: 什么是语义缓存？RAG 系统如何用它降低成本和延迟？
slug: semantic-cache
description: 什么是语义缓存？RAG 系统如何用它降低成本和延迟？问答涵盖原理、工程实践、权衡边界、常见误区与失败场景，帮助系统掌握考点，从容应对面试。
keywords:
  - 什么是语义缓存
  - 语义缓存
  - 成本优化
  - 向量检索
category: rag
subcategory: 成本优化
tags:
  - 语义缓存
  - 成本优化
  - 向量检索
  - 缓存失效
difficulty: 中级
status: reviewed
updated: 2026-07-05
head:
  - - meta
    - name: robots
      content: index,follow
  - - meta
    - property: og:title
      content: 什么是语义缓存？RAG 系统如何用它降低成本和延迟
  - - meta
    - property: og:description
      content: 什么是语义缓存？RAG 系统如何用它降低成本和延迟，覆盖原理、工程实践与常见误区。
---

# 什么是语义缓存？RAG 系统如何用它降低成本和延迟？

## 考察点

- 命中方式：普通缓存看 key 是否完全相等，语义缓存看 embedding 相似度。
- 阈值设计：阈值过低会误命中，阈值过高会命中率低。
- 失效策略：需要 TTL、知识库版本号和答案版本共同控制。
- 检索开销：缓存本身也要做向量检索，不能让缓存查询比生成链路还慢。
- 租户隔离：不同用户、租户、权限范围的答案不能互相复用。

## 参考答案

::: tip 面试速答
语义缓存是把用户问题转成向量后，用语义相似度判断是否可以复用历史答案。它比普通缓存更适合自然语言问答，因为“怎么退货”和“退货流程是什么”字符串不同，但意图可能相同。
:::

在 RAG 系统里，语义缓存通常放在检索和生成之前：先查缓存，命中则直接返回已审核答案；未命中再进入改写、检索、重排和生成流程。

- 命中方式：普通缓存看 key 是否完全相等，语义缓存看 embedding 相似度。
- 阈值设计：阈值过低会误命中，阈值过高会命中率低。
- 失效策略：需要 TTL、知识库版本号和答案版本共同控制。
- 检索开销：缓存本身也要做向量检索，不能让缓存查询比生成链路还慢。
- 租户隔离：不同用户、租户、权限范围的答案不能互相复用。

语义缓存解决的是 RAG 链路里的重复问题。 用户的问题常常只是表达不同，背后的意图和所需知识相同。如果每次都重新 query rewrite、向量召回、rerank、生成，成本和延迟都会被重复请求放大。

典型流程是：把新问题 embedding 化，在缓存向量库里找最相似的问题；如果相似度超过阈值，并且缓存记录仍在有效期、知识库版本一致、权限上下文一致，就复用缓存答案。

关键不在“能不能缓存”，而在“什么条件下允许复用”。RAG 答案依赖知识库内容、检索结果、用户权限和时间范围，任何一个条件变了，缓存答案都可能变成错误答案。

一个可落地的语义缓存记录至少包含：

1. 原始问题和问题向量。
2. 最终答案和引用来源。
3. 租户、用户角色或权限范围。
4. 知识库版本、索引版本或文档更新时间。
5. 创建时间、TTL、命中次数和质量标记。

::: warning 踩坑提醒
不要只按问题相似度复用答案。权限不同、时间范围不同、知识库版本不同，即使问题语义相近，也应该视为不同缓存空间。
:::

```python
def answer_with_semantic_cache(question, user_context, cache_store, rag_pipeline):
    query_vector = embed(question)
    candidate = cache_store.search(query_vector, tenant=user_context.tenant, top_k=1)

    if candidate and candidate.score >= 0.85:
        if candidate.kb_version == user_context.kb_version and not candidate.is_expired():
            if candidate.permission_scope == user_context.permission_scope:
                return candidate.answer

    answer = rag_pipeline.run(question, user_context)
    cache_store.upsert(
        question=question,
        vector=query_vector,
        answer=answer.text,
        sources=answer.sources,
        tenant=user_context.tenant,
        permission_scope=user_context.permission_scope,
        kb_version=user_context.kb_version,
    )
    return answer.text
```

简答版：语义缓存不是按字符串缓存，而是按问题语义相似度复用答案，适合处理自然语言问法变化。

详答版：我会把缓存放在 RAG 主链路前面，命中前同时检查相似度、TTL、知识库版本和权限范围。这样既能减少重复检索和生成，也能避免把过期或越权答案返回给用户。

加分版：语义缓存的核心风险是误命中，所以它应该优先缓存高频、稳定、低权限风险的问题；对实时数据、强个性化和高风险合规问题，要降低复用范围甚至关闭缓存。

## 深入追问

**追问 1：相似度阈值怎么定？**

源材料给出过一个 0.85 的经验阈值，但这类数字必须用业务数据校准。 实际上要看误命中成本：客服 FAQ 可以偏低一些，高风险合规问答应偏高一些。

**追问 2：语义缓存和向量数据库是不是一回事？**

不是。 向量数据库是存储和检索向量的基础设施；语义缓存是一套复用答案的策略，需要同时处理相似度、权限、版本、TTL 和质量控制。

## 常见误区

- 检索开销：缓存本身也要做向量检索，不能让缓存查询比生成链路还慢
- 租户隔离：不同用户、租户、权限范围的答案不能互相复用
- 关键不在“能不能缓存”，而在“什么条件下允许复用”。RAG 答案依赖知识库内容、检索结果、用户权限和时间范围，任何一个条件变了，缓存答案都可能变成错误答案
- ::: warning 踩坑提醒

## 参考资料

- [GPTCache](https://github.com/zilliztech/GPTCache)
- [Redis 文档：语义缓存](https://redis.io/docs/data-types/vector-cache/)

**相关题目：**
- [rag-basics](/question-bank/rag/rag-basics)

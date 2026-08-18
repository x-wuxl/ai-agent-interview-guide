---
title: Token 是什么？中文和英文的换算关系有何不同？
slug: token-basics
description: Token 是什么？中文和英文的换算关系有何不同？问答涵盖原理、工程实践、权衡边界、常见误区与失败场景，帮助系统掌握考点，从容应对面试。
keywords:
  - Token
  - 分词
  - 上下文窗口
category: fundamentals
tags:
  - Token
  - 分词
  - 上下文窗口
difficulty: 初级
status: reviewed
updated: 2026-07-29
head:
  - - meta
    - name: robots
      content: index,follow
  - - meta
    - property: og:title
      content: Token 是什么？中文和英文的换算关系有何不同
  - - meta
    - property: og:description
      content: 区分 token 与字、词的概念，说明中英文的换算差异及其对计费、上下文、生成长度的影响。
---

# Token 是什么？中文和英文的换算关系有何不同？

## 考察点

区分 token 与字、词的概念，说明中英文的换算差异及其对计费、上下文、生成长度的影响。

## 参考答案

Token 是 LLM 处理文本的基本单位，既不是字也不是词。英文约 1 token ≈ 4 个字符 ≈ 0.75 个单词；中文 1 个汉字 ≈ 1-2 个 tokens。

Token 直接决定三件事：计费按 token 计算、上下文限制按 token 计算、生成长度按 token 计算。因此同样长度的中英文，中文可能消耗更多 token。

## 深入追问

追问会聚焦在概念的边界、成本权衡与实际生产中的失效场景，考察是否真正理解了机制而不仅是背结论。

## 常见误区

- 误以为 token 等于单词或字符数量，导致估算模型成本时偏差很大。
- 不考虑不同分词器（BPE/SentencePiece）对 token 数的实际影响。

## 参考资料

- [OpenAI 文档：Chart of approximate token usage](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them)

**相关题目：**

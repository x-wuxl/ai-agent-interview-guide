# RAG_检索增强生成

---
category: RAG_检索增强生成
tags:
  - RAG
  - 检索增强生成
  - 基础概念
difficulty: 初级
---
### Q: 什么是 RAG？为什么需要 RAG？

**变体问法：**
- RAG 的核心思想是什么？
- RAG 相比纯 LLM 有什么优势？

**核心考察点：**
RAG = 检索增强生成，核心思想是先检索相关知识再让 LLM 基于检索内容回答。解决纯 LLM 的四大问题：知识过时（可检索最新数据）、私有数据（可检索内部知识库）、幻觉（基于检索内容更准确）、可追溯性（可给出引用来源）。

***

---
category: RAG_检索增强生成
tags:
  - RAG流程
  - 索引流水线
  - 查询流水线
difficulty: 初级
---
### Q: RAG 的完整流程是什么？包含哪些核心步骤？

**变体问法：**
- RAG 系统的索引流水线和查询流水线分别做什么？
- 介绍一下 RAG 的 6 个核心步骤？

**核心考察点：**
两条流水线：索引流水线（离线）——文档→加载→切分→向量化→存储到向量库；查询流水线（在线）——用户问题→向量化→检索→生成答案。6 个核心步骤：加载、切分（500-1000 tokens）、向量化（Embedding 模型）、存储（向量数据库）、检索（计算相似度返回 top-k）、生成（LLM 基于检索内容生成）。

***

---
category: RAG_检索增强生成
tags:
  - 向量数据库
  - 选型
  - ANN索引
difficulty: 中级
---
### Q: 为什么 RAG 要用向量数据库？和传统数据库有什么区别？

**变体问法：**
- 向量数据库为什么比 MySQL 快？
- 小项目有必要用向量数据库吗？

**核心考察点：**
核心区别在检索方式：传统数据库用精确匹配（=、LIKE），向量数据库用语义匹配（相似度）。10 万条数据检索性能对比：MySQL 无索引 ~5000ms，MySQL+pgvector ~500ms，Elasticsearch ~100ms，Milvus/Qdrant ~10ms。向量库快的原因是内置 ANN 索引（HNSW/IVF），搜索复杂度 O(log N)。小项目（<1 万条）用 pgvector 即可。

***

---
category: RAG_检索增强生成
tags:
  - Embedding
  - 向量化
  - 模型选型
  - BGE
difficulty: 中级
---
### Q: Embedding 模型如何选型？有哪些主流选择？

**变体问法：**
- 什么是 Embedding？1536 维是什么意思？
- 中文 RAG 用哪个 Embedding 模型最好？
- 开源 Embedding 和闭源 API 怎么选？

**核心考察点：**
Embedding 是把文本转成语义向量（一串数字），用余弦相似度衡量相关性。选型维度：语言（中文首选 bge-large-zh-v1.5）、成本（预算少用开源）、性能（看 MTEB 排行榜）、部署（数据敏感用本地）。主流推荐：中文 bge-large-zh-v1.5，多语言 BGE-M3，预算充足 text-embedding-3-large。微调可提升领域适配性 10-20%。

***

---
category: RAG_检索增强生成
tags:
  - Chunking
  - 文档切分
  - 分块策略
difficulty: 中级
---
### Q: 如何选择 Chunk 大小？有什么影响？

**变体问法：**
- 语义分块和固定长度分块有什么区别？
- Parent-Child 索引是什么？

**核心考察点：**
Chunk 大小权衡：小（256-512）检索精确但语义不完整，大（1000-2000）语义完整但检索不精确。经验值：通用文档 500-1000 tokens，重叠 10-20%。进阶策略：父子文档（检索小 chunk 返回大文档）、语义切分（按段落/标题层级）、重叠切分（避免边界问题）。语义分块可提升召回率 11%。

***

---
category: RAG_检索增强生成
tags:
  - 混合检索
  - BM25
  - RRF融合
difficulty: 中级
---
### Q: 什么是混合检索（Hybrid Search）？如何实现？

**变体问法：**
- 向量检索和关键词检索各有什么优缺点？
- RRF 融合是什么？

**核心考察点：**
混合检索 = 向量检索（语义匹配）+ 关键词检索 BM25（精确匹配）。加权融合公式：Final Score = 0.7 × Vector + 0.3 × BM25。RRF（Reciprocal Rank Fusion）是常用融合算法。混合检索可将召回率提升 20-30%。向量检索擅长语义理解，BM25 擅长精确关键词匹配，两者互补。

***

---
category: RAG_检索增强生成
tags:
  - Rerank
  - 重排序
  - BGE-Reranker
difficulty: 中级
---
### Q: 什么是 Rerank（重排序）？为什么混合检索后还需要 Rerank？

**变体问法：**
- Rerank 和向量检索的区别是什么？
- BGE-Reranker 是怎么工作的？

**核心考察点：**
Rerank 是用 Cross-Encoder 模型对检索结果重新排序。流程：先从向量库召回 50 个候选，再用 Reranker 精选出最相关的 Top-5。Rerank 和向量检索的区别：向量检索是双编码器（分别编码 query 和 doc，速度快但精度低），Rerank 是交叉编码器（联合编码 query-doc 对，精度高但速度慢）。Rerank 可将精确率提升 25-35%。

***

---
category: RAG_检索增强生成
tags:
  - Query改写
  - HyDE
  - 查询扩展
  - 多查询生成
difficulty: 高级
---
### Q: 什么是 Query 改写？有哪些改写策略？

**变体问法：**
- HyDE（假设性文档嵌入）是什么？
- 多查询生成（Multi-Query）如何提升检索效果？

**核心考察点：**
Query 改写是优化用户原始问题使其更适合检索。策略：① 补充上下文（多轮对话场景，补充缺失信息）；② 查询扩展（生成同义句，合并检索结果）；③ HyDE（让 LLM 生成假设答案，用假设答案的向量去检索，答案和文档库更相似）；④ 多查询生成（从不同视角生成子问题，分别检索后合并）。HyDE 可将召回率从 67% 提升到 85%。

***

---
category: RAG_检索增强生成
tags:
  - 上下文压缩
  - Token优化
  - LLMLingua
difficulty: 高级
---
### Q: 什么是上下文压缩？如何减少无效 Token？

**变体问法：**
- 检索返回的文档太多无关内容怎么处理？
- 如何在不损失质量的前提下减少 RAG 的 Token 消耗？

**核心考察点：**
上下文压缩是从检索结果中提取最相关片段，减少 LLM 输入。方法：① 基于 LLM 的提取（只保留与问题相关的句子）；② 基于 Embedding 的过滤（相似度 > 阈值才保留）；③ Rerank + Top-K 选择（精选 top-3，每个提取 3 句话）。实测从 20 个文档精选 3 个，tokens 从 8000 降到 600，成本降低 92%，质量反而更好。Late Chunking（先 embedding 再切分）可保留完整上下文，提升检索准确率 5-10%。

***

---
category: RAG_检索增强生成
tags:
  - 语义缓存
  - Semantic Cache
  - 成本优化
difficulty: 高级
---
### Q: RAG 系统的语义缓存如何实现？有哪些关键问题？

**变体问法：**
- 相似问题能否直接返回缓存答案？
- 语义缓存的命中率能达到多少？

**核心考察点：**
语义缓存 = 用语义相似度判断是否命中缓存（而非精确匹配）。核心挑战：相似度阈值（太高命中率低，太低答案不相关，推荐 0.85）、向量检索开销、缓存失效（TTL + 版本号）、多租户隔离。实测命中率 30-50%，配合 ANN 索引缓存检索 50ms，比直接调 LLM 快 10 倍。TTL 分级：静态知识 7 天，实时数据不缓存，订单查询 5 分钟。

***

---
category: RAG_检索增强生成
tags:
  - GraphRAG
  - 知识图谱
  - 多跳推理
difficulty: 高级
---
### Q: GraphRAG 是什么？与普通向量 RAG 的核心区别？

**变体问法：**
- 什么时候应该选择 GraphRAG？
- GraphRAG 如何实现多跳推理？

**核心考察点：**
GraphRAG = 知识图谱 + RAG，用实体关系图做检索而非纯向量相似度。核心区别：向量 RAG 数据组织为文本切块→向量，GraphRAG 为实体+关系→图节点/边；GraphRAG 支持多跳推理（沿关系路径自然推理）和高可解释性（关系路径可追踪）。实现流程：LLM 抽取实体关系建图→自然语言转 Cypher 图查询→沿关系路径推理生成答案。混合方案（向量召回+图精排）在多跳问题上准确率从 45% 提升到 82%。

***

---
category: RAG_检索增强生成
tags:
  - Agentic RAG
  - Agent检索
  - 多跳推理
  - 动态检索
difficulty: 高级
---
### Q: Agentic RAG 是什么？与普通 RAG 的区别？

**变体问法：**
- Agent 如何主动控制检索策略？
- 多跳推理如何实现？

**核心考察点：**
Agentic RAG 让 Agent 主动决策检索策略，而非被动执行单次检索。核心能力：① 信息充分直接回答；② 需要最新信息走实时搜索；③ 复杂问题先分解再分别检索。Agent 每轮评估"信息是否足够"，不够就继续检索，最多 3 轮避免无限循环。多跳推理：每次检索结果作为下一次检索的输入，逐步推理。实测复杂多跳问题准确率从普通 RAG 的 52% 提升到 Agentic RAG 的 78%。

***

---
category: RAG_检索增强生成
tags:
  - RAG效果优化
  - 幻觉防护
  - 效果诊断
difficulty: 高级
---
### Q: RAG 效果不好如何排查和提升？出现幻觉怎么办？

**变体问法：**
- RAG 召回率低怎么解决？
- RAG 出现幻觉的来源有哪些？

**核心考察点：**
效果诊断三层：召回层（Embedding 不好→换模型、Chunk 不合理→调大小、Query 不清晰→加改写、只用向量→改混合检索）、排序层（加 Rerank）、生成层（上下文压缩+Prompt 优化）。四步组合拳：Query 改写→混合检索→Rerank 精排→上下文压缩，准确率可从 65% 提升到 88%。幻觉来源：检索幻觉（内容不相关）、融合幻觉（多 chunk 信息矛盾）、过度推断幻觉、记忆幻觉。三层防护：Prompt 约束+低 Temperature+RAGAS Faithfulness 监控。

***

---
category: RAG_检索增强生成
tags:
  - RAG-Fusion
  - RRF
  - 多查询融合
difficulty: 高级
---
### Q: 什么是 RAG-Fusion？它解决了传统 RAG 的什么问题？

**变体问法：**
- RRF（Reciprocal Rank Fusion）公式是什么？
- RAG-Fusion 和普通 Multi-Query 有什么区别？

**核心考察点：**
RAG-Fusion 解决传统 RAG 的语义孤岛问题。流程：Query Rewriting（生成多个相关查询）→ Multi-Query Retrieval（每个查询独立检索 Top-K）→ Reciprocal Rank Fusion（RRF = Σ(1/(k+rank_i))，融合多查询结果）→ 输出。核心是通过多视角查询+RRF 融合，召回更多样化的文档，特别是需要多文档汇总的问题。比普通 Multi-Query 多了 RRF 排序融合步骤。

***

---
category: RAG_检索增强生成
tags:
  - Semantic Chunking
  - 语义分块
  - Context Cliff
difficulty: 高级
---
### Q: 什么是 Semantic Chunking（语义分块）？与固定长度分块有什么区别？

**变体问法：**
- 什么是 Context Cliff？
- Late Chunking 是什么？

**核心考察点：**
Semantic Chunking 用 Embedding 相似度判断语义边界，按语义完整性切分而非固定长度。与固定长度分块的区别：固定长度可能切断语义（如把一句话拆到两个 chunk），语义分块保留完整语义单元。Context Cliff 指 chunk 边界处语义突然断裂导致检索质量下降。Late Chunking 先对整个文档做 Embedding 再切分，保留完整上下文信息，提升检索准确率 5-10%。

***

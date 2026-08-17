# LLM_基础与原理

---
category: LLM_基础与原理
tags:
  - Token
  - 采样参数
  - 上下文窗口
  - 模型对比
difficulty: 初级
---
### Q: Token 是什么？中文和英文的换算关系有何不同？

**变体问法：**
- LLM 处理文本的基本单位是什么？
- 为什么中文比英文消耗更多 Token？

**核心考察点：**
Token 是 LLM 处理文本的基本单位（非字、非词）。英文 1 token ≈ 4 字符 ≈ 0.75 单词；中文 1 汉字 ≈ 1-2 tokens。Token 直接影响计费、上下文限制和生成长度。

***

---
category: LLM_基础与原理
tags:
  - Temperature
  - Top-P
  - Top-K
  - 采样策略
difficulty: 初级
---
### Q: Temperature、Top-P、Top-K 分别是什么？不同场景如何调参？

**变体问法：**
- 你实际调过 Temperature 吗？怎么调的？
- Temperature 和 Top-P 有什么区别？如何联动调整？

**核心考察点：**
Temperature 控制输出随机性（0=确定，1=随机）；Top-P 从累积概率 > P 的词中采样；Top-K 从概率最高的 K 个词中采样。RAG/问答场景用低温（0-0.3），创意写作用高温（0.7-1.0），代码生成用低温（0.2-0.3）。做 Self-Consistency 多次推理投票时 Temperature 必须 > 0，否则投票无意义。

***

---
category: LLM_基础与原理
tags:
  - 上下文窗口
  - Context Window
  - 长文本处理
difficulty: 中级
---
### Q: 什么是上下文窗口（Context Window）？超出限制怎么办？

**变体问法：**
- 长文本超出 Context Window 有哪些解决方案？
- 各方案的优劣对比是什么？

**核心考察点：**
上下文窗口是 LLM 一次能处理的总 token 数（输入+输出）。超限时可采用截断、滑动窗口、递归摘要、RAG 分块检索（推荐）、长上下文模型等方案。其中 RAG 分块检索是最优方案，支持无限长文档且只检索相关部分节省 token。递归摘要适用于仅需概览的场景。

***

---
category: LLM_基础与原理
tags:
  - 涌现能力
  - Emergent Abilities
  - 规模效应
difficulty: 中级
---
### Q: 什么是涌现能力（Emergent Abilities）？其核心特征是什么？

**变体问法：**
- 为什么 GPT-3 比 GPT-2 有质的飞跃？
- 涌现能力有哪些典型表现？

**核心考察点：**
涌现能力是模型规模达到一定阈值后突然出现的新能力（如上下文学习、复杂推理、代码生成）。核心特征：非线性出现（质变而非渐进）、不可预测（训练前无法预知）、规模依赖（需足够参数量和训练数据）。典型阈值在 100B+ 参数。

***

---
category: LLM_基础与原理
tags:
  - 灾难性遗忘
  - Catastrophic Forgetting
  - LoRA
difficulty: 中级
---
### Q: 什么是灾难性遗忘（Catastrophic Forgetting）？如何解决？

**变体问法：**
- 微调后模型原有能力下降怎么办？
- 为什么推荐用 LoRA 解决遗忘问题？

**核心考察点：**
灾难性遗忘是模型学习新任务时遗忘旧知识的现象。解决方案：混合训练（效果好成本高）、正则化 EWC（效果一般）、LoRA 微调（推荐，只训练 0.1% 参数不影响原模型，可同时保留多个适配器，推理时动态切换）、持续学习（复杂度高）。LoRA 是生产环境首选方案。

***

---
category: LLM_基础与原理
tags:
  - 幻觉
  - Hallucination
  - 偏见
  - Bias
difficulty: 中级
---
### Q: LLM 的幻觉（Hallucination）有哪些类型？如何缓解？

**变体问法：**
- 模型编造不存在的信息怎么处理？
- 幻觉和偏见分别怎么解决？

**核心考察点：**
幻觉类型：事实错误（错误日期/人名）、逻辑错误（前后矛盾）、无中生有（编造信息）。缓解方法：RAG 检索增强生成（首选）、指令约束（"不知道就说不知道"）、温度调低（<0.3）、引用溯源、人工审核。偏见可通过数据平衡、RLHF 对齐、Prompt 公平性约束、后处理过滤等方式缓解。

***

---
category: LLM_基础与原理
tags:
  - Tokenization
  - BPE
  - SentencePiece
  - 分词算法
difficulty: 高级
---
### Q: BPE 和 SentencePiece 分词算法有什么区别？为什么主流 LLM 用 SentencePiece？

**变体问法：**
- LLM 数学能力差和分词有什么关系？
- 什么是 Unigram 分词？

**核心考察点：**
BPE 基于频率合并高频字符对，需预分词且丢失空格；SentencePiece 语言无关、无需预分词、空格也编码（可逆），是 GPT-4/LLaMA 等主流模型首选。LLM 数学差的原因之一是数字分词不一致（如 "1234" 被拆成 ["12","34"] 而 "1235" 拆成 ["123","5"]）。

***

---
category: LLM_基础与原理
tags:
  - Lost in the Middle
  - 上下文注意力
  - 长文档处理
difficulty: 高级
---
### Q: 什么是 "Lost in the Middle" 问题？如何解决？

**变体问法：**
- LLM 对长文档中间部分信息容易遗漏怎么办？
- 如何提升长上下文场景的准确率？

**核心考察点：**
LLM 对长文档开头和结尾信息记忆最好，中间部分容易遗漏。解决方案：① 重要内容放首尾（最相关放首位、第二高放末位）；② 分段抽取（超长文档每段独立提取关键信息再汇总，准确率 58%→89%）；③ 查询重复（首尾重复问题强化注意力，准确率+8-12%）。综合方案可将准确率提升 33%。

***

---
category: LLM_基础与原理
tags:
  - LLM评估
  - RAGAS
  - BLEU
  - ROUGE
  - BERTScore
difficulty: 中级
---
### Q: 如何评估 LLM 的输出质量？有哪些评估指标？

**变体问法：**
- RAG 系统用什么指标评估？
- 自动评估和人工评估分别关注哪些维度？

**核心考察点：**
自动评估指标：BLEU（机器翻译）、ROUGE（摘要生成）、BERTScore（语义相似度，推荐）、Perplexity（语言模型质量）。人工评估维度：相关性、准确性、流畅性、完整性。RAG 系统专用 RAGAS 框架评估忠实度（Faithfulness）、答案相关性（Answer Relevancy）、上下文召回率（Context Recall）和精确率（Context Precision）。

***

---
category: LLM_基础与原理
tags:
  - Transformer
  - Self-Attention
  - 多头注意力
  - 位置编码
difficulty: 高级
---
### Q: 什么是 Transformer？为什么要引入 Transformer？

**变体问法：**
- Transformer 相比 RNN/LSTM 有什么优势？
- Self-Attention 的原理是什么？
- 什么是 Multi-Head Attention？
- 位置编码（Positional Encoding）起什么作用？

**核心考察点：**
Transformer = 基于自注意力机制的序列到序列模型。解决 RNN/LSTM 的三大问题：串行计算（无法并行）、长程依赖（梯度消失/爆炸）、信息瓶颈（压缩到隐状态）。核心创新：① Self-Attention（每个 token 都能直接"看到"所有其他 token，复杂度 O(n²) 但可并行）；② Multi-Head Attention（多个注意力头捕捉不同维度关系）；③ 位置编码（sin/cos 函数注入序列位置信息）；④ 残差连接+Layer Norm（解决梯度消失，稳定训练）。

***

---
category: LLM_基础与原理
tags:
  - BERT
  - GPT
  - 预训练模型
  - Encoder-Decoder
difficulty: 中级
---
### Q: BERT 和 GPT 有什么区别？各自适合什么任务？

**变体问法：**
- Encoder-only 和 Decoder-only 架构有什么区别？
- 为什么 GPT 适合生成任务，BERT 适合理解任务？

**核心考察点：**
BERT 是 Encoder-only 架构（双向注意力，理解上下文，适合分类/NER/问答），GPT 是 Decoder-only 架构（单向注意力，自回归生成，适合文本生成/对话/代码生成）。核心区别在于注意力方向：BERT 双向看全文，GPT 只看前面的 token。现代 LLM 主流是 Decoder-only（GPT-4/Claude/LLaMA），因为生成能力更通用且可通过 Prompt 实现理解任务。

***

---
category: LLM_基础与原理
tags:
  - 推理优化
  - Prefill
  - Decode
  - 自回归生成
difficulty: 高级
---
### Q: LLM 推理和训练有什么区别？Prefill 和 Decode 有什么区别？

**变体问法：**
- 为什么 LLM 推理是内存带宽瓶颈（Memory-bound）？
- KV Cache 是什么？如何优化？
- 什么是投机解码（Speculative Decoding）？

**核心考察点：**
训练是计算密集型（并行处理整句，GPU 利用率 80-90%），推理是访存密集型（串行逐 token 生成，GPU 利用率仅 5-10%）。Prefill 阶段（预填充，并行处理所有输入 token）和 Decode 阶段（解码，逐个生成输出 token）。KV Cache 缓存已计算的 Key-Value 避免重复计算，但 128K 上下文需 32GB 显存。优化：PagedAttention（分页管理 KV Cache）、量化（INT8/INT4）、投机解码（小模型草稿+大模型验证）、Continuous Batching。

***

---
category: LLM_基础与原理
tags:
  - 推理框架
  - vLLM
  - SGLang
  - TensorRT-LLM
difficulty: 高级
---
### Q: vLLM、SGLang、TensorRT-LLM 三大推理框架各自定位是什么？

**变体问法：**
- 什么是 PagedAttention？它解决了什么问题？
- SGLang 的 RadixAttention 是什么？
- 生产环境如何选择推理框架？

**核心考察点：**
vLLM（PagedAttention，均衡通用，高吞吐量+易用性）、SGLang（RadixAttention+前缀复用，多轮对话+结构化输出场景首选，已部署超 30 万 GPU）、TensorRT-LLM（NVIDIA 硬件深度优化，极致低延迟生产部署）。PagedAttention 受 OS 虚拟内存启发，KV Cache 按"页"管理，显存利用率从 ~20% 提升到 90%+，吞吐量提升 2-10 倍。选型：通用场景→vLLM，多轮对话→SGLang，极致性能→TensorRT-LLM。

***

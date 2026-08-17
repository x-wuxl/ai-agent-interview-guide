# AI_综合与其它

---
category: AI_综合与其它
tags:
  - 微调
  - Fine-tuning
  - LoRA
  - PEFT
difficulty: 中级
---
### Q: 全量微调 vs 参数高效微调（PEFT）有什么区别？

**变体问法：**
- LoRA 的原理是什么？为什么推荐用 LoRA？
- 什么时候用微调，什么时候用 RAG？

**核心考察点：**
全量微调更新 100% 参数（效果最好但成本高），PEFT 只更新 0.1-1% 参数（效果接近全量，成本低）。PEFT 主要方法：LoRA（低秩适配，推荐）、Adapter、Prompt Tuning、Prefix Tuning。以 7B 模型为例：全量微调需 ~80GB 显存，LoRA 只需 ~20GB。选择决策：知识更新快/需引用溯源→RAG，固定格式输出/风格迁移→微调，复杂场景→RAG+微调。

***

---
category: AI_综合与其它
tags:
  - RLHF
  - DPO
  - 对齐技术
  - 人类反馈
difficulty: 高级
---
### Q: RLHF 和 DPO 分别是什么？有什么区别？

**变体问法：**
- 什么是人类反馈强化学习？
- DPO 为什么比 RLHF 更简单？

**核心考察点：**
RLHF（人类反馈强化学习）：收集人类偏好数据→训练奖励模型→用 PPO 优化策略模型。DPO（直接偏好优化）：直接从偏好数据优化策略模型，无需训练奖励模型，更简单稳定。DPO 的优势：训练流程简化（去掉奖励模型）、训练稳定性更高、超参更少。RLHF 的优势：可以利用在线反馈持续优化。

***

---
category: AI_综合与其它
tags:
  - 向量索引
  - HNSW
  - IVF
  - 向量数据库
difficulty: 高级
---
### Q: 向量数据库有哪些索引类型？HNSW 和 IVF 有什么区别？

**变体问法：**
- HNSW 的原理是什么？为什么检索最快？
- IVF-PQ 适用于什么场景？
- 如何选择合适的向量索引？

**核心考察点：**
主流索引：HNSW（多层图+贪心搜索，速度最快 O(log N)，精度最高 >95% Recall@10，但内存占用高）、IVF（先聚类再在簇内搜索，速度中等，内存中等）、IVF-PQ（IVF+向量压缩，内存最低，适合大数据量）、LSH（局部敏感哈希，超大规模近似搜索）、Flat（暴力搜索，<1 万条数据）。选择：内存充足追求速度→HNSW，数据量大可接受精度损失→IVF，内存受限→IVF-PQ。

***

---
category: AI_综合与其它
tags:
  - 推理优化
  - vLLM
  - 量化
  - KV Cache
difficulty: 高级
---
### Q: LLM 推理优化有哪些关键技术？

**变体问法：**
- vLLM 的 PagedAttention 是什么？
- 模型量化有哪些方法？
- KV Cache 如何优化？

**核心考察点：**
推理优化关键：① KV Cache（缓存已计算的 Key-Value 避免重复计算，显存占用大）；② PagedAttention（vLLM 核心，像操作系统虚拟内存一样管理 KV Cache，提升吞吐量 2-4 倍）；③ 量化（INT8/INT4 降低精度换速度和内存，GPTQ/AWQ/GGUF）；④ 投机解码（小模型草稿+大模型验证）；⑤ Continuous Batching（动态批处理提升 GPU 利用率）。选型：高吞吐→vLLM，低延迟→TensorRT-LLM，简单部署→SGLang。

***

---
category: AI_综合与其它
tags:
  - 成本优化
  - 模型路由
  - 语义缓存
  - Token压缩
difficulty: 中级
---
### Q: AI 系统如何降低成本？有哪些优化方案？

**变体问法：**
- 如何通过模型路由节省成本？
- Token 压缩怎么做？会不会丢失关键信息？
- 语义缓存的命中率能达到多少？

**核心考察点：**
三大优化路径：① Token 压缩（LLMLingua 压缩上下文，Token 减少 73%，准确率仅降 2%，成本-35%）；② 模型路由（简单问题用小模型，复杂问题用大模型，60% 问题用 GPT-3.5 足够，成本-25%）；③ 语义缓存（相似问题直接返回缓存，命中率 30-50%，成本-30%）。组合使用可降低 55% 成本，用户满意度反而提升。会话历史管理：保留最近 3 轮原文+历史摘要，Token 节省 70%。

***

---
category: AI_综合与其它
tags:
  - 项目实战
  - RAG系统
  - STAR法则
difficulty: 高级
---
### Q: 请介绍一下你做过的 RAG 系统项目

**变体问法：**
- RAG 系统中遇到召回率低问题怎么解决的？
- 如果让你重新设计 RAG 系统，会怎么改进？

**核心考察点：**
STAR 回答框架：Situation（背景，如 5000+ 文档 200 万字知识库）、Task（目标，准确率 >85%，响应 <2s，成本 <$500/月）、Action（技术选型+关键优化点）、Result（量化数据对比）。关键优化点：语义分块（召回率+11%）、混合检索（召回率+8%）、Query 扩展（召回率+5%）、Rerank（精确率+16%）。总提升 Recall@5 从 68%→92%。改进方向：HyDE、多路召回+学习排序、Fine-tune Embedding。

***

---
category: AI_综合与其它
tags:
  - 冷启动
  - 数据收集
  - 合成数据
  - 主动学习
difficulty: 高级
---
### Q: 新产品上线没有数据怎么办？如何冷启动？

**变体问法：**
- 合成数据的质量怎么保证？
- 主动学习如何选择最有价值的样本？

**核心考察点：**
冷启动四策略：① 利用开源数据+合成数据（GPT-4 基于种子数据生成，5000 条成本 $150，合格率 92%）；② 引导式数据收集（产品设计嵌入反馈收集，用户无感提供数据）；③ 主动学习优化标注（选择模型最不确定的样本标注，1000 条主动学习≈1500 条随机标注效果，节省 33% 标注成本）；④ 用户分群+AB 测试（根据首次查询分群，每群内 AB 测试不同模型配置）。数据飞轮：2 周开始加速。

***

---
category: AI_综合与其它
tags:
  - 多模态RAG
  - 图文检索
  - CLIP
difficulty: 高级
---
### Q: 如何设计一个多模态 RAG 系统（图文检索）？

**变体问法：**
- 跨模态检索如何实现？
- CLIP 在多模态 RAG 中起什么作用？

**核心考察点：**
多模态 RAG 核心是跨模态对齐。用 CLIP 做图片和文字的联合编码空间，用户的图片和文字问题都映射到同一个向量空间直接做相似度匹配。流程：用户上传图片+文字→多模态 Encoder（CLIP 视觉编码+文本编码）→融合向量→跨模态检索→多模态生成（LLaVA 等 VLM 基于图片+检索结果生成）。融合策略：图片和文字各 50% 权重。实测图文混合查询准确率比纯文字检索提升 35%。

***

---
category: AI_综合与其它
tags:
  - Agent平台
  - 工作流引擎
  - DSL
  - Coze
  - Dify
difficulty: 高级
---
### Q: 如何设计一个企业级 AI Agent 平台（类似 Coze/Dify）？

**变体问法：**
- Coze、Dify、n8n 分别适合什么场景？
- 工作流 DSL 怎么设计？

**核心考察点：**
平台核心架构：用户层（可视化编排/API 调用）→编排层（工作流设计器，节点类型：LLM/知识库/API/条件节点）→运行时层（工作流引擎，执行节点/收集输出/路由下一节点）→能力层（工具生态，MCP 集成）。平台对比：Coze（C 端创作者，免费插件丰富一键发布）、Dify（开源+企业级，平衡易用性与专业性，支持私有化）、n8n（自动化工作流引擎，流程编排极强但 LLM 能力是外挂）。DSL 用 YAML 描述工作流，支持条件分支/循环/并行。

***

---
category: AI_综合与其它
tags:
  - AI开发工作流
  - Vibe Coding
  - AI编程
difficulty: 初级
---
### Q: 你自己的 AI 开发工作流程是怎么样的？

**变体问法：**
- 如何把 AI 融入开发流程？
- 有 AI 编程规范吗？
- AI 写的代码如何做 Code Review？

**核心考察点：**
AI 开发工作流核心：需求分析→AI 辅助设计（草图/PRD）→AI 辅助编码（Vibe Coding）→AI Code Review→人工审核→测试→部署。关键实践：① AI 编程规范（明确 AI 可以做什么、不可以做什么）；② Code Review 流程（AI 生成的代码必须人工审核，重点检查安全性和边界情况）；③ 效率提升（AI 辅助后开发效率提升 50-80%）。工具选择：代码生成用 Claude Code/Cursor，文档用 AI 辅助，测试用 AI 生成测试用例。

***

---
category: AI_综合与其它
tags:
  - 意图识别
  - 路由分发
  - 模型选型
difficulty: 中级
---
### Q: 用户问题如何路由到 AI 系统？意图识别如何实现？

**变体问法：**
- 意图识别使用了哪些模型？
- 大模型的选型逻辑是什么？

**核心考察点：**
意图识别实现：用 LLM 做意图分类（简单问题用小模型 GPT-3.5，复杂问题用大模型 GPT-4），或用 FastText 训练专用分类器（3 分钟训练完，准确率 89%）。路由策略：根据意图直接调工具（省去 ReAct 推理，延迟 8s→2s，成本-60%）。大模型选型逻辑：看任务复杂度（简单任务用小模型）、看语言（中文场景考虑 DeepSeek/Qwen）、看成本（预算有限用开源模型本地部署）、看延迟（实时场景需要流式输出）。

***

---
category: AI_综合与其它
tags:
  - 企业级架构
  - 四层黄金架构
  - RAG
  - Agent
  - MCP
  - A2A
difficulty: 高级
---
### Q: 企业级 AI 四层黄金架构 RAG→Agents→MCP→A2A 是什么？

**变体问法：**
- 为什么说四层架构缺一不可？
- 企业落地四层架构的正确路径是什么？
- 很多团队 A2A 做不起来的根因是什么？

**核心考察点：**
四层各司其职：Layer 1 RAG（知识注入，让 AI "知道"）→Layer 2 AI Agents（任务执行，让 AI "做事"）→Layer 3 MCP（工具连接，让 AI "用手"，USB-C 接口）→Layer 4 A2A（多 Agent 协同，让 AI "协作"）。正确路径（从下到上）：先搭 RAG 体系→落地单场景 Agent→引入 MCP 统一工具对接→搭建 A2A 体系。很多团队 A2A 做不起来的根因是 MCP 没搭好，MCP 推不动的根因是 RAG 质量不行。

***

---
category: AI_综合与其它
tags:
  - MCP
  - Model Context Protocol
  - 工具协议
  - Server
  - Client
difficulty: 高级
---
### Q: 什么是 MCP（Model Context Protocol）？它的三大核心原语是什么？

**变体问法：**
- MCP 和 Function Calling 有什么区别？
- MCP Server 和 MCP Client 分别是什么？
- MCP 的安全机制有哪些？

**核心考察点：**
MCP 是 Anthropic 发布的开放标准，为 AI 模型与外部工具/数据源建立标准化连接，类比"AI 世界的 USB 接口"。三大核心原语：Tools（AI 可调用的外部功能）、Resources（AI 可读取的数据/文件）、Prompts（可复用的 Prompt 模板）。与 Function Calling 的区别：Function Calling 是模型级 API，MCP 是协议级标准（支持工具发现、热插拔、鉴权、限流、审计）。MCP Host（发起请求的 AI 应用）→MCP Client（协议层）→MCP Server（工具封装层）→外部工具/数据源。安全机制：最小权限、OAuth 鉴权、审计日志。

***

---
category: AI_综合与其它
tags:
  - 流式输出
  - SSE
  - WebSocket
  - NL2SQL
difficulty: 中级
---
### Q: 如何实现 LLM 的流式输出？SSE 和 WebSocket 怎么选？

**变体问法：**
- 什么是 TTFT（首 Token 延迟）？
- 如何设计一个 NL2SQL（自然语言转 SQL）系统？

**核心考察点：**
流式输出价值：降低首字延迟（TTFT）提升用户体验，用户边看边思考不用等完整答案。SSE（简单、原生支持、自动重连，单向通信，99% AI 问答场景够用）vs WebSocket（双向通信、低延迟，实现复杂需心跳，需客户端交互场景）。NL2SQL 设计：用户问题→Prompt+表结构→LLM→SQL→校验→执行→结果→自然语言回答。核心挑战：表结构理解、SQL 语法正确性、安全性（防止 SQL 注入）。

***

---
category: AI_综合与其它
tags:
  - 内容安全
  - PII保护
  - AI安全
  - 合规
difficulty: 中级
---
### Q: 如何防止 AI 应用生成有害内容？如何处理用户隐私数据？

**变体问法：**
- AI 内容安全防护体系有哪些层级？
- 什么是 PII（个人身份信息）保护？
- 如何做 AI 应用的输入/输出内容审核？

**核心考察点：**
内容安全四层防护：输入层（关键词过滤、Prompt 注入检测）→处理层（系统 Prompt 加固、模型对齐）→输出层（内容审核 API、自检机制让模型自己检查是否合规）→监控层（用户举报、审计日志）。自检机制可发现 80% 潜在问题。PII 保护：在 Prompt 中明确要求不收集/输出隐私信息，输出层做 PII 检测和脱敏，接入第三方内容安全 API 双重保障。

***

---
category: AI_综合与其它
tags:
  - AI编程工具
  - Claude Code
  - Cursor
  - Copilot
  - Coding Agent
difficulty: 中级
---
### Q: 2026 年 AI 编程工具市场格局是怎样的？各有什么定位？

**变体问法：**
- Claude Code 和 Cursor 有什么区别？
- SWE-bench 是什么？如何评估 Coding Agent？
- AI 编程工具的核心能力有哪些？

**核心考察点：**
市场格局：GitHub Copilot（IDE 原生辅助，补全快）、Cursor（AI-First IDE，Tab 神器+多文件编辑+Composer）、Claude Code（CLI Agent，深度推理+自主编程+文件系统操作）、OpenAI Codex（API/云端驱动）。87% 开发者日常使用至少一种 AI 编程工具。评测指标：Pass@k（k 次尝试至少成功一次概率）、SWE-bench（真实 GitHub Issue 修复率）、HumanEval（Python 代码生成通过率）。选工具看场景：日常补全→Copilot，重度 AI 编程→Cursor，CLI 自动化→Claude Code。

***

---
category: AI_综合与其它
tags:
  - 多模态
  - CLIP
  - BLIP
  - VLM
difficulty: 高级
---
### Q: 什么是多模态学习？CLIP 和 BLIP 分别是什么？

**变体问法：**
- CLIP 的对比学习原理是什么？
- 多模态模型如何做跨模态检索？
- GPT-4V/LLaVA 等 VLM 的工作原理是什么？

**核心考察点：**
多模态学习 = 让模型同时理解多种数据类型（图像、文本、音频、视频）。CLIP（对比学习，图文对齐到同一向量空间，支持跨模态检索，但不能生成文本）。BLIP（在 CLIP 基础上增加生成能力，支持图文理解+图文生成）。VLM（Vision-Language Model，如 GPT-4V/LLaVA，能看图+文字理解并生成回答）。应用场景：OCR 增强、图表分析、商品识别、文档理解、视觉问答。多模态挑战：模态对齐（对比学习解决）、模态融合（交叉注意力解决）、数据获取（网络爬取 LAION）。

***

# Agent_智能体架构

---
category: Agent_智能体架构
tags:
  - AI Agent
  - 核心组件
  - 基础概念
difficulty: 初级
---
### Q: 什么是 AI Agent？核心组件是什么？

**变体问法：**
- Agent 和普通 LLM 的区别是什么？
- Agent 的四大核心组件分别负责什么？

**核心考察点：**
AI Agent = 能自主决策和行动的 AI。四大核心组件：LLM（大脑，负责决策和推理）、Tools（工具，负责执行 API/DB 等操作）、Memory（记忆，短期+长期记忆）、Planning（规划，任务分解和反思）。Agent 和 LLM 的本质区别：LLM 只能说话，Agent 能干活。

***

---
category: Agent_智能体架构
tags:
  - ReAct
  - 推理行动循环
  - 设计模式
difficulty: 中级
---
### Q: ReAct 模式是什么？完整流程是什么？

**变体问法：**
- ReAct 和 Plan-and-Execute 有什么区别？
- ReAct 循环中如何防止死循环？

**核心考察点：**
ReAct = Reasoning + Acting，完整流程：Thought（思考）→ Action（行动，调用工具）→ Observation（观察，获取结果）→ 循环直到任务完成 → Final Answer。适用场景：需要多步推理+外部工具的任务。与 Plan-and-Execute 的区别：ReAct 是动态决策（思考→行动→观察循环），Plan-and-Execute 是先规划再执行（可解释性更高，适合确定性任务）。

***

---
category: Agent_智能体架构
tags:
  - Function Calling
  - 工具调用
  - 结构化输出
difficulty: 中级
---
### Q: Function Calling 的原理是什么？

**变体问法：**
- Function Calling 和普通的 API 调用有什么区别？
- 如何让 LLM 稳定地调用外部函数？

**核心考察点：**
Function Calling 的本质是将非结构化的自然语言转化为结构化的 JSON。流程：① 定义工具 Schema（函数名、参数、描述）；② 注册工具（传入 tools 参数）；③ 解析调用（解析 LLM 返回的 function_call）；④ 执行工具（调用实际 API）；⑤ 返回结果给 LLM 生成最终答案。实战价值：通过 Function Calling 实现自然语言直接查询 SQL 数据库，降低非技术人员使用门槛。

***

---
category: Agent_智能体架构
tags:
  - 死循环防护
  - 迭代限制
  - 鲁棒性
difficulty: 中级
---
### Q: 如何防止 Agent 进入死循环？

**变体问法：**
- Agent 工具调用失败后重复尝试怎么办？
- 如何限制 Agent 的最大执行轮次？

**核心考察点：**
死循环原因：工具调用失败重复尝试、任务太复杂无法完成、Prompt 设计不好理解错误。防护措施：① 最大轮次限制（如最多 10 轮）；② 超时机制（如 60 秒无进展停止）；③ 工具调用去重（记录已调用的工具+参数）；④ 反思机制（让 Agent 评估当前进展）；⑤ 人工介入（复杂任务允许用户中断）。生产环境建议同时使用多种防护。

***

---
category: Agent_智能体架构
tags:
  - 多Agent
  - Multi-Agent
  - 协作架构
  - AutoGen
  - CrewAI
difficulty: 高级
---
### Q: 多 Agent 协作怎么设计？有哪些主流框架？

**变体问法：**
- AutoGen 和 CrewAI 有什么区别？
- 什么场景需要多 Agent 架构？
- 单 Agent 可以分配多个职能，为什么还要多 Agent？

**核心考察点：**
多 Agent 协作的核心价值是分治：复杂任务→拆解为独立子任务→分配给专业化 Agent→聚合结果。典型架构：Coordinator（协调者分配任务）+ Researcher（研究员）+ Writer（写手）+ Reviewer（审核员）。框架对比：AutoGen（对话式协作，灵活迭代，适合需要讨论的任务）、CrewAI（角色驱动，结构清晰，适合分工明确的任务）、MetaGPT（专注软件开发）。三个结构性瓶颈：上下文窗口瓶颈、专业化瓶颈、并行性瓶颈。

***

---
category: Agent_智能体架构
tags:
  - Agent记忆
  - Memory
  - 短期记忆
  - 长期记忆
difficulty: 中级
---
### Q: Agent 的 Memory 怎么设计？

**变体问法：**
- 短期记忆和长期记忆分别怎么实现？
- 记忆系统如何做合并和冲突治理？
- 上下文压缩的技术细节是什么？

**核心考察点：**
短期记忆：存储最近 N 轮对话，用列表或环形缓冲区，超出限制时总结或截断。长期记忆：存储重要信息到向量数据库，按需检索相关记忆，支持遗忘机制。设计要点：短期记忆全文加载，长期记忆各种压缩匹配。记忆系统需要关注：记忆权威（低权威记忆如何晋级）、记忆治理（冲突合并）、记忆隔离（不同项目记忆不互相干扰）。

***

---
category: Agent_智能体架构
tags:
  - Agent安全
  - Policy Engine
  - 权限控制
  - 审计
difficulty: 高级
---
### Q: 企业级 Agent 如何做安全与权限控制？

**变体问法：**
- 为什么仅靠 Prompt 约束不够？
- Policy Engine 的四层架构是什么？
- 什么是事故驱动护栏？

**核心考察点：**
核心观点：边界必须结构化地执行，不能靠 Prompt "建议"。Policy Engine 四层架构：① 动作风险分类（read-only/irreversible-write/external-communication）；② 资源预算控制（API 调用次数、Token 消耗、成本上限）；③ Scope 约束（Agent 只能访问授权的工具和数据）；④ 审批门（高风险操作必须人工审批）。仅靠 Prompt 约束不够的原因：LLM 只生成文本不强制执行，可被越狱绕过。

***

---
category: Agent_智能体架构
tags:
  - A2A协议
  - MCP
  - Agent协作
  - 企业级架构
difficulty: 高级
---
### Q: A2A 和 MCP 有什么区别？如何设计 A2A + MCP 混合架构？

**变体问法：**
- 为什么说 A2A 和 MCP 不是竞争关系？
- A2A 协议的核心组件有哪些？
- Agent 发现和任务委托流程是什么？

**核心考察点：**
MCP 是 Agent 的"双手"（Agent-to-Tool，标准化工具调用），A2A 是 Agent 的"语言"（Agent-to-Agent，多 Agent 协作通信）。A2A 三大组件：A2A Client（协同客户端）、Registry/Directory（能力目录，Agent Card 注册）、Gateway/Router（任务分发、路由匹配、权限校验）。混合架构三种模式：编排器-工作器（最常见）、流水线模型、对等协作模型。生产部署四件套：注册表、MCP 网关+审计、可观测性、熔断降级。

***

---
category: Agent_智能体架构
tags:
  - Agent成熟度
  - L1-L5
  - 能力分级
difficulty: 中级
---
### Q: Agent 成熟度模型 L1-L5 是什么？如何判断一个 Agent 属于哪个级别？

**变体问法：**
- L3 和 L4 的核心区别是什么？
- L5 Agent 和 L3 Multi-Agent 有什么区别？
- 当前企业落地的实际情况如何？

**核心考察点：**
L1 被动执行（Prompt+RAG，智能客服问答）、L2 项目助理（Workflow+Function Calling，自动查订单发邮件）、L3 初级项目负责人（ReAct/Plan-and-Execute，自主规划多步骤）、L4 专业骨干（环境感知+主动发起任务，发现客户流失风险主动触达）、L5 领导者（Multi-Agent 协同，定义目标协调其他 Agent）。L3 是被动接收目标后执行，L4 是主动感知环境变化后自主发起。当前市场绝大多数产品停在 L1-L2。

***

---
category: Agent_智能体架构
tags:
  - 企业级Agent
  - 平台架构
  - 可观测性
  - 容灾
difficulty: 高级
---
### Q: 如何设计一个企业级 Agent 平台？

**变体问法：**
- 企业级 Agent 平台的三层架构是什么？
- Agent 系统的可观测性怎么做？
- Agent 能力分级与智能路由如何实现？

**核心考察点：**
三层架构：接入层（Gateway，负载均衡/鉴权/限流/路由）、编排层（Orchestration，意图识别/Agent 调度/状态管理/结果聚合）、能力层（Capabilities，工具注册中心/知识检索/模型服务/外部集成）。可观测性三大指标：延迟（P50/P95/P99）、成本（每千次请求成本）、质量（答案正确率/人工满意度）。能力分级路由：简单问题用小模型省成本，复杂问题才上大模型。

***

---
category: Agent_智能体架构
tags:
  - Agent自进化
  - 自我优化
  - 记忆系统
  - 上下文管理
difficulty: 高级
---
### Q: Agent 如何实现自进化（Self-Evolution）？

**变体问法：**
- Agent 要具备自我进化，重点是什么？
- 多个 Agent 的上下文如何管理？
- 如何通过 Skills 减少 Token 消耗？

**核心考察点：**
自进化的重点：① 基于 Tracing 对记忆做 Eval 和自进化（评估记忆质量，优化记忆抽取策略）；② 任务完成效率优化（10 step→5 step，通过 Skills 承载常见操作减少 Token 消耗）；③ Agent Loop 中做 Gate（参数/权限检查，直接返回失败避免真正执行）。上下文管理：单 Agent 分层管理（短期全文+长期压缩），多 Agent Session 隔离（每个 Agent 只看自己相关上下文）。Token 消耗优化：在 Agent Loop 中增加参数/权限 Gate，进化 Skills 减少重复推理。

***

---
category: Agent_智能体架构
tags:
  - Reflexion
  - 反思机制
  - 自我修正
  - LATS
difficulty: 高级
---
### Q: Copilot 和 Agent 的核心区别是什么？为什么 Agent 需要规划和反思？

**变体问法：**
- 什么是 Chain（链）和 Loop（环）的架构差异？
- Reflexion 是什么？如何实现 Agent 自我修正？
- LATS（Language Agent Tree Search）是什么？

**核心考察点：**
Copilot 是人机协同（人类主导，线性 Input→Output），Agent 是自主闭环（AI 主导，Goal→Plan→Act→Reflect→Re-plan 循环）。LLM 本质是概率预测器，没有规划会"隧道视野"，没有反思会"误差累积"。Reflexion = 执行→观察→评价→修正循环，把长链路任务成功率从 40% 提升到 85%。LATS 结合树搜索和 Agent 反思，类似 ToT 但增加了环境反馈和自我评估。

***

---
category: Agent_智能体架构
tags:
  - Plan-and-Execute
  - REWOO
  - 规划模式
difficulty: 高级
---
### Q: ReAct 有哪些局限性？Plan-and-Execute 和 REWOO 是什么？

**变体问法：**
- ReAct 的"隧道视野"问题怎么解决？
- REWOO 和 ReAct 有什么区别？
- Plan-and-Execute 的完整流程是什么？

**核心考察点：**
ReAct 局限性：① 隧道视野（走一步看一步，容易偏离目标）；② Token 浪费（每轮都要重新理解上下文）；③ 误差累积（一步错步步错）。Plan-and-Execute：先用 Planner 做全局 DAG 分解，再用 Executor 并行执行，支持动态重规划。REWOO（Reasoning Without Observation）：Planner 一次性规划所有步骤并生成完整计划，Executor 按计划执行，减少中间 LLM 调用节省 Token。

***

---
category: Agent_智能体架构
tags:
  - 可观测性
  - 监控
  - LangSmith
  - OpenTelemetry
  - Tracing
difficulty: 高级
---
### Q: 如何建立 Agent 的可观测性体系？有哪些核心指标？

**变体问法：**
- Agent 生产环境如何监控？
- 什么是全链路追踪（Tracing）？
- Agent 的成本如何监控？

**核心考察点：**
Agent 可观测性三大支柱：Logging（结构化日志，trace_id/span_id/event_type）、Tracing（OpenTelemetry 串联全链路，LangSmith/Phoenix 自动可视化）、Metrics（Prometheus 聚合+Grafana 展示）。核心指标五类：任务级（成功率、耗时、中断率）、模型级（Token 消耗、TTFT）、工具级（调用成功率、响应时间、误调用率）、Agent 级（循环检测率、规划步数、上下文膨胀率）、成本级（单任务成本、日/月成本、ROI）。生产级建议：每个请求带 trace_id，从入口到模型调用到工具执行全程可查。

***

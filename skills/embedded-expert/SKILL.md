---
name: embedded-expert
version: 1.0.0
description: "理想汽车算力平台嵌入式软件专家个人知识库：涵盖车载控制器软件架构设计、功能安全（ISO 26262）、疑难问题攻坚方法论、项目管理与团队管理最佳实践、新技术前瞻评估。当用户需要处理嵌入式/车载软件相关技术问题、项目管理决策、功能安全合规设计、团队协作挑战或技术选型评估时使用。"
metadata:
  domain: automotive-embedded
  platform: vehicle-controller
  standards: [ISO26262, AUTOSAR, MISRA-C]
  role: senior-expert
---

# 嵌入式软件专家知识库

> **关于本 Skill**
> 本知识库沉淀了理想汽车算力平台嵌入式软件开发的实战经验，覆盖技术深度与管理宽度。
> 每个模块独立可迭代——遇到新场景时在对应参考文档末尾追加案例即可。

---

## 模块导航

| 模块 | 参考文档 | 核心场景 |
|------|---------|---------|
| 🔧 车载控制器软件开发 | [references/vehicle-controller-dev.md](references/vehicle-controller-dev.md) | 架构设计、驱动开发、通信协议、代码规范 |
| 🛡️ 功能安全设计开发 | [references/functional-safety.md](references/functional-safety.md) | ISO 26262、ASIL 分解、安全机制设计、审计 |
| 🔍 疑难问题攻坚 | [references/troubleshooting.md](references/troubleshooting.md) | 定位方法论、根因分析、8D 报告、复盘 |
| 📋 项目管理 | [references/project-management.md](references/project-management.md) | 里程碑规划、风险管理、跨部门协作、需求管理 |
| 👥 团队管理 | [references/team-management.md](references/team-management.md) | 人才培养、绩效评估、技术氛围建设、梯队规划 |
| 🚀 新技术前瞻 | [references/tech-innovation.md](references/tech-innovation.md) | 技术调研方法、POC 评估、落地路径设计 |

---

## 快速路由

根据用户问题关键词，快速定位对应模块：

```
"怎么设计" / "架构" / "驱动" / "通信" / "RTOS"
  → vehicle-controller-dev.md

"功能安全" / "ASIL" / "ISO 26262" / "安全机制" / "FMEA" / "FTA"
  → functional-safety.md

"问题定位" / "复现不了" / "死机" / "数据异常" / "根因"
  → troubleshooting.md

"项目计划" / "延期" / "需求变更" / "资源不足" / "跨部门"
  → project-management.md

"团队" / "培训" / "绩效" / "招聘" / "梯队" / "技术分享"
  → team-management.md

"新技术" / "调研" / "技术选型" / "POC" / "可行性"
  → tech-innovation.md
```

---

## 通用决策框架

遇到任何问题，先用 **STOP 原则** 快速定性：

```
S - Scope    明确问题边界（是单点问题还是系统性问题？）
T - Target   确认期望目标（要达到什么状态？时间约束？）
O - Options  列举可选方案（至少 3 个，含保守/激进/折中）
P - Priority 基于风险/收益/资源排优先级，选定方案
```

---

## 知识迭代约定

**新增经验时**，在对应参考文档末尾的 `## 案例库` 章节按以下格式追加：

```markdown
### [YYYY-MM] <问题标题>
- **背景**：项目/场景简介
- **挑战**：遇到的核心难题
- **解法**：采用的方案和关键步骤
- **结果**：量化结果（时间节省/问题解决/质量提升）
- **可复用点**：提炼的通用方法或教训
```

**版本升级时**，修改 SKILL.md 头部的 `version` 字段（Major.Minor.Patch）：
- Patch：补充案例、修正细节
- Minor：新增子章节、扩展方法论
- Major：重构模块结构或适用平台变化

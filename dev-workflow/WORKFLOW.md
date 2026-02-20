# 🏭 多Agent软件开发工作流

*Created: 2026-02-20 | Version: 1.0*

---

## 整体架构

```
贾若（项目经理）
  │
  ├─→ 🎯 需求分析Agent ──→ 需求规格文档(SRS)
  │                              │
  ├─→ 🛡️ 功能安全Agent ──→ 安全分析报告 ←─┤
  │                              │
  ├─→ 💻 软件开发Agent ──→ 源代码 ←────────┤
  │                              │
  ├─→ 🧪 单元测试Agent ──→ 测试报告 ←──────┤
  │                              │
  └─→ 🔗 集成测试Agent ──→ 集成报告 ←──────┘
  
  🤖 DS（协调者）── 管理工作流、传递交付物、追踪进度
```

## 技术方案：sessions_spawn 子会话模式

不需要创建 5 个独立 Agent 实例。用 **DS 作为协调者**，通过 `sessions_spawn` 为每个角色启动隔离子会话，通过 task prompt 定义角色身份。

**优势：**
- 零额外配置，现有环境直接可用
- DS 串联工作流，自动传递交付物
- 每个角色有隔离的上下文，不互相干扰
- 可以为不同角色指定不同模型（如安全分析用 opus）

---

## 角色定义

| Agent ID | 角色 | 职责 | 输入 | 输出 |
|----------|------|------|------|------|
| req-analyst | 需求分析工程师 | 需求拆解、用例编写 | 原始需求 | SRS文档 |
| safety-eng | 功能安全工程师 | FMEA、ASIL评估 | SRS | 安全分析报告 |
| sw-dev | 软件开发工程师 | 架构设计、编码 | SRS + 安全需求 | 代码 + 设计文档 |
| unit-test | 单元测试工程师 | 用例设计、执行 | 代码 + SRS | 单测报告 |
| integ-test | 集成测试工程师 | 集成验证 | 全部交付物 | 集成报告 |

---

## 工作流执行

### Stage 1：需求分析
```
贾若 → DS: "新需求：XXX"
DS → sessions_spawn(角色=需求分析, 输入=原始需求)
   → 输出 SRS → 写入 projects/<name>/requirements/
DS → 贾若: "需求分析完成，请审核"
```

### Stage 2：功能安全分析
```
DS → sessions_spawn(角色=功能安全, 输入=SRS)
   → 输出 FMEA + 安全需求 → 写入 projects/<name>/safety/
```

### Stage 3：软件开发
```
DS → sessions_spawn(角色=开发, 输入=SRS+安全需求)
   → 输出代码 + 设计文档 → 写入 projects/<name>/src/ + design/
```

### Stage 4：单元测试
```
DS → sessions_spawn(角色=单测, 输入=代码+SRS)
   → 输出测试报告 → 写入 projects/<name>/tests/
```

### Stage 5：集成测试
```
DS → sessions_spawn(角色=集测, 输入=全部交付物)
   → 输出集成报告 → 写入 projects/<name>/reports/
```

### Stage 6：汇总
```
DS → 汇总所有报告 → 生成项目总结 → 通知贾若
```

---

## 汽车行业标准适配

| 标准 | 应用场景 |
|------|----------|
| ASPICE | 需求追踪矩阵、双向追溯、过程评估 |
| ISO 26262 | 功能安全等级(ASIL)、FMEA、安全目标 |
| AUTOSAR | BSW/RTE/SWC 架构分层 |
| MISRA C | C语言编码规范 |

---

## 目录结构

```
dev-workflow/
├── WORKFLOW.md              ← 本文件
├── roles/                   ← 角色 prompt
│   ├── req-analyst.md
│   ├── safety-eng.md
│   ├── sw-dev.md
│   ├── unit-test.md
│   └── integ-test.md
├── templates/               ← 文档模板
│   ├── srs.md
│   ├── safety-report.md
│   ├── design-doc.md
│   └── test-report.md
└── projects/                ← 具体项目
    └── <project-name>/
        ├── requirements/
        ├── safety/
        ├── design/
        ├── src/
        ├── tests/
        └── reports/
```

---

## 实施路径

| 阶段 | 内容 | 预计耗时 |
|------|------|----------|
| Phase 1 | 创建 5 个角色 prompt + 文档模板 | 1小时 |
| Phase 2 | 用一个小需求跑通完整流程验证 | 1小时 |
| Phase 3 | 根据实际效果调优 prompt 和流程 | 持续迭代 |

---

## 使用方式

贾若只需说：
- "新需求：ACU看门狗超时后自动重启机制"
- DS 自动触发完整工作流，逐步推进
- 每个阶段完成后通知审核
- 全部完成后汇总报告

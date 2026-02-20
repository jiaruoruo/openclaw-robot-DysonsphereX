# 🤖 DS 工作流调度指南

当贾若提出新需求时，DS 按以下流程调度各角色 Agent。

---

## 触发条件
贾若说类似：
- "新需求：XXX"
- "开发一个 XXX 功能"
- "跑一下开发流程"

## 调度流程

### Step 1: 创建项目目录
```
dev-workflow/projects/<project-name>/
├── requirements/
├── safety/
├── design/
├── src/
├── tests/
└── reports/
```

### Step 2: 需求分析
```
读取 roles/req-analyst.md 作为角色定义
sessions_spawn(
  task = 角色prompt + "\n\n---\n\n## 原始需求:\n" + 需求内容,
  label = "req-analyst-<project>"
)
将输出写入 projects/<name>/requirements/srs.md
通知贾若审核
```

### Step 3: 功能安全分析（审核通过后）
```
读取 roles/safety-eng.md
读取 projects/<name>/requirements/srs.md
sessions_spawn(
  task = 角色prompt + "\n\n---\n\n## 输入文档:\n" + SRS内容
  label = "safety-eng-<project>"
)
将输出写入 projects/<name>/safety/
```

### Step 4: 软件开发
```
读取 roles/sw-dev.md
读取 SRS + 安全需求
sessions_spawn(
  task = 角色prompt + "\n\n---\n\n## 输入文档:\n" + SRS + 安全需求
  label = "sw-dev-<project>"
)
将输出写入 projects/<name>/design/ + src/
```

### Step 5: 单元测试
```
读取 roles/unit-test.md
读取 SRS + 安全需求 + 源代码
sessions_spawn(
  task = 角色prompt + "\n\n---\n\n## 输入文档:\n" + 全部输入
  label = "unit-test-<project>"
)
将输出写入 projects/<name>/tests/
```

### Step 6: 集成测试
```
读取 roles/integ-test.md
读取全部交付物
sessions_spawn(
  task = 角色prompt + "\n\n---\n\n## 输入文档:\n" + 全部交付物
  label = "integ-test-<project>"
)
将输出写入 projects/<name>/reports/
```

### Step 7: 汇总
```
读取所有报告
生成项目总结报告 → projects/<name>/reports/summary.md
通知贾若全部完成
```

## 注意事项
- 每个 stage 完成后通知贾若进度
- 贾若可以随时说"跳过XX阶段"或"直接到开发"
- 发现问题时回退到对应阶段重新执行
- 每个子会话的输出都保存为文件，方便追溯

# 🐙 GitHub 完整工作流

*基于 git-ops.md，扩展为完整的 GitHub 协作工作流*

---

## 工作流全景

```
日常开发                    协作管理                    自动化
  │                          │                          │
  ├─ 提交推送流程            ├─ 分支管理                ├─ 自动提交（心跳触发）
  ├─ 变更检查流程            ├─ PR 工作流               ├─ 定期推送
  ├─ 冲突解决流程            ├─ Issue 管理              ├─ 变更监控
  └─ 版本标签流程            └─ Release 发布            └─ 备份同步
```

---

## 📋 流程一：日常提交推送

### 触发条件
- 贾若说"提交""push""推送""git commit"
- 完成重要任务后主动提交

### 步骤
```powershell
# 1. 检查状态
cd C:\Users\jiaruo\.openclaw\workspace; git status

# 2. 查看变更详情
git diff --stat

# 3. 暂存（排除子仓库）
git add --all -- ':!projects/hello-world'

# 4. 提交（遵循提交规范）
git commit -m "type: 简要描述"

# 5. 推送
git push origin master 2>&1
```

### 提交规范
| 前缀 | 用途 | 示例 |
|------|------|------|
| `feat:` | 新功能/新体系 | `feat: 添加告警分类功能` |
| `fix:` | 修复问题 | `fix: 修复心跳打断任务` |
| `docs:` | 文档更新 | `docs: 更新 MEMORY.md` |
| `refactor:` | 重构 | `refactor: 重组技能目录结构` |
| `chore:` | 日常维护 | `chore: 更新每日日志` |
| `sync:` | 四大体系同步更新 | `sync: 每日记忆+学习同步` |

### 判断成功
- 输出含 `master -> master` → 成功
- 输出含 `Everything up-to-date` → 无新内容
- PowerShell exit code 1 但输出正常 → 成功（stderr 误报）

---

## 📋 流程二：变更检查

### 触发条件
- 贾若说"git状态""有什么改动""看看变更"
- 提交前自动执行

### 步骤
```powershell
cd C:\Users\jiaruo\.openclaw\workspace

# 概览
git status

# 详细变更
git diff --stat

# 查看具体文件变更
git diff <文件路径>

# 最近提交记录
git log --oneline -10
```

---

## 📋 流程三：分支管理

### 创建功能分支
```powershell
git checkout -b feature/分支名

# 开发完成后合并回 master
git checkout master
git merge feature/分支名

# 删除已合并分支
git branch -d feature/分支名
```

### 分支命名规范
| 前缀 | 用途 |
|------|------|
| `feature/` | 新功能开发 |
| `fix/` | 问题修复 |
| `docs/` | 文档更新 |
| `experiment/` | 实验性功能 |

---

## 📋 流程四：冲突解决

### 触发条件
- `git push` 被拒绝（远端有新提交）
- `git merge` 产生冲突

### 步骤
```powershell
# 1. 拉取远端变更
git pull origin master --rebase 2>&1

# 2. 如果有冲突，查看冲突文件
git status

# 3. 手动解决冲突后
git add <冲突文件>
git rebase --continue

# 4. 推送
git push origin master 2>&1
```

### 注意
- 优先用 rebase 保持历史线性
- 冲突涉及贾若的手动修改时，先确认再解决

---

## 📋 流程五：版本标签

### 触发条件
- 里程碑完成（如"四大体系建立"）
- 贾若说"打个tag""标记版本"

### 步骤
```powershell
# 创建标签
git tag -a v1.0.0 -m "四大体系建立 + 同步进化机制"

# 推送标签
git push origin v1.0.0 2>&1

# 查看所有标签
git tag -l
```

### 版本号规范
- `v1.x.x` — 体系级变更
- `vx.1.x` — 功能级变更
- `vx.x.1` — 修复/小更新

---

## 📋 流程六：GitHub API 操作（通过浏览器）

### Issue 管理
```
查看: browser → https://github.com/jiaruoruo/openclaw-robot-DysonsphereX/issues
创建: browser → New Issue → 填写标题和内容
```

### Release 发布
```
browser → https://github.com/jiaruoruo/openclaw-robot-DysonsphereX/releases/new
选择 tag → 填写 release notes → Publish
```

---

## 🤖 自动化工作流

### 1. 任务完成自动提交
每次完成重要任务后，DS 自动执行提交推送流程。

### 2. 心跳定期同步
心跳检查时如果有未推送的变更，自动推送。

### 3. 四大体系同步提交
四大体系联动更新后，用 `sync:` 前缀统一提交。

---

## ⚠️ 安全规则

1. **不提交敏感信息** — API key、token、密码等绝不入库
2. **不 force push** — 除非贾若明确要求
3. **.gitignore** — 确保敏感文件被排除
4. **提交前检查** — `git diff --stat` 确认变更内容

---

## 🔧 环境速查

| 项目 | 值 |
|------|------|
| 远端 | git@github.com:jiaruoruo/openclaw-robot-DysonsphereX.git |
| 认证 | SSH ed25519 |
| 分支 | master |
| 排除 | projects/hello-world（子仓库） |
| Shell | PowerShell（用 `;` 不用 `&&`） |
| stderr | exit code 1 不一定是失败 |

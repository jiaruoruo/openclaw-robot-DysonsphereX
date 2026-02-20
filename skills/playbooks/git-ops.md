# 🔀 Git 仓库操作

## 环境信息
- **Git 版本**: 2.28.0（旧版，SSL 有兼容性问题）
- **Shell**: PowerShell（`&&` 不可用，用 `;` 连接命令）
- **远程认证**: SSH（已配置 ed25519 密钥）
- **代理**: http://127.0.0.1:7897（git http 已配，但 HTTPS 推送 SSL 握手失败）
- **推送方式**: 只用 SSH（`git@github.com:xxx`），不用 HTTPS

## 仓库信息
| 仓库 | 地址 | 分支 |
|------|------|------|
| workspace | git@github.com:jiaruoruo/openclaw-robot-DysonsphereX.git | master |

## 常用操作

### 提交
```powershell
cd C:\Users\jiaruo\.openclaw\workspace
git add --all -- ':!projects/hello-world'
git commit -m "提交信息"
```
> ⚠️ 排除 `projects/hello-world`（内含子仓库，git add -A 会报错）

### 推送
```powershell
cd C:\Users\jiaruo\.openclaw\workspace
git push origin master 2>&1
```
> ⚠️ PowerShell 会把 stderr 当错误，exit code 1 不一定是失败，看输出内容判断

### 状态检查
```powershell
cd C:\Users\jiaruo\.openclaw\workspace; git status
cd C:\Users\jiaruo\.openclaw\workspace; git log --oneline -5
```

### 完整提交+推送流程
```powershell
cd C:\Users\jiaruo\.openclaw\workspace
git add --all -- ':!projects/hello-world'
git commit -m "描述信息"
git push origin master 2>&1
```

## 踩坑记录

### 1. HTTPS 推送失败
- **现象**: `OpenSSL SSL_connect: SSL_ERROR_SYSCALL in connection to github.com:443`
- **原因**: Git 2.28.0 通过代理 TLS 握手失败
- **方案**: 改用 SSH 推送，已生效

### 2. projects/hello-world 子仓库
- **现象**: `git add -A` 报 `does not have a commit checked out`
- **方案**: 排除该目录 `git add --all -- ':!projects/hello-world'`

### 3. PowerShell stderr 误报
- **现象**: git push 成功但 exit code 1
- **原因**: PowerShell 把 git 的 stderr 输出（如 remote: 信息）当作错误
- **方案**: 看实际输出内容判断，不只看 exit code

### 4. winget 下载失败
- **现象**: `InternetOpenUrl() failed. 0x80072efd`
- **原因**: winget 不走系统代理
- **方案**: 浏览器手动下载，或系统层面开启代理（ProxyEnable=1）

## 提交规范
- `feat:` 新功能/新体系
- `fix:` 修复
- `docs:` 文档更新
- `refactor:` 重构
- `chore:` 杂项维护

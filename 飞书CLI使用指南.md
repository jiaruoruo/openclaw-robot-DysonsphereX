# 飞书CLI 使用指南

> 本文档介绍 OpenClaw 飞书 CLI 的安装和使用方法

---

## 什么是飞书CLI

飞书CLI 是 OpenClaw 提供的命令行工具，用于管理和控制飞书（Feishu/Lark）集成的各种功能，包括：
- 消息发送和接收
- 文档创建和编辑
- 群组管理
- 权限设置

---

## 安装

### 前置要求

- Node.js 18+
- npm 或 yarn

### 安装命令

```bash
npm install -g openclaw
```

或使用 yarn：

```bash
yarn global add openclaw
```

### 验证安装

```bash
openclaw --version
# 输出: OpenClaw 2026.x.x
```

---

## 快速开始

### 1. 配置飞书连接

```bash
openclaw configure
```

按照提示配置：
- 飞书 App ID
- 飞书 App Secret
- 选择需要的权限

### 2. 启动 Gateway

```bash
openclaw gateway start
```

或指定端口：

```bash
openclaw gateway --port 19000
```

### 3. 查看状态

```bash
openclaw status
```

---

## 常用命令

### Gateway 管理

| 命令 | 说明 |
|------|------|
| `openclaw gateway start` | 启动 Gateway |
| `openclaw gateway stop` | 停止 Gateway |
| `openclaw gateway restart` | 重启 Gateway |
| `openclaw status` | 查看状态 |

### 消息发送

```bash
# 发送消息到私聊
openclaw message send --target @username --message "你好"

# 发送消息到群组
openclaw message send --channel feishu --target group_id --message "大家好"
```

### 文档操作

```bash
# 创建文档
openclaw doc create --title "新文档"

# 读取文档
openclaw doc read --token xxx
```

### 定时任务

```bash
# 添加定时任务
openclaw cron add --schedule "0 9 * * *" --message "早安"

# 查看任务列表
openclaw cron list
```

---

## 配置说明

### 环境变量

| 变量 | 说明 | 默认值 |
|------|------|--------|
| `OPENCLAW_CONFIG_PATH` | 配置文件路径 | `~/.openclaw/config.yaml` |
| `OPENCLAW_STATE_DIR` | 状态目录 | `~/.openclaw` |
| `OPENCLAW_GATEWAY_PORT` | Gateway 端口 | `19000` |

### 配置文件示例

```yaml
channels:
  feishu:
    app_id: "cli_xxx"
    app_secret: "xxx"
    verification_token: "xxx"
    encryption_key: "xxx"

gateway:
  bind: "0.0.0.0"
  port: 19000
```

---

## 故障排查

### 连接失败

1. 检查 App ID 和 Secret 是否正确
2. 确认 IP 白名单已配置
3. 查看日志：`openclaw logs`

### 消息发送失败

1. 确认 Bot 已在群组中
2. 检查是否具有所需权限
3. 查看错误信息

---

## 更多资源

- 官方文档：https://docs.openclaw.ai
- GitHub：https://github.com/openclaw/openclaw
- Discord 社区：https://discord.com/invite/clawd

---

*最后更新：2026-04-17*
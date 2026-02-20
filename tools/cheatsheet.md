# ⚡ 工具速查表

## PowerShell 常用（Windows 环境）

```powershell
# 列目录
dir C:\path\to\dir

# 创建目录
mkdir C:\path\to\dir

# 查找文件
Get-ChildItem -Recurse -Filter "*.md"

# 文件内容搜索
Select-String -Path "*.md" -Pattern "关键词"

# 环境变量
$env:PATH

# 进程
Get-Process | Where-Object {$_.Name -like "*node*"}
```

## 飞书工具链

```
URL → feishu_bitable_get_meta(url)     → 获取 app_token + table_id
    → feishu_bitable_list_fields(...)   → 查看字段结构
    → feishu_bitable_list_records(...)  → 读取数据
    → feishu_bitable_create_record(...) → 新增记录
    → feishu_bitable_update_record(...) → 更新记录
```

## Cron 调度

```
一次性: { kind: "at", at: "2026-02-20T15:00:00+08:00" }
间隔:   { kind: "every", everyMs: 3600000 }
表达式: { kind: "cron", expr: "0 9 * * 1", tz: "Asia/Shanghai" }
```

## 消息发送

```
飞书群消息: message(action=send, channel=feishu, target=群ID, message=内容)
@某人:     <at user_id="ou_xxx">名字</at>
```

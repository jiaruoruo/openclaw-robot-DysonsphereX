# 🔨 工具使用日志

*记录工具使用中的新发现、踩坑、优化技巧*

---

## 格式

```
### YYYY-MM-DD
- **工具名**: 发现/问题/技巧
```

---

### 2026-02-20
- **exec**: Windows PowerShell 下 `dir /b` 会报错，应使用 `Get-ChildItem`
- **cron**: 心跳频率过高会打断正在执行的长任务，有任务时应快速 HEARTBEAT_OK
- **memory_search**: 需要 OpenAI/Google API key 才能工作，当前环境未配置会报错

### 2026-02-21
- **exec**: `Get-ChildItem -Recurse -File | Select-Object FullName` 是列出目录所有文件的最佳方式
- **read**: 读目录会报 EISDIR 错误，必须先列文件再读具体文件

---

*每次使用工具遇到值得记录的情况，及时追加。*

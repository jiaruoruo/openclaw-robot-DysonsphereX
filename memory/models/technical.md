# 🔧 技术知识图谱

---

## 理想汽车 — 域控制器

### 项目结构
```
理想汽车
├── ACU (域控制器)
│   ├── 实车监控系统
│   │   ├── WDGM 监控 (看门狗管理)
│   │   ├── CG904 看门狗超时监控
│   │   └── 告警推送 → 飞书群
│   └── BSW Driver Log
│       └── 日志应用规划（文档：董森）
└── 底层驱动
    └── 贾若负责相关工作
```

### 告警类型（已知）
| 告警名称 | 示例 |
|----------|------|
| X11-ACU-WDGM监控-Prod | VIN: HLX34B160T1300209 |
| X13-ACU CG904看门狗超时监控-Prod | VIN: HLX33B168T1300672, 版本0011 |

### 术语表
- **ACU**: 域控制器（Automotive Control Unit）
- **BSW**: Basic Software（基础软件层）
- **WDGM**: Watchdog Manager（看门狗管理器）
- **VIN**: Vehicle Identification Number（车辆识别号）

---

*每次接触新技术信息时更新*

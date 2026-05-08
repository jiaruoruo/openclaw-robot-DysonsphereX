# 车载控制器软件开发

> 本文档沉淀车载 ECU/MCU 软件开发全生命周期的方法论与最佳实践。

---

## 1. 软件架构设计

### 1.1 分层架构原则

```
┌─────────────────────────────────────────┐
│          Application Layer              │  业务逻辑，与硬件无关
├─────────────────────────────────────────┤
│          Middleware / OS Layer          │  RTOS、协议栈、诊断
├─────────────────────────────────────────┤
│          HAL / MCAL Layer               │  硬件抽象，统一接口
├─────────────────────────────────────────┤
│          Hardware (MCU/SoC)             │  芯片寄存器操作
└─────────────────────────────────────────┘
```

**原则**：
- 上层只调用下层接口，**禁止跨层调用**
- HAL 层封装所有寄存器操作，**应用层零寄存器访问**
- 模块间通过**接口（函数指针/回调）**解耦，禁止直接引用

### 1.2 模块划分原则

- **高内聚、低耦合**：每个模块只做一件事，对外只暴露必要接口
- **单一职责**：一个 `.c` 文件管理一个资源（一个外设 / 一个协议 / 一个功能）
- **接口优先**：先定义头文件接口，再实现源文件

### 1.3 状态机设计

复杂业务逻辑必须用**状态机**管理，禁止嵌套 if-else 模拟状态：

```c
typedef enum {
    STATE_IDLE = 0,
    STATE_INIT,
    STATE_RUNNING,
    STATE_ERROR,
    STATE_NUM
} ModuleState_t;

// 状态转移表驱动，便于静态分析和测试
typedef void (*StateHandler_t)(void);
static const StateHandler_t stateHandlers[STATE_NUM] = {
    [STATE_IDLE]    = handleIdle,
    [STATE_INIT]    = handleInit,
    [STATE_RUNNING] = handleRunning,
    [STATE_ERROR]   = handleError,
};
```

---

## 2. RTOS 开发要点

### 2.1 任务设计原则

| 任务类型 | 优先级建议 | 周期 | 说明 |
|---------|-----------|------|------|
| 安全监控任务 | 最高 | 1ms | 看门狗喂狗、电压监测 |
| 实时控制任务 | 高 | 5-10ms | 电机控制、传感器采集 |
| 通信任务 | 中 | 10-20ms | CAN/LIN 收发处理 |
| 诊断任务 | 低 | 100ms | DTC 记录、OBD 响应 |
| 后台任务 | 最低 | 空闲 | NVM 写入、日志 |

### 2.2 常见陷阱

- **优先级反转**：共享资源务必用互斥锁（Mutex），而非二值信号量
- **栈溢出**：每个任务栈末尾填充 `0xDEADBEEF`，启动时校验
- **死锁预防**：多个互斥锁按固定顺序获取，超时强制释放并上报故障

### 2.3 中断与任务通信

```c
// 中断中禁止耗时操作，只做最小处理，通过队列通知任务
void EXTI_IRQHandler(void) {
    BaseType_t xHigherPriorityTaskWoken = pdFALSE;
    xQueueSendFromISR(eventQueue, &event, &xHigherPriorityTaskWoken);
    portYIELD_FROM_ISR(xHigherPriorityTaskWoken);
}
```

---

## 3. 通信协议开发

### 3.1 CAN 总线

**报文设计规范**：
- DBC 文件为唯一数据源，代码由工具链自动生成
- 信号命名：`<模块>_<功能>_<属性>`，如 `MCU_BattVolt_V`
- 发送周期报文必须有**超时保护**（接收端 150% 周期超时告警）

**常见问题处理**：
```
报文丢失 → 检查总线负载率（> 70% 告警），检查 ID 冲突
误码率高 → 检查终端电阻（120Ω），检查波特率偏差（< ±1%）
数据错误 → 检查字节序（Intel/Motorola），检查 Scale/Offset
```

### 3.2 LIN 总线

- Master 调度表固化在 ROM，严禁运行时动态修改
- Slave 响应超时（40ms）必须触发 DTC

### 3.3 以太网（车载）

- 采用 **SOME/IP** 服务发现，服务 ID / 方法 ID 全局统一规划
- **DoIP** 诊断通道与业务通道**物理隔离**（不同 VLAN）

---

## 4. 代码规范（车载级）

### 4.1 MISRA-C 关键规则

| 规则 | 要求 | 原因 |
|------|------|------|
| 不使用动态内存 | `malloc/free` 禁止 | 防止内存碎片和不确定性 |
| 禁止递归 | 静态调用深度可分析 | 栈使用量可预测 |
| 函数单出口 | `return` 只在末尾 | 便于覆盖率测试 |
| 变量初始化 | 声明时必须赋初值 | 防止未定义行为 |
| 类型显式转换 | 禁止隐式类型转换 | 防止符号/精度错误 |

### 4.2 命名规范

```c
// 全局变量：g_ 前缀 + 模块名 + 功能名
uint16_t g_BattMgr_VoltRaw;

// 静态变量：s_ 前缀
static uint8_t s_initFlag;

// 常量：全大写 + 下划线
#define BATT_VOLT_MAX_MV    (4200U)

// 函数：模块名_动词_名词
void BattMgr_UpdateVoltage(void);
bool BattMgr_IsOverVolt(void);
```

### 4.3 防御性编程

```c
// 所有入参必须校验
RetCode_t BattMgr_SetTarget(uint16_t volt_mV) {
    if (volt_mV > BATT_VOLT_MAX_MV || volt_mV < BATT_VOLT_MIN_MV) {
        DTC_Report(DTC_BATT_PARAM_INVALID);
        return RET_PARAM_ERR;
    }
    // ... 正常逻辑
    return RET_OK;
}
```

---

## 5. 软件测试策略

### 5.1 测试金字塔

```
        /\
       /集成\       HIL 测试（Hardware-in-Loop）
      /  测试  \
     /──────────\
    /    单元     \   PC 侧 Mock + CMocka/Unity
   /     测试      \
  /──────────────────\
 /    静态分析          \  MISRA 检查、Polyspace、PC-lint
/──────────────────────────\
```

### 5.2 单元测试要点

- 被测函数的**所有分支**必须覆盖（MC/DC 覆盖率 > 100%）
- 外部依赖用 **桩函数（Stub）** 隔离，不依赖真实硬件
- 测试用例命名：`test_<函数名>_<场景>_<期望结果>`

---

## 案例库

> 在此追加实战案例，格式见 SKILL.md 中的知识迭代约定。

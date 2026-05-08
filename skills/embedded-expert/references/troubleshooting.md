# 疑难问题攻坚

> 本文档沉淀嵌入式/车载软件领域疑难问题的定位方法论与根因分析框架。

---

## 1. 问题定位总方法论

### 1.1 PDCA 攻坚流程

```
P（Plan）——  问题描述 → 信息收集 → 假设提出
D（Do）  ——  假设验证 → 最小复现 → 根因确认
C（Check）—  方案评估 → 副作用分析 → 风险评估
A（Act）  —  方案实施 → 回归测试 → 复盘沉淀
```

### 1.2 黄金三问

在每次开始攻坚前，先回答：
1. **"现象"** — 故障现象是什么？能用数据描述吗？
2. **"边界"** — 在什么条件下会出现？什么条件下不出现？
3. **"变化"** — 最近有哪些变更？（代码/配置/环境/硬件）

---

## 2. 问题分类与定位路径

### 2.1 按现象分类

| 现象类型 | 优先排查方向 | 关键工具 |
|---------|-----------|---------|
| 死机/复位 | 看门狗超时、栈溢出、硬错误（HardFault） | Cortex-M HardFault 寄存器分析 |
| 数据异常 | 多任务竞态、指针越界、信号Scale错误 | 内存断点、逻辑分析仪 |
| 周期性异常 | 中断冲突、资源竞争、内存泄漏趋势 | 示波器、RTOS 任务分析 |
| 偶发性异常 | 时序竞态、EMC 干扰、电源纹波 | JTAG 实时跟踪、电源分析仪 |
| 通信异常 | 总线负载、波特率漂移、帧格式错误 | CAN/LIN 分析仪、Wireshark |
| 性能劣化 | CPU 过载、中断过频、缓存 miss 增多 | 性能 Profiler、Tracealyzer |

### 2.2 HardFault 定位（Cortex-M）

```c
// 在 HardFault Handler 中捕获现场
void HardFault_Handler(void) {
    // 读取出错时的 SP（从 MSP 或 PSP）
    __ASM volatile(
        "tst lr, #4       \n"
        "ite eq           \n"
        "mrseq r0, msp    \n"
        "mrsne r0, psp    \n"
        "b HardFault_HandlerC \n"
    );
}

void HardFault_HandlerC(uint32_t *stack) {
    // stack[6] = PC（出错地址）
    // stack[7] = xPSR
    volatile uint32_t r0  = stack[0];
    volatile uint32_t r1  = stack[1];
    volatile uint32_t pc  = stack[6];  // 关键：定位出错代码行
    volatile uint32_t psr = stack[7];
    (void)r0; (void)r1; (void)pc; (void)psr;
    // 打印或记录到 NVM，然后系统复位
    while(1);
}
```

**分析步骤**：
1. 用 `pc` 值在 `.map` 文件中找到对应函数和行号
2. 检查 `SCB->CFSR` / `SCB->HFSR` 确认错误类型（总线/内存/用法故障）
3. 若是 IMPRECISERR（不精确总线错误），开启 ACTLR DISDEFWBUF 强制同步

### 2.3 栈溢出快速定位

```bash
# GCC 链接后分析各任务栈使用
arm-none-eabi-nm --size-sort --print-size output.elf | grep -i stack

# 运行时检查（FreeRTOS）：
uxTaskGetStackHighWaterMark(NULL)  # 返回最小剩余栈（word 为单位）
# 若返回值 < 50，警惕溢出风险
```

---

## 3. 竞态条件定位

### 3.1 识别特征

- 问题**偶发**，且在 CPU 负载高时更频繁
- 加入调试 log 后问题消失（海森堡效应）
- 多次运行结果不一致

### 3.2 系统性排查

```
Step 1: 列出所有访问该共享资源的代码路径（任务 + 中断）
Step 2: 确认每条路径的访问是否加锁保护
Step 3: 检查锁的粒度（是否存在只锁了读、没锁写的情况）
Step 4: 检查中断优先级（高优先级中断是否会打断持锁任务）
Step 5: 在 CI 中用 ThreadSanitizer 或静态分析工具扫描
```

---

## 4. 根因分析（RCA）

### 4.1 5-Why 分析模板

```
现象：控制器在高温环境下偶发复位

Why 1: 为什么复位？
  → 看门狗超时触发复位

Why 2: 为什么看门狗超时？
  → 某高优先级任务 CPU 占用率飙升至 100%

Why 3: 为什么 CPU 占用率飙升？
  → NVM 写入操作阻塞，等待 Flash 擦除完成（> 50ms）

Why 4: 为什么 Flash 擦除如此耗时？
  → 高温下 Flash 擦除时间超出数据手册指定的最大值

Why 5: 为什么没有做超时保护？
  → 设计时未考虑极端温度下的 Flash 时序变化

根因：NVM 写入未做超时保护，在极端温度下阻塞实时任务
对策：NVM 写入改为异步方式（后台任务 + 超时中断退出）
```

### 4.2 8D 报告框架

| D# | 内容 | 要求 |
|----|------|------|
| D1 | 团队组建 | 含技术/测试/产品责任人 |
| D2 | 问题描述 | 5W2H（何人/何时/何地/何事/为何/如何/多少）|
| D3 | 应急措施 | 已采取的临时遏制措施 |
| D4 | 根因分析 | 5-Why + 鱼骨图 |
| D5 | 永久对策 | 代码/流程/检查项的变更 |
| D6 | 对策实施 | PR 链接 + 测试结果 |
| D7 | 防止再发 | 检查清单/自动化测试/设计规范更新 |
| D8 | 团队表彰 | 复盘总结，经验沉淀到知识库 |

---

## 5. 偶发性问题攻坚技巧

### 5.1 让问题"稳定复现"

| 手段 | 说明 |
|------|------|
| 压力测试 | 提高 CPU 负载、注入高频中断，放大竞态窗口 |
| 极端温度 | 高温箱 / 低温箱，暴露硬件时序裕量不足 |
| 电压拉偏 | 给 MCU 供电电压降至最低规格，暴露 Flash/RAM 时序问题 |
| 长时间浸泡 | 持续运行 72h，暴露内存泄漏或计数器溢出 |
| 代码插桩 | 在可疑代码路径插入 GPIO 翻转，示波器捕获时序 |

### 5.2 日志策略

```c
// 环形日志缓冲（不影响实时性）
#define LOG_BUF_SIZE  256
static char s_logBuf[LOG_BUF_SIZE];
static uint8_t s_logHead = 0;

// 故障时将 log 转储到 NVM
void FaultMgr_DumpLog(void) {
    NVM_Write(NVM_LOG_ADDR, s_logBuf, LOG_BUF_SIZE);
}
```

---

## 案例库

> 在此追加实战案例，格式见 SKILL.md 中的知识迭代约定。

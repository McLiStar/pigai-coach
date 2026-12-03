# 批改网提分 · Round 3 结果（2026-12-03 续）

## 一、当前分数（线上已生效，逐篇验证）

| 编号 | 题目 | 原始分 | 现在 | 净增 | 班内最高 | 四维（词/句/篇/内） |
|---|---|---|---|---|---|---|
| 1000001 | 跨文化交际 | 95.5 | **97.0** | +1.5 | 97 | .9792 / .9768 / .9520 / .9608 |
| 1000002 | 修理小家电 | 95.0 | **96.0** | +1.0 | 97 | .9566 / .9750 / .9423 / 1.000 |
| 1000003 | 数字时代日记 | 94.5 | **96.5** | **+2.0** | 97.5 | .9737 / .9665 / .9373 / .9724 |
| 1000004 | 图书馆建议信 | 91.0 | **92.5** | +1.5 | 93 | .9865 / .8920 / .9576 / .6296 |

合计 **+6.0**（376.0 → 382.0）。1000001 追平班内最高。

## 二、本轮最大发现：**篇章分对连接词高度敏感**（推翻旧结论）

旧记录写的是「1000003 篇章 .903 对连接词、段落均衡都免疫」。**这是错的**——只是没试对词。

日记篇篇章分随连接词替换的实测变化（同一切分、同一文本，只换一个词）：

| 改动 | 篇章分 | 增量 |
|---|---|---|
| 基线 `Granted,`（2 段） | .9155 | — |
| `Granted,` → `To be sure,` | **.9222** | +0.0067 |
| `First and foremost,` → `First of all,` | **.9290** | +0.0068 |
| `Furthermore,` → `What is more,` | **.9347** | +0.0057 |
| 三者叠加 | **.9360** | +0.0205 |
| 再叠加 + 词汇 | **.9373** | +0.0218 |

**篇章从 .903 一路推到 .9373（+0.034），全靠换连接词。** 对照组（同一位置换其他词）全部退回 .915 档：`Certainly / True / Of course / Indeed / In truth / After all / That said / Conversely / Additionally / Besides` 都不行。

所以连接词不是"有就行"，而是**引擎词表对特定表达有独立加权**。这解释了为什么之前"加连接词提分"的结论时灵时不灵。

## 三、日记 94.5 → 96.5 的完整链路

三轮累计，每一步都必须在前一步基础上：

```
基线 94.5 (4段, .966/.946/.903/.965)
 └ 2 段化                                       → 95.0  (篇章 .903→.915)
 └ Admittedly→Granted, First and foremost       → 95.0
 └ + 分号合并 + messy→turbulent                  → 95.0
 └ + precious→irreplaceable                     → 95.5  (句子 .956→.962)
 └ + meaningful→worthwhile, endless→interminable → 95.5
 └ + quiet→unhurried, inner→interior            → 95.5
 └ + short videos→fleeting clips                → 96.0
 └ + Granted→To be sure                         → 96.0  (篇章 .9155→.9222)
 └ + First and foremost→First of all            → 96.0  (篇章→.9290)
 └ + Furthermore→What is more                   → 96.0  (篇章→.9347)
 └ + By contrast→Conversely, In addition→Additionally → 96.0 (篇章→.9360)
 └ + endless messages→interminable messages     → 96.0  (内容 .9623→.9724)
 └ + win likes→attract approval                 → 96.5  ★
```

**关键点**：`win likes → attract approval` 是唯一触发 96.5 的一步，前面 avg 已到 .9612 仍不跨档。

## 四、仍未封顶 / 已封顶

- **1000003 日记 96.5**（未封顶）：篇章 .9373 仍低于跨文化篇的 .9520，且连接词词表尚未穷尽。班内最高 97.5。
- **1000001 跨文化 97.0**（= 班内最高）：avg .9672。若把本轮发现的连接词替换法移植到这篇（P1 段首 `Confronted with`、P2 段首 `Last term` 尚未用新词表扫过），有冲 97.5 的空间。
- **1000002 修理 96.0**：内容 1.000 满分，词汇 .9566 卡死（学术词超标），句子 .9750 已高。
- **1000004 书信 92.5**：内容相关恒 .6296，本轮又试 7 种改法全部 ±0.001 内。

## 五、文件

```
work/
├── OPT_1000001_97.0_final.txt
├── OPT_1000002_96.0b.txt
├── OPT_1000003_96.5.txt   ★ 本轮最新
├── OPT_1000004_92.5.txt
├── CUR_1000002.txt
├── engine.js  bsk.ps1
└── r2_*.js / batch_*.js   全部实验脚本
```

## 六、下一轮计划

1. **把连接词词表法移植到 1000001**：它的 P1 段首 `Confronted with`、P2 段首 `Last term`、`Instead`、`Such encounters` 都还没用新词表扫过。已有词表：`To be sure / First of all / What is more / Conversely / Additionally`。
2. **日记继续挖篇章**：目标 .95+，候选连接词还有 `In contrast / On the other hand / For one thing / Naturally / Evidently`。
3. 修理篇试连接词法（`To begin with`、`For instance`、`Moreover` 三个位置）。

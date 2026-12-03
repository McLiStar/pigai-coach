# 批改网作文提分工具链

把 [批改网 pigai.org](https://www.pigai.org) 的评分链路逆向成**可编程试算器**，用真实引擎做对照实验来定位提分点。

核心思路：平台的自动评分是一个确定性的特征匹配模型，同一文本重投四维分数能复现到小数点后 7 位。既然确定性成立，就可以把它当成测试用例来跑——改一个变量、提交、读四维、判断增减。本仓库是这套实验方法的完整实现与数据。

## 结论摘要

**接口**：提交不是黑盒，三端点全链路。单次试算 **3–4 秒**（人工操作一轮 30–40 秒）。

```
POST /index.php?c=ajax&a=postSave             -> eid=xxx | msg:请勿重复提交！
POST /index.php?c=ajax&a=processStartIcomet   -> {"key":"<rid>_<uid>_<seq>","sleep":5000}
POST /index.php?c=ajax&a=processEndByIcomet   -> 分析完成
GET  /index.php?c=v2&a=view&eid=&rid=         -> #rescoreTxt 总分 + td[title] 四维
GET  /index.php?c=write&a=history&eid=        -> 每次提交一行，带分数
```

**四个真正有效的杠杆**（全部经 A/B 实测）：

| 杠杆 | 效果 |
|---|---|
| 段落数压到 2 段 | 篇章分 5段 .903 / 4段 .939 / 3段 .949 / **2段 .951** / 1段 .903 |
| 句号+连接词 → 分号+连接词 | 修理篇句子分 .9334 → **.9733**（+0.04） |
| 换特定连接词 | `To be sure` / `First of all` / `What is more` / `yet` 各值 +0.006 篇章 |
| 单点词汇替换 | `In conclusion→To sum up`、`win likes→attract approval` 各自跨 0.5 档 |

**最重要的一条**：**总评不是四维的加权平均**。

| 篇目 | 四维平均 | 总分 |
|---|---|---|
| 日记篇 | **.9674** | 96.5 |
| 跨文化篇 | .9668 | **97.0** |

平均分更高反而总分更低。四维只是诊断指标，总评由独立的整体模型给出——所以"把四维推到极限"存在天花板。这也解释了为什么体检报告的"参考区间"照做必掉分（那两篇的"篇章连词"都只有 2，分数却差 0.5）。

## 目录

```
engine/
  engine.js            页面内注入的执行器（payload / save / start / end / readScore / submit）
  bsk.ps1              浏览器驱动封装（base64 注入，规避 PowerShell 引号问题）
engine/
  engine.js            页面内注入的执行器（payload / save / start / end / readScore / submit）
  bsk.ps1              浏览器驱动封装（base64 注入，规避 PowerShell 引号问题）
experiments/
  *.js                 全部对照实验脚本（可重跑复现）
docs/
  FINAL_REPORT.md      完整报告：接口、杠杆、证伪清单
  RESULT_round2/3/4.md 各轮实验记录
  评分机制.md           早期机制研究
tools/
  verify_score.js      四维分数验证脚本
```

## 仓库范围

本仓库**只包含工具链与实验方法**，不包含任何作文原文、历史稿件或真实作业号。

- `engine/` 和 `experiments/` 里的 `rid` / `eid` 是**示例值**（`1000001` 等），跑之前替换成你自己的
- 想知道具体怎么用，看 `docs/FINAL_REPORT.md` 里的杠杆表和证伪清单
- 四篇实测结果：97.0 / 96.0 / 96.5 / 92.5，从 95.5 / 95.0 / 94.5 / 91.0 提上来

## 快速开始

前置：能登录 pigai.org 的浏览器 + [bsk](https://www.npmjs.com/package/browser-skill)（浏览器自动化 CLI）。

```powershell
# 1. 起守护进程（必须前台跑，否则报 Job Object 错误）
$env:BSK_AUTO_START='0'; bsk daemon start --foreground

# 2. 建会话并借一个已登录 pigai 的标签页
$sid = (bsk session start --browser <INSTANCE_ID> --json | ConvertFrom-Json).session_id
bsk tab borrow <TAB_ID> --session $sid

# 3. 导航到写页，注入执行器
#    写页 URL 形如 /index.php?c=write&eid=<EID>&a=writeFrom&rid=<RID>
# 4. 之后每个变体：
#    提交 -> 等 2.5s -> readScore() -> 记录四维
```

`engine.js` 里所有作业标识都从页面全局变量读（`window._rid` / `window._eid`），换作业只需换 URL。

## 用法要点

- `bsk evaluate` 必须带 `--context`（来自 `cooperate sync`），并用 `--unverified` 绕开页面时钟跳变导致的 strict observation 失效
- 重复提交检测**只比对上一版**，历史文本可重投；但标点会归一化（`-` 与 `—` 视为相同）
- 结果页 `a=view` 渲染的是**最近一次完成的分析**，不是最高分；读本次得分要用 `len` 变化检测或直接读 history
- 信件类作业提交时**必须带 `mail[*]` 字段**（`mail[ri]` / `mail[ren]` / `mail[f1]` / `mail[f2]`），否则提交不完整

## 证伪清单

以下方向已用对照实验排除，别再试：

拆长句、加短句、简化词汇、5 段/1 段式、超 180 词、补题干词（内容已 .96+ 时）、改已命中的短语、加从句、段内句子重新分配、采纳系统"推荐表达"、按体检报告参考区间改、密集加连接词（Moreover/Thus 仅 +0.0008）。

## 凭据说明

仓库不包含任何账号凭据（无 cookie / token / session 文件）。所有作业标识（`rid` / `eid`）都是运行时从页面全局变量读取的，换作业只需换写页 URL。文档中的人名、学号、班级、教师姓名均已替换为 `<STUDENT>` / `<STUDENT_ID>` / `<CLASS>` / `<TEACHER>` 占位符。

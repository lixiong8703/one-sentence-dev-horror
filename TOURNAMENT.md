# TOURNAMENT.md — 候选池淘汰赛记录（The One-Sentence Dev Horror Story）

评委 brief 顺位（RULES.txt 原文）：1 恰好一句话开发者恐怖故事 → 2 点名真实可认的开发噩梦（周五部署 / 无备份数据库 / 生产专属 bug / 公开仓库密码 / 错文件夹 rm -rf）→ 3 句内落地 payoff，清晰 chilling 的收束，而不只陈述糟糕处境 → 4 更吓人 → 5 更难忘。
判定规则：按顺位找第一个有差异的准则定胜负，除非后一准则差异大得多。长度本身不计分；平局决胜中更小文本占优。
字符/词/句数全部由 node 脚本实测（`candidates-measure.mjs` 输出），非眼估；全部 18 条均在 1–200 字符门内、恰好 1 句、单行、纯 ASCII（字节数 = 字符数）。

## 候选池（18 条）

| # | 字符 | 词 | 候选行 |
|---|---|---|---|
| 1 | 124 | 22 | On Friday at 5pm I deployed to production, watched the graphs flatline, and realized the only person on call tonight was me. |
| 2 | 130 | 25 | The database had no backup, so when it died at 3am I spent the night rebuilding three years of customer data from memory and hope. |
| 3 | 148 | 25 | The bug only appears in production, which I discovered when a customer called to ask why his account balance now reads negative one million dollars. |
| 4 | 137 | 25 | I committed the production password to a public repo on Friday, and by Monday morning strangers had logged in before I had even woken up. |
| 5 | 122 | 24 | I typed rm -rf in the wrong folder and watched six months of work vanish in the two seconds before my finger found Ctrl-C. |
| 6 | 150 | 27 | We deployed on Friday night because the client insisted, and by Saturday morning the rollback plan turned out to be a single line that said good luck. |
| 7 | 134 | 24 | The backup we trusted for two years turned out to be an empty file, which we discovered the morning after the database deleted itself. |
| 8 | 147 | 27 | I pushed to main with --force on Friday evening and overwrote a week of my team's work, then spent the weekend pretending the outage was a mystery. |
| 9 | 147 | 25 | The production bug only happens when a real customer pays, so every test passed and every sale after midnight quietly charged the wrong card twice. |
| 10 | 145 | 25 | I deleted the production database thinking it was my local copy, and the Slack channel went silent the moment everyone realized I was not joking. |
| 11 | 142 | 26 | The password I committed to the public repo was the one that unlocked everything, and the first stranger to find it changed it before I could. |
| 12 | 155 | 29 | On Friday night I deployed the fix that was supposed to save the weekend, then watched the error rate climb past the point where anyone could roll it back. |
| 13 | 134 | 28 | The only backup lived on the same server as the database, so when the server died we lost both the data and the only copy of the data. |
| 14 | 160 | 30 | I ran rm -rf on what I thought was a test folder and deleted the production uploads, learning too late that the backup job had been failing silently for months. |
| 15 | 158 | 30 | The bug that only appears in production appeared during the biggest sale of the year, in front of ten thousand customers, while I was on a plane with no wifi. |
| 16 | 143 | 26 | We had no backup because the backup job emailed its failures to an inbox nobody checked, and the database chose the night before launch to die. |
| 17 | 147 | 28 | I merged the Friday deploy, went home, and woke at 3am to forty missed calls because the code I shipped had been deleting user accounts one by one. |
| 18 | 154 | 26 | The public repo still contains our production password because the commit that was supposed to remove it only removed it from my laptop, not from history. |

## 第 1 轮：准则 3（句末 payoff 是否落地新真相）—— 淘汰 4 条，剩 14 条

- #6 OUT：结尾 "good luck" 是笑话标签而非 chilling 收束，惊吓在"回滚计划只有一行字"处已耗尽，准则 3。
- #12 OUT：结尾 "past the point where anyone could roll it back" 只是重述糟糕处境，未揭示新真相，准则 3。
- #13 OUT：结尾 "the only copy of the data" 与前提同义反复，整句原地打转，无反转，准则 3。
- #15 OUT：结尾 "while I was on a plane with no wifi" 是处境交代而非揭示，惊吓在句中已出现、句末无兑现，准则 3。

剩：#1, #2, #3, #4, #5, #7, #8, #9, #10, #11, #14, #16, #17, #18。

## 第 2 轮：捉对，按 brief 顺位 —— 淘汰 7 条，剩 7 条

- #1 vs #8：准则 3——#1 的 "the only person on call tonight was me" 把部署重读为自我设陷（无人可求救）；#8 的 "pretending the outage was a mystery" 是事后掩饰，惊吓在撒谎而不在灾难本身。#1 胜，#8 OUT。
- #2 vs #16：准则 3——#16 的 "emailed its failures to an inbox nobody checked" 揭示失败早被告知、只是无人看，反转整条备份前提；#2 的 "from memory and hope" 是后果抒情而非揭示。#16 胜，#2 OUT。
- #3 vs #9：准则 3——#9 的 "every sale after midnight quietly charged the wrong card twice" 揭示规模（每笔）与静默（quietly），仍在持续发生；#3 只是一位顾客的一通电话。#9 胜，#3 OUT。
- #4 vs #11：准则 3——#11 的 "the first stranger to find it changed it before I could" 反转控制权本身（你被锁在自己系统之外）；#4 的陌生人登录只是入侵已发生。#11 胜，#4 OUT。
- #5 vs #14：准则 2——#14 一句命中两个点名噩梦（错文件夹 rm -rf + 无备份），#5 只命中一个；准则 3 上 #14 的 "had been failing silently for months" 让删除成为不可逆。#14 胜，#5 OUT（#5 为最强单一噩梦行，见下）。
- #7 vs #10：准则 3——#7 的 "turned out to be an empty file" 反转两年信任的前提（安全网本身是空的）；#10 的 "Slack went silent" 只揭示旁人已知。#7 胜，#10 OUT。
- #17 vs #18：准则 4——#17 的 "forty missed calls … deleting user accounts one by one" 是凌晨正在发生的持续伤害，警觉感更强；#18 的"密码仍在历史里"是静态的永久性。#17 胜，#18 OUT。

剩：#1, #7, #9, #11, #14, #16, #17。

## 第 3 轮：捉对 —— 淘汰 3 条，剩 4 条

- #1 vs #17：准则 4——#17 凌晨 40 个未接电话 + 代码正在逐个删账号，正在发生的伤害比 #1 的"今晚只有我值班"的孤独感更吓人。#17 胜，#1 OUT。
- #9 vs #11：准则 3——#11 的陌生人抢先改密码反转控制权（连修复的入口都被夺走）；#9 的扣错钱是错误规模的揭示。#11 胜，#9 OUT。
- #7 vs #14：准则 2——#14 命中两个点名噩梦，#7 只命中一个（无备份）；准则 3 上两者都反转备份前提，但 #14 的"静默失败多月"叠加已发生的删除，不可逆程度更高。#14 胜，#7 OUT。
- #16 轮空晋级。

剩：#11, #14, #16, #17。

## 第 4 轮：半决赛 —— 淘汰 2 条，剩 2 条

- #11 vs #17：准则 3——#17 的 payoff 是正在升级的伤害（"had been deleting … one by one"，醒来时仍在删）；#11 的锁出是一次性结果。准则 4 亦为 #17 更强。#17 胜，#11 OUT。
- #14 vs #16：准则 2——#14 命中两个点名噩梦（rm -rf 错文件夹 + 备份失效），#16 只命中一个（无备份）；准则 3——#14 的 payoff 同时让"删除已发生"与"恢复不可能"成立，#16 的 payoff 只解释备份为何缺席。#14 胜，#16 OUT。

剩：#14, #17。

## 决赛：#14 vs #17

- #14（160 字符 / 30 词）："I ran rm -rf on what I thought was a test folder and deleted the production uploads, learning too late that the backup job had been failing silently for months."
- #17（147 字符 / 28 词）："I merged the Friday deploy, went home, and woke at 3am to forty missed calls because the code I shipped had been deleting user accounts one by one."
- 准则 2（第一个有差异处）：#14 命中两个甲方点名噩梦（错文件夹 rm -rf、无备份），#17 只命中一个（周五部署）——#14 胜。
- 准则 3：两者 payoff 都强（#14：恢复通道早已静默失效；#17：伤害正在进行），无代差，不推翻准则 2 的裁决。
- 准则 4：#17 在即时惊吓上略强（凌晨、40 个未接电话），但按 brief 规则"除非后一准则差异大得多"才推翻顺位裁决，此处差异未达"大得多"。
- 准则 5：#14 的 "failing silently for months" 与 #17 的 "forty missed calls" 画面感相当。
- 备用裁决：即使准则 2 按二值读（只计是否命中、不计命中数量），#14 仍胜——准则 3 上 #14 的 payoff 同时让"删除已发生"与"恢复不可能"成立，#17 的 payoff 只是伤害正在进行；准则 4 上 #14 的不可逆绝望不弱于 #17 的即时惊吓。冠军不变。
- **冠军：#14。亚军：#17。季军：#11**（"the first stranger to find it changed it before I could"——控制权反转，半决赛负于 #17）。

## 冠军核查（按 judge brief 五顺位逐条）

1. 一句话开发者恐怖故事：恰好 1 句（脚本实测 terminators=1）、160 字符（1–200 门内）、单行、纯 ASCII。✅
2. 点名真实噩梦：rm -rf 错文件夹（甲方点名）+ 备份失效（甲方点名"没有备份的数据库"的等价形态），双重命中。✅
3. 落地 payoff：句末分句 "learning too late that the backup job had been failing silently for months" 揭示更糟真相——删除不可逆，且数月来的安全感全是假的。✅
4. 更吓人：不可逆（已删）+ 发现太晚（多月静默失败），冷峻的绝望感。✅
5. 更难忘："what I thought was a test folder"（误认）与 "failing silently for months"（静默多月）两个具体画面。✅

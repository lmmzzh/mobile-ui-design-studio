# 列表没有横向滚动，为什么数字还能越界？

[English](#english) · [切换前后截图](https://lmmzzh.github.io/mobile-ui-design-studio/) · [叠加原图](https://lmmzzh.github.io/mobile-ui-design-studio/compare.html) · [复现步骤](#复现步骤)

观鸟日志的第一条记录叫 Black-crowned night heron。把数量改为 1234，视口缩到 320 CSS px，启用大字号。两张图中，列表都没有横向溢出。看第一行浅绿色徽标右侧的 **4**。

| A · 修复前 | B · 修复后 |
| --- | --- |
| ![旧版，数字 4 超出浅绿色徽标](before.png) | ![修复后，1234 两边都有留白](after.png) |
| 右侧越界 13.55 CSS px | 左右各留白 5 CSS px |

## 第一步 · 固定旧页面，只换检查方法

[旧版页面](https://github.com/lmmzzh/mobile-ui-design-studio/blob/3335531/examples/field-journal.html)在原有的六种常规状态检查中通过。现在给同一页面输入两种字号、两种排版方向、四种视口宽度和四种计数。下面两项读数来自**同一轮渲染**。

| 检查方法 | 旧页面 | 修复后 |
| --- | ---: | ---: |
| 常规检查 · 列表 scrollWidth 大于 clientWidth | 0 / 64 | 0 / 64 |
| 加入 [Skill 压力检查](../../skills/mobile-ui-design-studio/references/stress-test.md) · 首行数字越过徽标左右边缘 | **36 / 64** | **0 / 64** |

如果只问列表能否横向滚动，这 36 组都会漏掉。Skill 提醒评审者测量数字所在的文字范围。脚本用 DOM Range 读取文字左右边缘，再与徽标的矩形比较。超过 0.5 CSS px 算越界。这里测的是浏览器文字范围，单个像素的着色边界可能不同。

## 第二步 · 保留检查方法，再改布局

原来标题和计数一起参与弹性收缩，徽标变窄时数字仍按原宽度排版。[修复提交](https://github.com/lmmzzh/mobile-ui-design-studio/commit/28edff8)让计数不再收缩，加入两侧内边距，用逻辑方向的起始外边距适配 RTL。标题沿用原有换行规则。两次取样之间观鸟页面仅改动这一条 CSS 规则。

复测同一组数据后，64 组都没有出现数字越界。现有的[完整压力测试](../../tests/stress-test.cjs)还会检查列碰撞、末行能否滚动到可见区域、按钮位置和重置后的内容。

**如何解读**　这是按 Skill 方法检查页面前后的案例。修复来自 CSS 改动。数字描述这一个网页的测试组合，不能换算成 AI 效率提升、原生 App 缺陷率或模型胜率。两次独立模型会话的比较需要另作记录。

## 复现步骤

使用带完整 Git 历史的克隆、Node.js 和本机 Chrome。在仓库根运行以下命令。脚本从 Git 读取两份页面，不切换分支。ZIP 下载或仅包含最新提交的克隆缺少旧页面。

```sh
npm install --no-save --package-lock=false playwright-core
node tests/badge-review.cjs
node tests/stress-test.cjs
```

[复现脚本](../../tests/badge-review.cjs)默认只打印测量结果。加 `--capture` 会重写本目录的两张 PNG。对比在线图片时可把透明度从 0% 拖到 100%。图片按 2× 采样，像素读数需除以 2 才能与本页 CSS 数值比较。

- 页面提交为 `3335531` 和 `5b5f6ce`。本次实测使用 macOS、Chrome 159.0.8154.113、Playwright Core 1.66.1。
- [输入数据](../../tests/fixtures/stress-fixtures.json)为 320 / 375 / 768 / 1160 × 820 CSS px，LTR / RTL，默认 / 大字，2 / 128 / 1234 / 12000。对照图截取 320 宽视口内 288 宽的模拟屏，LTR、大字、1234。
- 系统字体和浏览器会影响具体数值。保留原始结果和运行环境，核实差异后再解释。

## 把这个检查用到你的项目

> $mobile-ui-design-studio 只评审，不改代码。把同一行换成长标题和四位数计数，在窄屏大字下检查。给出能证明数字是否放得下的观测、最小修复建议和复测条件。如果只有截图，说明还缺什么证据。

还可以用[转写阅读器](../transcription-reader/README.md)检验交互建议。一次旧版与新版 Skill 的离线演练中，旧版把点句编辑作为共用入口，有时间时另设回听。新版先核实时间映射，只有映射可靠时才推荐点句回听。两者都发现了重复引文的歧义，新版还提出保留引文、允许重新关联，并在编辑前文后检查是否跳错。这里是历史演练摘要，未对模型独立评分。

若要比较开关 Skill 的效果，在两个全新会话使用相同模型、相同材料和上方相同请求正文。一组禁用 Skill 并去掉调用名，另一组显式启用。先约定判据，再按[验收场景](../../tests/skill-scenarios.md)记录实际调用、是否发现越界、是否误报、是否越权改动和复测证据。不要把检查脚本的结果当成两次模型回答。

## English

**The list fits. Does the count?** Inspect the last digit in the first green badge above. In the same 64 renders of the old journal, checking list width caught zero horizontal overflows. Following the Skill’s [stress guide](../../skills/mobile-ui-design-studio/references/stress-test.md) and comparing the first count’s DOM Range against its badge caught 36 overflows. The old large-type example exceeded the right edge by 13.55 CSS px.

The [CSS change](https://github.com/lmmzzh/mobile-ui-design-studio/commit/28edff8) protects the count from shrinking, adds inline padding and uses a logical margin. Replaying the matrix found zero badge overflows. The pictured count has 5 CSS px on each side. These results describe one synthetic browser fixture. They do not measure model performance or native rendering.

[Overlay the captures](https://lmmzzh.github.io/mobile-ui-design-studio/compare.html) or run the commands above in a full Git clone with Chrome and Node.js. The script reads revisions `3335531` and `5b5f6ce` without switching branches. Use `--capture` only to replace the PNGs. The 2× captures show a 288 CSS px panel at a 320 CSS px viewport. The [matrix](../../tests/fixtures/stress-fixtures.json) covers four widths, two directions, two type sizes and four counts. Results above were measured with Chrome 159.0.8154.113 on macOS with a 0.5 CSS px tolerance. Font metrics can vary.

For a separate Skill evaluation, use the same model, prompt body and inputs in two fresh sessions. Enable the Skill in just one. Record missed issues, false positives, unrequested changes and recheck evidence using the [behavior exercises](../../tests/skill-scenarios.md).

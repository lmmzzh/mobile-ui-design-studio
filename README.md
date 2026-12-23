# Mobile UI Design Studio

**让 Codex 为同一个移动页面做出三种可点的布局，再用真实截图检查实现。** 支持 UIKit、SwiftUI 和 Flutter。

[**在线试用 ↗**](https://lmmzzh.github.io/mobile-ui-design-studio/) · [安装 Skill](#安装) · [查看实测对照](examples/badge-review/) · [English](#english) · [MIT](LICENSE)

[![22 秒演示，切换查找、续播和回顾布局，再看观鸟日志的四位计数如何超出徽标。点击在线试用。](examples/studio-zh.gif)](https://lmmzzh.github.io/mobile-ui-design-studio/)

无需安装即可 [切换三套录音库](https://lmmzzh.github.io/mobile-ui-design-studio/prototype.html) · [叠加两张示例截图](https://lmmzzh.github.io/mobile-ui-design-studio/compare.html) · [试用六种界面状态](https://lmmzzh.github.io/mobile-ui-design-studio/journal.html)

**列表没有横向滚动，数字就一定放得下吗？** 在观鸟日志旧版中，64 组输入都没有让列表横向溢出。按 Skill 指南检查数字本身，36 组越过了徽标边缘。调整 CSS 后，同条件复测为 0 组。[看前后截图与复现脚本](examples/badge-review/)。

演示由两套虚构数据的浏览器实测画面编排而成。内部设计稿请使用[离线截图对比](#离线截图对比)。查看[技能入口](skills/mobile-ui-design-studio/SKILL.md)或[多稿风格提炼](#多稿风格提炼)。

## 同一批录音，三种首页

同一个录音库，用户打开它时，第一件事是找文件、接着听，还是想起上次说了什么？这个问题决定了三套不同的首页布局。

![同一组录音的三套原创概念稿。左侧是查找列表，中间是波形播放器，右侧是摘要阅读。](examples/directions.svg)

| 方案 | 第一眼能看到什么 | 取舍 |
| --- | --- | --- |
| Find · 查找 | 多条标题、日期和右对齐的时长 | 扫读快，单条内容预览少 |
| Resume · 续播 | 上次播放的位置和播放键 | 回到任务快，首屏列表更短 |
| Recall · 回顾 | 一段能唤起记忆的内容和来源 | 辨认内容更容易，需要有可用的文字摘要 |

上图是手工编排的原创 SVG 概念示例。三个方案共用五条虚构录音，方便比较信息顺序。下方代码示例只实现标题与时长的自适应排版。

## 离线试用三稿

下载后直接打开 [prototype.html](skills/mobile-ui-design-studio/assets/prototype.html)。用同一组虚构内容查找 Budget review、从 02:15 续听、按 first ferry 片段回看来源。切稿保留查询、进度和选择。Replay task 用当前设置重来，Reset all 恢复初始条件。可模拟延迟、失败、大字、窄屏与双向排版。播放、录音和保存仅作演示，不调用麦克风，不写入数据。

> $mobile-ui-design-studio 把三套录音库方向做成一个可离线点击的原型，分别说明代价。让我先选，不进入生产工程。

## 安装

在 macOS 或 Linux 上执行以下命令。只需安装技能目录，无须修改 App 工程或安装其他设计技能。

```sh
git clone https://github.com/lmmzzh/mobile-ui-design-studio.git
cd mobile-ui-design-studio
dest="${CODEX_HOME:-$HOME/.codex}/skills/mobile-ui-design-studio"
mkdir -p "$(dirname "$dest")"
mkdir "$dest" && cp -R skills/mobile-ui-design-studio/. "$dest/"
```

如果目标目录已经存在，命令会停止复制。要先试用仓库中的版本，可在提示词里直接指定本地的 `skills/mobile-ui-design-studio/SKILL.md` 路径。

更新前，先比较仓库技能目录与现有安装，保留本地定制并备份原目录到技能搜索路径以外。将完整候选目录复制到临时位置，检查入口、相对链接和两个离线工具。验证后再整体替换，不要把旧目录直接合并进新版本。如需恢复，换回完整备份。

安装后重新打开 Codex 会话，输入 `$mobile-ui-design-studio`。提示词可以用中文或英文。生成图片需要宿主提供图像生成工具，读取 Figma 节点需要对应访问权限，也可以直接提供截图。

## 从一个真实任务开始

**先看效果图**

> $mobile-ui-design-studio 为一款英文录音 App 设计首页。保留搜索、录音和最近文件。用同一组数据分别做查找、续播和回顾三张正面效果图。先让我选，不改代码。

**按照选定设计实现**

> $mobile-ui-design-studio 按我选的第二张图实现 Flutter 页面，支持 iOS 和 Android。沿用项目的主题、路由和播放逻辑。检查窄屏、大字号和德语长标题。

**还原现有设计稿**

> $mobile-ui-design-studio 用 UIKit 还原附图。保留现有返回行为和录音权限流程。说明哪些间距来自设计稿，哪些是根据截图估算的。

**只评审**

> $mobile-ui-design-studio 对比这两张 SwiftUI 截图。优先检查价格、续订说明、关闭和恢复购买入口。给出最小修复方案，先不改代码。

## 设计前研究

> $mobile-ui-design-studio 只用我提供的离线资料，比较点句回听与点句编辑。给一个推荐，说明没有时间映射时怎么处理。只分析。

[研究方法](skills/mobile-ui-design-studio/references/research.md)按证据和限制做选择。参见[虚构转写阅读案例](examples/transcription-reader/README.md)。定稿还原和局部微调直接围绕已有选择展开。

## 多稿风格提炼

> $mobile-ui-design-studio 根据这组参考稿，归纳可迁移到「地点」页的设计规则。区分共用结构、品牌配色和状态差异。每条结论给出依据和例外，留一张稿验证判断。只做分析，先不出图、不改代码。

用浏览器打开本地 [Field journal 示例](examples/field-journal.html)。A 固定展示五条虚构的观鸟记录，B 可切换同步失败、恢复、搜索无结果、首次使用、大字号和另一套配色。列表超出可用空间时可以滚动，屏内操作仅作示意。

![观鸟日志的正常状态与同步失败状态。警告出现在列表上方，底部新增按钮保持原位。](examples/field-journal.png)

可以先看同步失败，再切到恢复。警告占用了列表空间，重试紧邻提示，新增入口保持原位。滚到最后一条，检查地名和数量能否完整露出。换到 Clay 配色时，记录顺序、文字换行和按钮位置都应保持一致。

[风格提炼指南](skills/mobile-ui-design-studio/references/style-profile.md) 附有可复制到提示词里的配置示例。可以只指定一项偏好，例如保留现有品牌色，沿用参考稿的分组方式。公开示例请使用虚构数据和有权发布的素材。

## 复盘设计决定

> $mobile-ui-design-studio 把这次关于时长换行的纠正整理成候选规则，说明依据、适用范围、例外和复测。只回复，不保存。

[Learn](skills/mobile-ui-design-studio/references/learn-taste.md) 区分一次选稿、可见规律和明确偏好。写入需要用户授权具体内容并指定允许使用的私有位置。无需额外记忆服务。

## 如何工作

- [设计探索](skills/mobile-ui-design-studio/references/directions.md) 让不同方案在信息组织和首要任务上拉开差距。指定单一方向或已有定稿时，直接进入对应流程。
- [设计稿还原](skills/mobile-ui-design-studio/references/match.md) 区分设计尺寸、截图像素、平台逻辑尺寸和安全区。
- [原生 iOS](skills/mobile-ui-design-studio/references/ios.md) 和 [Flutter](skills/mobile-ui-design-studio/references/flutter.md) 分别处理布局、文字缩放和交互。混合工程先确认页面归属。
- [视觉评审](skills/mobile-ui-design-studio/references/review.md) 按任务影响排序。对相邻状态，检查哪些操作保持可达、新内容从哪里获得空间、失败后如何继续。遵循原仓库的构建和设备操作约定。

## 界面压力检查

> $mobile-ui-design-studio 检查长标题、五位计数和大字号组合。切到同步失败再恢复，检查阅读位置与最后一行。先报告可见问题，不动代码。

[数据压力](skills/mobile-ui-design-studio/references/stress-test.md)检查文字是否真的装进容器。[布局稳定性](skills/mobile-ui-design-studio/references/layout-stability.md)区分滚动数值和内容位置。[操作中断](skills/mobile-ui-design-studio/references/interruption.md)区分快速切换与不能重复的操作。使用[动效评审](skills/mobile-ui-design-studio/references/motion.md)检查中途反向、取消和减少动态效果。另见[虚构订阅案例](examples/subscription-page/README.md)。

## 离线截图对比

克隆后用浏览器打开本地 [compare.html](skills/mobile-ui-design-studio/assets/compare.html)。可选设计稿与实现截图，也可选状态切换前后的两张图。支持 PNG、JPEG 和 WebP，文件只在浏览器本地读取，无需启动服务器。

- **叠加**　相同比例可调整 B 图透明度。比例不同仅并排展示。
- **测位移**　确认视口和裁切一致，分别点选同一个控件的中心，或输入各自的原图坐标。结果为 B 相对 A 的位移，按 A 图像素计，向右和向下为正。导出倍率未知时保留像素单位。
- **文字对比度**　直接输入两种不透明的六位 sRGB 色值即可计算。渐变要分别检查文字背后的不同位置，半透明颜色先求出合成后的值。

## 代码示例

[UIKit / SwiftUI](examples/ios/RecordingHeading.swift) 与 [Flutter](examples/flutter/lib/recording_heading.dart) 实现同一个排版约定。空间充足时将标题和时长横排，放不下时把时长移到下一行。示例组件由父级提供本地化内容，实际点击行为仍由业务页面负责。SwiftUI 示例使用 iOS 16 起提供的 ViewThatFits。

在仓库根目录执行以下命令即可运行 [Flutter 组件测试](examples/flutter/test/recording_heading_test.dart)。

```sh
cd examples/flutter
flutter pub get
flutter analyze
flutter test
```

## English

**Design a mobile screen three ways, try the interactions and inspect the result with Codex.** For UIKit, SwiftUI and Flutter.

[**Open the demos ↗**](https://lmmzzh.github.io/mobile-ui-design-studio/) · [Install](#安装) · [Before and after](examples/badge-review/#english) · [MIT](LICENSE)

[![22-second walkthrough of three recording layouts and a count that overflows its badge. Open the interactive demos.](examples/studio-en.gif)](https://lmmzzh.github.io/mobile-ui-design-studio/)

[Try three layouts](https://lmmzzh.github.io/mobile-ui-design-studio/prototype.html) · [Overlay sample captures](https://lmmzzh.github.io/mobile-ui-design-studio/compare.html) · [Explore six journal states](https://lmmzzh.github.io/mobile-ui-design-studio/journal.html)

**The list fits. Do the digits?** On the old Field Journal page, none of 64 inputs overflowed the list. Following the Skill’s text-boundary check revealed 36 badge overflows. After a CSS fix, the same matrix found zero. [See the captures and reproduce the checks](examples/badge-review/#english).

The walkthrough uses browser captures from two fictional examples. Use the offline comparison tool for private screenshots.

Mobile UI Design Studio helps Codex explore visual directions, match references, implement screens and critique screenshots in UIKit, SwiftUI and Flutter. The [style profile guide](skills/mobile-ui-design-studio/references/style-profile.md) separates recurring decisions from brand choices and state changes. It includes an optional, editable brief.

Run the [installation commands](#安装) above and start a new Codex session. Only the skill directory is required. Image generation and direct Figma access depend on your host tools. The offline comparison page works independently in a browser.

> $mobile-ui-design-studio Review these two screenshots of our Flutter paywall. Focus on the German price at large text sizes. Report visible issues, likely causes and concrete rechecks. Leave the code untouched.

> $mobile-ui-design-studio Infer a style profile from these screens for a new Places view. Identify duplicates, show the evidence and limits for each decision, and check one prediction against a held-out screen. Analysis only.

Open the local [field journal study](examples/field-journal.html) to compare six variations against one saved list. In [Compare](skills/mobile-ui-design-studio/assets/compare.html), overlay same-aspect captures or mark a corresponding point on each. Confirm matching crops. The result uses A's source pixels, positive right and down. The contrast calculator accepts two opaque sRGB colors.

For an open interaction question, try “Compare tap-to-seek with tap-to-edit using only the attached evidence. Recommend one behavior and a fallback.” See the [decision example](examples/transcription-reader/README.md).

Use [review](skills/mobile-ui-design-studio/references/review.md) to stress text bounds, compare reading anchors and check interruptions. See [behavior exercises](tests/skill-scenarios.md) for isolated checks.

Try the [single-file prototype](skills/mobile-ui-design-studio/assets/prototype.html) locally. Compare Find, Resume and Recall with the same content. Replay with slow responses or missing excerpts. Try opening the details panel, dismissing it early and reopening it. Repeat with Less motion. All playback and saves are simulated. See the [trial guide](skills/mobile-ui-design-studio/references/prototype.md).

For a design retrospective, ask for scoped [feedback rules](skills/mobile-ui-design-studio/references/learn-taste.md), exceptions and a recheck. Rules stay in the response unless you explicitly authorize specific content and a private destination.

To update, compare the installed folder with the candidate, preserve local customizations and back up the full old folder outside skill discovery. Test a standalone copy first. Replace the complete folder and reopen Codex. Restore the backup as a unit if necessary.

### Browser checks

With Node.js and a local Chrome installation, run the following checks from the repository root. The pages themselves need no dependencies or server.

```sh
npm install --no-save --package-lock=false playwright-core
node tests/compare.cjs
node tests/field-journal.cjs
node tests/stress-test.cjs
node tests/layout-stability.cjs
node tests/prototype.cjs
```

With full Git history, replay the [badge comparison](examples/badge-review/#english). To preview the public demos, build into an empty temporary directory. Only the Pages build preloads the two fictional screenshots. The offline Skill stays independent.

```sh
node tests/badge-review.cjs
out=$(mktemp -d)
node site/build.cjs "$out"
node tests/pages.cjs "$out"
```

Run `node tests/field-journal.cjs --preview` to regenerate the README image from the fictional example.

## 致谢 · Acknowledgments

移动交互研究、极端数据检查、原型比较、动效评审和反馈复盘的工作方法受 [Emil Kowalski 的技能仓库](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95) 启发。这里的移动端指南、示例和离线工具独立编写。

The research and review methods draw inspiration from Emil Kowalski’s skills, revision 82d613b ([upstream license](https://github.com/emilkowalski/skills/blob/82d613b20ae1ef6e8c1951232d8f8edabf784f95/LICENSE)). No upstream installation is required.

Created by [lmmzzh](https://github.com/lmmzzh) · [MIT License](LICENSE)

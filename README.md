# Mobile UI Design Studio

**给 Codex 的移动端设计技能，支持 UIKit、SwiftUI 与 Flutter。**
[English](#english) · [技能入口](skills/mobile-ui-design-studio/SKILL.md) · [离线截图对比](#离线截图对比) · [MIT](LICENSE)

同一个录音库，用户打开它时，第一件事是找文件、接着听，还是想起上次说了什么？这个问题决定了三套不同的首页布局。

![同一组录音的三套原创概念稿。左侧是查找列表，中间是波形播放器，右侧是摘要阅读。](examples/directions.svg)

| 方案 | 第一眼能看到什么 | 取舍 |
| --- | --- | --- |
| Find · 查找 | 多条标题、日期和右对齐的时长 | 扫读快，单条内容预览少 |
| Resume · 续播 | 上次播放的位置和播放键 | 回到任务快，首屏列表更短 |
| Recall · 回顾 | 一段能唤起记忆的内容和来源 | 辨认内容更容易，需要有可用的文字摘要 |

上图是手工编排的原创 SVG 概念示例。三个方案共用五条虚构录音，方便比较信息顺序。下方代码示例只实现标题与时长的自适应排版。

## 安装

在 macOS 或 Linux 上执行以下命令。只需安装技能目录，无须修改 App 工程或安装其他设计技能。

```sh
git clone https://github.com/lmmzzh/mobile-ui-design-studio.git
cd mobile-ui-design-studio
dest="${CODEX_HOME:-$HOME/.codex}/skills/mobile-ui-design-studio"
mkdir -p "$(dirname "$dest")"
mkdir "$dest" && cp -R skills/mobile-ui-design-studio/. "$dest/"
```

如果目标目录已经存在，命令会停止复制。重新打开 Codex 会话，输入 `$mobile-ui-design-studio`。提示词可以用中文或英文。生成图片需要宿主提供图像生成工具，读取 Figma 节点需要对应访问权限，也可以直接提供截图。

## 从一个真实任务开始

**先看效果图**

> $mobile-ui-design-studio 为一款英文录音 App 设计首页。保留搜索、录音和最近文件。用同一组数据分别做查找、续播和回顾三张正面效果图。先让我选，不改代码。

**按照选定设计实现**

> $mobile-ui-design-studio 按我选的第二张图实现 Flutter 页面，支持 iOS 和 Android。沿用项目的主题、路由和播放逻辑。检查窄屏、大字号和德语长标题。

**还原现有设计稿**

> $mobile-ui-design-studio 用 UIKit 还原附图。保留现有返回行为和录音权限流程。说明哪些间距来自设计稿，哪些是根据截图估算的。

**只评审**

> $mobile-ui-design-studio 对比这两张 SwiftUI 截图。优先检查价格、续订说明、关闭和恢复购买入口。给出最小修复方案，先不改代码。

## 如何工作

- [设计探索](skills/mobile-ui-design-studio/references/directions.md) 让不同方案在信息组织和首要任务上拉开差距。指定单一方向或已有定稿时，直接进入对应流程。
- [设计稿还原](skills/mobile-ui-design-studio/references/match.md) 区分设计尺寸、截图像素、平台逻辑尺寸和安全区。
- [原生 iOS](skills/mobile-ui-design-studio/references/ios.md) 和 [Flutter](skills/mobile-ui-design-studio/references/flutter.md) 分别处理布局、文字缩放和交互。混合工程先确认页面归属。
- [视觉评审](skills/mobile-ui-design-studio/references/review.md) 按任务影响排序，标明可见证据、推测和验证条件。遵循原仓库的构建和设备操作约定。

## 离线截图对比

克隆后用浏览器打开 [compare.html](skills/mobile-ui-design-studio/assets/compare.html) 的本地文件，选择设计稿和实际截图。支持 PNG、JPEG 和 WebP。相同比例可切换并排与透明度叠加，比例不同仅并排展示。文件在浏览器本地读取，无需启动服务器。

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

Mobile UI Design Studio helps Codex explore visual directions, match references, implement screens and critique screenshots in UIKit, SwiftUI and Flutter. The illustration shows three original concepts for the same recording library. The code samples demonstrate one responsive heading shared across platforms.

Run the [installation commands](#安装) above and start a new Codex session. Only the skill directory is required. Image generation and direct Figma access depend on your host tools. The offline comparison page works independently in a browser.

> $mobile-ui-design-studio Review these two screenshots of our Flutter paywall. Focus on the German price at large text sizes. Report visible issues, likely causes and concrete rechecks. Leave the code untouched.

For contributors, [the browser smoke test](tests/compare.cjs) runs with Node.js, Playwright Core and local Chrome. From the repository root run `npm install --no-save --package-lock=false playwright-core` followed by `node tests/compare.cjs`.

Created by [lmmzzh](https://github.com/lmmzzh) · [MIT License](LICENSE)

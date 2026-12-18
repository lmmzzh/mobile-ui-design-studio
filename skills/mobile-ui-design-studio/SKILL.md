---
name: mobile-ui-design-studio
description: "Design, implement or critique mobile screens in UIKit, SwiftUI and Flutter. Use for mobile interaction research, original concepts, interactive prototypes, Figma or screenshot matching, visual polish, extracting a style profile, design feedback retrospectives, state checks and motion review. 适用于 iOS 与 Flutter 的交互调研、页面设计、交互原型、效果图、设计稿还原、多稿风格提炼、跨状态检查、截图与动效评审、设计偏好复盘。"
---
# Mobile UI Design Studio

Answer in the user's language. Identify the **screen, user task, visual source of truth, delivery mode and target stack**. Recover these from the request, screenshot and repository when possible. Only ask when an unresolved choice would change the outcome.

## Choose the deliverable

Use only the modes needed. A chosen design or a small fix skips research and alternatives. Honor offline, review-only and selection-first requests. Never turn missing tools into claims of completed work.

- **Research** — for an unresolved interaction or requested comparison, read [decision research](references/research.md). Recommend one behavior, cite evidence and identify the condition that would change it. Stop after analysis unless further work was requested.
- **Profile** — when asked to infer a style across screens, compare product families or reuse a supplied profile, read [style profiling](references/style-profile.md). Separate shared rules, brand choices and state changes. For analysis alone, return the profile and stop. When a new screen is requested, carry the applicable decisions into the requested mode.
- **Explore** — with an open brief, offer three genuinely different compositions by default. Follow the requested count. Use [art direction](references/directions.md). If an image tool is available and visuals are wanted, produce the actual frames. Otherwise offer a rendered mockup where possible, or label text-only specifications clearly. A request for concepts, a review or a choice before implementation ends before production edits.
- **Prototype** — when asked to try a flow or compare interactive options, follow [prototype trials](references/prototype.md). Keep tasks comparable and use local synthetic data. Respect a request to choose before implementation.
- **Match** — for a selected concept, Figma node or supplied screenshot, read [reference matching](references/match.md). Preserve its hierarchy, copy, icons and spacing. Skip the three alternatives. Resolve conflicts in favor of the user's explicit changes and real platform constraints.
- **Build or refine** — if implementation is requested, follow the selected direction. With no selection gate, choose the best fit, state the choice briefly and proceed. For a local fix keep the surrounding screen intact. Read only the applicable stack guide below.
- **Review** — use [visual review](references/review.md). For a sequence, compare the same task before and after each meaningful change. Prioritize findings and give verifiable fixes. If the user also requests changes, implement and recheck the scoped fixes.
- **Learn** — for a requested retrospective or reusable preference, read [design feedback](references/learn-taste.md). Offer scoped candidates. Persist only explicitly authorized content to a specified private destination.

## One design across platforms

Locate the actual screen owner. Flutter apps normally contain an iOS runner. Trace the route to its Dart widget or native view before choosing. In a hybrid project inspect the embedding boundary. Follow the host's safe areas and navigation once. Implement both stacks only when requested.

| Target | Read |
| --- | --- |
| UIKit or SwiftUI | [Native iOS](references/ios.md) |
| Flutter on iOS or Android | [Flutter](references/flutter.md) |

Carry one short design decision through the work. Identify the first thing to notice, the next action, the content that must remain legible and what can recede. Express sizes as logical dimensions with the scale source. Reuse local components, fonts, semantic colors and localized copy. Keep any design notes in the answer unless a file is requested.

Preserve navigation, data, consent, analytics, billing, eligibility, retry and restoration behavior during visual work. Follow repository-specific instructions (including AppPilot where present), platform support and build permissions. Keep customer screenshots and internal assets local unless their transfer is authorized. Use synthetic content for public examples.

When handing off, include the task, chosen behavior and reason, protected behavior, remaining uncertainty and how to settle it. Omit empty fields.

After implementation, apply the relevant checks in [visual review](references/review.md). Separate evidence from expectations. Report the selected direction, changes, checks actually run and the most important unverified state. A successful build establishes compilation only.

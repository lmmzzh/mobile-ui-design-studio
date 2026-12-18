# UIKit and SwiftUI

Check deployment target, navigation container, presentation style and the existing design system. Follow the implementation already used on this screen. Avoid adding OS requirements for a visual effect.

## UIKit

- Align siblings to the same layout margins or readable content guide. Assign safe-area responsibility to the container or scroll view once. Use the scroll view's content and frame guides for a vertically scrolling stack.
- Prefer intrinsic sizes. Give the title room to wrap before compressing an essential value. At accessibility sizes, move secondary metadata below the title. Use preferred text styles or UIFontMetrics with content-size adjustment.
- In reused cells, reset state and cancel stale image work. Keep inset behavior stable while the keyboard, large title or sheet detent changes. Bind existing target-actions exactly once.

## SwiftUI

- Use stack alignment and layout priorities before manual offsets. Prefer semantic fonts, leading/trailing alignment and scalable metrics. When supported, try ViewThatFits for horizontal-to-vertical fallback with truthful intrinsic widths. Provide a layout compatible with the project's minimum OS.
- Place persistent bottom actions with safeAreaInset where supported so the final row can scroll above them. Restrict ignoresSafeArea to intentional backgrounds. Check sheet, keyboard and nested navigation behavior.
- Preserve view identity, state ownership, focus, async task lifetimes and navigation path. Previews can exercise selected states without new production flags.

## Review

Aim for at least 44 × 44 pt interactive areas on iOS. Check VoiceOver order, action names and state, Reduce Motion, large Dynamic Type, dark appearance and right-to-left layout where supported. A small visible glyph may have a generous hit area without changing its optical alignment.

Use the project-approved scheme and build method. Check the actual device target, configuration and diagnostics. Where launch is reserved for the user, review supplied screenshots or available previews and identify any unverified runtime behavior.

Give immediate input feedback while the result is pending. Keep a visible cancel or recovery path where supported. Preserve the relationship between a trigger and its destination, including focus on return. Check the same task with enlarged type and screen reader navigation.

## Native motion checks

For custom transitions, apply [motion checks](motion.md). In UIKit exercise interactive cancellation, a nested scroll view at its edge, cell reuse during updates and the system back gesture. In SwiftUI check view identity and task cancellation when switching quickly. Scope animation to the changing state. Check Reduce Motion and focus after a sheet is dismissed. Compare the same interaction on device with Instruments if profiling is authorized. Keep timing and haptic claims separate from browser observations.

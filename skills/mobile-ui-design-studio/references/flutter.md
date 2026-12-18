# Flutter on iOS and Android

Find the screen's Dart route, inherited theme, localization source and state owner. Check the pinned Flutter SDK, supported platforms and existing Material, Cupertino or custom components. Leave native host projects alone for a widget-only change.

## Translate the layout

- Reuse ThemeData, TextTheme, ColorScheme or existing theme extensions. Keep platform differences deliberate, especially back gestures, dialogs, switch behavior and scroll physics. Use logical pixels. A screenshot's physical pixel count is insufficient to set widget dimensions.
- Use LayoutBuilder for the actual parent constraints. A split pane may be much narrower than MediaQuery's window. Start with a Flexible title and intrinsic trailing value. For long text, reflow into a Column or Wrap before shrinking meaningful content.
- Trace Scaffold, SafeArea, keyboard viewInsets and any native host padding. Apply each inset once. With resizeToAvoidBottomInset active, check for duplicate bottom padding. Verify the final item remains reachable above the action and keyboard.
- For long collections, use the existing lazy list or slivers. Keep stable keys and scroll positions. Avoid Expanded in an unbounded scroll direction and nested shrink-wrapped lists for large data sets.
- Preserve the inherited text scaler, including nonlinear scaling where supported. Use EdgeInsetsDirectional and AlignmentDirectional. Mirror directional controls, keep media timelines intentional. Provide Semantics for custom controls and exclude redundant decorative content. Honor reduced motion.
- Preserve existing callbacks, providers, controllers, focus nodes, disposal and routing. Keep expensive painters isolated and repaint only when their inputs change.

## Verify in the owning package

Use the repository's SDK wrapper when present. Format touched Dart files only, run the applicable analyzer and focused widget tests. Check compact and wide constraints, long translations, RTL, enlarged text and bottom insets. Use platform-appropriate target guidelines (typically 48 logical pixels on Android and 44 on iOS).

In widget tests set a known view size and pixel ratio, reset both in teardown, and exercise enabled and disabled actions. Check for layout exceptions and verify a tap fires the expected callback once. For golden tests pin the font, viewport, density, locale, brightness, clock and animation state. Review changed goldens before any baseline update. A widget test alone cannot prove native keyboard, system back or platform-view behavior.

Give immediate input feedback while the result is pending. Keep a visible cancel or recovery path where supported. Preserve the relationship between a trigger and its destination, including focus on return. Check the same task with enlarged type and screen reader navigation.

## Native motion checks

For [motion checks](motion.md), inspect which gesture recognizer wins at scroll boundaries and preserve platform back behavior. Check controller disposal, cancellation and focus with animations disabled. Use the app's accessibility settings and verify Semantics on the target platform. For performance compare UI and raster work in the same profile build on a representative device. A debug preview or widget test cannot establish production frame pacing.

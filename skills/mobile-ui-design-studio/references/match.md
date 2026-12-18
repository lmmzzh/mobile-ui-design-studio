# Recreate a supplied design

1. Identify the intended frame, state, locale, text scale and theme. For Figma use the exact node and its rendered screenshot when available. Inspect variants, constraints, text styles and exportable assets. If the node is inaccessible, separate what a screenshot establishes from unknown values.
2. Locate the visible content rectangle. Exclude surrounding presentation borders, device frames and shadows before measuring. Only convert pixels using a known scale or a known logical width. A full-width 1170 px capture of a 390 pt viewport gives 3 px per point. A crop or a messenger thumbnail alone cannot establish device scale.
3. Map the main edges, first baseline, line heights, row rhythm and action position. Identify fixed insets, intrinsic content, flexible gaps and scrolling sections. Preserve content order at narrower widths. Anchor to safe content and keyboard boundaries instead of reproducing a single device's y coordinates.
4. Translate measurements into reusable roles, for example "section title → existing title style, first baseline aligned to trailing action". Distinguish exact values, estimated values and platform adaptations. Check the actual font and line wrapping before changing all spacing.
5. Match existing licensed assets where available. Keep text, buttons and navigation live. If only a composite screenshot exists, reconstruct the layout, identify missing art and label substitutes.

## Resolve conflicting evidence

Compare the selected render with its layers at the same version and state. Follow instance overrides, visibility, clipping, opacity and stacking order to the surface that actually paints the control. Check styled text runs as well as the base style. A child background can cover a parent gradient and a scaled illustration can contain tiny text unrelated to the reading scale.

When a component name disagrees with its visible label, verify the intended action from the target flow. Preserve existing behavior and flag the discrepancy. For example, a visible Retry inside a layer called Remove is insufficient evidence for wiring a destructive action. Treat a discrepancy affecting consent, billing or deletion as a review finding before using it in another screen.

For competitor references, extract the interaction and composition principle. Use the product's own assets, voice and visual identity. When a reference conflicts with long text, assistive technology or a supported compact width, preserve the task and document the smallest necessary adaptation.

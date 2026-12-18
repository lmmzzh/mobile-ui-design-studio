# Evidence-based visual review

For a text-only report, label the symptom as user-reported, distinguish suspected causes from observations, and give a reproduction condition. For example, try a narrow German offer row at large text before blaming a fixed height.

For fidelity, match content, viewport, text size, safe areas, theme and state. For transitions, vary just the state where possible. Identify unmatched conditions such as a keyboard opening or a different crop. With one screenshot, assess hierarchy, readability and interaction cues. Avoid asserting exact point values, runtime behavior or accessibility semantics from an image alone.

Read only the relevant checks for a reported failure:

- Long values, clipped digits or crowded controls → [data stress](stress-test.md)
- Late content, shifting controls or lost reading position → [layout stability](layout-stability.md)
- Rapid taps, reversal or out-of-order updates → [interruption](interruption.md)

Put blocked tasks, accidental actions, lost exits or duplicate effects first, followed by broken state or reading context, then polish. For each include location, input, evidence, impact, suspected cause, smallest fix and recheck. Stop at findings for review-only requests.

## Review in this order

1. **Task** — can a new user identify the main action, current state and path back? Flag hidden close, consent, price, renewal, restore and destructive actions first.
2. **Geometry** — compare major edges, safe area, first baseline, primary action and last visible content. Resolve container or font mismatches before tuning small gaps.
3. **Finish** — inspect icon stroke, optical centers, line breaks, focus, separators, shadow clipping, disabled states and visual noise.
4. **Adaptation** — choose the most failure-prone combination. Try the longest translated title with large text and a compact window, or a keyboard with a bottom action. For cross-platform work compare the same task on each OS, allowing native chrome differences.

For a recording screen test idle, active, interrupted and permission denied where relevant. For results test loading, populated, empty and error. For subscriptions keep the displayed offer, live price, period, dismissal and restore paths intact. Use sandbox or fixtures where appropriate. A visual review requires no real purchase.

## Check the transition

Choose relevant pairs. For each, name the trigger, what should persist, where the new content gets space and how the user can continue. Separate observed changes from proposed behavior.

| From → to | Preserve | Check |
| --- | --- | --- |
| Recording → captions on | Elapsed time, stop and pause actions | Does the transcript get room without displacing a control under the finger? |
| First visit vs. no matches | A way to start, or the existing query and filters | Offer creation for a first visit and a way to clear a query for no matches. Remove empty placeholders. |
| Local data → sync failure → recovery | Saved entries, selection and scroll position | Is retry near the issue? Can the last entry clear a floating action? Does recovery remove the warning? |
| Trial eligible → unavailable | Exit, restore and current selection | Do the toggle, offer, price, period, renewal text and action describe the same choice? |

Inspect optical weight and alignment across selected and idle icons. Recheck the longest translated label and any overlay covering a time, price or last row.

For a recording or prototype, check that icon and label respond as one control, a tab switch preserves ongoing work, and completion feedback leaves the next action visible. Verify that a live indicator follows real input when testable. Static frames show endpoints only. List unobserved behavior such as hit areas or reduced motion as follow-up checks when material.

## Inspect locally

Use [the offline comparison page](../assets/compare.html) with approved PNG, JPEG or WebP files. Compare different aspect ratios side by side. For matching aspect ratios, confirm the same viewport and crop, then overlay or mark the same landmark in each frame. The displacement uses the first image's pixel grid. Convert to logical units only with a known scale. A nonzero shift needs interpretation, especially during intentional reflow.

Check small text against its actual surface. The color tool accepts two opaque sRGB values. Resolve translucent layers first. On a gradient, check the least legible area behind the text. A single pair cannot establish contrast across the whole screen.

Give each material finding a location, visible evidence, user impact, smallest fix and recheck condition. For example, "At 320 logical pixels the duration overlaps the final word. Stack it below the title at this width. Recheck with the longest translation at large text." Label suspected causes as hypotheses. After a fix, compare again where possible and state what remains unobserved.

## Review motion only where relevant

Use [motion checks](motion.md) for actual transitions, gesture or performance concerns. Group repeated failures by shared component and fix the common cause first. Distinguish a brief confirmation from an actionable error that should stay near the failed action. Confirm that reduced motion and early dismissal preserve the next step.

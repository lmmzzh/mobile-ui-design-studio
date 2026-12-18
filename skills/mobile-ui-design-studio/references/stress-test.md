# Stress the data boundary

Start with a plausible record, the real view constraints and the normal renderer. Use isolated synthetic fixtures, with an unchanged comparison screen. Do not alter a layout to manufacture the failure. List input assumptions separately from known business limits.

| Variable | Probe | Protect |
| --- | --- | --- |
| Text | one glyph, unbroken filename, long German title, emoji, Arabic with digits | Let titles wrap. Keep distinguishing filename parts and provide full text on demand. |
| Numeric | zero, a new digit, 59:59 → 1:00:00, long localized price | Keep amount, currency, duration and period intact. Move the value below the title before squeezing it. |
| Population | first use, filtered empty, missing optional field, one item, a long list | Distinguish create from clear-filter. Free unused space and keep the last row reachable. |
| Display | smallest supported parent, enlarged type, RTL, dark or high contrast, keyboard | Keep return, restore, primary action and focus accessible. |
| Timing | slow value, missing cover, retry, interrupted work | Preserve valid content. Check the [transition](layout-stability.md). |

Pair the most likely collisions first. For a paywall try a long translation, large text, delayed price and lost trial eligibility. Use mocks. Check offer, price, period, renewal and action together, including exit and restore. Never shorten a price or trigger a purchase to check layout.

Measure text itself as well as containers. In HTML, compare both edges of a text Range to the badge and check adjacent boxes and scroll reachability. A list can have zero horizontal overflow while digits stick out. On native views inspect glyph clipping, line breaks and accessibility at real font scale. Record platform, size, data, symptom, effect and smallest fix. After an authorized repair, replay the failure, restore normal input and check the control.

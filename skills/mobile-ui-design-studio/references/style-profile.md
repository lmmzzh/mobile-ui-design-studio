# Learn a design language from screens

Use a profile to explain what should carry over to another screen. Start with the user's target task. A request to reproduce a particular frame goes straight to [matching](match.md). A reference and its implementation usually call for [review](review.md).

## Establish the evidence

- Give each source a short label. Group by product, version, task and state. Record the viewport, scale, locale, theme and text size when known. Keep a typography sheet, an annotated acceptance decision and a rendered screen distinct.
- For revisions, pair the same control or text role on both sides. Check what changed together and what stayed fixed. A reviewer can accept a larger label while asking to restore the original field height. Report the decision for that field, with the version it applies to.
- Compare like tasks across products, then adjacent states within each product. Identify duplicate exports, shared components, inherited templates and scaled previews. Keep useful state variants. Count a repeated component once when inferring independent design choices. If reporting frequencies, state the sample, unit, exclusions and denominator.
- Check [the visible result](match.md) before extracting values from layer names, tokens or parent fills. For screenshots, mark estimates and unknown scale. Treat hidden content, stale product names and conflicting button labels as questions for review.
- Distinguish an explicit requirement from a repeated observation and a tentative explanation. State where each applies. A common template supports a consistency claim. Attributing a choice to an individual requires evidence of authorship.

## Turn observations into decisions

For each useful rule, give its **scope, evidence, decision, exception and recheck**. Prefer a few decisions that change the target design. Skip fields the sources cannot establish.

| Scope | Look for | Decision it can support |
| --- | --- | --- |
| Shared structure | Edges, baselines, reading order, grouping, persistent controls | What remains recognizable after a brand change? |
| Brand and theme | Surface, ink, muted text, action, selection, category and danger roles | Which colors can vary independently? What other cue conveys each state? |
| Shape and depth | Corner families, icon strokes, separators, tint, shadow and blur | Which cues group related content, show selection or lift a control above scrolling text? |
| Type and space | Size, line height, weight, wrapping and container growth together | Which text needs more room? When does metadata move below a title? |
| Task and state | First use, dense reading, selection, interruption, recovery | Where can illustration recede? Which area grows and what stays reachable? |
| Unresolved | Conflicting versions, cropped controls, low-contrast labels | Which source or test would settle the question? |

When enough examples exist, set aside a different screen before deriving the rules. Predict a concrete relationship on it, check the result and narrow any rule that fails. Disclose which checks remain hypothetical. For a single source, describe that frame and keep any broader preference tentative.

## Optional profile for reuse

Accept a short written brief or a partial profile. Keep it in the reply unless the user asks for a file. The following example describes a fictional field journal. Its dimensions are CSS pixels from the example source at default text size. A user can replace a single role or provide their own structure.

~~~yaml
scope: Field journal, light appearance, saved sightings
colors:
  pine: { paper: "#FBFAF4", ink: "#1D3028", action: "#155642", on_action: "#FFFFFF" }
  clay: { paper: "#FFF7F1", ink: "#392421", action: "#903C2B", on_action: "#FFFFFF" }
reading: { species: 16, place_and_time: 13, count: trailing }
groups: { by: date, inset: 20, radius: 18, row_min_height: 74 }
decoration: small bird icons in rows, larger illustration for first use
stable: Add sighting below the scrolling list
flexible: wrap long places, give a sync warning space above saved entries
~~~

The **Saved list** and **Sync issue** views keep Add in the same place while the warning reduces list height. Carry that relationship into recovery and check that the last record can scroll clear of the action. **First visit** introduces a new entry. **No matches** keeps the query and offers Clear search. Use populated views to judge list density.

When applying a profile, reconcile it with the user's selected frame, current components and supported behavior. Treat missing values as open decisions. Preserve the host's scaling and map to its semantic styles. Explain the most important adaptation. For a different product, use its own copy, palette and assets. Keep internal screenshots, identifiers, comments and customer data out of public examples.

## From observation to feedback

A screen pattern may justify a local design decision without being anyone's personal preference. If asked to review corrections or remember a rule, use [design feedback](learn-taste.md). Keep isolated choices local and identify exceptions before proposing reuse.

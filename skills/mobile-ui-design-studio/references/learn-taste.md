# Turn design feedback into reviewable decisions

Start from an explicit request for a retrospective or a reusable preference. A selected option normally settles only the current task. Use [style profiling](style-profile.md) for evidence about an existing design.

## Find a rule worth keeping

- Separate an observed pattern, a correction, a proposed explanation and an explicitly confirmed intent. Repeated exports of one component count once. Never infer authorship from unclaimed Git changes.
- Compare the altered control in equivalent states. Identify the reason and the narrowest useful scope: person, project, component or page/state. A one-off workaround may deserve no rule.
- Check for duplicates, contrary examples and conflicts. A current instruction can override a prior preference for this task without erasing it. If two durable rules would conflict, show both and resolve the scope before writing.
- A testable constraint may belong in a regression test. Suggest the test without treating feedback as permission to modify code.

## Return a candidate

Use a short decision with evidence, confidence, reason, scope, exception and recheck. Note conflicts, skipped signals and a proposed destination only where useful.

Example: “Recording title row, candidate based on one correction. Keep the full duration to distinguish similar recordings. Move it below the title when the pair no longer fits. For missing duration use the product's unknown state. Recheck narrow and wide layouts with large type in both reading directions.”

## Keep storage explicit

Default to the reply. Writing requires authorization for the particular content and a specific permitted private destination. If either is missing, leave the candidate in the answer. Do not choose a global file, public repository, skill, agent instructions or memory service on the user's behalf. Keep customer data and private preferences out of examples.

When authorized, read the target, reconcile by scope and decision, and apply the smallest isolated change. An equivalent entry is a no-op. Preserve unrelated text. Verify the diff and report the location. On an authorized withdrawal remove only that addition. If someone edited it later, reconcile the conflict instead of reverting their work. An existing project tool can receive the rule when requested. No external memory system is required.

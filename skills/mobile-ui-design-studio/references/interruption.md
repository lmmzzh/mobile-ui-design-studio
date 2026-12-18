# Interrupt an interaction

Identify which part is reversible. Capture input order, visible position, target, request identity, completion order, final display and effect count. Separate a reported symptom from a replayed failure.

1. **Visual response.** Reverse opening and closing near 30% and 70% of the path. Reopen while closing. Toggle five times in a second, then try normal speed. Look for a jump to the old destination, abandoned overlay, lost focus or input lock. Check cancellation and reduced motion.
2. **Latest intent.** Select A → B → C, deliver C → A → B. Then select A₁ → B → A₂ and deliver A₂ first, A₁ last. Cancel obsolete work where possible. Check a generation token as well as the item ID before applying success, error, progress or cleanup. A stale error should not dismiss the current player. Replaying a task must invalidate prior work.
3. **Commitments.** Respond immediately but report success only on completion. For recording, saving, deletion or payment preserve in-flight guards and idempotency. Use a fake counter, repeat input while pending and verify just one submission. Fail once, explicitly retry, verify two total attempts. Never infer safety from a disabled-looking button or remove a business guard to speed up a transition.

Retest the same sequence with slow data, focus return, background controls and a canceled transition. Verify the actual selected item and playback owner, not just the heading.

In the [offline preview](../assets/prototype.html), select with Fail, then select another row with Instant. Repeat on the original row before its first failure returns. Confirm the current player remains usable. Simulate a pending save under Slow and inspect the attempt count.

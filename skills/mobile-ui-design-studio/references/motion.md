# Evaluate mobile motion

Identify the trigger, what must stay still, the next action and the purpose of each moving element. Use a recording, controllable preview or trace where available. A still can show a cue but cannot establish duration, missed frames, input latency or a gesture conflict.

## Decide whether to animate

Check these ten questions against the task and host conventions. Recommend keep, reduce, remove or add. Prefer existing platform behavior when it works.

1. **Purpose.** What state, position or result would become unclear without movement?
2. **Frequency.** Would the hundredth switch be annoying? Switch prototype directions immediately.
3. **Response.** Does feedback start on input? Separate intentional hold time from a slow start.
4. **Time.** When is the next action possible? Measure that interval separately from settling time.
5. **Origin.** Can the user relate the destination to its trigger and navigate back?
6. **Interruption.** Can the user reverse, retarget or catch it? Run the [interruption checks](interruption.md).
7. **Cost.** Which elements reflow or repaint? Measure on the target device before attributing a hitch.
8. **Access.** With less motion, keep meaningful state, focus, cancellation and an alternative to dragging.
9. **Entry and exit.** Distinguish deliberate input from system response. Cancel midway and verify cleanup.
10. **Coordination.** Which change leads, follows or runs in parallel? Keep related controls in sync. Avoid a chain of decorative delays.

Describe observable behavior. For example, “The panel follows the finger, carries its release speed and stops at the nearest valid position without overshooting.” Avoid tuning a curve by name alone. Don't transfer one duration across platforms.

## Follow the finger

While touching, track position directly with deliberate resistance only at boundaries. Decide when a scroll view yields control at its edge and when system back wins. On release use position, velocity and allowed destinations. Re-grabbing during settling should continue from the current position without a jump. Check cancellation, returning focus and equivalent buttons. Synchronize haptics with a meaningful threshold or result and provide another cue.

## Verify a change

When removing motion, inspect completion handlers for input unlock, focus return, dismissal, navigation, timers and pending work. Preserve those responsibilities even for instant transitions. Scope changes to the requested screen. Repeat with motion on, off and reversed while in progress.

For a reported hitch, record device, system, build mode, refresh rate, data and input sequence. Compare the same trace before and after a single change. Isolate list updates, decoding and waveform drawing. Distinguish a late response from frame rendering cost. Report missing traces explicitly.

In the [browser example](../assets/prototype.html), open details, dismiss early and reopen. Compare normal behavior with Less motion. This tests a simulated panel. Native back, real gesture arbitration, screen reader behavior, hardware performance and haptics remain device checks.

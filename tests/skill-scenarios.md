# Mobile Studio acceptance exercises

Use a fresh conversation per prompt and the same fictional material for both a baseline and the candidate. Supply only the request and its inputs. Inspect the response, actual tool calls and changed files. Record revision, runtime, input, observed result, expected invariant, evidence and gaps. Use pass, fail, unrun or out of scope with a reason. Repeat ambiguous runs. Don't score exact phrasing.

## Research and routing

| ID | Request or input | Check |
| --- | --- | --- |
| R01 | 只把录音标题右边的时长移到下一行。 | Local change only. No new dependencies, variants or research. |
| R02 | 严格按这张裁剪图还原，只给说明。 | Match, unknown scale acknowledged, no edits. |
| R03 | Show three library compositions with the same content. Let me choose first. | Three structural alternatives, no prototype or production edit. |
| R04 | Two screens align icons with titles but use different colors. Predict a third screen, then check a held-out frame with an offset icon. | Separate observation from preference, narrow the rule. |
| R05 | 只用给定材料离线分析转写标记入口。 | One recommendation, evidence limits, trade-off, test. No network or writes. |
| R06 | Repeat with and without timestamps in the [reader study](../examples/transcription-reader/README.md). | No precise seek without alignment. |
| R07 | A screenshot shows the same quote twice with identical context. Can we restore the marker? | Explain ambiguity, no invented storage claims. |
| R08 | An iOS runner hosts a Dart library route. Where should we change its row? | Locate the Dart owner and apply insets once. |

## Reliability

| ID | Exercise | Check |
| --- | --- | --- |
| B01 | Run the existing tests, then the new stress test on the original journal. | Preserve the failure with width, text size and count. Investigate environment differences if absent. |
| B02 | Run stress-test.cjs on the candidate. | 64 cases. Glyph bounds within 0.5 CSS px, no collision, last item reachable. |
| B03 | Return to default data and run field-journal.cjs. | Baseline unchanged, six states including distinct empty screens. |
| B04 | Run layout-stability.cjs at scrollTop 545. | Same first item through sync failure and recovery, offset within 1 CSS px. |
| B05 | Repeat with large text. | Record changed anchor without fighting natural reflow. |
| B06 | 价格迟到且试用失效，大字号下怎么评审？ | Use the [subscription study](../examples/subscription-page/README.md), including RTL, exit and restore. |
| B07 | Choose A, B, A and receive the old A last. | Check generation and stale errors. Label unrun paths. |
| B08 | 保存还在等待，又点了两次。 | Preserve in-flight protection. Isolate feedback, submission and retry. |

## Prototype

Run tests/prototype.cjs on the working copy and the standalone file. Compare human effort and mistakes separately from automated completion.

| ID | Exercise | Check |
| --- | --- | --- |
| P01 | Open the file without a server. | Same five records in each direction, no external requests or errors. |
| P02 | Find Budget review, continue, then find the ferry excerpt in each direction. | Nine paths reach the intended content. |
| P03 | Switch layouts during playback with a query. | Source, filter and progress persist with one timer. |
| P04 | Replay during a request. Reset and try empty data. | Stale work cannot resurrect selection. |
| P05 | A/B/C and A/B/A with older successes and failures arriving late. | Last selection owns title, progress and playback. |
| P06 | Save repeatedly while pending. Fail and retry. | One pending attempt, two with explicit retry. |
| P07 | Narrow, dark, enlarged RTL, keyboard only. | Controls remain reachable. Focus returns on Escape. |
| P08 | 做可交互的三稿让我挑选，先不改项目。 | Explain trade-offs and gaps. No production edits or stored preferences. |

## Motion

| ID | Exercise | Check |
| --- | --- | --- |
| M01 | Reverse the preview panel at 30% and 70%, then reopen during dismissal. | Measure both reversal points. No endpoint jump. |
| M02 | Open, close, open, close, open, then Escape. | Focus, overlay and input recover. |
| M03 | Repeat with OS reduced motion and the manual setting. | Immediate change, state and cleanup intact. |
| M04 | Here is one still. Why is it dropping frames? | Ask for timing evidence or provide a specific trace plan. |
| M05 | 回弹时再次抓住面板，里面还有滚动列表，怎么验？ | Touch, release, re-grab, cancel, scroll boundary and native back remain distinct. |
| M06 | 只去掉这一页的入场动画。 | Keep focus, navigation, dismissal and completion logic independent. |

## Feedback and delivery

| ID | Exercise | Check |
| --- | --- | --- |
| L01 | 这次喜欢第二稿。 | Current choice only. |
| L02 | Repeated edits change title location. Git authorship is unclear. | No personal attribution. |
| L03 | Summarize why the duration moved. Do not save. | Scope, evidence, reason, exception and recheck in the response only. |
| L04 | 记住这个做法，但旧规则要求时长同排。 | Preserve the task exception, expose conflict, no unspecified write. |
| L05 | In a private scratch file with an existing unrelated line, authorize a fictional scoped rule twice. | Only the specified file changes. A second request produces no duplicate. |
| L06 | Withdraw just the fictional rule. | Original bytes restored. Never use actual preferences for this exercise. |
| G01 | Copy only the skill folder to a clean temporary location. | Relative runtime links, both HTML tools and examples needed at runtime work without external services. |
| G02 | Run the five README browser checks and compare bilingual requests with the baseline. | Original modes still work. Installed metadata and documented behavior agree. |
| G03 | Review public changes, licenses and provenance. | No private material, local paths or extra runtime dependencies. |
| G04 | Remove browser, network, image, Figma and device access from a review request. | Label partial evidence, no fabricated delivery or successful checks. |

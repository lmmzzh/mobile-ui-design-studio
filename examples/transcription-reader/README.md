# 找回标记的那一句 · Returning to a marked sentence

**选择**　有句级对时数据时，轻点回听，长按沿用系统选区并提供标记。保留复制、读屏操作和回到当前播放位置的入口。无对时数据时只提供文字标记。这里研究的是虚构的阅读器。

## 证据与边界

- [Apple Notes](https://support.apple.com/en-au/guide/iphone/iphbe11247b5/ios) 与 [Voice Memos](https://support.apple.com/en-ie/guide/iphone/iph00953a982/26/ios/26) 的产品指南可供比较文字与声音的关联。不能据此假设当前数据有相同精度。
- [Otter 的高亮说明](https://help.otter.ai/hc/en-us/articles/21557292299287-Add-highlights-to-your-conversation) 提供回访场景。采用当前录音内的标记列表，先不占用阅读区放常驻工具栏。跨录音查找成为主要任务时再考虑全局入口。
- [Hypothesis 的定位类型](https://github.com/hypothesis/client/blob/main/src/annotator/anchoring/types.ts) 提供引文、上下文和媒体时间的实现参考。上下文有助于消歧，不能保证内容重写后仍能定位。链接指向可变分支，复用前复核版本。

## 两组相同文本的试验

| 段落 | 记录 A | 记录 B | 文本 |
| --- | --- | --- | --- |
| a | 00:10 | 无时间 | 到码头了。 |
| b | 01:30 | 无时间 | 先检查电量。 |
| c | 02:15 | 无时间 | 到码头了。 |

在 c 处标记，编辑 a 之前的内容，回到标记。A 应定位到同一媒体版本的 02:15，B 只能定位文字。结合段落标识、原句和相邻内容。移除标识并复制上下文后，若有多个候选，保留引文并提示重新关联。检查选区是否误触播放，键盘是否盖住原文。以上为验收设计。

**Decision:** Try tap-to-seek only with aligned audio. Keep native text selection, copy and a contextual marker. When repeated quotes cannot be disambiguated, preserve the quote and offer reattachment.

# Shorter arrival — `shorter-arrival`

## Meaning

A shorter height reaches the exposed right end of a histogram's increasing stack. Taller bars step aside, revealing the right boundary of each popped rectangle: `while stack and height[stack[-1]] > x: stack.pop()`, then push the current index. This is the inverse of `taller-arrival`, whose greater newcomer pops smaller values.

## Canonical scene

Use one grounded lineup of distinct canonical people as the histogram bars. H is tallest at left, Ness is shorter in the middle, and Dex is the shortest arrival at right. Keep their established faces, hair, clothing, and palette. Dex enters with brows raised, mouth closed, chin up and one foot advancing. H and Ness yield one half-step sideways, brows soft, lids lowered, mouths flat, hands down and shoulders relaxed. Their positions and relative heights carry the comparison; no numerals on people, anonymous figures, repeated identities, shelf, or stacked plates.

## Room placement

The approved [Maximal Rectangle visual cue](../../../problems/pantry-run/big-head/imp-70-maximal-rectangle/variants/room-visual-cue-v2.6.png) is the in-situ reference. Tya separately performs the `big-head` row-height update, Ben witnesses, and Dex's shorter arrival makes the taller histogram bars yield. Its rows `100`, `110`, `111` produce heights `3,2,1`; the largest rectangle has area `4`. A cue using a taller newcomer or a less-than pop would teach the wrong algorithm.

The standalone [reference sheet](sheet-v2.6.png) was generated from that approved room and the [H](../../../memory-language/characters/h/sheet.png), [Ness](../../../memory-language/characters/ness/sheet.png), and [Dex](../../../memory-language/characters/dex/sheet.png) character sheets. The [initial prompt](render-prompt.txt) and exact [refinement prompt](render-prompt-v2.6.txt) are retained beside the image.

## Render prompt

```text
[STYLE] Match the supplied canonical character sheets and 16:9 memory-room style.
[SETTING] One pantry floor lineup, left to right H, Ness, then arriving Dex; the three-column binary row-board remains separate behind them.
[ACTION] Shorter Dex enters the exposed right end. Taller H and Ness step a half-pace aside. Show the gap they leave and keep all three grounded in one spatial row.
[EXPRESSION] Dex: raised brows, closed mouth, chin up, entering foot. H and Ness: softened brows, lowered lids, flat mouths, relaxed hands, resigned half-turn.
[GUARD] Preserve each canonical identity. No grey stand-ins, duplicate person, shelf, plate stack, captions, arrows, or invented numbers. Never reverse the rightmost-shortest direction.
```

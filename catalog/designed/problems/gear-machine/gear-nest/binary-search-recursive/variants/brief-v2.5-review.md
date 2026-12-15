# Binary search (recursive) — v2.5 review room

Review-only additional still for `binary-search-recursive`. Preserve `room.png` and `variants/room-extended.png`.

## Compact room spec

- **Reference:** the designated Go `search` in `problems/problems.json` compares one midpoint, returns on equality, otherwise recursively visits exactly one surviving half. Worst-case time `O(log n)` for `n` sorted values; recursion uses `O(log n)` stack space, which is explained in recall, not pictured as a second channel.
- **Setting and cast:** the same walkable clock-tower gear room; Dex watches the gears, Leo tests the middle jar, H reacts at the side wall. Match each supplied character sheet and preserve their identities, costumes, proportions, and roles. The open clock cavity contains the single primary lamp; omit H's old lantern to keep the room legible.
- **Anchor and support:** `gear-nest` is a real open clock with three descending connected levels: one large toothed gear, one smaller toothed gear, then one solid base disc stamped `1`; only one smaller level follows each call. Dex never touches it. Leo performs `too-hot-too-cold`: one bare palm remains on the frosty midpoint of five temperature-graded jars, the other forearm holds the partition against the rejected colder side. Two warmer-side jars remain reachable. Earlier half-width grooves show successive narrowing.
- **One action and oddity:** freeze the outer gear driving its single smaller gear inward. The same mechanical pull has impossibly drawn the rejected jars through the clock casing behind the shut partition, so one half remains. H looks at this disappearance; Dex and Leo retain their distinct working faces. Do not show a return-direction arrow or another concurrent action.
- **Modifiers and data:** one coherent group of five plain jars, graded by frost-to-steam shape rather than numerals or color alone; the shut side is visibly about half the prior range. No separate inference cue is proven by the reference or needed beyond the recursion and midpoint beacons.
- **Channels:** Easy = one complete dark border stripe on an undyed neutral rug. Worst-case `O(log n)` = a few cool drafts and a small patch of disturbed dust near one opening; no framed climb, runtime tree, or complexity text. Hushed wonder, theatrical; one deep clock-cavity lamp and no other active light.
- **Density:** Dex, Leo, H, one jar group integrated into the clock housing, one oddity, rug, and room-wide danger = seven salient elements. Omit the optional boarded trap door from this new plate to keep the cast and proof legible; retain its wrong-turn explanation in the recall note.
- **Recall:** compare the midpoint; if it is too cold, discard it and the colder half; recurse once into the warmer half until found or `lo > hi`. The wrong turn is recursing into both halves.

## Image references and review

Supply `../room.png`, `room-extended.png`, and canonical `sheet.png` for Dex, Leo, and H as references. The old images show the same cast and clock setting, but include a framed complexity stair picture and colored rug; the new still removes those legacy channels. Check the meshed one-child gear train, midpoint hand, visibly halved open range, one light, one neutral rug stripe, and dust danger at approximately 200 px. Do not publish or select before visual and semantic review.

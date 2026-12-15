# Memory Room — Two Sum II: Input Array Is Sorted (`two-sum-sorted`)

Encoded per [memory-room-grammar.md](../memory-room-grammar.md) v2.19.

**Encoder inputs:** slug `two-sum-sorted` · difficulty **Medium** · reference = opposing two pointers (*initialize pointers at left and right extremes; if sum > target, decrement right; if sum < target, increment left; if sum == target, return 1-based indices*) · example `numbers = [2, 7, 11, 15], target = 9 → [1, 2]`.

**Cast resolution (§4):** Zero algorithmic owners fire. Opposing two-pointer sweep on a sorted array fires beacon `long-arms` (§3.2). **Ness** is cast as anchor performer (lean frame, doubting lean). Solo performer; under direct contact (§8a rule 1), Ness carries the doubting reaction face.

---

## Room Spec

```yaml
room:
  problem: two-sum-sorted
  id: two-sum-sorted
  grammar: v2.19
  publication_state: archived
  reference: opposing two pointers on sorted array
  setting: pantry-run
  settingLine: >
    A whitewashed pantry with a clear walkable aisle, shelves receding to a far wall,
    four open bins along a wooden counter, and a brass balance scale.
  anchor:
    beacon: long-arms
    performer: ness
    variant: pantry-counter-jars
    action: >
      Ness spans the sorted run: her left hand holds jar 2; her right hand moves
      inward from 15 past 11 to 7, selecting 2 and 7 for target 9 and one-based
      positions [1,2].
    face: >
      doubting lean: chin tucked, one eye slitted, cheek pushed up, mouth pulled
      aside, weight on the far hip, head turned to the dipping balance
  support: []
  witness: null
  cast:
    - ness
  modifiers: []
  props: []
  data:
    - group: >
        Four small sorted jars [2,7,11,15] with brass position plates [1,2,3,4]
        mounted below each bin; target medallion 9 on the balance scale. Chosen
        jars 2 and 7 rise into the balanced pan; one-based answer [1,2].
  event_effects:
    - event: sum exceeds target at 2 + 15 = 17, then 2 + 11 = 13
      evidence: right hand stepped inward past 15 and 11
      effect: right hand arrives at 7 where 2 + 7 = 9 balances the scale
  oddity: >
    the brass balance yoke settles across Ness's shoulders; its dipping side
    draws her right hand inward onto 7 as duplicate jars 2 and 7 float up into
    the balanced brass pan
  tone:
    register: steady-craft
    intensity: subtle
    light: >
      warm even wash from the door along the counter, sleeves-rolled calm,
      a little flour dust hanging in the air
    deepSource: false
  rug:
    material: neutral-wool
    stripes: 2
  danger:
    complexity: O(n)
    bound: unconditional
    assumptions: sorted-array-two-pointers
    signature: continuous-green-growth-route
  locus: arrays/two-pointers/2
  route:
    from: arrays/two-pointers/1
    to: arrays/two-pointers/3
  distinct_from:
    - locus: arrays/two-pointers/1
      axes: [anchor, setting, oddity]
    - locus: arrays/two-pointers/3
      axes: [human, reaction-family]
  trap: >
    one entry-flank boarded door ajar with tiny horned Destiny peeking behind
    its leaf; dim recess holds repeated small paired-jar trials, the wrong
    quadratic every-pair search
  probe:
    room: the whitewashed pantry bin run with a brass balance
    who: Ness spans the sorted jars, keeping 2 while her right hand moves inward from 15 to 7
    impossible: the balance yoke on her shoulders draws her hand inward as the matching pair rises into the pan
    means: >
      low and high at the ends; if sum too big, move high inward; if too small,
      move low inward; when equal, return 1-based positions [1, 2]
```

---

## Render Prompt (§12)

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and §3b, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9; traversable foreground, middle ground, and far-room depth.
No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Whitewashed pantry with a clear foreground-to-far-wall aisle, shelves receding on both sides, four open bins along a wooden counter, and a brass balance scale.

[CAST:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions.

[BEACON:long-arms performed by NESS] Only Ness has stretched arms: at least three times canon length, continuous black sleeves, elbows locked, horizontal at shoulder height, span wider than she is tall. Her left hand holds jar 2; her right hand has moved inward from 15 past 11 to 7, selecting 2+7=9. Doubting lean: chin tucked, one eye narrowed, mouth pulled aside, gaze on the dipping balance.

[DATA] Four small sorted jars [2,7,11,15], target 9; brass position plates [1,2,3,4] below bins. Chosen 2 and 7 rise into the pan; 1-based positions [1,2].

[ODDITY] The balance yoke dips on Ness's shoulders, drawing her right hand inward onto 7 as the matching pair rises into its pan.

[TEXTURE] One short diagonal wood crack in the second cubby below jar 7; a subtle frayed cut in the rug's plain center; keep both difficulty stripes intact.

[TONE] steady craft, subtle: warm even wash from the door along the counter, sleeves-rolled calm, a little flour dust hanging. Only Ness reacts (skeptical narrowed eye and tilted head).

[RUG] Neutral undyed rug with 2 countable border stripes for Medium, underfoot and understated.

[DANGER] O(n): continuous green moss route across the wood floor to the far open larder door; no framed picture.

[TRAP] Entry flank: ajar boarded door; tiny horned Destiny behind; dim recess physically stages repeated small paired-jar trials without labels.
```

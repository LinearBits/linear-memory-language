# Memory Room — Trapping Rain Water (`prep-arrays-trap-rain-water`)

Encoded per [memory-room-grammar.md](../memory-room-grammar.md) v2.19.

**Encoder inputs:** slug `trapping-rain-water` (`prep-arrays-trap-rain-water`) · difficulty **Hard** · reference = opposing two pointers with running maximums (*maintain `leftMax` and `rightMax`; advance whichever pointer has the lower maximum; trapped water at the interior bar is `min(leftMax, rightMax) - height[i]`; accumulate total*) · example `height = [4, 2, 0, 3, 2, 5] → 9`.

**Cast resolution (§4):** Zero algorithmic owners fire. Opposing two-pointer technique fires beacon `long-arms` (§3.2). **Leo** is cast as anchor performer (his horizontal stretched sleeves span across the array ends). **Ness** is cast as the beacon-free witness (`witness:`) carrying the one reaction face (doubting lean). 2 characters, strictly under the 3-character cap.

---

## Room Spec

```yaml
room:
  problem: trapping-rain-water
  id: prep-arrays-trap-rain-water
  grammar: v2.19
  publication_state: archived
  reference: opposing two pointers (shorter wall limits water)
  setting: pantry-run
  settingLine: >
    Walkable stone cistern pantry: exactly six equal open pine cubbies in one straight
    run, one numbered height marker per slot (zero is floor-level), a floor gutter,
    one skylight, and an open arch to a distinct far indoor hall.
  anchor:
    beacon: long-arms
    performer: leo
    variant: cistern-cubby-rims
    action: >
      Leo stands on a dry raised aisle behind the six-slot run. His continuous long
      arms stay horizontal at shoulder height, with flat hands on the equal-height rims
      of the end cubbies containing the left height-4 marker at index 0 and right
      height-5 marker at index 5. The lower left side maximum 4 sets the waterline
      for four interior pockets: 2,4,1,2 units, totaling 9.
    face: >
      brows raised, lips pressed, head and eyes turned to the lower left height-4
      hand while the right hand stays anchored; weight square on dry tile
  support: []
  witness:
    human: ness
    doing: >
      one pace in on a dry side tile, a bottle stopper in her fingers,
      body turned to the four interior rainwater pockets
    face: >
      doubting lean: chin tucked, one eye slitted, cheek up, mouth pulled
      to one side, head turned to the indoor rain, weight on far hip
  cast:
    - leo
    - ness
  modifiers:
    - name: running total or prefix accumulation
      where: >
        one small graduated vessel on dry tile beside Ness, filled to the total 9;
        it remains separate from the four pockets and never sits in the run
  props: []
  data:
    - group: >
        Learn Example 1 has exactly six heights [4,2,0,3,2,5], one small numeral
        on each of six equal slot plinths; the height-0 slot has no upright bar.
        The left height-4 and right height-5 boundary markers make leftMax=4 and
        rightMax=5; the lower maximum sets a common waterline at height 4. Only
        the four interior pockets contain 2,4,1,2 units, so a compact separate
        tile reads 2+4+1+2=9. The right height-5 marker rises above the waterline.
  event_effects:
    - event: lower left maximum 4 binds the interior water level
      evidence: left hand rests on height 4, right hand rests on height 5
      effect: four interior pockets fill to height 4 while height 5 stays dry above
  oddity: >
    rain falls only over the four interior slots; four transparent water pockets
    fill the gaps above their bars to a common height-4 waterline, leaving the right
    height-5 boundary marker visibly taller, while Leo's dry aisle stays separate behind the run
  tone:
    register: quiet-suspense
    intensity: subtle
    light: >
      one pale shaft from the skylight over the midground run, long shadows,
      a dry open arch to the far indoor hall, rain-hiss stillness; no second primary light
    deepSource: true
  rug:
    material: neutral-wool
    stripes: 3
  danger:
    complexity: O(n)
    bound: unconditional
    assumptions: single-pass-two-pointers
    signature: continuous-green-growth-route
  locus: arrays/two-pointers/4
  route:
    from: arrays/two-pointers/3
    to: arrays/two-pointers/5
  distinct_from:
    - locus: arrays/two-pointers/3
      axes: [anchor, setting, human, oddity]
    - locus: arrays/two-pointers/5
      axes: [human, reaction-family, tone]
  trap: >
    one near-flank boarded door stands ajar with tiny Destiny behind its leaf;
    its dim recess holds several small bar stands, each with two rulers searching
    left and right for a tallest neighbour: the wrong quadratic rescan
  probe:
    room: a walkable stone cistern pantry with six height slots, a dry aisle, and a far indoor arch
    who: Leo's horizontal long arms touch the two end-cubby rims around boundary heights 4 and 5 while Ness watches from dry tile
    impossible: rain falls only over the four interior slots, whose separate pockets stop at the lower height-4 boundary without wetting Leo
    means: >
      track leftMax and rightMax, process the side with the lower max,
      add max minus current height at each interior bar, and sum 2+4+1+2=9
  notes: >
    The selected scene-texture painting depicts Learn Example 1 [4,2,0,3,2,5] = 9.
    Leo's arms span the two outer boundaries. The lower boundary (leftMax = 4)
    governs water height. Ness serves as the reaction witness. A neutral Hard
    rug has exactly 3 dark-red stripes. Continuous green moss marks O(n) runtime.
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

[SETTING] Walkable stone cistern pantry: one straight run of exactly six equal open pine cubbies in the midground, a foreground floor gutter, a dry raised aisle behind the run, one skylight, and an open arch to a distinct far indoor hall.

[CAST:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions.

[BEACON:long-arms performed by LEO] Only Leo has stretched arms: at least three times canon length, continuous olive sleeves from both shoulders, elbows locked, horizontal at shoulder height, span wider than he is tall. One flat hand rests on each equal-height end-cubby rim; the left cubby holds height 4 and the right holds height 5. Leo stands dry behind the run, brows raised, lips pressed, head turned to the lower left height-4 side. His torso and boots remain outside the water.

[WITNESS:NESS] Ness — teen detective, long dark curls, black jacket, gold badge; lean chibi frame, normal arms. On dry side tile, cork stopper in hand, she leans skeptically toward the four rainwater pockets, chin tucked and one eye narrowed.

[MODIFIERS] One small graduated vessel on dry tile beside Ness, filled to total 9, separate from the pockets. No high-water pegs; the end heights themselves show leftMax 4 and rightMax 5.

[DATA] Exactly six equal slots, in order [4,2,0,3,2,5], with one small legible numeral on each plinth. The 0 slot has a flat base marker, no upright bar. Left height 4 sets the waterline; right height 5 rises visibly above it. Four interior water pockets hold 2,4,1,2 units. One compact arithmetic tile below the run reads 2+4+1+2=9. No fifth or seventh slot.

[EFFECTS] Lower left maximum 4 binds the interior water level; the four interior gaps fill with water to height 4 while boundary 5 stays dry above.

[ODDITY] Indoor rain falls only over the four interior slots. Four clear water pockets rise to the same height-4 line, while Leo and his dry aisle behind the run remain visibly dry; no water sheet across his body.

[TEXTURE] A bold dark stone crack forks above the interior water pockets; a separate wood splinter cuts the plinth front just below flat zero. Keep 0, equation, and pocket water clear.

[TONE] Quiet suspense, subtle: one pale skylight shaft over the run, long shadows, dry far hall in soft falloff. Only Ness reacts (skeptical narrowed eye and tightened mouth); Leo holds his steady working pose.

[RUG] One small neutral-fill rug with exactly three dark-red border stripes, underfoot, partly under furniture, understated.

[DANGER] O(n): broad continuous green moss-and-foliage floor route crosses the near floor beside the gutter, passes the run, and continues through the arch into the far walkable indoor hall; no wall climb picture.

[TRAP] At flank, cobwebbed boarded door ajar; tiny horned Destiny peeks from behind its leaf; dim recess physically stages repeated small bar stands searched with two rulers, the wrong quadratic rescan.
```

---

## Verification record

- **Grammar Compliance:** Fully conforms to Memory Room Grammar v2.19.
- **Prime Rules (§1):**
  - Walkable interior: Stone cistern pantry with human-scale depth.
  - One idea per glance: Leo's horizontal long arms touching the outer rims ($< 3$ seconds $\to$ opposing two pointers).
  - No language: Only numbers `4, 2, 0, 3, 2, 5`, `9`, and arithmetic tile `2 + 4 + 1 + 2 = 9`.
  - Story beats decoration: Frozen at the moment the lower left bound sets the waterline.
  - Calm density: Exactly 7-8 elements (under cap).
  - Inferable: Directly translates into `if leftMax < rightMax: move left, add leftMax - h[l]`.
- **Adversarial QA (§13):**
  - Equal-height end-cubby rims preserve horizontal arm line despite differing bar heights.
  - Separate dry aisle keeps Leo dry, preventing confusion with a drowning hazard.
  - Graduated cylinder and arithmetic tile confirm exact answer without floating HUD numbers.

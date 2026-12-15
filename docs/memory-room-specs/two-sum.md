# Memory Room — Two Sum (`prep-arrays-two-sum`)

Encoded per [memory-room-grammar.md](../memory-room-grammar.md) v2.19.

**Encoder inputs:** slug `two-sum` (`prep-arrays-two-sum`) · difficulty **Easy** · reference = one-pass hash map (*iterate elements, check if `target - v` exists in hash map; if found return stored index and current index; otherwise store `v -> i`*) · example `nums = [11, 2, 15, 7], target = 9 → [1, 3]`.

**Cast resolution (§4):** Zero algorithmic owners (Badger, Gigabyte, Buffer, Mr. Null) fire. When no owner or body beacon fires, the invariant structure itself stars (§4.3) investigated through the `magnifying-glass` beacon. **Prof. Quest** is cast by personality for scholarly curiosity and fluster. Solo performer; direct-contact reaction rule (§8a rule 1) assigns the flustered reaction to Quest.

---

## Room Spec

```yaml
room:
  problem: two-sum
  id: prep-arrays-two-sum
  grammar: v2.19
  publication_state: archived
  reference: one-pass hash map
  setting: key-cabinet
  settingLine: >
    Timber-panelled entry hall with a wide low free-standing open-lattice
    key cabinet, a compact four-slot input tray at floor level, an umbrella stand,
    and a far indoor arch.
  anchor:
    beacon: magnifying-glass
    performer: prof-quest
    variant: key-cabinet-hooks
    action: >
      Quest peers through the lens at stored 2 from index 1; the arriving 7
      at index 3 finds its complement to make target 9, and their tied tags reveal [1,3].
    face: >
      flustered scramble: knees bent, arms juggling lens and brush, mouth open,
      eyes and goggles turned to the tapping tags
  support: []
  witness: null
  cast:
    - prof-quest
  modifiers: []
  props:
    - id: map-bare-tag-vs-keyed-tag
      where: >
        MAP: the matching value-2 tag hangs on the visible lattice hook, with its
        small grey pouch on a short cord; the aligned input-tray marker shows its
        zero-based index 1. Previously seen 11 and 15 are not the focal tags.
        Arriving 7 is loose, not an earlier map entry.
  data:
    - group: >
        One compact input tray reads [11,2,15,7] left to right, with separate
        small zero-based index markers [0,1,2,3] aligned beneath; target 9.
        At index 3, values 11, 2, and 15 have been seen; arriving 7 finds stored 2
        from index 1 and returns [1,3].
  event_effects:
    - event: arriving 7 finds stored 2
      evidence: 2 hangs on its hook before 7 reaches the lens
      effect: the matched tags reveal zero-based answer [1,3]
  oddity: >
    the tied 2 and 7 tags swing up and tap the magnifying lens, the only
    motion in the main room
  tone:
    register: quiet-suspense
    intensity: medium
    light: >
      one pool of lamplight over the cabinet, the hall beyond in shadow,
      held-breath stillness
    deepSource: true
  rug:
    material: neutral-wool
    stripes: 1
  danger:
    complexity: O(n)
    bound: expected
    assumptions: ordinary-hash-table
    signature: continuous-green-growth-route
  locus: arrays/hashing/3
  route:
    from: arrays/hashing/2
    to: arrays/hashing/4
  distinct_from:
    - locus: arrays/hashing/2
      axes: [anchor, setting, human, oddity]
    - locus: arrays/hashing/4
      axes: [anchor, human, reaction-family]
  trap: >
    one near-flank boarded door stands ajar with tiny horned Destiny behind
    its leaf; repeated two-tag trials on short stands recede through its dim
    passage, the wrong quadratic every-pair search
  probe:
    room: the panelled entry hall with the open-lattice key cabinet and far indoor arch
    who: Quest peers at the stored 2 tag with his magnifying glass while arriving 7 taps the lens
    impossible: two tags knotted together, swinging up to tap the lens
    means: >
      one pass: at each value v check whether target - v is already stored;
      here 7 at index 3 finds 2 at index 1, so return zero-based indices [1,3];
      otherwise store v with its index
  notes: >
    Hash-map lookup IS the cabinet; zero technique rules fire, so the magnifying
    glass investigates. Direct-contact rule fired on solo cast, so Quest takes the
    reaction. Complexity O(n) is expected under average-case constant lookup.
    Density = 7: Quest, key cabinet, input tray/target, oddity, rug, danger moss, trap.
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

[SETTING] Timber-panelled entry hall with a wide low free-standing open-lattice key cabinet, a compact four-slot input tray at floor level, an umbrella stand, and a far indoor arch.

[CAST:PROF. QUEST] Prof. Quest — white-haired explorer, goggles on the forehead, giant backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi proportions.

[BEACON:magnifying-glass performed by PROF. QUEST] a dinner-plate-sized magnifying glass an inch from one structure detail mid-operation, a brush in the other hand — Quest peers through the lens at stored tag 2 as loose arriving tag 7 finds its complement to make target 9; the two tags tie together and tap the lens; flustered scramble tell: knees bent, arms juggling lens and brush, mouth open, eyes and goggles turned to the tapping tags.

[MODIFIERS] MAP: the matching value-2 tag hangs on the visible hook, with its small grey pouch on a short cord. Its aligned input-tray marker gives zero-based index 1. Earlier values 11 and 15 are subdued; arriving 7 is loose, not an earlier map entry.

[DATA] One small foreground tray reads exactly 11, 2, 15, 7 from left to right. Four smaller aligned markers directly beneath read 0, 1, 2, 3. A single target medallion reads 9. A small result tag at the tied pair reads [1,3]. The tray visibly remains unsorted.

[EFFECTS] Arriving 7 finds stored 2 on its hook; the matched tied tags reveal zero-based answer [1,3].

[ODDITY] the tied 2 and 7 tags swing up and tap the magnifying lens, the only motion in the main room

[TEXTURE] A bold wood splinter cracks the cabinet lattice beneath stored 2; a separate lifted floorboard splits on the exposed right floor. Keep the one-stripe rug intact.

[TONE] quiet suspense, medium: one pool of lamplight over the cabinet, the hall beyond in shadow, held-breath stillness. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only Quest reacts (mouth open in fluster); no other human in frame.

[RUG] Neutral undyed rug with exactly one dark-tan border stripe, underfoot and understated. No difficulty color.

[DANGER] O(n): broad green moss and foliage trace one continuous walkable floor route through the near and middle hall to the far indoor arch; a few leaves drift low. No framed runtime picture, stairs, or complexity text.

[TRAP] At the near flank, a cobwebbed boarded door stands ajar. Tiny horned Destiny peeks from behind its leaf; two short stands in the dim recess repeat different two-tag trials, the quadratic every-pair wrong turn. Keep the vignette peripheral and unlabeled.
```

---

## Verification record

- **Grammar Compliance:** Encoded strictly against Memory Room Grammar v2.19.
- **Prime Rules (§1):**
  - Walkable interior: complete wooden entry hall with hallway perspective.
  - One idea per glance: Eye lands on the key cabinet hook ($< 3$ seconds).
  - No language: Only numbers `9`, `11, 2, 15, 7`, `0, 1, 2, 3`, and result `[1, 3]`.
  - Universal objects: Key cabinet, hooks, tags, pouches, wooden tray, rug, lanterns.
  - Story beats decoration: Frozen at the exact instant arriving `7` finds stored `2`.
  - Calm density: Exactly 7 elements (at cap).
  - Inferable: Directly translates into `if target - v in seen: return [seen[target - v], i]`.
- **Adversarial QA (§13):**
  - Unsorted input prevents confusing with two-pointer sorted technique.
  - Aligned index plaques disambiguate values from indices.
  - Direct contact triggers Quest's flustered scramble reaction cleanly.

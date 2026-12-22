# Move All Zeros to End — Canonical Deep Recall Room (v3.1)

Canonical Move All Zeros to End (`prep-arrays-move-all-zeros-to-end`, Easy) room upgraded to Deep Recall v1 combining the v3.1 family marble tray (`arrays-move-all-zeros-to-end-depth-v4-2026-10-28.png`) with the old v2 pantry-run engraved-rail room (`catalog/designed/problems/pantry-run/long-arms/prep-arrays-move-all-zeros-to-end/prompt.md`). Preserves companion `arrays-move-all-zeros-to-end-solution-2-v3-2026-10-28.md`.

> **Strict minimal-text painting rule:** only raw input/output numerals appear inside the painted scene (`0`, `3`, `0`, `5`, `1`, `0`, `2` engraved original rim; live marbles `3`, `5`, `1`, `2` and dull cork plugs `0`, `0`, `0`). No words, no equations, and no captions inside the image.
> **Canonical cast:** H and Destiny follow `catalog/designed/memory-language/characters/`.

```yaml
room:
  problem: "prep-arrays-move-all-zeros-to-end"
  id: "arrays-move-all-zeros-to-end-depth-v3-2026-10-27"
  source_room_id: "prep-arrays-move-all-zeros-to-end"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/arrays-move-all-zeros-to-end-depth-v4-2026-10-28.png"
  publication_state: "published"
  domain: "Arrays · Stable in-place compaction"
  difficulty: "Easy"
  complexity:
    time: "O(n)"
    space: "O(1)"
    friction_model: >
      One linear marble tray traversed once to compact non-zeros into write slot
      w, followed by one short tail sweep back-filling [w..n-1] with zero plugs —
      zero auxiliary array allocation.
  palace_wing: "The Sunlit Linear Pantry & Workshop Runways"
  setting: "pantry-run"
  setting_line: >
    Sunlit whitewashed linear pantry with one waist-high seven-cubby cedar
    marble tray (original numerals engraved along its front lip), colored glass
    non-zero marbles and dull cork zero plugs, a sliding brass write divider w,
    a neutral one-stripe Easy jute rug, a continuous green moss aisle to a far
    sunlit archway, and an ajar boarded trap door on the near right flank.
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  learner_inference:
    problem_name_question: "How do colored marbles stay in their exact original order while every cork plug ends up trapped at the back?"
    domain_question: "Which in-place two-pass pattern compacts non-zeros stably with O(1) extra space?"
    physical_evidence: "Marbles 3, 5, 1, 2 march compactly left behind write divider w above engraved 0,3,0,5,1,0,2 while three dull cork 0 plugs fill the tail."
    reveal: "Move All Zeros to End — write-pointer compaction followed by tail zero-fill."
  depth_layout:
    foreground: >
      On the neutral one-stripe Easy jute rug rests the near edge of the
      seven-cubby tray, showing the unchanged engraved starting numerals
      0, 3, 0, 5, 1, 0, 2 left to right so the source order never disappears.
    midground: >
      H (tallest human in the cast, navy shirt, gold star badge on a chain)
      slides the last colored glass marble `2` leftward into write slot 3 right
      before the sliding brass divider, leaving earlier compacted marbles 3, 5, 1
      in exact relative order ahead of it.
    background: >
      Beyond the brass write divider sit the three remaining tail slots waiting
      for dull cork `0` plugs (back-fill sweep), while the continuous green moss
      floor aisle (O(n) time) reaches the bright sunlit pantry archway.
  implementation_sequence:
    performer: "h"
    stages:
      - zone: "foreground"
        label: "Start write pointer w at zero and scan every value"
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "w := 0; for _, v := range nums { if v != 0 {"
        visible_proof: "Colored marbles (3,5,1,2) and dull cork zero plugs (0) share the engraved source rail 0,3,0,5,1,0,2."
        handoff: "Skip zero values without advancing w; only non-zero values earn a front write slot."
      - zone: "midground"
        label: "Overwrite nums[w] with each non-zero and advance w"
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "nums[w] = v; w++ } }"
        visible_proof: "H slides marble 2 into slot 3 behind compacted marbles 3, 5, 1, preserving relative order."
        handoff: "After the scan, [3,5,1,2] occupy slots 0..3 and w points at slot 4; tail slots still hold stale copied values."
      - zone: "background"
        label: "Back-fill slots w through n-1 with zeros"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "for i := w; i < len(nums); i++ { nums[i] = 0 }"
        visible_proof: "Three dull cork 0 plugs fill slots 4, 5, 6 behind the brass divider."
        handoff: "Final tray reads [3,5,1,2,0,0,0] in place with O(1) extra space."
  worked_trace:
    input: "nums = [0, 3, 0, 5, 1, 0, 2]"
    three_stages:
      - "Scan v=0 (skip), v=3 -> nums[0]=3, w=1; v=0 (skip), v=5 -> nums[1]=5, w=2."
      - "Scan v=1 -> nums[2]=1, w=3; v=0 (skip), v=2 -> nums[3]=2, w=4 (tail slots 4..6 hold stale values!)."
      - "Zero-fill i=4,5,6 -> nums[4]=nums[5]=nums[6]=0; final [3, 5, 1, 2, 0, 0, 0]."
  causal_inference:
    visual_paradox: "Every colored marble (3,5,1,2) keeps its exact original left-to-right order inside the compact front run while dull zero plugs fill the back of the same tray — even though no spare tray exists."
    constraint_question: "Why does the second pass still have to plug zeros into the tail after every non-zero marble has been packed at the front?"
    invariant_rule: "Pass 1 overwrites nums[0..w-1] with all non-zeros in original order (leaving stale copies in nums[w..n-1]); Pass 2 overwrites nums[w..n-1] with 0 so no duplicate non-zeros remain."
    code_mapping: "for _, v := range nums { if v != 0 { nums[w] = v; w++ } }; for i := w; i < len(nums); i++ { nums[i] = 0 }"
    counterfactual:
      scenario: "What if H stopped right after Pass 1 and forgot the zero-fill loop?"
      consequence: "Stale marbles 1, 0, 2 would remain sitting in the tail, yielding corrupted [3,5,1,2,1,0,2] instead of [3,5,1,2,0,0,0]."
  extra_inferences:
    - id: "write-only-nonzero"
      question: "When does write pointer `w` advance?"
      visual_cue: "The brass divider clicks forward only when a colored marble lands — dull cork zero plugs never move it."
      rule: "Increment `w` strictly inside `if v != 0` so zeros are skipped and non-zero relative order stays intact."
      bug_prevented: "Advancing `w` on zeros or shifting elements with nested loops (O(n²))."
    - id: "why-second-loop-backfills-zero"
      question: "Why do I need a second loop `for i := w; i < len(nums); i++`?"
      visual_cue: "Copying marble `2` forward leaves stale ghosts behind the brass divider until cork `0` plugs cap the tail."
      rule: "Because Pass 1 overwrites (rather than swaps), `nums[w..n-1]` still hold old values; Pass 2 must overwrite every tail slot with `0`."
      bug_prevented: "Returning `[3,5,1,2,1,0,2]` with leftover duplicate marbles in the tail."
    - id: "safe-overwrite-invariant"
      question: "Can writing `nums[w] = v` ever clobber an unread non-zero element?"
      visual_cue: "The brass write divider always trails at or behind H's reading hand (`w <= readIndex`)."
      rule: "Every slot `< readIndex` was already read, and `w <= readIndex` always holds, so writing at `w` never destroys unread data."
      bug_prevented: "Fearfully allocating an O(n) extra array (Destiny's trap door)."
  edge_case_probes:
    - case: "All zeros: nums = [0, 0, 0]"
      trace: "Pass 1 never triggers `v != 0`, so `w` stays 0. Pass 2 fills i=0,1,2 with 0 -> `[0, 0, 0]`."
      lesson: "Starting `w = 0` handles all-zero arrays cleanly without special casing."
    - case: "No zeros: nums = [4, 1, 7]"
      trace: "Pass 1 writes each element in place and ends at `w = 3 == len(nums)`. Pass 2 executes 0 times -> `[4, 1, 7]`."
      lesson: "Loop bound `i := w; i < len(nums)` skips zero-fill cleanly when there are no zeros."
  recall_probe:
    - q: "What advances the sliding brass divider `w`?"
      a: "Only `v != 0` — write `nums[w] = v` and increment `w`; zeros are skipped."
    - q: "Why can't Pass 1 alone finish the problem?"
      a: "Pass 1 copies (doesn't swap), leaving stale values in `[w..n-1]`; Pass 2 overwrites `[w..n-1]` with `0`."
    - q: "Why can writing `nums[w] = v` never erase an unread element?"
      a: "`w <= readIndex` holds at every step, so `w` only overwrites already-inspected slots."
    - q: "What wrong turn hides behind Destiny's ajar door?"
      a: "Allocating a second O(n) array of non-zeros and copying it back instead of compacting in O(1) space."
  anchor:
    technique: "Stable write-pointer compaction plus tail zero-fill"
    performer: "h"
    action: >
      H leans over the seven-cubby cedar tray sliding the bright colored glass
      marble `2` leftward into write slot 3 just behind compacted marbles 3, 5,
      and 1, while three dull cork `0` plugs sit lined behind the brass write
      divider in the remaining tail slots.
    apparatus: >
      seven-cubby cedar marble tray with engraved original base row 0,3,0,5,1,0,2,
      colored glass non-zero marbles, dull cork zero plugs, and sliding brass
      write divider w
    expression: >
      appraising focus: one eye narrowed, slight chin tuck, head tilted toward
      the ordered marble run as his hand guides marble 2 into slot 3
  witness: null
  data:
    representation: "seven-cubby cedar tray holding colored glass marbles (non-zeros) and dull cork plugs (zeros) above engraved original numerals"
    input_sample: "nums = [0, 3, 0, 5, 1, 0, 2]"
    solution_target: "[3, 5, 1, 2, 0, 0, 0] (in-place, returns nothing)"
  visible_motion: "H slides only glass marble 2 leftward into slot 3 beside compacted marbles 3, 5, and 1; the engraved rim, earlier marbles, and tail cork plugs remain still."
  sensory_tells:
    - "A crisp glass marble clink rings softly with faint motion blur lines behind sliding marble 2."
    - "A tiny trail of dry cedar wood dust sweeps behind marble 2 across the slot groove."
  event_effects:
    - event: "Pass 1 skips zeros and packs non-zeros 3, 5, 1, 2 into slots 0..3."
      evidence: "Colored marbles sit left-to-right in original order before the brass divider."
      effect: "Write pointer w stops at slot 4 (w = 4 <= read index)."
    - event: "Pass 2 fills tail slots 4..6 after the divider."
      evidence: "Three dull cork 0 plugs cap the remaining cubbies."
      effect: "Stale copies vanish and nums finishes as [3,5,1,2,0,0,0] in O(1) extra space."
  trap:
    wrong_approach: "allocate-extra-filtered-array"
    manifestation: >
      Through an ajar weathered boarded wooden door on the near right flank,
      tiny russet chibi trap devil Destiny (tousled auburn hair, short rough
      charcoal horns, amber eyes, one small fang, ragged charcoal vest and
      trousers, worn boots, thin arrow-tipped tail) peeks slyly from darkness.
      Dimly behind him sits a cramped duplicate seven-bin shelf copying non-zeros
      outward (O(n) extra-space wrong turn).
```

---

## Annotated Whiteboard Code Trigger

```go
func moveAllZerosToEnd(nums []int) {
	w := 0                                     // Brass divider starts at slot 0
	for _, v := range nums {                   // Walk engraved rim [0,3,0,5,1,0,2] once
		if v != 0 {                            // Colored marbles advance w; cork 0s do not
			nums[w] = v
			w++
		}
	}
	for i := w; i < len(nums); i++ {           // Cork-plug sweep clears stale ghosts in [w..n-1]
		nums[i] = 0
	}
}
```

```python
def move_all_zeros_to_end(nums: list[int]) -> None:
    w = 0                                      # Brass write divider
    for v in nums:                             # Stable single pass: w <= read_index
        if v != 0:
            nums[w] = v
            w += 1
    for i in range(w, len(nums)):              # Cap tail [w..n-1] with cork 0s
        nums[i] = 0
```

---

## Render Prompt — Paste-Ready (Strict Minimal-Text Rule, Canonical Cast)

```
[STYLE] Handcrafted 1:12 scale physical miniature diorama stop-motion still — carved basswood, sculpted polymer clay, hand-blown colored glass marbles, natural matte cork, patinated antique brass, hand-woven jute. Macro 50mm prime lens, f/4 deep focus, warm daylight key from the far open passage, eye-level camera, 16:9 widescreen. Big O City stop-motion chibi proportions. No Pixar/glossy CGI, no words, no captions, no equations — raw numerals 0, 1, 2, 3, 5 only.

[SETTING] Sunlit whitewashed linear pantry workshop with one waist-high seven-cubby cedar marble tray across a sturdy workbench, a neutral one-stripe Easy jute rug underfoot, a continuous green moss corridor running straight to a bright sunlit archway, and an ajar cobwebbed boarded wooden door on the near right flank.

[CAST:H] Canonical H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human.

[BEACON:long-arms performed by H] H stands behind the seven-cubby tray with appraising focus (one eye narrowed, chin slightly tucked, tilted toward the marbles), sliding one bright colored glass marble stamped `2` leftward into cubby 4 (zero-based index 3) right behind compacted colored glass marbles `3`, `5`, `1`.

[DATA] One single seven-cubby cedar tray. Along its front wooden rim sit small engraved original numerals `0`, `3`, `0`, `5`, `1`, `0`, `2` left to right. Live state above: first four cubbies hold bright colored glass marbles reading `3`, `5`, `1`, `2` (marble `2` sliding into slot 4 with subtle blur and cedar dust); immediately after slot 4 sits a vertical sliding antique-brass divider; the last three cubbies hold three dull matte cork plugs each stamped `0`. NO second tray anywhere in the main room.

[ODDITY] All colored marbles (`3,5,1,2`) pack cleanly left in original relative order while dull cork plugs (`0,0,0`) sit capped in the tail of the SAME tray above unchanged engraved rim `0,3,0,5,1,0,2`.

[SENSORY] Crisp stop-motion motion blur and a delicate trail of dry cedar dust behind sliding glass marble `2`.

[RUG] Neutral undyed woven jute rug underfoot with EXACTLY ONE dark-tan border stripe (Easy), understated and intact.

[DANGER] O(n): one continuous broad walkable green moss route runs straight along the pantry floor into the far sunlit archway.

[TRAP] Near right flank ajar cobwebbed boarded door with canonical Destiny peeking dimly from darkness: tiny russet chibi trap devil, tousled auburn hair, short rough charcoal horns, amber eyes, one small fang, ragged charcoal vest and trousers, worn boots, thin arrow-tipped tail. Inside the dim recess sits a cramped duplicate seven-bin shelf (O(n) extra-space wrong turn).
```

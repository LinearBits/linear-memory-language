# Remove Duplicates in Place — Canonical Deep Recall Room (v3.1)

Canonical Remove Duplicates in Place (`prep-arrays-remove-duplicates-in-place`, Easy) room upgraded to Deep Recall v1 combining the v3.1 family cup shelf (`arrays-remove-duplicates-in-place-depth-v5-2026-10-28.png`) with the old v2 brick-pantry prefix-stop cues (`catalog/designed/problems/pantry-run/long-arms/prep-arrays-remove-duplicates-in-place/prompt.md`). Consolidates duplicate `arrays-remove-duplicates-in-place-depth-v3-2026-10-27.md` while preserving companion `arrays-remove-duplicates-in-place-solution-2-v3-2026-10-28.md`.

> **Strict minimal-text painting rule:** only raw input/output numerals appear inside the painted scene (`1`, `1`, `2`, `3`, `3`, `3`, `5`, `5` engraved base row; live prefix cups `1`, `2`, `3`, `5`; ratcheted wooden stop stamped `4`). No words, no equations, and no captions inside the image.
> **Canonical cast:** Ness and Destiny follow `catalog/designed/memory-language/characters/`.

```yaml
room:
  problem: "prep-arrays-remove-duplicates-in-place"
  id: "arrays-remove-duplicates-in-place-depth-v4-2026-10-28"
  source_room_id: "prep-arrays-remove-duplicates-in-place"
  grammar: "v3.1"
  asset_version: "v6"
  reviewed_preview_asset: "/assets/memory-scene-previews/arrays-remove-duplicates-in-place-depth-v5-2026-10-28.png"
  publication_state: "published"
  domain: "Arrays · Sorted two-pointer compaction"
  difficulty: "Easy"
  complexity:
    time: "O(n)"
    space: "O(1)"
    friction_model: >
      One sorted cup shelf scanned once comparing each cup only to its left
      neighbor; a wooden prefix stop marks the returned count w while stale tail
      cups stay put with zero extra allocation.
  palace_wing: "The Sunlit Linear Pantry & Workshop Runways"
  setting: "pantry-run"
  setting_line: >
    Sunlit linear pantry workshop with one waist-high eight-slot cedar cup shelf
    (sorted original numerals 1,1,2,3,3,3,5,5 engraved beneath), distinct pattern
    ceramic cups grouped by value, separate brass read and write clips, a wooden
    prefix stop ratcheted after slot 4, a neutral one-stripe Easy jute rug, a
    continuous green moss aisle to a far sunlit archway, and an ajar boarded
    trap hatch on the near right flank.
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  learner_inference:
    problem_name_question: "Why does Ness ignore duplicate neighbor cups and ratchet a wooden stop stamped 4 while four stale cups stay on the right?"
    domain_question: "Which in-place pattern deduplicates a sorted array in O(n) time and O(1) extra space?"
    physical_evidence: "Equal values stand side-by-side above engraved 1,1,2,3,3,3,5,5; only first-of-group cups 1,2,3,5 sit before the ratcheted stop stamped 4."
    reveal: "Remove Duplicates in Place — compare nums[i] != nums[i-1], write at w, return w."
  depth_layout:
    foreground: >
      On the neutral one-stripe Easy jute rug sits the front edge of the
      eight-slot shelf engraved with the non-decreasing source row
      1, 1, 2, 3, 3, 3, 5, 5 so the sorted grouping invariant is unmistakable.
    midground: >
      Ness (teen detective, long dark curls, black jacket, gold badge) moves
      the first cup of the final new group (`5`, from slot 6) leftward into
      write slot 3 behind settled unique cups `1`, `2`, `3`; the brass clips
      mark read index `i` and write index `w`.
    background: >
      A carved wooden prefix stop stamped `4` ratchets down immediately after
      slot 3 (marking the returned prefix length `w = 4`), while four stale
      tail cups stay physically present behind the stop; green moss leads O(n)
      to the sunlit archway.
  implementation_sequence:
    performer: "ness"
    stages:
      - zone: "foreground"
        label: "Guard empty input before starting w at 1"
        height_ratio: 0.44
        width_ratio: 0.44
        code_mapping: "if len(nums) == 0 { return 0 }; w := 1; for i := 1; i < len(nums); i++ {"
        visible_proof: "The non-empty sorted shelf fixes cup 1 at index 0 as guaranteed unique; both read and write clips start at index 1."
        handoff: "Return 0 immediately on an empty slice so w is never wrongly returned as 1."
      - zone: "midground"
        label: "Copy only when current cup differs from left neighbor"
        height_ratio: 0.72
        width_ratio: 0.72
        code_mapping: "if nums[i] != nums[i-1] { nums[w] = nums[i]; w++ }"
        visible_proof: "Repeated adjacent cups (1, 3, 3, 5) stay unmoved; Ness writes only first-of-group cups 2, 3, and 5 into slots 1, 2, and 3."
        handoff: "Sorted input guarantees all duplicates are adjacent, eliminating any hash set."
      - zone: "background"
        label: "Leave stale tail in place and return length w"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "return w"
        visible_proof: "The wooden prefix stop stamped 4 drops after slot 3 while four stale cups stay on the shelf."
        handoff: "Return w = 4 (count of distinct prefix elements), never w - 1."
  worked_trace:
    input: "nums = [1, 1, 2, 3, 3, 3, 5, 5]"
    three_stages:
      - "len>0 -> w=1. i=1 (1==1 skip); i=2 (2!=1) -> nums[1]=2, w=2; i=3 (3!=2) -> nums[2]=3, w=3."
      - "i=4 (3==3 skip); i=5 (3==3 skip); i=6 (5!=3) -> nums[3]=5, w=4."
      - "i=7 (5==5 skip). Loop ends -> prefix [1,2,3,5], stale tail ignored, return w = 4."
  causal_inference:
    visual_paradox: "A wooden stop stamped 4 drops cleanly across the eight-cup shelf, sealing four unique cups (1,2,3,5) in front while four leftover cups remain untouched behind it — with no cup thrown away and no hash set in sight."
    constraint_question: "Why does Ness only compare each cup with its immediate left neighbor instead of checking a seen cabinet, and why must the stop say 4 instead of 3?"
    invariant_rule: "Because nums is sorted, identical values are always adjacent. After guarding len==0, slot 0 is always unique (w=1); every transition nums[i] != nums[i-1] copies one new distinct value into nums[w] and increments w, so w equals the final unique prefix length."
    code_mapping: "if len(nums)==0 { return 0 }; w:=1; for i:=1; i<len(nums); i++ { if nums[i]!=nums[i-1] { nums[w]=nums[i]; w++ } }; return w"
    counterfactual:
      scenario: "What if the input array were unsorted, like [3, 1, 3, 2]?"
      consequence: "Comparing only nums[i] != nums[i-1] would treat the second 3 as distinct and fail to deduplicate."
  extra_inferences:
    - id: "empty-guard-before-w1"
      question: "Why guard `if len(nums) == 0 { return 0 }` before `w := 1`?"
      visual_cue: "Destiny reaches into an empty rail behind the ajar hatch where no first cup exists to seed slot 0."
      rule: "Without the guard, an empty slice would skip the loop and wrongly return `w = 1`."
      bug_prevented: "Returning `1` instead of `0` on empty input `[]`."
    - id: "compare-adjacent-sorted"
      question: "Why compare `nums[i] != nums[i-1]` instead of using a hash set?"
      visual_cue: "Every matching cup group stands physically glued side-by-side along the sorted shelf — zero key cabinet needed."
      rule: "Sorted order puts all duplicates adjacent, letting one O(1)-space neighbor check replace an O(n) set."
      bug_prevented: "Wasting O(n) space on a seen set or forgetting that `nums[i] != nums[w-1]` / `nums[i-1]` only works on sorted input."
    - id: "write-at-w-return-w"
      question: "Should I return `w` or `w - 1`, and do I delete the tail?"
      visual_cue: "The ratcheted wooden prefix stop drops AFTER the fourth cup and is stamped `4`, leaving the four stale tail cups physically on the shelf."
      rule: "Because `w` points one past the last written unique index (0-based), `w` IS the count `k` to return; ignore slots `>= w`."
      bug_prevented: "Off-by-one returning `w - 1` (`3`) or wasting O(n²) shifting/deleting tail elements."
  edge_case_probes:
    - case: "Empty slice: nums = []"
      trace: "Initial guard `len(nums) == 0` triggers immediately and returns `0`."
      lesson: "Always check empty input before initializing `w = 1`."
    - case: "All identical: nums = [7, 7, 7]"
      trace: "`w = 1`. Both `i = 1` and `i = 2` see `7 == 7` and skip. Returns `w = 1`, prefix `[7]`."
      lesson: "Slot 0 seeds the single unique element cleanly."
  recall_probe:
    - q: "Why do both `w` and `i` start at `1` instead of `0`?"
      a: "After guarding `len == 0`, index `0` is always the first unique element, so the first write slot for a new value is `1`."
    - q: "Why is no hash cabinet needed here (unlike Two Sum)?"
      a: "The input is sorted, so duplicates are always adjacent — compare `nums[i] != nums[i-1]` in O(1) space."
    - q: "Why does the ratcheted wooden stop read `4` instead of `3`?"
      a: "`w` points to the next write slot (index 4), which equals the count `k = 4` of unique prefix elements `[1,2,3,5]`."
    - q: "What wrong turns hide behind Destiny's ajar hatch?"
      a: "Reaching into an empty rail with no `len == 0` guard, or physically deleting/shifting duplicate cups left in O(n²) time."
  anchor:
    technique: "Sorted adjacent comparison with write pointer and prefix stop"
    performer: "ness"
    action: >
      Ness leans along the eight-cup sorted shelf placing the first `5` cup
      (from slot 6) into write slot 3 right before the wooden prefix stop
      stamped `4`, while identical neighbor cups stay grouped and four stale
      cups remain undisturbed behind the stop.
    apparatus: >
      eight-slot cedar cup shelf with engraved sorted base row 1,1,2,3,3,3,5,5,
      brass read and write clips, and wooden prefix stop stamped 4
    expression: >
      investigative intent: brows drawn, head craned toward the first-of-group
      cup boundary, leaning smoothly as the wooden stop clicks down
  witness: null
  data:
    representation: "eight sorted numbered ceramic cups on one shelf above engraved original numerals, divided by a wooden prefix stop stamped 4"
    input_sample: "nums = [1, 1, 2, 3, 3, 3, 5, 5]"
    solution_target: "return 4; unique prefix [1, 2, 3, 5]"
  visible_motion: "Ness slides only the first `5` cup leftward into slot 3 as the wooden stop stamped 4 ratchets down behind it; duplicate neighbors and the four stale tail cups stay still."
  sensory_tells:
    - "A muted ceramic shelf click rings as cup 5 settles into slot 3."
    - "Fine pale pantry dust puffs upward beneath the ratcheted wooden stop stamped 4."
  event_effects:
    - event: "Adjacent duplicates 1==1, 3==3, 3==3, and 5==5 are skipped."
      evidence: "Only first-of-group cups 1, 2, 3, and 5 are written forward."
      effect: "Unique prefix [1,2,3,5] fills slots 0..3."
    - event: "Write pointer reaches 4 after writing cup 5 at index 3."
      evidence: "The wooden prefix stop stamped 4 drops after slot 3 while stale tail cups stay visible."
      effect: "Return 4 without shrinking or allocating a second shelf."
  trap:
    wrong_approach: "missing-empty-guard-or-shift-delete"
    manifestation: >
      Through a slightly ajar weathered boarded hatch on the near right flank,
      tiny russet chibi trap devil Destiny (tousled auburn hair, short rough
      charcoal horns, amber eyes, one small fang, ragged charcoal vest and
      trousers, worn boots, thin arrow-tipped tail) peeks slyly beside an empty
      rail where he reaches for a nonexistent cup 0 (missing `len == 0` guard)
      and a shelf shifting cups left repeatedly (O(n²) wrong turn).
```

---

## Annotated Whiteboard Code Trigger

```go
func removeDuplicatesInPlace(nums []int) int {
	if len(nums) == 0 {                         // Destiny's empty-rail hatch guard!
		return 0
	}
	w := 1                                      // Slot 0 is guaranteed unique; start clips at 1
	for i := 1; i < len(nums); i++ {            // Sorted shelf: compare left neighbor only
		if nums[i] != nums[i-1] {
			nums[w] = nums[i]
			w++
		}
	}
	return w                                    // Ratcheted wooden stop stamped 4 (stale tail ignored)
}
```

```python
def removeDuplicatesInPlace(nums: list[int]) -> int:
    if len(nums) == 0:                          # Empty rail returns 0 before setting w = 1
        return 0
    w = 1
    for i in range(1, len(nums)):
        if nums[i] != nums[i - 1]:              # Adjacent check works because input is sorted
            nums[w] = nums[i]
            w += 1
    return w                                    # Prefix length k, never w - 1
```

---

## Render Prompt — Paste-Ready (Strict Minimal-Text Rule, Canonical Cast)

```
[STYLE] Handcrafted 1:12 scale physical miniature diorama stop-motion still — carved basswood, sculpted polymer clay, glazed ceramic miniature cups, patinated antique brass, hand-woven jute. Macro 50mm prime lens, f/4 deep focus, warm pantry daylight key, eye-level camera, 16:9 widescreen. Big O City stop-motion chibi proportions. No Pixar/glossy CGI, no words, no captions, no equations — raw numerals 1, 2, 3, 4, 5 only.

[SETTING] Sunlit whitewashed linear pantry workshop with one waist-high eight-slot cedar cup shelf, a neutral one-stripe Easy jute rug underfoot, a continuous green moss corridor leading straight to a bright sunlit archway, and an ajar cobwebbed boarded wooden hatch on the near right flank.

[CAST:NESS] Canonical Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions.

[BEACON:long-arms performed by NESS] Ness leans behind the eight-cup shelf with investigative intent (brows drawn, head craned), guiding the first ceramic cup stamped `5` (from slot 7) leftward into slot 4 between a small brass write clip and read clip.

[DATA] One single eight-slot cedar shelf. Along its lower wooden lip sit small engraved sorted original numerals `1`, `1`, `2`, `3`, `3`, `3`, `5`, `5` left to right. Live ceramic cups above: slots 1..4 show the compact distinct prefix `1`, `2`, `3`, `5`; immediately after slot 4 sits a vertical ratcheted wooden prefix stop clearly stamped `4`; slots 5..8 behind the stop still visibly hold four stale leftover ceramic cups (`3`, `3`, `5`, `5`). NO second shelf anywhere in the main room.

[ODDITY] A wooden prefix stop stamped `4` ratchets down on its own right after the four distinct cups (`1,2,3,5`), leaving four untouched leftover cups physically sitting behind it.

[SENSORY] Subtle ceramic click vibration and a small puff of pale pantry dust shifting beneath the dropping wooden stop stamped `4`.

[RUG] Neutral undyed woven jute rug underfoot with EXACTLY ONE dark-tan border stripe (Easy), understated and intact.

[DANGER] O(n): one continuous broad walkable green moss route runs along the pantry floor straight to the far sunlit archway.

[TRAP] Near right flank ajar cobwebbed boarded hatch with canonical Destiny peeking dimly from darkness: tiny russet chibi trap devil, tousled auburn hair, short rough charcoal horns, amber eyes, one small fang, ragged charcoal vest and trousers, worn boots, thin arrow-tipped tail, reaching slyly toward a bare empty miniature rail (missing empty guard).
```

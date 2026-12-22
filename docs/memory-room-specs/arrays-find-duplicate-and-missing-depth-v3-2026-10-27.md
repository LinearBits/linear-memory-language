# Find Duplicate and Missing — Canonical Deep Recall Room (v3.1)

Canonical Find Duplicate and Missing (`prep-arrays-find-duplicate-and-missing`, **Easy** — synced with `problems.json`) room upgraded to Deep Recall v1 combining the v3.1 family team-shirt sorting bench (`arrays-find-duplicate-and-missing-depth-v7-2026-10-28.png`) with the old v2 `byte-switches` cues (`catalog/designed/problems/pantry-run/byte-switches/prep-arrays-find-duplicate-and-missing/prompt.md`). Preserves companion `arrays-find-duplicate-and-missing-solution-2-v3-2026-10-28.md`.

> **Strict minimal-text painting rule:** only raw input/output numerals appear inside the painted scene (`1`, `2`, `3`, `4`, `5` — delivered `[3,1,3,4,5]` and expected `[1,2,3,4,5]`; surviving tokens `3` and `2`). No XOR words, no equations, and no captions inside the image.
> **Canonical cast:** Bruno (Black bald muscular man, deep brown skin, full beard, black `"UNO"` tee) and Destiny follow `catalog/designed/memory-language/characters/`.

```yaml
room:
  problem: "prep-arrays-find-duplicate-and-missing"
  id: "arrays-find-duplicate-and-missing-depth-v3-2026-10-27"
  source_room_id: "prep-arrays-find-duplicate-and-missing"
  grammar: "v3.1"
  asset_version: "v8"
  reviewed_preview_asset: "/assets/memory-scene-previews/arrays-find-duplicate-and-missing-depth-v7-2026-10-28.png"
  publication_state: "test"
  domain: "Arrays · Bit manipulation (XOR split)"
  difficulty: "Easy"
  complexity:
    time: "O(n)"
    space: "O(1)"
    friction_model: >
      One linear sorting bench traversed in constant-space passes: XOR cancels
      matching expected and delivered shirts, rightmost set bit splits the two
      survivors into opposite trays, and one quick check tells duplicate from missing.
  palace_wing: "The Sunlit Linear Pantry & Workshop Runways"
  setting: "pantry-run"
  setting_line: >
    Sunlit whitewashed linear pantry workshop with one cedar team-shirt sorting
    bench displaying expected plaques [1,2,3,4,5] above delivered jerseys
    [3,1,3,4,5], a brass toggle split rail separating survivor trays 3 and 2,
    a neutral one-stripe Easy jute rug, a continuous green moss aisle to a far
    sunlit archway, and an ajar boarded trap door on the near right flank.
  temporal_mode: "three-zone-depth"
  style_mode: "hybrid-lore"
  learner_inference:
    problem_name_question: "Why do matching expected and delivered shirts vanish in pairs, leaving only 3 and 2 — and why must Bruno check the delivered row once more at the end?"
    domain_question: "Which O(n)-time, O(1)-space bitwise pattern finds both the duplicate and the missing number in 1..n?"
    physical_evidence: "Two delivered `3` shirts and zero delivered `2` shirt oppose expected `1..5`; split rail separates surviving tokens `3` and `2`, and Bruno matches `3` against the delivered row."
    reveal: "Find Duplicate and Missing — XOR all leaves d^m; split by xorAll & -xorAll; verify which survivor is in nums."
  depth_layout:
    foreground: >
      On the neutral one-stripe Easy jute rug sits the front edge of the
      sorting bench with delivered jerseys stamped 3, 1, 3, 4, 5 paired below
      expected template plaques stamped 1, 2, 3, 4, 5.
    midground: >
      Bruno (Black bald muscular man with deep brown skin, full beard, black
      `UNO` tee) pulls the brass toggle rail splitting the two unmatched
      survivors into separate trays — `3` in one bucket and `2` in the other —
      after identical pairs (`1, 3, 4, 5`) cancel away.
    background: >
      Looking back at the doubled delivered `3` jersey confirms `3` is the
      duplicate and `2` is the missing number -> `(3, 2)`; continuous green
      moss leads O(n) toward the bright sunlit archway.
  implementation_sequence:
    performer: "bruno"
    stages:
      - zone: "foreground"
        label: "XOR 1..n with all values in nums to get dup ^ missing"
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "xorAll := 0; for i := 1; i <= n; i++ { xorAll ^= i }; for _, v := range nums { xorAll ^= v }"
        visible_proof: "Matching expected (1,3,4,5) and delivered (1,3,4,5) cancel pairwise, leaving only 3 ^ 2."
        handoff: "Duplicate appears 3 times (odd -> stays), missing appears 1 time (odd -> stays), all others 2 times (even -> 0)."
      - zone: "midground"
        label: "Split both sets by rightmost set bit of xorAll"
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "rightBit := xorAll & -xorAll; x, y := 0, 0; // XOR 1..n and nums by bit!=0 into x vs y"
        visible_proof: "The brass toggle split rail routes survivor `3` (bit set) and survivor `2` (bit clear) into opposite trays."
        handoff: "Since dup != missing, xorAll is nonzero, so `xorAll & -xorAll` isolates a bit where dup and missing MUST disagree."
      - zone: "background"
        label: "Scan nums once to decide which survivor is the duplicate"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "for _, v := range nums { if v == x { return x, y } }; return y, x"
        visible_proof: "Doubled jersey `3` visibly sits on the delivered row, proving `3` is duplicate and `2` is missing."
        handoff: "Return (3, 2) in exact (duplicate, missing) order in O(n) time and O(1) space."
  worked_trace:
    input: "nums = [3, 1, 3, 4, 5] (n = 5, expected 1..5)"
    three_stages:
      - "XOR 1..5 ^ nums: 1,4,5 cancel, two 3s cancel leaving one 3 and one 2 -> xorAll = 3 ^ 2 = 1 (binary 001)."
      - "rightBit = 1 & -1 = 1. Bit-1 bucket (1,3,5 ^ 3,1,3,5) -> x = 3. Bit-0 bucket (2,4 ^ 4) -> y = 2."
      - "Check x=3 in nums -> FOUND! Return (duplicate=3, missing=2)."
  causal_inference:
    visual_paradox: "Two delivered `3` jerseys and zero `2` jerseys leave tokens `3` and `2` sitting completely unlabeled in opposite trays after XOR cancellation — so Bruno cannot tell which is duplicate until he glances back at the delivered row."
    constraint_question: "Why does `xorAll & -xorAll` guarantee splitting `dup` and `missing` into opposite trays, and why is the final scan over `nums` mandatory?"
    invariant_rule: "Because dup != missing, `xorAll = dup ^ missing != 0`, so its lowest set bit `xorAll & -xorAll` is 1 in one and 0 in the other. Bucketing both 1..n and nums by that bit cancels all normal numbers within their own bucket, leaving `{x, y} = {dup, missing}`; one membership scan identifies which is duplicate."
    code_mapping: "rightBit := xorAll & -xorAll; /* XOR 1..n & nums into x, y */; for _, v := range nums { if v == x { return x, y } }; return y, x"
    counterfactual:
      scenario: "What if Bruno returned `(x, y)` blindly without checking whether `x` appears in `nums`?"
      consequence: "Whenever the missing number happens to have the split bit set instead of the duplicate, he would return `(missing, duplicate)` — completely backwards."
  extra_inferences:
    - id: "odd-vs-even-counts"
      question: "Why does XORing `1..n` with `nums` leave `dup ^ missing`?"
      visual_cue: "Normal values (`1, 4, 5`) pair up twice and vanish; duplicate `3` appears 3 times (one leftover!) and missing `2` appears 1 time (one leftover!)."
      rule: "XOR cancels pairs (`a ^ a = 0`), leaving only odd-count values: `dup` (3 total) and `missing` (1 total)."
      bug_prevented: "Confusing XOR sum with arithmetic sum overflow bugs."
    - id: "lowest-set-bit-partition"
      question: "How does `rightBit := xorAll & -xorAll` separate `x` and `y`?"
      visual_cue: "The brass toggle split rail physically routes odd/bit-set token `3` left and bit-clear token `2` right into separate bowls."
      rule: "Two's-complement `xorAll & -xorAll` keeps the single lowest `1`-bit where `dup` and `missing` differ, guaranteeing they land in different buckets."
      bug_prevented: "Trying to divide or mask with an arbitrary bit that might be `0` in `xorAll`."
    - id: "verify-duplicate-order"
      question: "Why run a final `for _, v := range nums { if v == x { return x, y } }` loop?"
      visual_cue: "Two bare survivor tokens (`3` and `2`) look symmetric until Bruno points at the doubled `3` jersey sitting on the delivered bench."
      rule: "XOR is symmetric (`d ^ m == m ^ d`), so membership testing determines exact `(duplicate, missing)` return order."
      bug_prevented: "Returning `(2, 3)` swapped backwards (Destiny's trap door)."
  edge_case_probes:
    - case: "Minimum size: nums = [1, 1] (n = 2)"
      trace: "xorAll = (1^2)^(1^1) = 2 (binary 10). rightBit=2. Buckets give x=2, y=1. Check 2 in [1,1] -> false -> returns (1, 2)."
      lesson: "Notice `x = 2` is missing here, proving why the final membership scan is essential!"
    - case: "Swapped bucket case: nums = [2, 2] (n = 2)"
      trace: "xorAll = (1^2)^(2^2) = 1. x=1, y=2. 1 not in [2,2] -> returns (2, 1)."
      lesson: "Works identically whether duplicate is larger or smaller than missing."
  recall_probe:
    - q: "After XORing `1..n` and `nums`, how many times was `dup` vs `missing` XORed in total?"
      a: "`dup` 3 times (stays once), `missing` 1 time (stays once), every other value 2 times (cancels to 0)."
    - q: "What does `xorAll & -xorAll` isolate?"
      a: "The rightmost set bit of `dup ^ missing`, guaranteed to be 1 in one survivor and 0 in the other."
    - q: "Why can't you just `return x, y` without scanning `nums`?"
      a: "XOR cannot tell which survivor was duplicated vs. missing — e.g. `[1,1]` lands missing `2` in `x`!"
    - q: "What wrong turn hides behind Destiny's ajar door?"
      a: "Returning `(missing, duplicate)` backwards (or allocating an O(n) seen set instead of O(1) XOR)."
  anchor:
    technique: "XOR cancellation, rightmost-set-bit partition, duplicate verification"
    performer: "bruno"
    action: >
      Bruno (steady wide stance, black `UNO` tee) pulls the brass toggle rail
      splitting unmatched tokens `3` and `2` into opposite trays while glancing
      back at the doubled delivered `3` jersey to confirm `(3, 2)`.
    apparatus: >
      cedar team-shirt sorting bench with expected plaques [1,2,3,4,5],
      delivered jerseys [3,1,3,4,5], brass toggle split rail, and two survivor
      trays holding tokens 3 and 2
    expression: >
      steady strength: feet wide, chin level, warm focused certainty eyeing
      survivor 3 beside the doubled delivered jersey
  witness: null
  data:
    representation: "expected template plaques 1..5 above delivered jerseys 3,1,3,4,5, brass split rail, and two wooden survivor trays"
    input_sample: "nums = [3, 1, 3, 4, 5]"
    solution_target: "(3, 2) (duplicate 3, missing 2)"
  visible_motion: "Bruno rocks only the brass toggle split rail separating tokens `3` and `2` into opposite trays; the jerseys and plaques stay still."
  sensory_tells:
    - "The brass toggle rail vibrates gently with a subtle stop-motion shiver."
    - "Tiny cotton jersey lint motes float above the two survivor trays."
  event_effects:
    - event: "Expected 1..5 and delivered [3,1,3,4,5] cancel matching pairs."
      evidence: "Tokens 1, 4, 5 and one pair of 3s neutralize, leaving only 3 and 2."
      effect: "rightBit splits 3 into bucket x and 2 into bucket y."
    - event: "Verify whether x=3 appears in delivered nums."
      evidence: "Two delivered `3` jerseys hang on the bench; zero `2` jerseys hang."
      effect: "Return (3, 2) in exact (duplicate, missing) order in O(n) time and O(1) space."
  trap:
    wrong_approach: "swap-missing-and-duplicate-or-allocate-seen-set"
    manifestation: >
      Through an ajar weathered boarded wooden door on the near right flank,
      tiny russet chibi trap devil Destiny (tousled auburn hair, short rough
      charcoal horns, amber eyes, one small fang, ragged charcoal vest and
      trousers, worn boots, thin arrow-tipped tail) peeks slyly offering two
      swapped phantom `2` jerseys beside an empty `3` hook (swapped order and
      O(n) seen-set wrong turns).
```

---

## Annotated Whiteboard Code Trigger

```go
func findDuplicateAndMissing(nums []int) (int, int) {
	n, xorAll := len(nums), 0
	for i := 1; i <= n; i++ { xorAll ^= i }    // Cancel expected 1..n...
	for _, v := range nums { xorAll ^= v }     // ...against delivered [3,1,3,4,5] -> dup^missing
	rightBit := xorAll & -xorAll               // Brass split rail: lowest differing bit
	x, y := 0, 0
	for i := 1; i <= n; i++ {
		if i&rightBit != 0 { x ^= i } else { y ^= i }
	}
	for _, v := range nums {
		if v&rightBit != 0 { x ^= v } else { y ^= v }
	}
	for _, v := range nums {                   // Mandatory scan! Check doubled jersey 3!
		if v == x { return x, y }
	}
	return y, x                                // (3, 2)
}
```

```python
def findDuplicateAndMissing(nums: list[int]) -> tuple[int, int]:
    n, xorAll = len(nums), 0
    for i in range(1, n + 1):
        xorAll ^= i
    for v in nums:
        xorAll ^= v
    rightBit = xorAll & -xorAll
    x, y = 0, 0
    for i in range(1, n + 1):
        if i & rightBit: x ^= i
        else: y ^= i
    for v in nums:
        if v & rightBit: x ^= v
        else: y ^= v
    return (x, y) if x in nums else (y, x)
```

---

## Render Prompt — Paste-Ready (Strict Minimal-Text Rule, Canonical Cast)

```
[STYLE] Handcrafted 1:12 scale physical miniature diorama stop-motion still — carved basswood, sculpted polymer clay, miniature stitched cotton team jerseys, patinated antique brass, hand-woven jute. Macro 50mm prime lens, f/4 deep focus, warm sunlit pantry daylight key, eye-level camera, 16:9 widescreen. Big O City stop-motion chibi proportions. No Pixar/glossy CGI, no words, no equations, no captions — raw numerals 1, 2, 3, 4, 5 only (plus canonical "UNO" on Bruno's tee).

[SETTING] Sunlit whitewashed linear pantry workshop with one waist-high cedar team-shirt sorting bench, a neutral one-stripe Easy jute rug underfoot, a continuous green moss corridor straight to a bright sunlit archway, and an ajar cobwebbed boarded wooden door on the near right flank.

[CAST:BRUNO] Canonical Bruno — Black bald muscular man with deep brown skin, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions.

[BEACON:byte-switches performed by BRUNO] Bruno stands centered in a wide steady stance pulling a central antique-brass toggle split rail that routes two bare wooden survivor tokens — `3` into the left bowl and `2` into the right bowl — while glancing decisively toward the doubled `3` jerseys on the bench.

[DATA] Along the back rail of the bench sit five expected template wooden plaques stamped `1`, `2`, `3`, `4`, `5` left to right. Directly in front lie five folded miniature jerseys showing delivered values: `3`, `1`, `3`, `4`, `5` (two visible `3` jerseys, NO `2` jersey anywhere!). In the foreground sit two small hammered brass survivor bowls holding tokens `3` (left) and `2` (right).

[ODDITY] Expected row shows `2` with no delivered `2` jersey while two `3` jerseys arrive; after matched values cancel across the toggle rail, unlabeled survivors `3` and `2` drop into opposite bowls awaiting Bruno's check.

[SENSORY] Subtle brass toggle-rail vibration and tiny drifting cotton jersey lint motes above the survivor bowls.

[RUG] Neutral undyed woven jute rug underfoot with EXACTLY ONE dark-tan border stripe (Easy), understated and intact.

[DANGER] O(n): one continuous broad walkable green moss route runs straight to the far sunlit archway.

[TRAP] Near right flank ajar cobwebbed boarded door with canonical Destiny peeking dimly from darkness: tiny russet chibi trap devil, tousled auburn hair, short rough charcoal horns, amber eyes, one small fang, ragged charcoal vest and trousers, worn boots, thin arrow-tipped tail, slyly holding two phantom `2` tags beside an empty `3` hook (swapped answer wrong turn).
```

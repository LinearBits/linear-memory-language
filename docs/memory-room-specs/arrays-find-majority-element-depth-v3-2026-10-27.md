# Find Majority Element — Canonical Deep Recall Room (v3.1)

Canonical Find Majority Element (`prep-arrays-find-majority-element`, Easy) room upgraded to Deep Recall v1 combining the v3.1 family ballot table (`arrays-find-majority-element-depth-v4-2026-10-28.png`) with the old v2 vote-cancellation pantry cues (`catalog/designed/problems/pantry-run/magnifying-glass/prep-arrays-find-majority-element/prompt.md`). Preserves companion `arrays-find-majority-element-solution-2-v3-2026-10-28.md`.

> **Strict minimal-text painting rule:** only raw input/output numerals appear inside the painted scene (`2`, `2`, `1`, `1`, `1`, `2`, `2` ballot tokens; `2` surviving token). No words, no equations, and no captions inside the image.
> **Canonical cast:** Tya and Destiny follow `catalog/designed/memory-language/characters/`.

```yaml
room:
  problem: "prep-arrays-find-majority-element"
  id: "arrays-find-majority-element-depth-v3-2026-10-27"
  source_room_id: "prep-arrays-find-majority-element"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/arrays-find-majority-element-depth-v4-2026-10-28.png"
  publication_state: "published"
  domain: "Arrays · Boyer–Moore voting"
  difficulty: "Easy"
  complexity:
    time: "O(n)"
    space: "O(1)"
    friction_model: >
      One linear ballot table scanned once with just two scalar trackers
      (candidate and balance count) — opposing votes cancel in pairs into one
      brass discard bowl, avoiding any O(n) frequency cabinet.
  palace_wing: "The Sunlit Linear Pantry & Workshop Runways"
  setting: "pantry-run"
  setting_line: >
    Sunlit whitewashed linear pantry workshop with one waist-high cedar ballot
    table holding seven felt tokens [2,2,1,1,1,2,2] (pink 2s and blue 1s), one
    central brass pair-discard bowl, one far brass survivor bowl holding a
    single pink 2, a neutral one-stripe Easy jute rug, a continuous green moss
    aisle to a far sunlit archway, and an ajar boarded trap door on the near
    right flank.
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  learner_inference:
    problem_name_question: "How can Tya drop opposing pink 2 and blue 1 ballots into the discard bowl and still guarantee the true majority survives without counting every color?"
    domain_question: "Which O(n)-time, O(1)-space algorithm finds a guaranteed strict majority (> n/2)?"
    physical_evidence: "Seven tokens [2,2,1,1,1,2,2] cancel in unequal pairs (2 vs 1) inside the middle bowl; one lone pink 2 survives in the far bowl with zero frequency map."
    reveal: "Find Majority Element — Boyer–Moore voting (reset cand at count==0; +1 match, -1 rival)."
  depth_layout:
    foreground: >
      On the neutral one-stripe Easy jute rug stands the near edge of the
      ballot table displaying the straight seven-token row: pink `2`, pink `2`,
      blue `1`, blue `1`, blue `1`, pink `2`, pink `2` left to right.
    midground: >
      Tya (small girl, high ponytail, pink hoodie open over a white `T` tee)
      drops exactly one opposing pair — one pink `2` felt token and one blue
      `1` felt token — together into the central brass pair-discard bowl.
    background: >
      In the far brass survivor bowl sits one lone surviving pink `2` token
      after three unequal cancellations; green moss leads O(n) to the bright
      sunlit archway.
  implementation_sequence:
    performer: "tya"
    stages:
      - zone: "foreground"
        label: "Seed a new candidate whenever balance count is zero"
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "count, cand := 0, 0; for _, v := range nums { if count == 0 { cand = v }"
        visible_proof: "Ballot tokens arrive one by one from the straight row [2,2,1,1,1,2,2]; an empty balance picks the newcomer."
        handoff: "Resetting cand at count == 0 lets the next `if v == cand` immediately bump count to 1."
      - zone: "midground"
        label: "Match adds a vote; rival cancels a vote"
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "if v == cand { count++ } else { count-- }"
        visible_proof: "Tya drops one opposing pink 2 and blue 1 together into the brass discard bowl."
        handoff: "Deleting equal numbers of majority and non-majority ballots never breaks a strict > n/2 majority."
      - zone: "background"
        label: "Return the lone surviving candidate"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "return cand"
        visible_proof: "One pink 2 token remains standing in the far brass survivor bowl."
        handoff: "Because the problem guarantees a majority exists, no second verification pass is needed."
  worked_trace:
    input: "nums = [2, 2, 1, 1, 1, 2, 2]"
    three_stages:
      - "v=2 (count 0->cand=2, 1); v=2 (count=2); v=1 (rival cancels -> count=1)."
      - "v=1 (count=0); v=1 (count 0->cand=1, 1); v=2 (rival cancels -> count=0)."
      - "v=2 (count 0->cand=2, 1). Loop ends -> return cand = 2."
  causal_inference:
    visual_paradox: "Opposing pink 2 and blue 1 ballots keep destroying each other in equal pairs into the brass bowl with no tally sheet anywhere — yet the true majority (pink 2) still emerges alone in the far survivor bowl."
    constraint_question: "Why can deleting opposing votes never erase the majority, and why must `cand = v` run right BEFORE the `if v == cand` check?"
    invariant_rule: "Whenever a strict majority (> n/2) exists, canceling any two distinct elements reduces the majority count by at most 1 and total count by 2, keeping the majority strictly dominant. Setting `cand = v` when `count == 0` ensures the new candidate starts with `count = 1`."
    code_mapping: "if count == 0 { cand = v }; if v == cand { count++ } else { count-- }"
    counterfactual:
      scenario: "What if Tya wrote `else if v == cand` (skipping the vote increment when adopting a new candidate)?"
      consequence: "The brand-new candidate would stay at `count = 0` instead of `1`, immediately letting the next single token steal candidacy without canceling it."
  extra_inferences:
    - id: "reset-candidate-at-zero"
      question: "Why use two separate `if` statements (`if count == 0` then `if v == cand`), NOT `if ... else if`?"
      visual_cue: "When the central discard bowl empties the tally, the very next ballot claims the stand with its own first vote (`count = 1`)."
      rule: "Setting `cand = v` must fall straight into `if v == cand { count++ }` so the adopting token counts itself (`0 -> 1`)."
      bug_prevented: "Writing `else if v == cand` and leaving every newly adopted candidate stuck at `count = 0`."
    - id: "pairwise-cancel-preserves-majority"
      question: "Why is canceling one `2` with one `1` mathematically safe?"
      visual_cue: "Tya drops strictly equal pairs (one pink `2`, one blue `1`) into the discard bowl — never two `2`s together."
      rule: "A strict majority (`> n/2`) has more votes than ALL rivals combined, so even worst-case 1-for-1 pairing leaves at least one majority vote standing."
      bug_prevented: "Thinking you need a full O(n) hash map tally (Destiny's trap door)."
    - id: "no-second-pass-when-guaranteed"
      question: "Do I need a second pass to count `cand`?"
      visual_cue: "Because `[2,2,1,1,1,2,2]` guarantees four `2`s out of seven, the far bowl directly yields `2` without re-walking the row."
      rule: "When the contract guarantees a `> n/2` majority, return `cand` directly in one O(n) pass; if NOT guaranteed, add a second O(n) verification count."
      bug_prevented: "Silently returning a fake survivor on arrays like `[1,2,3]` in follow-up interviews."
  edge_case_probes:
    - case: "Single element: nums = [9]"
      trace: "`count == 0` sets `cand = 9`; `9 == 9` increments `count = 1`. Returns `9`."
      lesson: "Two sequential `if` blocks handle length-1 inputs automatically."
    - case: "Follow-up without majority guarantee: nums = [1, 2, 3]"
      trace: "One-pass Boyer–Moore returns `3` blindly (`count = 1`), even though `3` appears only 1/3 times."
      lesson: "Mention in interviews: add a second pass `count(cand) > len(nums)/2` when majority is not guaranteed."
  recall_probe:
    - q: "Why MUST `if count == 0` and `if v == cand` be two separate `if`s?"
      a: "So the newly adopted candidate counts its own vote (`count` becomes `1`, not `0`)."
    - q: "Why can't canceling pairs erase a strict `> n/2` majority?"
      a: "Each pair removes at most one majority vote and one rival; the majority strictly outnumbers all rivals combined."
    - q: "What space does Boyer–Moore use vs. Destiny's trap door?"
      a: "O(1) space (just `cand` and `count`) vs. Destiny's O(n) frequency-map cabinet behind the ajar door."
    - q: "What changes if the problem does NOT guarantee a majority exists?"
      a: "Add a second O(n) pass verifying that `cand` actually appears more than `n/2` times."
  anchor:
    technique: "Boyer–Moore candidate and cancellation count"
    performer: "tya"
    action: >
      Tya leans over the ballot table dropping exactly one opposing pair — one
      pink felt `2` and one blue felt `1` — together into the brass discard
      bowl while one lone pink `2` rests safe in the far brass survivor bowl.
    apparatus: >
      seven-token cedar ballot table [2,2,1,1,1,2,2], central brass pair-discard
      bowl, and far brass survivor bowl holding pink 2
    expression: >
      crisp playful focus: brows level, big dark eyes locked on the falling
      opposing pair, small closed-mouth smile
  witness: null
  data:
    representation: "seven colored felt ballot tokens (pink 2s and blue 1s) in a straight row, one discard bowl, and one survivor bowl"
    input_sample: "nums = [2, 2, 1, 1, 1, 2, 2]"
    solution_target: "2"
  visible_motion: "Tya drops only one opposing pair (one pink `2` and one blue `1`) into the central brass discard bowl; the row and far survivor `2` remain still."
  sensory_tells:
    - "A soft brass ring/chime ripple marks the discard bowl as the opposing pair hits."
    - "Tiny loose pink and blue felt fibers float softly above the bowl rim."
  event_effects:
    - event: "Three opposing (2, 1) pairs cancel inside the discard bowl."
      evidence: "Pink 2 and blue 1 tokens drop in matched 1-for-1 pairs while balance tracks count."
      effect: "Six ballots neutralize evenly with no frequency table allocated."
    - event: "Final ballot 2 arrives when balance reaches zero."
      evidence: "Lone pink 2 rests upright inside the far brass survivor bowl."
      effect: "Return cand = 2 in O(n) time and O(1) extra space."
  trap:
    wrong_approach: "allocate-frequency-map-cabinet"
    manifestation: >
      Through an ajar weathered boarded wooden door on the near right flank,
      tiny russet chibi trap devil Destiny (tousled auburn hair, short rough
      charcoal horns, amber eyes, one small fang, ragged charcoal vest and
      trousers, worn boots, thin arrow-tipped tail) peeks slyly from darkness.
      Dimly behind him hangs a tall wall cabinet of counting tags tallying every
      value separately (O(n) extra-space wrong turn).
```

---

## Annotated Whiteboard Code Trigger

```go
func findMajorityElement(nums []int) int {
	count, cand := 0, 0                        // Just two scalar slots — zero map cabinet!
	for _, v := range nums {
		if count == 0 {                        // Empty balance picks newcomer
			cand = v
		}
		if v == cand {                         // SEPARATE `if` (never `else if`!) so newcomer gets count = 1
			count++
		} else {
			count--                            // Opposing pair (2, 1) drops into discard bowl
		}
	}
	return cand                                // Lone pink 2 in survivor bowl (verify in 2nd pass if unguaranteed)
}
```

```python
def find_majority_element(nums: list[int]) -> int:
    count, cand = 0, 0
    for v in nums:
        if count == 0:                         # Separate `if` blocks!
            cand = v
        if v == cand:
            count += 1
        else:
            count -= 1                         # 1-for-1 cancellation preserves strict > n/2 majority
    return cand
```

---

## Render Prompt — Paste-Ready (Strict Minimal-Text Rule, Canonical Cast)

```
[STYLE] Handcrafted 1:12 scale physical miniature diorama stop-motion still — carved basswood, sculpted polymer clay, needle-felted wool ballot tokens, hammered antique brass bowls, hand-woven jute. Macro 50mm prime lens, f/4 deep focus, warm sunlit pantry daylight key, eye-level camera, 16:9 widescreen. Big O City stop-motion chibi proportions. No Pixar/glossy CGI, no words, no captions, no equations — raw numerals 1 and 2 only.

[SETTING] Sunlit whitewashed linear pantry workshop with one waist-high cedar ballot table, a neutral one-stripe Easy jute rug underfoot, a continuous green moss corridor straight to a bright sunlit archway, and an ajar cobwebbed boarded wooden door on the near right flank.

[CAST:TYA] Canonical Tya — small girl, high ponytail, pink hoodie open over a white tee printed with a single bold black letter T; round face, big dark eyes; smallest human frame; stop-motion puppet chibi proportions.

[BEACON:magnifying-glass performed by TYA] Tya stands centered behind the ballot table with bright crisp focus (brows level, small closed-mouth smile), dropping exactly ONE opposing pair of felt tokens — one soft pink token stamped `2` and one cool blue token stamped `1` — together into a central hammered brass pair-discard bowl.

[DATA] Across the near edge of the cedar table lies a neat straight row of seven chunky felt ballot tokens reading left-to-right: pink `2`, pink `2`, blue `1`, blue `1`, blue `1`, pink `2`, pink `2`. In the center stands one shallow hammered brass discard bowl receiving one pink `2` and one blue `1`. At the far end of the table waits one smaller raised brass survivor bowl holding one lone upright pink `2` token. NO tally board or key cabinet anywhere in the main room.

[ODDITY] Opposing pink `2` and blue `1` tokens drop away in equal pairs into the discard bowl with zero counting sheet, yet a single pink `2` stands unharmed in the far survivor bowl.

[SENSORY] Tiny loose pink and blue wool felt fibers floating gently above the brass discard bowl rim as the opposing pair lands.

[RUG] Neutral undyed woven jute rug underfoot with EXACTLY ONE dark-tan border stripe (Easy), understated and intact.

[DANGER] O(n): one continuous broad walkable green moss route runs straight along the pantry floor to the far sunlit archway.

[TRAP] Near right flank ajar cobwebbed boarded door with canonical Destiny peeking dimly from darkness: tiny russet chibi trap devil, tousled auburn hair, short rough charcoal horns, amber eyes, one small fang, ragged charcoal vest and trousers, worn boots, thin arrow-tipped tail. Inside the dim recess hangs a cluttered miniature wall cabinet of counting tags (O(n) extra-space wrong turn).
```

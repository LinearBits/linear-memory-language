# Reverse Array — Canonical Deep Recall Room (v3.1)

Canonical Reverse Array (`prep-arrays-reverse-array`, Easy) room upgraded to Deep Recall v1 using the old v2 mudroom/boot-run room (`catalog/designed/problems/pantry-run/long-arms/prep-arrays-reverse-array/prompt.md`) and `arrays-reverse-array-depth-v4-2026-10-28.png` as reference. Preserves companion `arrays-reverse-array-solution-2-v3-2026-10-28.md`.

> **Strict minimal-text painting rule:** only raw input/output numerals appear inside the painted scene (`1`, `2`, `3`, `4`, `5` engraved original row; `5`, `4`, `3`, `2`, `1` live swapped cards). No equations, no arrows with labels, and no words or captions appear in the image.
> **Canonical cast:** Tya and Destiny follow `catalog/designed/memory-language/characters/`.

```yaml
room:
  problem: "prep-arrays-reverse-array"
  id: "arrays-reverse-array-depth-v3-2026-10-27"
  source_room_id: "prep-arrays-reverse-array"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/arrays-reverse-array-depth-v4-2026-10-28.png"
  publication_state: "published"
  domain: "Arrays · Converging two pointers"
  difficulty: "Easy"
  complexity:
    time: "O(n)"
    space: "O(1)"
    friction_model: >
      Two inward brass clips walk from opposite ends along one single photo-card
      rack in n/2 simultaneous swaps with zero spare shelf (O(1) extra space).
  palace_wing: "The Sunlit Linear Pantry & Workshop Runways"
  setting: "pantry-run"
  setting_line: >
    Sunlit whitewashed linear pantry workshop with one waist-high five-slot
    cedar photo-card rack (original numerals engraved beneath each slot), two
    sliding brass end-clips linked by a crossing exchange ribbon, a neutral
    one-stripe Easy jute rug, a continuous green moss aisle to a far sunlit
    archway, and an ajar boarded trap door on the near right flank.
  temporal_mode: "kinetic-vector"
  style_mode: "hybrid-lore"
  learner_inference:
    problem_name_question: "Why do only the two outermost cards trade places across the rack while the center stays pinned?"
    domain_question: "Which in-place pattern reverses a sequence with O(1) extra space?"
    physical_evidence: "Outer live cards 5 and 1 already sit opposite engraved 1 and 5, inner cards 4 and 2 cross on one ribbon handle, and center 3 never leaves slot 3."
    reveal: "Reverse Array — converging two pointers (swap ends while i < j)."
  depth_layout:
    foreground: >
      On the neutral one-stripe Easy jute rug stands the front edge of the cedar
      rack with small engraved original numerals 1, 2, 3, 4, 5 along its base
      lip so the starting order stays visible without a second array.
    midground: >
      Tya leans behind the rack pulling one crossing brass-ring ribbon handle
      that simultaneously swaps the inner pair (live 4 moving left, live 2
      moving right). The outer pair already reads live 5 above engraved 1 and
      live 1 above engraved 5, while center card 3 stands untouched above engraved 3.
    background: >
      A continuous green moss floor corridor (O(n) time) runs past the rack to
      a bright sunlit pantry archway; no second output rack exists anywhere in
      the main room.
  implementation_sequence:
    performer: "tya"
    stages:
      - zone: "foreground"
        label: "Start clips at opposite ends"
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "i, j := 0, len(nums)-1"
        visible_proof: "Two sliding brass clips begin on the outermost slots (index 0 holding 1 and index 4 holding 5)."
        handoff: "Initialize inward indices i at 0 and j at len(nums)-1 on the same array."
      - zone: "midground"
        label: "Swap simultaneously and step inward"
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "nums[i], nums[j] = nums[j], nums[i]; i++; j--"
        visible_proof: "The single crossing ribbon exchanges both cards together without dropping either into a spare rack."
        handoff: "After swapping outer pair 1<->5, step inward to swap 2<->4; outer prefix and suffix are finalized."
      - zone: "background"
        label: "Stop when clips meet or cross"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "for i < j { ... } // returns nothing (in-place)"
        visible_proof: "Center card 3 sits unmoved above engraved 3; live row reads 5, 4, 3, 2, 1 in the original five slots."
        handoff: "Stopping at i >= j guarantees each pair swaps exactly once and leaves odd centers untouched."
  worked_trace:
    input: "nums = [1, 2, 3, 4, 5]"
    three_stages:
      - "Start: i=0 (1), j=4 (5). Since 0 < 4, swap -> [5, 2, 3, 4, 1], step i=1, j=3."
      - "Inner: i=1 (2), j=3 (4). Since 1 < 3, swap -> [5, 4, 3, 2, 1], step i=2, j=2."
      - "Stop: i=2, j=2 -> condition i < j is false; center 3 stays untouched; return nothing (in-place)."
  causal_inference:
    visual_paradox: "Five cards sit reversed (5,4,3,2,1) directly above their unchanged engraved slots (1,2,3,4,5) with zero spare rack and center card 3 never lifted."
    constraint_question: "Why must the clips stop at the center instead of walking all the way across the rack?"
    invariant_rule: "Before each iteration, slots < i and slots > j already hold their final reversed values; swapping i and j once and stopping at i >= j reverses nums in place in O(n) time and O(1) extra space."
    code_mapping: "for i, j := 0, len(nums)-1; i < j; i, j = i+1, j-1 { nums[i], nums[j] = nums[j], nums[i] }"
    counterfactual:
      scenario: "What if the loop kept going until i reached len(nums)-1 instead of stopping at i < j?"
      consequence: "After crossing the middle, every pair would swap a second time and undo the reversal back to [1,2,3,4,5]."
  extra_inferences:
    - id: "simultaneous-swap"
      question: "How do I swap both cards without losing one value?"
      visual_cue: "The single crossing ribbon lifts both cards at the same instant instead of parking one on a spare shelf."
      rule: "Use simultaneous tuple swap `nums[i], nums[j] = nums[j], nums[i]` (or one temp variable) — never sequential overwrite."
      bug_prevented: "Overwriting `nums[i] = nums[j]` first and ending up with mirrored duplicates `[5,4,3,4,5]`."
    - id: "strict-loop-guard"
      question: "Why `i < j` instead of `i <= len(nums)-1`?"
      visual_cue: "Center card 3 sits unmoved above engraved 3 while the two brass clips halt facing each other."
      rule: "Stop once `i >= j`: crossing the midpoint swaps pairs twice and restores the original array; odd center needs no self-swap."
      bug_prevented: "Double-swapping back to the original order."
    - id: "in-place-void-return"
      question: "Should I allocate a second list or return `nums`?"
      visual_cue: "There is only ONE cedar rack in the bright room; the copied duplicate rack sits hidden behind Destiny's ajar door."
      rule: "Mutate `nums` in place using O(1) extra space and return nothing (`void` / `None`)."
      bug_prevented: "Allocating an O(n) copy array or returning a new slice instead of mutating in place."
  edge_case_probes:
    - case: "Even length: nums = [1, 2, 3, 4]"
      trace: "i=0,j=3 -> [4,2,3,1]; i=1,j=2 -> [4,3,2,1]; next step i=2,j=1 (2 < 1 false) -> stop cleanly."
      lesson: "Strict `i < j` handles both even (pointers cross) and odd (pointers meet) lengths identically."
    - case: "Empty or single element: [] or [7]"
      trace: "For [], i=0,j=-1 (0 < -1 false). For [7], i=0,j=0 (0 < 0 false). Zero swaps executed."
      lesson: "No explicit empty-array guard is required because `i < j` already guards zero- and one-element inputs."
  recall_probe:
    - q: "Why are small original numerals engraved under the rack?"
      a: "They prove the rack mutated in place (no second output array) — live `[5,4,3,2,1]` sits above original `[1,2,3,4,5]`."
    - q: "What happens if you keep swapping past `i == j`?"
      a: "Every pair swaps a second time and restores the original `[1,2,3,4,5]`, so loop strictly while `i < j`."
    - q: "How do both cards trade places with zero spare shelf?"
      a: "Simultaneous swap: `nums[i], nums[j] = nums[j], nums[i]`, then `i++` and `j--`."
    - q: "What wrong turn hides behind Destiny's ajar door?"
      a: "Copying elements in reverse into a second rack, wasting O(n) extra space instead of O(1)."
  anchor:
    technique: "Converging two-pointer in-place swap"
    performer: "tya"
    action: >
      Tya leans over the five-slot rack gripping the single crossing brass
      ribbon handle, simultaneously exchanging inner card 4 and card 2 between
      her two inward brass clips while outer cards 5 and 1 rest settled and
      center card 3 remains untouched.
    apparatus: >
      five-slot cedar photo-card rack with engraved original base numerals
      1,2,3,4,5, two sliding brass end-clips, and one crossing ribbon handle
    expression: >
      bright crisp focus: brows level, eyes locked on the crossing inner cards,
      small determined closed-mouth smile leaning onto her toes
  witness: null
  data:
    representation: "five numbered upright photo cards in one cedar rack above smaller engraved original numerals"
    input_sample: "[1, 2, 3, 4, 5]"
    solution_target: "[5, 4, 3, 2, 1] (in-place, returns nothing)"
  visible_motion: "Tya pulls the single crossing ribbon handle upward to exchange inner card 2 and card 4 simultaneously; outer cards 5 and 1, center 3, and the engraved base row stay still."
  sensory_tells:
    - "The crossing woven ribbon snaps taut with faint stop-motion vibration lines between slots 2 and 4."
    - "A tiny puff of dry photo-card dust lifts from the brass clips on slots 2 and 4."
  event_effects:
    - event: "Outer swap i=0, j=4 completes before the frozen instant."
      evidence: "Live cards 5 and 1 already rest above engraved numerals 1 and 5."
      effect: "Outer prefix and suffix are finalized and both clips step inward to i=1, j=3."
    - event: "Inner swap i=1, j=3 fires on the crossing ribbon."
      evidence: "Cards 4 and 2 cross paths simultaneously while center 3 sits motionless."
      effect: "Array becomes [5,4,3,2,1]; next step i=2, j=2 stops because i < j is false."
  trap:
    wrong_approach: "allocate-reversed-copy-array"
    manifestation: >
      Through a slightly ajar weathered boarded wooden door on the near right
      flank, tiny russet chibi trap devil Destiny (tousled auburn hair, short
      rough charcoal horns, amber eyes, one small fang, ragged charcoal vest
      and trousers, worn boots, thin arrow-tipped tail) peeks slyly from
      darkness — face, one shoulder, and one hand visible. Dimly behind him
      sits a cramped duplicate five-slot rack of copied cards wasting O(n) space.
```

---

## Annotated Whiteboard Code Trigger

```go
func reverseArray(nums []int) {
	for i, j := 0, len(nums)-1; i < j; i, j = i+1, j-1 { // Brass clips stop at center 3 (no double-swap!)
		nums[i], nums[j] = nums[j], nums[i]                // Crossing ribbon swaps both ends simultaneously
	}
}                                                          // Single cedar rack, returns nothing (O(1) space)
```

```python
def reverseArray(nums: list[int]) -> None:
    i, j = 0, len(nums) - 1                                # Start clips on outer slots 0 and n-1
    while i < j:                                           # Strict < leaves odd center 3 unmoved
        nums[i], nums[j] = nums[j], nums[i]                # Tuple swap = zero spare shelf
        i, j = i + 1, j - 1                                # Step both clips inward together
```

---

## Render Prompt — Paste-Ready (Strict Minimal-Text Rule, Canonical Cast)

```
[STYLE] Handcrafted 1:12 scale physical miniature diorama stop-motion still — carved basswood, sculpted polymer clay, spun wool, woven cotton, patinated antique brass, hand-woven jute. Macro 50mm prime lens, f/4 deep focus (near rug to far arch sharp), warm daylight key from the entry doorway, eye-level camera, 16:9 widescreen. Big O City stop-motion chibi proportions. No Pixar/glossy CGI, no words, no captions, no arrows with labels, no equations — raw numerals 1, 2, 3, 4, 5 only.

[SETTING] Sunlit whitewashed linear pantry workshop with one waist-high five-slot cedar photo-card rack at center-midground, a neutral one-stripe Easy jute rug in front, a continuous green moss corridor down the center back to a sunlit indoor archway, and an ajar cobwebbed boarded wooden door on the near right flank.

[CAST:TYA] Canonical Tya — small girl, high ponytail, pink hoodie open over a white tee printed with a single bold black letter T; round face, big dark eyes; smallest human frame; stop-motion puppet chibi proportions.

[BEACON:long-arms performed by TYA] Tya stands centered behind the cedar rack on her toes, bright focused expression (brows level, small closed-mouth smile), gripping one crossing woven brass-ring ribbon handle attached to two inward sliding brass clips seated on slots 2 and 4.

[DATA] One single five-slot cedar rack. Along its lower wooden lip sit small engraved original numerals `1`, `2`, `3`, `4`, `5` left to right. Above them stand five upright heavy cardstock photo tiles showing the live state: slot 1 holds settled `5` (above engraved `1`), slots 2 and 4 are MID-CROSS on the taut ribbon (`4` swinging left, `2` swinging right), slot 3 holds untouched `3` (above engraved `3`), and slot 5 holds settled `1` (above engraved `5`). NO second rack anywhere in the main room.

[ODDITY] Five cards appear in reversed order (`5,4,3,2,1`) directly above unchanged engraved base numerals (`1,2,3,4,5`) while center `3` never moves and only inner pair `4`/`2` crosses on the taut ribbon.

[SENSORY] Crisp stop-motion tension blur lines along the taut crossing ribbon and a faint puff of dry card dust rising at the brass clips on slots 2 and 4.

[RUG] Neutral undyed woven jute rug underfoot with EXACTLY ONE dark-tan border stripe (Easy), understated and intact.

[DANGER] O(n): one continuous broad walkable green moss route runs past the rack straight into the far sunlit indoor archway.

[TRAP] Near right flank ajar cobwebbed boarded door with canonical Destiny peeking dimly from darkness: tiny russet chibi trap devil, tousled auburn hair, short rough charcoal horns, amber eyes, one small fang, ragged charcoal vest and trousers, worn boots, thin arrow-tipped tail. Inside the dim recess sits a cramped duplicate five-slot rack holding copied cards (O(n) extra-space wrong turn).
```

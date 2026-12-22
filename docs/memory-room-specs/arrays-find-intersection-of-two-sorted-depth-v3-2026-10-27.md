# Find Intersection of Two Sorted Arrays — Canonical Deep Recall Room (v3.1)

Canonical Find Intersection of Two Sorted Arrays (`prep-arrays-find-intersection-of-two-sorted`, Easy) room upgraded to Deep Recall v1 combining the v3.1 sunlit jam pantry (`arrays-find-intersection-of-two-sorted-depth-v4-2026-10-28.png`) with the old v2 `two-windows` multiplicity cues (`catalog/designed/problems/pantry-run/two-windows/prep-arrays-find-intersection-of-two-sorted/prompt.md`). Preserves companion `arrays-find-intersection-of-two-sorted-solution-2-v3-2026-10-28.md`.

> **Strict minimal-text painting rule:** only raw input/output numerals appear inside the painted scene (`1`, `2`, `2`, `3`, `5`, `2`, `3`, `3`, `5`, `6`, output tray `2`, `3`, `5`). No words, no equations, and no captions inside the image.
> **Canonical cast:** Tya and Destiny follow `catalog/designed/memory-language/characters/`.

```yaml
room:
  problem: "prep-arrays-find-intersection-of-two-sorted"
  id: "arrays-find-intersection-of-two-sorted-depth-v3-2026-10-27"
  source_room_id: "prep-arrays-find-intersection-of-two-sorted"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/arrays-find-intersection-of-two-sorted-depth-v4-2026-10-28.png"
  publication_state: "test"
  domain: "Arrays · Two pointers"
  difficulty: "Easy"
  complexity:
    time: "O(m+n)"
    space: "O(1)"
    friction_model: >
      Two parallel sorted jar rails scanned once together with two brass
      windows: smaller head slides forward alone, equal heads emit one shared
      copy and advance both (O(1) auxiliary space excluding output).
  palace_wing: "The Sunlit Linear Pantry & Workshop Runways"
  setting: "pantry-run"
  setting_line: >
    Sunlit whitewashed linear jam pantry with two parallel size-sorted glass jar
    rails ([1,2,2,3,5] and [2,3,3,5,6]), two sliding brass comparison windows,
    a side shared output tray holding [2,3,5], a neutral one-stripe Easy jute
    rug, a continuous green moss aisle to a far sunlit archway, and an ajar
    boarded trap door on the near right flank.
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  learner_inference:
    problem_name_question: "Why does Tya slide only the smaller jar 1 away without ever comparing it against later jars in row b?"
    domain_question: "Which O(m+n)-time, O(1)-auxiliary-space pattern intersects two sorted arrays keeping shared multiplicity?"
    physical_evidence: "Row a holds [1,2,2,3,5] and row b holds [2,3,3,5,6]; smaller 1 slides out while 2 waits, and duplicate 2 vs duplicate 3 emit only one copy each into [2,3,5]."
    reveal: "Find Intersection of Two Sorted Arrays — advance smaller pointer; on equal emit and advance BOTH."
  depth_layout:
    foreground: >
      On the neutral one-stripe Easy jute rug run the two parallel sorted jar
      rails: top rail [1, 2, 2, 3, 5] and lower rail [2, 3, 3, 5, 6].
    midground: >
      Tya (small girl, high ponytail, pink hoodie open over a white `T` tee)
      slides smaller top-rail jar `1` past its brass window into the discard
      cubby while lower-rail jar `2` waits calmly locked under its brass window.
    background: >
      A quiet after-echo output tray holds the final matched intersection
      [2, 3, 5] (one `2`, one `3`, one `5` — minimum count in both rails);
      continuous green moss leads O(m+n) to the bright sunlit archway.
  implementation_sequence:
    performer: "tya"
    stages:
      - zone: "foreground"
        label: "Start windows at both sorted heads; stop when either ends"
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "i, j := 0, 0; out := []int{}; for i < len(a) && j < len(b) {"
        visible_proof: "Two brass windows sit at head jars 1 (row a) and 2 (row b)."
        handoff: "Use `&&` (not `||`): once either sorted rail ends, no further common match is possible."
      - zone: "midground"
        label: "Advance only the smaller head on mismatch"
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "} else if a[i] < b[j] { i++ } else { j++ }"
        visible_proof: "Top-rail jar 1 slides past its brass window while lower-rail jar 2 waits unmoved."
        handoff: "Because row b is sorted ascending, nothing later in b can ever be smaller than b[j]=2, so a[i]=1 is safe to skip."
      - zone: "background"
        label: "Emit once and advance BOTH pointers on equality"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "if a[i] == b[j] { out = append(out, a[i]); i++; j++ }; return out"
        visible_proof: "Output tray holds [2, 3, 5] — duplicate extra `2` in a and extra `3` in b each drop unmatched."
        handoff: "Advancing both pointers yields multiplicity = min(countA(x), countB(x))."
  worked_trace:
    input: "a = [1, 2, 2, 3, 5]; b = [2, 3, 3, 5, 6]"
    three_stages:
      - "i=0(1)<j=0(2) -> i=1. i=1(2)==j=0(2) -> emit 2, i=2,j=1. i=2(2)<j=1(3) -> i=3."
      - "i=3(3)==j=1(3) -> emit 3, i=4,j=2. i=4(5)>j=2(3) -> j=3."
      - "i=4(5)==j=3(5) -> emit 5, i=5,j=4. i<len(a) false -> stop! Return [2, 3, 5]."
  causal_inference:
    visual_paradox: "Tya tosses jar 1 aside after peeking at only ONE jar (2) in the other row — and emits exactly ONE 2 and ONE 3 even though 2 appears twice in row a and 3 appears twice in row b."
    constraint_question: "Why can Tya safely discard 1 without scanning row b, and why must BOTH pointers advance on a tie?"
    invariant_rule: "Both rails are sorted non-decreasing: if a[i] < b[j], then a[i] < b[k] for all k >= j so a[i] has zero matches; if a[i] == b[j], emit once and advance BOTH pointers to match duplicates 1-for-1 (min multiplicity)."
    code_mapping: "if a[i]==b[j] { out=append(out,a[i]); i++; j++ } else if a[i]<b[j] { i++ } else { j++ }"
    counterfactual:
      scenario: "What if Tya advanced only `i` (leaving `j` pinned on `2`) after matching `2 == 2`?"
      consequence: "The second `2` in row a would match the SAME single `2` in row b again, wrongly emitting `[2, 2, 3, 5]` instead of `[2, 3, 5]`."
  extra_inferences:
    - id: "advance-both-on-match"
      question: "When `a[i] == b[j]`, do I advance one pointer or BOTH?"
      visual_cue: "On a match, both brass windows click forward together — row a's extra `2` then meets row b's `3` and drops unmatched."
      rule: "Advance BOTH `i++` and `j++` so each copy matches at most once, yielding `min(countA, countB)` copies."
      bug_prevented: "Double-matching one element from row b against duplicates in row a."
    - id: "stop-with-and-not-or"
      question: "Why `i < len(a) && j < len(b)` instead of `||`?"
      visual_cue: "When rail a runs past `5`, trailing jar `6` in rail b has nothing left to pair with."
      rule: "Once either array ends, no further intersection is possible; `||` would index out of bounds."
      bug_prevented: "Out-of-bounds crash or extra trailing elements."
    - id: "sorted-replaces-hash-map"
      question: "Why no hash frequency map here?"
      visual_cue: "Two parallel sorted shelves replace Destiny's cluttered O(n) key cabinet behind the ajar door."
      rule: "Sorted order gives O(m+n) time and O(1) auxiliary space (only the output slice allocates)."
      bug_prevented: "Allocating an unnecessary O(min(m,n)) frequency map when inputs are already sorted."
  edge_case_probes:
    - case: "Shared duplicates in BOTH: a = [2, 2, 3], b = [2, 2, 2]"
      trace: "Matches (0,0)->2, (1,1)->2; then `a` ends at `i=2(3)>j=2(2)->j=3`, loop stops -> `[2, 2]`."
      lesson: "Advancing both gives exact `min(2, 3) = 2` copies of `2`."
    - case: "Disjoint rails: a = [1, 2], b = [3, 4]"
      trace: "`1<3 -> i=1`, `2<3 -> i=2` -> stops cleanly, returns empty `[]`."
      lesson: "Initialize `out := []int{}` (non-nil empty slice in Go)."
  recall_probe:
    - q: "Why is discarding `a[i]` when `a[i] < b[j]` safe without checking later `b`?"
      a: "Because `b` is sorted ascending, every future `b[k]` (`k >= j`) is `>= b[j] > a[i]`."
    - q: "Why must BOTH `i` and `j` advance on `a[i] == b[j]`?"
      a: "So one element in `b` cannot match two duplicates in `a` (multiplicity = `min(countA, countB)`)."
    - q: "Why `i < len(a) && j < len(b)` instead of `||`?"
      a: "No match exists once either sorted rail is exhausted."
    - q: "What wrong turn hides behind Destiny's ajar door?"
      a: "Building an O(n) frequency map cabinet (or nested O(m·n) loop) when both rails are already sorted."
  anchor:
    technique: "Sorted two-pointer intersection with matched-copy multiplicity"
    performer: "tya"
    action: >
      Tya slides only smaller top-rail jar `1` past its brass window into the
      discard cubby while lower-rail jar `2` waits calmly locked under its
      brass window; far after-echo tray displays matched jars [2,3,5].
    apparatus: >
      two parallel size-sorted glass jar rails [1,2,2,3,5] and [2,3,3,5,6], two
      sliding brass comparison windows, and shared output tray [2,3,5]
    expression: >
      bright crisp focus: brows level, eyes locked on the mismatched 1 vs 2
      heads, small closed-mouth smile
  witness: null
  data:
    representation: "two parallel sorted glass jam jar rails beside a shared output tray"
    input_sample: "a = [1, 2, 2, 3, 5]; b = [2, 3, 3, 5, 6]"
    solution_target: "[2, 3, 5]"
  visible_motion: "Tya slides only top-rail jar `1` past its brass window; lower-rail jar `2` and the rest of both rails stay still."
  sensory_tells:
    - "A soft glass rim clink rings lightly at the comparison windows."
    - "Fine pantry dust trails behind sliding jar `1`."
  event_effects:
    - event: "a[0]=1 < b[0]=2 at the starting heads."
      evidence: "Top-rail jar 1 moves past its window while lower-rail jar 2 stays locked."
      effect: "Advance only i to 1; never skip a larger head."
    - event: "Later ties 2==2, 3==3, and 5==5 advance both windows together."
      evidence: "Shared tray displays exactly [2,3,5] (one copy each)."
      effect: "Exact multiset intersection returned in O(m+n) time and O(1) auxiliary space."
  trap:
    wrong_approach: "frequency-map-or-nested-scan-on-sorted-rails"
    manifestation: >
      Through an ajar weathered boarded wooden door on the near right flank,
      tiny russet chibi trap devil Destiny (tousled auburn hair, short rough
      charcoal horns, amber eyes, one small fang, ragged charcoal vest and
      trousers, worn boots, thin arrow-tipped tail) peeks slyly beside a small
      key-tag counting cabinet (wasting O(n) extra space when both rails are
      already sorted).
```

---

## Annotated Whiteboard Code Trigger

```go
func findIntersectionOfTwoSorted(a, b []int) []int {
	i, j := 0, 0
	out := []int{}
	for i < len(a) && j < len(b) {             // Stop when EITHER rail ends (&&)
		if a[i] == b[j] {
			out = append(out, a[i])
			i++; j++                           // Advance BOTH so min multiplicity holds!
		} else if a[i] < b[j] {
			i++                                // Smaller head can never match later b
		} else {
			j++
		}
	}
	return out                                 // [2, 3, 5]
}
```

```python
def find_intersection_of_two_sorted(a: list[int], b: list[int]) -> list[int]:
    i, j = 0, 0
    out: list[int] = []
    while i < len(a) and j < len(b):
        if a[i] == b[j]:
            out.append(a[i])
            i += 1
            j += 1
        elif a[i] < b[j]:
            i += 1
        else:
            j += 1
    return out
```

---

## Render Prompt — Paste-Ready (Strict Minimal-Text Rule, Canonical Cast)

```
[STYLE] Handcrafted 1:12 scale physical miniature diorama stop-motion still — carved basswood, sculpted polymer clay, hand-blown glass jam jars, patinated antique brass, hand-woven jute. Macro 50mm prime lens, f/4 deep focus, warm sunlit pantry daylight key, eye-level camera, 16:9 widescreen. Big O City stop-motion chibi proportions. No Pixar/glossy CGI, no words, no equations, no captions — raw numerals 1, 2, 3, 5, and 6 only.

[SETTING] Sunlit whitewashed linear jam pantry with two parallel horizontal cedar jar rails, a shared side output tray farther back, a neutral one-stripe Easy jute rug underfoot, a continuous green moss corridor straight to a bright sunlit archway, and an ajar cobwebbed boarded wooden door on the near right flank.

[CAST:TYA] Canonical Tya — small girl, high ponytail, pink hoodie open over a white tee printed with a single bold black letter T; round face, big dark eyes; smallest human frame; stop-motion puppet chibi proportions.

[BEACON:two-windows performed by TYA] Tya stands behind the twin rails with bright crisp focus (brows level, small closed-mouth smile), sliding only the smaller upper-rail glass jar `1` leftward past its sliding brass window while lower-rail glass jar `2` sits calmly locked under its stationary brass window.

[DATA] Upper sorted jar rail reads left-to-right: `1`, `2`, `2`, `3`, `5`. Lower sorted jar rail reads left-to-right: `2`, `3`, `3`, `5`, `6`. Separate quiet wooden output tray farther back holds exactly three matched jars: `2`, `3`, `5` (one copy each). NO key cabinet in the main room.

[ODDITY] Tya discards jar `1` after checking only jar `2`, and the far tray holds strictly one `2` and one `3` despite repeated copies sitting in both rails.

[SENSORY] Faint pantry dust trailing sliding jar `1` and soft sunlit glass-rim highlight on stationary jar `2`.

[RUG] Neutral undyed woven jute rug underfoot with EXACTLY ONE dark-tan border stripe (Easy), understated and intact.

[DANGER] O(m+n): one continuous broad walkable green moss route runs straight to the far sunlit archway.

[TRAP] Near right flank ajar cobwebbed boarded door with canonical Destiny peeking dimly from darkness: tiny russet chibi trap devil, tousled auburn hair, short rough charcoal horns, amber eyes, one small fang, ragged charcoal vest and trousers, worn boots, thin arrow-tipped tail, beside a cluttered miniature counting-tag cabinet (O(n) extra-space wrong turn).
```

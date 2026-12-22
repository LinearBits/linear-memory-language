# Merge Two Sorted Arrays — Canonical Deep Recall Room (v3.1)

Canonical Merge Two Sorted Arrays (`prep-arrays-merge-two-sorted-arrays`, Easy) room upgraded to Deep Recall v1 combining the v3.1 family comic shelf (`arrays-merge-two-sorted-arrays-depth-v5-2026-10-28.png`) with the old v2 `two-windows` pantry cues (`catalog/designed/problems/pantry-run/two-windows/prep-arrays-merge-two-sorted-arrays/prompt.md`). Preserves companion `arrays-merge-two-sorted-arrays-solution-2-v3-2026-10-28.md`.

> **Strict minimal-text painting rule:** only raw input/output numerals appear inside the painted scene (`3`, `5`, `8`, `0`, `0`, `0`, `0`, `1`, `4`, `6`, `9` — plus finished order `1`, `3`, `4`, `5`, `6`, `8`, `9`). No words, no equations, and no captions inside the image.
> **Canonical cast:** Link (chains clipped strictly at his belt, NOT in hands!) and Destiny follow `catalog/designed/memory-language/characters/`.

```yaml
room:
  problem: "prep-arrays-merge-two-sorted-arrays"
  id: "arrays-merge-two-sorted-arrays-depth-v3-2026-10-27"
  source_room_id: "prep-arrays-merge-two-sorted-arrays"
  grammar: "v3.1"
  asset_version: "v6"
  reviewed_preview_asset: "/assets/memory-scene-previews/arrays-merge-two-sorted-arrays-depth-v5-2026-10-28.png"
  publication_state: "test"
  domain: "Arrays · Backward two-pointer merge"
  difficulty: "Easy"
  complexity:
    time: "O(m+n)"
    space: "O(1)"
    friction_model: >
      One linear shelf filled strictly backward from vacant tail k = m+n-1 using
      the larger tail between i = m-1 and j = n-1, stopping as soon as box b
      is empty (zero extra array).
  palace_wing: "The Sunlit Linear Pantry & Workshop Runways"
  setting: "pantry-run"
  setting_line: >
    Sunlit whitewashed linear pantry workshop with one seven-cubby cedar comic
    shelf (three sorted books 3,5,8 at left and four empty placeholder cubbies
    at right), one lower sorted box holding 1,4,6,9, a neutral one-stripe Easy
    jute rug, a continuous green moss aisle to a far sunlit archway, and an ajar
    boarded trap door on the near right flank.
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  learner_inference:
    problem_name_question: "Why does Link fill the far-right empty cubby with the largest comic first instead of starting at the left?"
    domain_question: "Which in-place pattern merges two sorted arrays into the first array's trailing buffer with O(1) extra space?"
    physical_evidence: "Tallest box book 9 drops straight into far-right empty cubby 6 while unread shelf books 3, 5, 8 stay completely safe on the left."
    reveal: "Merge Two Sorted Arrays — fill backward from k = m+n-1 while j >= 0."
  depth_layout:
    foreground: >
      On the neutral one-stripe Easy jute rug sits the lower wooden supply box
      holding four sorted comics stamped 1, 4, 6, 9 left to right (j points at 9).
    midground: >
      Link (boy with goggles up on his hair, green jacket, short chains clipped
      at his belt — hands free on books!) places tallest box comic `9` into the
      far-right vacant cubby `k=6` of shelf `a` (which holds `3, 5, 8` safe at
      left and empty placeholder cubbies `0, 0, 0, 0` at right).
    background: >
      An upper finished after-echo rail displays the completed order
      1, 3, 4, 5, 6, 8, 9; continuous green moss leads O(m+n) to the bright
      sunlit archway.
  implementation_sequence:
    performer: "link"
    stages:
      - zone: "foreground"
        label: "Start three pointers at the back tails"
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "i, j, k := m-1, n-1, m+n-1"
        visible_proof: "Comics 3,5,8 sit left with four empty cubbies on the right; supply box holds 1,4,6,9."
        handoff: "Start i at last valid book in a, j at last book in b, and k at the very last vacant cubby."
      - zone: "midground"
        label: "Write the larger tail at a[k] and guard i >= 0"
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "for j >= 0 { if i >= 0 && a[i] > b[j] { a[k] = a[i]; i-- } else { a[k] = b[j]; j-- }; k-- }"
        visible_proof: "Link places comic 9 (> 8) into far-right cubby 6 without touching 3, 5, or 8."
        handoff: "Always check `i >= 0` before reading `a[i]` in case `a`'s valid books run out while `b` still has smaller books left."
      - zone: "background"
        label: "Stop once box b is empty (j < 0)"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "for j >= 0 // leftover a[0..i] already in sorted place!"
        visible_proof: "Upper after-echo rail reads 1, 3, 4, 5, 6, 8, 9 with empty supply box."
        handoff: "If `j < 0`, every remaining book in `a` is already at its exact final slot — return nothing (in-place)."
  worked_trace:
    input: "a = [3, 5, 8, 0, 0, 0, 0], m = 3; b = [1, 4, 6, 9], n = 4"
    three_stages:
      - "Start i=2(8), j=3(9), k=6: 9>8 -> a[6]=9, j=2, k=5. Next 8>6 -> a[5]=8, i=1, k=4."
      - "6>5 -> a[4]=6, j=1, k=3. 5>4 -> a[3]=5, i=0, k=2. 4>3 -> a[2]=4, j=0, k=1."
      - "3>1 -> a[1]=3, i=-1, k=0. Next i<0 -> else picks b[0]=1 -> a[0]=1, j=-1. Stop: [1,3,4,5,6,8,9]."
  causal_inference:
    visual_paradox: "Comic 9 drops straight into the rightmost empty cubby while smaller unread books 3, 5, and 8 sit undisturbed on the left — and Link stops the moment supply box b empties, never sweeping leftover books in a."
    constraint_question: "Why must Link merge from the RIGHT end instead of left, and why is `for j >= 0` sufficient when `i` hits `-1` first?"
    invariant_rule: "The empty buffer sits at the back of `a`, guaranteeing `k >= i` at every step so writing `a[k]` never overwrites an unread `a[i]`. Stopping at `j < 0` leaves any remaining `a[0..i]` already in their exact final positions; checking `i >= 0` drains remaining `b[0..j]` when `a` finishes first."
    code_mapping: "for j >= 0 { if i >= 0 && a[i] > b[j] { a[k] = a[i]; i-- } else { a[k] = b[j]; j-- }; k-- }"
    counterfactual:
      scenario: "What if Link omitted `i >= 0` when `a`'s last book `3` finished before `b`'s smallest book `1`?"
      consequence: "The next iteration would index `a[-1]` and panic/crash instead of falling into the `else` branch to place `b[0] = 1`."
  extra_inferences:
    - id: "backward-protects-unread-a"
      question: "Why fill from `k = m+n-1` downward instead of `k = 0` upward?"
      visual_cue: "Four empty placeholder cubbies sit at the RIGHT tail — merging forward would smash directly into unread book `3`."
      rule: "Because `k - i == j + 1 >= 1` while `j >= 0`, `k` is always strictly right of `i`, so writing `a[k]` can never overwrite unread `a[i]`."
      bug_prevented: "Forward merge overwriting unread elements of `a` (or wasting O(m+n) extra space)."
    - id: "loop-only-while-j-nonnegative"
      question: "Why is the loop `for j >= 0` instead of `for i >= 0 && j >= 0`?"
      visual_cue: "Once supply box `b` is empty, leftover small books in `a` are already sitting in the exact leftmost cubbies."
      rule: "Only `b` needs moving into `a`; stopping at `i < 0` would strand uncopied `b[0..j]` books in the box."
      bug_prevented: "Forgetting remaining elements of `b` when `a` finishes first (like `b[0]=1` in this exact trace!)."
    - id: "guard-i-nonnegative"
      question: "Why check `i >= 0` inside `if i >= 0 && a[i] > b[j]`?"
      visual_cue: "At the final step `a[0]=3` moves to cubby 1 (`i` drops to `-1`), leaving `b[0]=1` still waiting in the box."
      rule: "Short-circuit `i >= 0` stops `a[-1]` out-of-bounds access and cleanly drops remaining `b[j]` into `a[k]`."
      bug_prevented: "Index `-1` crash when `m == 0` or all elements of `a` exceed `b`'s head."
  edge_case_probes:
    - case: "Empty a: a = [0, 0], m = 0; b = [1, 2], n = 2"
      trace: "`i = -1, j = 1, k = 1`. Both steps fail `i >= 0`, placing `b[1]=2` then `b[0]=1` -> `[1, 2]`."
      lesson: "`for j >= 0` + `i >= 0` guard handles `m = 0` with zero special cases."
    - case: "Empty b: a = [3, 5], m = 2; b = [], n = 0"
      trace: "`j = -1` -> loop runs 0 times; `a` stays `[3, 5]`."
      lesson: "No extra cleanup loop needed."
  recall_probe:
    - q: "Why merge backward from `k = m+n-1` instead of forward from `0`?"
      a: "The vacant slots sit at the back, keeping `k > i` while `j >= 0` so unread `a[i]` is never overwritten."
    - q: "Why does the loop condition check `j >= 0` and NOT `i >= 0`?"
      a: "If `b` empties first, leftover `a[0..i]` are already in place; if `a` empties first, `b` must still finish copying."
    - q: "What happens at `k=0` in `[3,5,8,0,0,0,0]` + `[1,4,6,9]` if you forget `i >= 0`?"
      a: "`i` is `-1` when placing `b[0]=1`, crashing on `a[-1]`."
    - q: "What wrong turn hides behind Destiny's ajar door?"
      a: "Forward-merging into a brand-new O(m+n) array or clobbering unread books at the left end of `a`."
  anchor:
    technique: "Backward in-place three-pointer merge"
    performer: "link"
    action: >
      Link (hands free on books, chains clipped at belt!) carefully places
      tallest box comic `9` into far-right empty cubby 6 of shelf `a`, leaving
      sorted left books `3`, `5`, `8` undisturbed while the upper after-echo
      rail shows finished `1,3,4,5,6,8,9`.
    apparatus: >
      seven-cubby cedar comic shelf [3,5,8,0,0,0,0], lower supply box [1,4,6,9],
      and upper after-echo rail [1,3,4,5,6,8,9]
    expression: >
      careful craft calm: brows knit slightly, lips pressed, hands steady over
      tall comic 9 slipping into the vacant right cubby
  witness: null
  data:
    representation: "sorted comic books on one shelf with four empty trailing cubbies plus one lower supply box"
    input_sample: "a = [3, 5, 8, 0, 0, 0, 0], m = 3; b = [1, 4, 6, 9], n = 4"
    solution_target: "a = [1, 3, 4, 5, 6, 8, 9] (in-place, returns nothing)"
  visible_motion: "Link lowers only comic `9` into the far-right empty cubby; left shelf books 3,5,8, lower box books 1,4,6, and upper after-echo rail stay still."
  sensory_tells:
    - "A loose comic page flutters slightly as comic 9 slides down."
    - "A crisp wooden tap marks comic 9 seating into the far-right cubby."
  event_effects:
    - event: "Compare a[2]=8 vs b[3]=9 into vacant cubby k=6."
      evidence: "Book 9 enters far-right empty cubby while books 3, 5, 8 stay untouched at left."
      effect: "a[6]=9, j decrements to 2, k decrements to 5."
    - event: "All box books finish (j < 0)."
      evidence: "Upper echo rail shows complete [1,3,4,5,6,8,9] with empty box."
      effect: "In-place merge finishes in O(m+n) time and O(1) extra space."
  trap:
    wrong_approach: "forward-overwrite-or-extra-merge-array"
    manifestation: >
      Through an ajar weathered boarded wooden door on the near right flank,
      tiny russet chibi trap devil Destiny (tousled auburn hair, short rough
      charcoal horns, amber eyes, one small fang, ragged charcoal vest and
      trousers, worn boots, thin arrow-tipped tail) peeks slyly beside a
      cluttered extra merge table copying both rows outward (O(m+n) extra space
      or forward overwrite wrong turn).
```

---

## Annotated Whiteboard Code Trigger

```go
func mergeTwoSortedArrays(a []int, m int, b []int, n int) {
	i, j, k := m-1, n-1, m+n-1                 // Tails of shelf a, box b, vacant right cubby
	for j >= 0 {                               // Stop once supply box b is empty!
		if i >= 0 && a[i] > b[j] {             // Guard i>=0 (when a finishes first!)
			a[k] = a[i]; i--
		} else {
			a[k] = b[j]; j--                   // Drops comic 9 into far-right cubby first
		}
		k--
	}
}
```

```python
def merge_two_sorted_arrays(a: list[int], m: int, b: list[int], n: int) -> None:
    i, j, k = m - 1, n - 1, m + n - 1
    while j >= 0:
        if i >= 0 and a[i] > b[j]:
            a[k] = a[i]
            i -= 1
        else:
            a[k] = b[j]
            j -= 1
        k -= 1
```

---

## Render Prompt — Paste-Ready (Strict Minimal-Text Rule, Canonical Cast)

```
[STYLE] Handcrafted 1:12 scale physical miniature diorama stop-motion still — carved basswood, sculpted polymer clay, miniature illustrated hardbound comic books, patinated antique brass, hand-woven jute. Macro 50mm prime lens, f/4 deep focus, warm sunlit pantry daylight key, eye-level camera, 16:9 widescreen. Big O City stop-motion chibi proportions. No Pixar/glossy CGI, no words, no equations, no captions — raw numerals 0, 1, 3, 4, 5, 6, 8, 9 only.

[SETTING] Sunlit whitewashed linear pantry workshop with one seven-cubby cedar comic shelf, one lower supply crate beside it, an upper quiet finished rail behind, a neutral one-stripe Easy jute rug underfoot, a continuous green moss corridor straight to a bright sunlit archway, and an ajar cobwebbed boarded wooden door on the near right flank.

[CAST:LINK] Canonical Link — boy with goggles up on his hair, green jacket, short lengths of steel chain clipped strictly AT HIS BELT (hands empty of chains!); stop-motion puppet chibi proportions.

[BEACON:two-windows performed by LINK] Link stands carefully behind the shelf with steady hands (brows slightly knit, lips pressed), lowering the tallest comic book stamped `9` from the right end of the lower box straight into the far-right empty cubby (slot 7) of the main shelf.

[DATA] Main cedar shelf (7 cubbies left-to-right): first three hold sorted comics `3`, `5`, `8`; next three are empty cubbies stamped lightly `0`; far-right cubby receives comic `9`. Lower foreground wooden supply box holds sorted comics `1`, `4`, `6` (with `9` being lifted). Quiet upper echo shelf high behind shows the completed seven-book order `1`, `3`, `4`, `5`, `6`, `8`, `9`.

[ODDITY] Tallest book `9` drops into the far-right empty cubby while unread smaller books `3`, `5`, `8` sit completely safe at the left end of the same shelf.

[SENSORY] A loose comic page fluttering slightly as book `9` drops straight into the wooden cubby.

[RUG] Neutral undyed woven jute rug underfoot with EXACTLY ONE dark-tan border stripe (Easy), understated and intact.

[DANGER] O(m+n): one continuous broad walkable green moss route runs straight to the far sunlit archway.

[TRAP] Near right flank ajar cobwebbed boarded door with canonical Destiny peeking dimly from darkness: tiny russet chibi trap devil, tousled auburn hair, short rough charcoal horns, amber eyes, one small fang, ragged charcoal vest and trousers, worn boots, thin arrow-tipped tail, beside a cluttered spare table copying both rows outward (O(m+n) extra-space wrong turn).
```

# Memory Room — Two Sum (`prep-arrays-two-sum`) — v3.0 Human Inference

> **Grammar Standard:** [Memory Room Grammar v3.0 Human Inference](../memory-room-grammar-v3-human-inference.md)  
> **Problem:** Two Sum · Easy · Array / Hash Map · Time: $O(n)$ expected · Space: $O(n)$

---

## Room Specification (YAML)

```yaml
room:
  problem: two-sum
  id: prep-arrays-two-sum
  grammar: v3.0
  publication_state: archived
  difficulty: Easy
  complexity:
    time: O(n)
    space: O(n)
    friction_model: "single-motion indexed key retrieval: instant O(1) grab per arriving item across n arrivals"

  setting: key-cabinet
  setting_line: >
    Timber-panelled entry hall with a low, wide, free-standing open-lattice key cabinet
    housing labeled brass hooks, a clean foreground floor aisle, and an open sunlit archway
    receding into a deeper hall.
  temporal_mode: three-zone-depth
  style_mode: hybrid-lore

  depth_layout:
    foreground: >
      A compact wooden input tray resting on the threshold tile, holding loose numbered
      wooden tags [11, 2, 15, 7] with aligned zero-based index markers [0, 1, 2, 3] beneath.
    midground: >
      The active lattice key cabinet where previously seen tags (11, 2, 15) are hung on their
      respective numbered hooks. Prof. Quest stands mid-step as arriving tag 7 reaches the counter.
    background: >
      A brass result scale bathed in the far sunlit arch, illuminated and waiting for the
      pair of matching zero-based indices.

  causal_inference:
    visual_paradox: >
      As loose tag 7 approaches the key cabinet, stored tag 2 lifts effortlessly from its hook
      and swings toward 7 on a taut connecting cord, tapping Prof. Quest's magnifying lens in
      defiance of gravity.
    constraint_question: >
      Why did hook 2 swing forward specifically when tag 7 entered, while hooks 11 and 15 remained motionless?
    invariant_rule: >
      Every arriving value v instantaneously seeks its unique complement (target - v = 9 - 7 = 2).
      Only the complement hook possesses the magnetic affinity; no linear scan of other hooks occurs.
    code_mapping: >
      if (target - v) in seen:
          return [seen[target - v], current_index]
    counterfactual:
      scenario: >
        What if the arriving tag were 4 instead of 7?
      consequence: >
        target - 4 = 5. No hook labeled 5 exists on the cabinet; no tag swings forward;
        tag 4 is placed onto a new empty hook with index tag 3, and the scan continues.

  anchor:
    technique: one-pass-hash-map
    performer: prof-quest
    action: >
      Prof. Quest holds a large dinner-plate magnifying lens right at the cabinet lattice;
      his hands scramble in delighted fluster as the knotted [2, 7] pair taps the glass.
    apparatus: lattice key cabinet with numbered hooks and small index pouch attachments
    expression: >
      flustered scramble: knees bent, mouth parted in astonishment, goggles askew,
      gaze locked on the converging pair

  witness: null

  data:
    representation: numbered wooden tags on brass hooks and floor tray
    input_sample: "nums = [11, 2, 15, 7], target = 9"
    solution_target: "indices [1, 3] (since nums[1]=2 and nums[3]=7 sum to 9)"

  trap:
    wrong_approach: quadratic-all-pairs-scan
    manifestation: >
      A weathered side door stands slightly ajar on the near left wall. Through the crack,
      horned Destiny is visible endlessly comparing every loose tag against every other loose
      tag on two handheld balance pans—the wasted O(n²) exhaustive search.
```

---

## 4-Step Causal Deduction Walkthrough

1. **Step 1: Visual Paradox ("What's impossible?")**  
   Tag 2 lifts from its hook and connects directly to arriving tag 7 in mid-air.
2. **Step 2: Constraint Question ("Why?")**  
   $2 + 7 = 9$. The room target is 9. Only the exact difference ($9 - 7$) reacts.
3. **Step 3: Invariant Deduction ("What holds constant?")**  
   We do not compare tag 7 against 11, 2, and 15 one-by-one. We calculate $9 - 7 = 2$ and perform an $O(1)$ direct lookup into the pre-indexed cabinet.
4. **Step 4: Implementation Code Recovery**  
   ```python
   def twoSum(nums: list[int], target: int) -> list[int]:
       seen = {} # The key cabinet hooks
       for i, v in enumerate(nums): # Input tray along the aisle
           complement = target - v # The affinity tension
           if complement in seen:  # Hook swings to tap the lens
               return [seen[complement], i]
           seen[v] = i # Hang tag v with index i on the hook
   ```

---

## Synthesized Render Prompt

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — cinematic single key light, deep focus from foreground threshold to far archway, chibi character canon with expressive posture. Realistic human-scale interior. No floating labels or subtitles.

[SETTING] Timber-panelled entry hall. In the midground, a low, wide, free-standing open-lattice key cabinet with numbered brass hooks. A clear stone floor aisle connects the near door to an open sunlit archway in the background.

[DEPTH:FOREGROUND] On the near floor tile, a neat wooden input tray displays four numbered tags: 11, 2, 15, and 7, each with a small aligned index plaque beneath (0, 1, 2, 3). A brass medallion near the tray reads 9.

[DEPTH:MIDGROUND & ANCHOR] Prof. Quest (explorer jacket, forehead goggles, backpack) peers through a dinner-plate magnifying glass at the cabinet. Tags 11 and 15 hang calmly on their hooks. In an impossible mid-air motion, tag 2 has swung forward on its cord to meet loose tag 7 right in front of the lens. Quest reacts with open-mouthed fluster, knees bent, arms balancing lens and notebook.

[DEPTH:BACKGROUND] The far arched doorway opens into a bright sunlit corridor, where an illuminated pedestal holds an empty velvet tray awaiting the final pair [1, 3].

[TRAP] In the near left shadow, a boarded door stands slightly ajar. Tiny horned Destiny peeks out, fruitlessly pairing tags two-by-two on a handheld balance.
```

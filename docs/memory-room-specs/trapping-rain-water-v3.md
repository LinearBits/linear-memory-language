# Memory Room — Trapping Rain Water (`prep-arrays-trap-rain-water`) — v3.0 Human Inference

> **Grammar Standard:** [Memory Room Grammar v3.0 Human Inference](../memory-room-grammar-v3-human-inference.md)  
> **Problem:** Trapping Rain Water · Hard · Two Pointers · Time: $O(n)$ · Space: $O(1)$

---

## Room Specification (YAML)

```yaml
room:
  problem: trapping-rain-water
  id: prep-arrays-trap-rain-water
  grammar: v3.0
  publication_state: archived
  difficulty: Hard
  complexity:
    time: O(n)
    space: O(1)
    friction_model: "single inward pass of two converging boundary stops; zero auxiliary allocation"

  setting: pantry-run
  setting_line: >
    Ancient vaulted stone cistern pantry with six equal pine cubbies in one straight run
    across the midground, a floor drainage gutter in the foreground, a dry elevated walkway
    behind the cubbies, and a sunlit roman archway receding into a dry hall beyond.
  temporal_mode: kinetic-vector
  style_mode: hybrid-lore

  depth_layout:
    foreground: >
      A shallow stone drainage gutter with zero standing water, keeping the near threshold
      dry and clear.
    midground: >
      Six equal pine cubby slots [4, 2, 0, 3, 2, 5]. Leo stands on the dry rear walkway;
      his continuous sleeves stretch horizontally to touch the outer rims at indices 0 and 5.
      Interior water pockets hover cleanly up to height 4.
    background: >
      A sunlit vaulted archway leading into a completely dry ancient library hall, representing
      the safe, dry termination of the algorithm.

  causal_inference:
    visual_paradox: >
      A shaft of rain falls strictly over the four interior slots (indices 1–4). The water does
      not splash, leak, or spill: it forms four distinct, crystal-clear, levitating water
      pockets that level off exactly at height 4. Meanwhile, right boundary marker 5 rises
      visibly dry above the waterline, and Leo stands completely dry on his rear aisle.
    constraint_question: >
      Why does the trapped water across all interior pockets stop precisely at level 4 instead
      of filling up to level 5 or draining out?
    invariant_rule: >
      The lower boundary wall strictly limits the containment capacity of the entire enclosure.
      Because leftMax (4) < rightMax (5), no interior pocket can hold water above level 4.
      Therefore, the left pointer is advanced, adding (leftMax - height[i]) to the total.
    code_mapping: >
      if left_max < right_max:
          left += 1
          left_max = max(left_max, height[left])
          total_water += left_max - height[left]
    counterfactual:
      scenario: >
        What if the right boundary marker were height 3 instead of 5?
      consequence: >
        Now rightMax (3) < leftMax (4). The waterline across the interior pockets would instantly
        drop to level 3, and the right pointer would advance inward instead of the left.

  anchor:
    technique: opposing-two-pointers
    performer: leo
    action: >
      Leo stands on the dry rear aisle with arms stretched horizontally at shoulder height,
      flat hands resting on the equal rims of the boundary cubbies (left height 4, right height 5).
    apparatus: two continuous olive sleeves acting as horizontal caliper stops across the array bounds
    expression: >
      focused working poise: brows slightly raised, lips pressed, gaze tilted toward the lower
      left boundary where the water level is bound

  witness:
    performer: ness
    reaction: >
      doubting lean: one pace back on dry side tile, cork stopper in hand, leaning skeptically
      with head cocked and one eye narrowed
    target_of_gaze: the hovering rectangular water pockets

  data:
    representation: six pine cubbies with small carved height numbers [4, 2, 0, 3, 2, 5]
    input_sample: "height = [4, 2, 0, 3, 2, 5]"
    solution_target: "9 units (interior pockets hold 2, 4, 1, 2 units = 9)"

  trap:
    wrong_approach: quadratic-per-bar-rescan
    manifestation: >
      A cobwebbed boarded door on the left flank stands slightly open. Inside the dark alcove,
      horned Destiny is seen holding two wooden rulers, repeatedly rescanning all bars left
      and right for every single slot—the naive O(n²) rescan.
```

---

## 4-Step Causal Deduction Walkthrough

1. **Step 1: Visual Paradox ("What's impossible?")**  
   Four clear water blocks levitate in separate cubbies up to height 4, without spilling, while right marker 5 stays dry above.
2. **Step 2: Constraint Question ("Why?")**  
   Left wall is 4, right wall is 5. Water cannot rise above the shorter wall ($4 < 5$), otherwise it would spill over the left edge.
3. **Step 3: Invariant Deduction ("What holds constant?")**  
   `waterline = min(leftMax, rightMax)`. When `leftMax < rightMax`, the left side is the bottleneck, so we can definitively calculate water at `height[left]` without knowing anything further about the right side!
4. **Step 4: Implementation Code Recovery**  
   ```python
   def trap(height: list[int]) -> int:
       if not height:
           return 0
       l, r = 0, len(height) - 1
       l_max, r_max = height[l], height[r]
       trapped = 0
       while l < r:
           # Paradox resolved: the lower max dictates the waterline
           if l_max < r_max:
               l += 1
               l_max = max(l_max, height[l])
               trapped += l_max - height[l]
           else:
               r -= 1
               r_max = max(r_max, height[r])
               trapped += r_max - height[r]
       return trapped
   ```

---

## Synthesized Render Prompt

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — cinematic key light through an overhead stone skylight, deep focus from foreground gutter to far vaulted hallway. Chibi Big O City character canon with physical poise. Realistic textures: wet stone, pine timber, crystal water.

[SETTING] Ancient stone cistern pantry. In the midground, a straight run of six pine cubbies. Behind the cubbies, a raised dry stone walkway. In the foreground, an empty dry drainage gutter. In the background, a dry sunlit archway leads to a vaulted hall.

[DEPTH:FOREGROUND] Stone drainage gutter, completely dry and clean, leading across the floor.

[DEPTH:MIDGROUND & ANCHOR] Leo (olive jacket, oversized boots, round glasses) stands on the elevated dry rear aisle. His continuous olive sleeves stretch horizontally across the entire run, hands flat on the rims of cubby 0 (height 4) and cubby 5 (height 5). Between them, cubbies 1 to 4 hold heights [2, 0, 3, 2]. Indoor rain falls strictly from the skylight into these four slots, forming four clear hovering water pockets leveling off at height 4 (holding 2, 4, 1, 2 units). The right height-5 post stands dry above the water. A small graduated beaker on dry tile reads 9.

[WITNESS] On the dry left side tile, Ness (black jacket, gold badge) leans skeptically toward the water pockets with head tilted and one eye narrowed, holding a glass stopper.

[DEPTH:BACKGROUND] Through the sunlit archway, a calm, dry hallway recedes into soft light.

[TRAP] In the near left shadows, a boarded door stands ajar with tiny horned Destiny peeking out, holding two rulers scanning left and right.
```

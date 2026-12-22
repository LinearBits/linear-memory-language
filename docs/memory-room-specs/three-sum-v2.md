# Memory Room — 3Sum (`prep-sorting-3sum`) — Version 2 (Grammar v3.1)

> **Wing:** Arrays & Two Pointers (Sunlit Linear Pantry & Workshop Runways)  
> **Grammar Standard:** [Memory Room Grammar v3.1](../memory-room-grammar-v3-human-inference.md)  
> **Problem:** 3Sum · Medium · Sorting + Two Pointers · Time: $O(n^2)$ · Space: $O(1)$ (or $O(n)$ for sort)  
> **Core Concept:** A fixed pivot clamp balancing an opposing two-pointer caliper, with a spring-loaded duplicate kicker.

---

## Room Specification (YAML)

```yaml
room:
  problem: 3sum
  id: prep-sorting-3sum
  grammar: v3.1
  asset_version: v2
  draft_preview_asset: /assets/memory-scene-previews/three-sum-v2-diorama-v1.png
  publication_state: published
  difficulty: Medium
  complexity:
    time: O(n^2)
    space: O(1)
    friction_model: "sorted linear runway with n pivot clamp settings, each sweeping two pointers once"

  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: workshop-bench
  setting_line: >
    Sunlit carpentry workshop with a long straight cedar runway holding height-sorted iron weight
    cubes [-4, -1, -1, 0, 1, 2], an overhead triangular three-pan brass balance yoke, and a sunlit
    archway leading into a finished gallery in the background.
  temporal_mode: kinetic-vector
  style_mode: hybrid-lore

  depth_layout:
    foreground: >
      The head of the sorted stone runway where the negative weights sit, beginning with cold
      dark iron block -4. Beside it, an empty brass zero-target medallion hangs suspended.
    midground: >
      The active balancing station. An iron pivot clamp firmly locks block -1 (index 1). To its right,
      two sliding caliper arms hold blocks -1 (left) and 2 (right). The triangular three-pan brass yoke
      hovers overhead, clicking into perfect level horizontal alignment as -1 + (-1) + 2 = 0.
      A small spring-loaded wooden kicker sits beside the rail, poised to swat duplicate blocks away.
    background: >
      A sunny arched alcove where completed unique triplet baskets [[-1, -1, 2], [-1, 0, 1]]
      rest illuminated on a mahogany display shelf.

  causal_inference:
    visual_paradox: >
      The overhead triangular brass yoke has three suspended pans. Locking pivot cube -1 on the left
      and sliding the two caliper hands onto -1 and 2 causes all three pans to freeze in dead-level
      equilibrium. Simultaneously, a spring-loaded wooden foot beside the rail swats an identical
      duplicate block -1 into a side hopper with a sharp comical "CLACK!", preventing duplicate triplets.
    constraint_question: >
      Why did the wooden kicker swat the identical block away, and why does one clamp stay locked
      while the two calipers move?
    invariant_rule: >
      The array is sorted first (O(n log n)). Fixing pivot nums[i] reduces the problem to finding two
      numbers summing to -nums[i]. To guarantee unique triplets without extra memory, any element
      identical to its neighbor (nums[i] == nums[i-1] or nums[l] == nums[l-1]) must be skipped.
    code_mapping: >
      nums.sort()
      for i in range(len(nums) - 2):
          if i > 0 and nums[i] == nums[i - 1]: continue # Kicker swats duplicate
          l, r = i + 1, len(nums) - 1
          while l < r:
              total = nums[i] + nums[l] + nums[r]
              if total == 0:
                  res.append([nums[i], nums[l], nums[r]])
                  while l < r and nums[l] == nums[l + 1]: l += 1 # Skip duplicate
                  while l < r and nums[r] == nums[r - 1]: r -= 1 # Skip duplicate
                  l += 1; r -= 1
              elif total < 0: l += 1
              else: r -= 1
    counterfactual:
      scenario: >
        What if the pivot cube were clamped to -4 instead of -1?
      consequence: >
        The largest possible pair sum on the remaining runway is 1 + 2 = 3.
        -4 + 3 = -1 < 0 (yoke permanently dips left). The two calipers exhaust the runway without
        ever reaching zero, and zero triplets are dropped.

  anchor:
    technique: sort-and-two-pointers
    performer: dex
    action: >
      Dex locks the heavy iron pivot clamp onto -1 with his left hand, while his right hand guides
      the two-pointer sliding caliper yoke onto -1 and 2.
    apparatus: triangular three-pan brass balance yoke with an iron pivot clamp and a spring-loaded duplicate kicker
    expression: >
      intense satisfaction: gritted grin, eyes focused through soot-stained goggles as the three pans align

  witness:
    performer: tya
    reaction: >
      brisk approval: standing beside the duplicate kicker with stopwatch in hand, nodding as the
      wooden foot kicks the duplicate block into the recycling chute
    target_of_gaze: the clicking triangular yoke

  data:
    representation: sorted iron weight cubes [-4, -1, -1, 0, 1, 2] on a numbered stone runway
    input_sample: "nums = [-1, 0, 1, 2, -1, -4]"
    solution_target: "[[-1, -1, 2], [-1, 0, 1]]"

  visible_motion: >
    With pivot -1 clamped, the two sliding caliper arms converge on -1 and 2 while the spring-loaded wooden kicker swats the duplicate -1 cube into the side hopper.
  sensory_tells:
    - A puff of cedar sawdust rises where the wooden kicker arm swats the duplicate -1 cube off the rail.
    - All three hanging brass pans lock in dead-level horizontal equilibrium at sum 0.
  event_effects:
    - event: Clamped pivot -1 and caliper pair (-1, 2) sum to 0 while an adjacent duplicate -1 waits on the rail.
      evidence: The three-pan yoke levels out and the duplicate kicker clears the repeated -1 cube.
      effect: Only unique triplets [[-1, -1, 2], [-1, 0, 1]] reach the display shelf.

  trap:
    wrong_approach: cubic-brute-force
    manifestation: >
      Behind a broken boarded door in the shadowy near left wall, tiny horned Destiny is buried
      under a mountain of wooden blocks, endlessly testing every set of three blocks in three
      nested loops—the sluggish O(n³) cubic brute-force trap.
```

---

## 3-Line Whiteboard Code Trigger

When standing at a whiteboard, this single image instantly triggers the entire algorithm:
```python
nums.sort() # 1. Sort the runway first!
for i in range(len(nums) - 2): # 2. Clamp pivot i; kicker skips duplicates (if nums[i]==nums[i-1]: continue)
    l, r = i + 1, len(nums) - 1 # 3. Two-pointer sweep for target -nums[i], skipping duplicate twins!
    while l < r:
        s = nums[i] + nums[l] + nums[r]
        if s == 0:
            ans.append([nums[i], nums[l], nums[r]])
            while l < r and nums[l] == nums[l+1]: l += 1
            while l < r and nums[r] == nums[r-1]: r -= 1
            l += 1; r -= 1
        elif s < 0: l += 1
        else: r -= 1
```

---

## Render Prompt (Version 2 / v3.1)

```
[STYLE] Handcrafted 1:12 scale physical miniature diorama set, macro 50mm prime lens photography, f/2.8 shallow tilt-shift depth of field, warm miniature incandescent tungsten filament lighting with angled sunlight through miniature multi-pane windows, authentic tactile physical materials (polished cedar runway, miniature cold-rolled iron cubes, patinated brass three-pan scale, real cedar sawdust motes). Stop-motion armature puppet aesthetic (à la Laika/Wes Anderson). No CGI gloss, no floating math glyphs.

[SETTING] Arrays & Two Pointers Wing: Sunlit Carpentry Workshop Runway miniature set. A long straight cedar workbench runs down the center of an exposed-beam timber workshop model, with an open sunlit gallery archway in the far background.

[DEPTH:FOREGROUND] On the near cedar bench, miniature iron weight cubes sit in ascending order: -4, followed by -1. A tiny stamped brass plaque marked 0 hangs suspended over the rail.

[DEPTH:MIDGROUND & ANCHOR] Handcrafted stop-motion puppet Dex (matte terracotta polymer clay head, tousled rust-brown yarn hair, turned-brass welding goggles, miniature leather work overalls over an orange flannel shirt with brass micro-rivets) operates the central workstation. A miniature cast-iron vise-clamp locks the first -1 block. Beside it, two sliding miniature brass calipers hold the second -1 block and the +2 block. An overhead triangular brass balance yoke with three miniature hanging pans on delicate chains has clicked into perfect dead-level horizontal alignment. Beside the rail, a spring-loaded wooden kicker arm has just swatted an identical duplicate -1 block into a side hopper with a puff of real cedar sawdust. Dex grins through his round goggles in artisan triumph.

[WITNESS] Handcrafted stop-motion puppet Tya (terracotta clay face, tightly braided black embroidery floss, crimson dyed-linen tunic) stands beside the duplicate hopper holding a miniature turned-brass stopwatch, nodding in crisp approval.

[DEPTH:BACKGROUND] Through the sunlit miniature arched doorway, completed velvet-lined baskets on a mahogany shelf display the verified unique triplets [[-1, -1, 2], [-1, 0, 1]].

[TRAP] On the near left flank, behind an ajar cobwebbed miniature door, tiny sculpted clay creature Destiny sits trapped under a collapsed pile of wooden cubes, fruitlessly trying to test three blocks at a time in cubic time.
```

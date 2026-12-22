# Memory Room — Two Sum (`prep-arrays-two-sum`) — Version 2 (Grammar v3.1)

> **Wing:** Arrays & Two Pointers (Sunlit Linear Pantry & Workshop Runways)  
> **Grammar Standard:** [Memory Room Grammar v3.1](../memory-room-grammar-v3-human-inference.md)  
> **Problem:** Two Sum · Easy · Array / Hash Map · Time: $O(n)$ · Space: $O(n)$  
> **Core Concept:** Real-life physical representation of complementary matching with zero floating math glyphs.

---

## Room Specification (YAML)

```yaml
room:
  problem: two-sum
  id: prep-arrays-two-sum
  grammar: v3.1
  asset_version: v2
  draft_preview_asset: /assets/memory-scene-previews/two-sum-v2-diorama-v1.png
  publication_state: published
  difficulty: Easy
  complexity:
    time: O(n)
    space: O(n)
    friction_model: "single-motion indexed key retrieval: instant O(1) grab per arriving item across n arrivals"

  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: key-cabinet
  setting_line: >
    Sunlit wooden entry workshop: long whitewashed timber pantry wall lined with brass hooks,
    a low central pine lattice cabinet, a clear straight stone aisle running from the doorway
    to a sunlit garden archway in the far background.
  temporal_mode: three-zone-depth
  style_mode: hybrid-lore

  depth_layout:
    foreground: >
      A shallow carved pine runway holding four distinct heavy wooden numbered blocks
      [11, 2, 15, 7] with small brass index plaques [0, 1, 2, 3] set below each slot.
      A single target weight on a brass pedestal reads 9.
    midground: >
      The lattice key cabinet. Hooks for 11, 2, and 15 are hung with their index pouches.
      Prof. Quest holds block 7 at the counter; stored block 2 spontaneously swings off its
      brass hook on a taut wire and taps Quest's magnifying glass with a bright crystalline chime.
    background: >
      A bright open garden archway where a golden weighing scale waits in the sun, its pans
      balanced and illuminated.

  causal_inference:
    visual_paradox: >
      Stored block 2 on the key cabinet lifts upward in mid-air against gravity the instant
      block 7 enters the threshold, swinging across the aisle to smack its face directly against 7,
      while blocks 11 and 15 hang totally inert on their hooks.
    constraint_question: >
      Why did block 2 jump forward exclusively for block 7, while all other hooks remained asleep?
    invariant_rule: >
      The target sum is 9. Every arriving value v has exactly one complementary value (9 - v = 2).
      The hash map key-cabinet instantly resolves that single complement in O(1) time without
      scanning the remaining hooks.
    code_mapping: >
      complement = target - v
      if complement in seen:
          return [seen[complement], i]
      seen[v] = i
    counterfactual:
      scenario: >
        What if the arriving block were 10 instead of 7?
      consequence: >
        9 - 10 = -1. No hook labeled -1 exists; block 10 creates zero magnetic attraction;
        Quest calmly hangs 10 on a new empty hook labeled with index 4, and continues waiting.

  anchor:
    technique: one-pass-hash-map
    performer: prof-quest
    action: >
      Prof. Quest peers through his brass dinner-plate magnifying glass; as the two blocks snap
      together against the lens, his knees buckle, his white hair bristles in comical shock, and
      his monocle pops out of his eye on its brass chain.
    apparatus: lattice key cabinet with labeled hooks and attached zero-based index pouches
    expression: >
      flustered shock: mouth agape, eyebrows lifted above forehead goggles, arms juggling lens and notebook

  witness: null

  data:
    representation: heavy carved pine blocks on brass hooks and floor runway
    input_sample: "nums = [11, 2, 15, 7], target = 9"
    solution_target: "indices [1, 3] (nums[1]=2 and nums[3]=7)"

  visible_motion: >
    Stored block 2 swings off its brass cabinet hook on a taut wire to meet block 7 in front of Prof. Quest's magnifying glass.
  sensory_tells:
    - The brass rim of Quest's magnifying glass vibrates with a visible crystalline ring as blocks 2 and 7 snap flush together.
    - Quest's glass monocle swings mid-air on its brass chain with visible motion blur.
  event_effects:
    - event: Stored block 2 answers arriving block 7 for target 9.
      evidence: Block 2 swings off hook index 1 to meet block 7 at index 3.
      effect: Their index pouches [1, 3] are returned in O(1) lookup time.

  trap:
    wrong_approach: quadratic-exhaustive-scan
    manifestation: >
      Through a cobwebbed boarded door slightly ajar on the near left wall, tiny horned Destiny
      is seen sweating profusely, repeatedly picking up two heavy blocks at a time and weighing
      every single possible pair on a hand-balance—the exhausting O(n²) all-pairs scan.
```

---

## 3-Line Whiteboard Code Trigger

When standing at a whiteboard, this single image instantly triggers the entire algorithm:
```python
seen = {} # 1. The key cabinet on the wall
for i, v in enumerate(nums): # 2. Each block arriving down the runway
    if target - v in seen: # 3. BOOM: Complement block swings and taps the lens!
        return [seen[target - v], i]
    seen[v] = i # Hang on its hook for future arrivals
```

---

## Render Prompt (Version 2 / v3.1)

```
[STYLE] Handcrafted 1:12 scale physical miniature diorama set, macro 50mm prime lens photography, f/2.8 shallow tilt-shift depth of field, warm miniature incandescent tungsten filament lighting, authentic tactile physical materials (hand-carved whittled basswood, sculpted terracotta polymer clay, patinated antique brass, real woven linen). Stop-motion armature puppet aesthetic (à la Laika/Wes Anderson). No CGI gloss, no floating math glyphs.

[SETTING] Arrays & Two Pointers Wing: Sunlit Linear Workshop Pantry miniature set. Hand-laid miniature stone pavers, whitewashed plaster walls with subtle trowel textures, a miniature pine lattice key cabinet with tiny turned-brass hooks in the midground, open archway leading to a warm sunlit miniature garden courtyard in the background.

[DEPTH:FOREGROUND] On the near miniature floor, a carved wooden runway holds four numbered miniature pine blocks [11, 2, 15, 7] with tiny stamped brass plaques underneath marked [0, 1, 2, 3]. A solid cast-brass weight stamped 9 sits on a miniature pedestal beside the threshold.

[DEPTH:MIDGROUND & ANCHOR] Handcrafted stop-motion puppet Prof. Quest (carved whittled pine face, spun-wool hair, real glass monocle, tailored khaki linen expedition vest) holds a miniature brass-rimmed magnifying glass at the cabinet counter. Block 7 is held in his articulated wooden hand. In an impossible magnetic leap, block 2 has flown off its hook on a taut wire and snapped flush against block 7 directly in front of the lens. Quest reacts in slapstick shock: knees bent, mouth carved wide open in astonishment, wire-suspended monocle swinging mid-air with visible motion blur. Hooks 11 and 15 hang totally inert on the wall.

[DEPTH:BACKGROUND] Through the sunlit miniature garden archway, an illuminated wooden pedestal holds an empty velvet-lined tray awaiting the final pair [1, 3].

[TRAP] On the near left flank, a miniature weathered five-plank wooden door stands ajar with real cobwebs. Tiny sculpted polymer clay creature Destiny (curved ebony horns, rough burlap patchwork vest) peeks out, fruitlessly balancing pairs of heavy blocks on a miniature hand-scale.
```

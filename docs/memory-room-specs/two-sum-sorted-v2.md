# Memory Room — Two Sum II - Input Array Is Sorted (`two-sum-sorted`) — Version 2 (Grammar v3.1)

> **Wing:** Arrays & Two Pointers (Sunlit Linear Pantry & Workshop Runways)  
> **Grammar Standard:** [Memory Room Grammar v3.1](../memory-room-grammar-v3-human-inference.md)  
> **Problem:** Two Sum II · Medium · Two Pointers (Sorted Array) · Time: $O(n)$ · Space: $O(1)$  
> **Core Concept:** Physical balance beam where sorted order forces inward pointer convergence.

---

## Room Specification (YAML)

```yaml
room:
  problem: two-sum-sorted
  id: two-sum-sorted
  grammar: v3.1
  asset_version: v2
  draft_preview_asset: /assets/memory-scene-previews/two-sum-sorted-v2-diorama-v1.png
  publication_state: published
  difficulty: Medium
  complexity:
    time: O(n)
    space: O(1)
    friction_model: "two converging caliper hands on a sorted shelf; zero auxiliary allocation"

  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: pantry-run
  setting_line: >
    Bright whitewashed pantry corridor with an unbroken straight cedar counter receding
    from the near doorway to a sunlit garden archway, holding four sorted glass jars
    [2, 7, 11, 15] with brass position plates [1, 2, 3, 4] beneath.
  temporal_mode: kinetic-vector
  style_mode: hybrid-lore

  depth_layout:
    foreground: >
      A dry floor threshold with position plate 1 holding the smallest jar (2) on the left,
      and a target brass scale stamped 9 sitting on the central counter.
    midground: >
      The straight sorted counter. Ness's long outstretched arms span across the shelf. Her left
      hand rests on jar 2; her right hand has been violently dragged inward from jar 15 past 11
      onto jar 7, as an overhead brass balance yoke tips and then clicks into perfect level alignment.
    background: >
      A sunlit pantry archway where a golden dumbwaiter waits to hoist the verified pair
      [1, 2] up to the kitchen.

  causal_inference:
    visual_paradox: >
      The overhead balance yoke connected to Ness's wrists plunges down sharply whenever her
      hands touch a sum greater than 9, physically dragging her right hand inward along the shelf
      slot-by-slot, until resting on 7 where the yoke instantly snaps horizontal with a ringing chime.
    constraint_question: >
      Why did the right hand step inward toward smaller numbers instead of the left hand moving?
    invariant_rule: >
      In a sorted array, if numbers[left] + numbers[right] > target (2 + 15 = 17 > 9), the sum is
      too large. Incrementing left would only make it larger; therefore, decrementing right is the
      only valid move that can decrease the sum toward target.
    code_mapping: >
      current_sum = numbers[l] + numbers[r]
      if current_sum == target:
          return [l + 1, r + 1]
      elif current_sum > target:
          r -= 1
      else:
          l += 1
    counterfactual:
      scenario: >
        What if the target sum were 18 instead of 9?
      consequence: >
        At the start, 2 + 15 = 17 < 18 (too small). The yoke would dip on the left, dragging Ness's
        left hand rightward from 2 onto 7 (7 + 15 = 22 > 18), reversing pointer direction.

  anchor:
    technique: opposing-two-pointers
    performer: ness
    action: >
      Ness stands centered behind the counter with arms stretched horizontally like brass calipers.
      Her left hand grips jar 2; her right hand grips jar 7. The level balance yoke rests balanced
      across her shoulders.
    apparatus: overhead brass balance scale linked by cords to two sliding wooden hand-calipers
    expression: >
      satisfied detective smirk: chin up, one eye narrowed, eyebrow arched, listening to the
      level chime of the balanced yoke

  witness:
    performer: leo
    reaction: >
      amazed relief: leaning over the flour bin, wiping brow with an oversized canvas sleeve,
      grinning as the balance settles level
    target_of_gaze: the clicking balance yoke

  data:
    representation: four glass preserve jars sorted by volume [2, 7, 11, 15] with 1-based brass tags
    input_sample: "numbers = [2, 7, 11, 15], target = 9"
    solution_target: "positions [1, 2] (numbers[0]=2, numbers[1]=7)"

  visible_motion: >
    The overhead brass balance yoke drags Ness's right caliper hand inward from jar 15 past jar 11 onto jar 7 until the beam snaps horizontal.
  sensory_tells:
    - The brass balance beam clicks into dead-level horizontal alignment across Ness's shoulders.
    - Wheat flour dust motes puff upward from the cedar counter as the right caliper settles on jar 7.
  event_effects:
    - event: Sum 2 + 15 = 17 and 2 + 11 = 13 exceed target 9 on the sorted shelf.
      evidence: The heavier right side tips the yoke downward, pulling the right hand leftward onto jar 7.
      effect: Jars 2 and 7 balance at 9, returning 1-based positions [1, 2] in O(1) extra space.

  trap:
    wrong_approach: hash-table-extra-space
    manifestation: >
      Through an ajar pantry closet door on the near right, horned Destiny is seen feverishly
      hammering hundreds of unnecessary wooden pegs into a wall to build a hash table—wasting
      O(n) auxiliary space when the array was already sorted.
```

---

## 3-Line Whiteboard Code Trigger

When standing at a whiteboard, this single image instantly triggers the entire algorithm:
```python
l, r = 0, len(numbers) - 1 # 1. Ness's arms spanning the sorted ends
while l < r: # 2. Balance tilts: too heavy -> right steps left; too light -> left steps right
    s = numbers[l] + numbers[r]
    if s == target: return [l + 1, r + 1] # 3. Level chime: return 1-based positions!
    elif s > target: r -= 1
    else: l += 1
```

---

## Render Prompt (Version 2 / v3.1)

```
[STYLE] Handcrafted 1:12 scale physical miniature diorama set, macro 50mm prime lens photography, f/2.8 shallow tilt-shift depth of field, warm miniature incandescent tungsten filament lighting, authentic tactile physical materials (carved cedarwood, hand-blown miniature glass jars, sculpted porcelain-finish clay, patinated brass scale, real wheat flour dust motes). Stop-motion armature puppet aesthetic (à la Laika/Wes Anderson). No CGI gloss, no floating math glyphs.

[SETTING] Arrays & Two Pointers Wing: Whitewashed Linear Pantry miniature set. Long straight cedar countertop running along the left wall, miniature open shelving receding into a sunny open kitchen archway in the far background.

[DEPTH:FOREGROUND] On the near counter, a tiny stamped brass position plate marked 1 holds a miniature glass preserve jar labeled 2. A central brass scale weight marked 9 sits beside a miniature turned-wood flour barrel.

[DEPTH:MIDGROUND & ANCHOR] Handcrafted stop-motion puppet Ness (sculpted porcelain-finish polymer clay head, dark curly spun-wool hair, tailored charcoal wool felt detective coat with stamped brass star badge) stands centered behind the counter with outstretched articulated wooden arms spanning the shelf. A miniature overhead brass balance yoke with delicate hanging wire linkages rests across her wrists. Her left hand grips jar 2 (position 1); her right hand has been physically dragged inward to grip jar 7 (position 2). Jars 11 and 15 sit further right. The balance yoke has just clicked into dead-level horizontal alignment with a ringing chime. Ness holds a confident, skeptical half-smirk with one hand-painted raised eyebrow.

[WITNESS] Handcrafted stop-motion puppet Leo (sculpted peach clay head, round wireframe spectacles, olive canvas jacket with miniature buckles) leans against a flour barrel on the right, grinning in relief as the scale levels out.

[DEPTH:BACKGROUND] The sunny miniature kitchen archway reveals a tiny brass dumbwaiter waiting to hoist the verified pair [1, 2] upward.

[TRAP] In the shadowed near right corner, a miniature cupboard door stands ajar with cobwebs. Tiny sculpted clay creature Destiny is feverishly hammering wooden pegs into the wall, wasting extra memory on a useless hash table.
```

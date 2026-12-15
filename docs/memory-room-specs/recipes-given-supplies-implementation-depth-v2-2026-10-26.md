# Find All Possible Recipes from Given Supplies — Gigabyte's kitchen workshop

The picture uses only the established Gigabyte puppet, repeated in increasing
intrinsic height and width through the deep bicycle workshop. The near recipe
cards show the exact published example: supplies `yeast`, `flour`, `meat`;
`bread = yeast + flour`; `sandwich = bread + meat`. The counters on the near
cards are the **initial** two required ingredients for each recipe.

```yaml
room:
  problem: imp-15-find-all-possible-recipes-from-given-supplies
  id: recipes-given-supplies-implementation-depth-v2
  source_room_id: imp-15-find-all-possible-recipes-from-given-supplies
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/recipes-given-supplies-implementation-depth-v4-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(V+E)
    space: O(V+E)
  setting: bike-stand
  setting_line: >
    In a kitchen courtyard attached to the Graph Wing bicycle stand, a loaf
    pan, flour and yeast baskets, sliced meat and a sandwich board form a
    walkable cooking counter. The fixed blue bicycle stays in the distant
    stand as an address marker, not a dependency.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      Small Gigabyte sets raw flour, yeast and meat baskets on the supply
      counter. The bread pan still needs flour and yeast; the sandwich board
      needs a finished loaf as well as meat. Pictorial ingredient
      silhouettes replace recipe names and count labels.
    midground: >
      Taller Gigabyte sees a finished loaf cooling in the same queue tray
      that held the raw supplies. Flour and yeast have already satisfied the
      pan; the loaf itself is now the missing ingredient for the sandwich.
    background: >
      Full-size Gigabyte lifts a finished sandwich from the board only after
      the loaf has passed through the supply tray. The output shelf displays
      the completed loaf followed by the sandwich, with no recipe text or
      counters on the plate.
  implementation_sequence:
    performer: gigabyte
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.37
        code_mapping: >
          for i, r := range recipes { inDeg[r] = len(ingredients[i]);
          for _, ing := range ingredients[i] {
          adj[ing] = append(adj[ing], r) } }
        visible_proof: >
          Flour, yeast and meat are available; the empty bread pan requires
          the first two before any loaf exists.
        handoff: >
          Seed the queue with yeast, flour and meat, the supplies available
          before any recipe is made.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.69
        code_mapping: >
          q := make([]string, len(supplies)); copy(q, supplies);
          for _, nb := range adj[cur] { inDeg[nb]--;
          if inDeg[nb] == 0 { q = append(q, nb); res = append(res, nb) } }
        visible_proof: >
          A finished loaf now occupies the same queue tray as the original
          ingredients, while meat waits beside the sandwich board.
        handoff: >
          Enqueue the newly made bread, then process it exactly like an
          original supply to release the sandwich.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >
          cur := q[0]; q = q[1:];
          for _, nb := range adj[cur] { inDeg[nb]--;
          if inDeg[nb] == 0 { q = append(q, nb); res = append(res, nb) } }
        visible_proof: >
          The loaf enters the sandwich board and Gigabyte lifts the
          completed sandwich; both foods rest on the result shelf.
        handoff: >
          Return the recipes made; a cycle with no supplied entry never
          reaches zero and never enters the rack.
  causal_inference:
    visual_paradox: >
      A baked loaf reenters the raw-supply queue and unlocks a sandwich that
      was impossible while only flour, yeast and meat were available.
    constraint_question: >
      Why can an output from one recipe be processed as an input to another?
    invariant_rule: >
      A recipe becomes available only after every ingredient has been
      processed. At zero remaining ingredients, add that recipe to both
      the result and the supply queue; each available item releases its
      dependent recipes once.
    code_mapping: >
      inDeg[nb]--; if inDeg[nb] == 0 {
      q = append(q, nb); res = append(res, nb) }
    counterfactual:
      scenario: What if bread were recorded as made but never enqueued?
      consequence: >
        Sandwich would keep one missing ingredient despite bread existing,
        so the algorithm would return only bread. Enqueuing each completed
        recipe is necessary for chained recipes.
  anchor:
    technique: Kahn topological release of ingredient dependencies
    performer: gigabyte
    action: lift the sandwich only after bread joins and leaves the supply queue
    apparatus: >
      real flour, yeast and meat baskets, loaf pan, supply queue tray,
      sandwich board
    expression: hunger-joy at a second recipe becoming possible
  witness: null
  data:
    representation: >
      physical ingredients and finished foods; exact recipe names and
      missing counts remain in data
    input_sample: 'recipes=[bread,sandwich]; ingredients=[[yeast,flour],[bread,meat]]; supplies=[yeast,flour,meat]'
    solution_target: '[bread,sandwich]'
  visible_motion: full-size Gigabyte lifts the newly completed sandwich
  sensory_tells:
    - steam wisps rise from the loaf as it waits in the supply queue
    - the sandwich board latch carries fine vibration marks after its last requirement clears
  event_effects:
    - event: bread reaches zero missing ingredients
      evidence: yeast and flour are both original supplies
      effect: bread joins the supply queue and can release sandwich
  trap: null
```

The three supply baskets and two recipe cards are the only dependency data.
The bicycle remains clamped scenery for topological sort; it is not a second
graph. The near and middle echoes record completed stages, leaving one active
motion at the far sandwich.

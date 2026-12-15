# Subsets — a physical invariant in the Backtracking wing

The learner sees dex act in stitched pouch workshop with one-way choice gates, infers the problem and method, then reveals the verified Go implementation. This is one frozen moment with one full-size performer.

```yaml
room:
  problem: "subsets"
  id: "free-subsets-depth-v3-2026-10-27"
  source_room_id: "subsets"
  grammar: "v3.1"
  asset_version: "v4"
  reviewed_preview_asset: "/assets/memory-scene-previews/free-subsets-depth-v4-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(n·2^n)"
    space: "O(n) recursion plus output"
    friction_model: "Every branch advances to a later choice and saves a copied pouch."
  setting: "stitched pouch workshop with one-way choice gates"
  setting_line: "stitched pouch workshop with one-way choice gates"
  temporal_mode: "three-zone-depth"
  style_mode: "grounded-physical"
  learner_inference:
    problem_name_question: "How many different packs can Dex make from three optional objects?"
    domain_question: "How does the choice order prevent two routes to the same pack?"
    physical_evidence: "Dex saves even an empty pouch, yet no choice order creates a duplicate pack."
    reveal: "Subsets — Backtracking"
  depth_layout:
    foreground: "Apple, bicycle, and leaf sit in fixed order behind a one-way brass gate."
    midground: "Dex inserts the leaf into a working copy already holding apple and bicycle."
    background: "The pouch archive shows the empty pack and the other distinct choices."
  code_stages:
    -
      zone: "foreground"
      code_mapping: "res := make([][]int, 0); btSubsets(a, 0, []int{}, &res)"
      visible_proof: "Three objects stand in a fixed input order."
      handoff: "Start with an empty path."
    -
      zone: "midground"
      code_mapping: "row := make([]int, len(path)); copy(row, path); *res = append(*res, row)"
      visible_proof: "Each displayed pouch is a separate saved copy, including empty."
      handoff: "Save before making another choice."
    -
      zone: "background"
      code_mapping: "for i := idx; i < len(a); i++ { btSubsets(a, i+1, append(path, a[i]), res) }"
      visible_proof: "The gate permits only later objects; leaf joins apple and bicycle."
      handoff: "Eight distinct subsets result."
  causal_inference:
    visual_paradox: "Dex saves even an empty pouch, yet no choice order creates a duplicate pack."
    constraint_question: "Why can the next pick only come from the right of the previous pick?"
    invariant_rule: "Copy and save the current path at every node, then recurse from i+1 so each subset has one increasing-index construction order."
    code_mapping: "for i := idx; i < len(a); i++ { btSubsets(a, i+1, append(path, a[i]), res) }"
    counterfactual:
      scenario: "What if the decisive constraint were ignored?"
      consequence: "If Dex could choose the apple again after bicycle, both [1,2] and [2,1] would represent the same subset."
  anchor:
    technique: "Backtracking"
    performer: "dex"
    action: "Dex slips the leaf into a copied apple-and-bicycle pouch after passing a one-way choice gate."
    apparatus: "stitched pouch workshop with one-way choice gates"
    expression: "Dex saves even an empty pouch, yet no choice order creates a duplicate pack."
  witness: null
  data:
    representation: "stitched pouch workshop with one-way choice gates"
    input_sample: "[1,2,3] represented by apple, bicycle, leaf"
    worked_trace: "Save empty path; choose 1; choose 2; choose 3; backtrack to 1+3; then 2,2+3,3. Eight distinct paths."
    solution_target: "[],[1],[1,2],[1,2,3],[1,3],[2],[2,3],[3]"
  visible_motion: "Dex slips the leaf into a copied apple-and-bicycle pouch after passing a one-way choice gate."
  sensory_tells:
    - "Felt threads catch the lamplight around the pouch seams."
    - "A brass gate gives one short chime as Dex reaches rightward."
  texture_details:
    - "hand-stitched pouch hems"
    - "scuffed ratchet teeth"
    - "worn stone mortar"
    - "cloth fibers on the table"
    - "tiny scratched object tokens"
  event_effects: []
  trap: null
```

The 1:12 handcrafted candidate was reviewed at full image size for cast identity, the sample values, one active motion, and the causal rule. It remains a local test preview.

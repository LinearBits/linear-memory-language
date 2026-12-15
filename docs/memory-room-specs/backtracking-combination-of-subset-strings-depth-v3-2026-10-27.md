# Combination of Subset Strings — a physical invariant

Combination of Subset Strings uses Badger as the scene owner. One reusable a stamp fills both slots of a label while the two available stamps produce four ordered labels.

```yaml
room:
  problem: "imp-28-combination-of-subset-strings"
  id: "backtracking-combination-of-subset-strings-depth-v3-2026-10-27"
  source_room_id: "imp-28-combination-of-subset-strings"
  grammar: "v3.1"
  asset_version: "v6"
  reviewed_preview_asset: "/assets/memory-scene-previews/backtracking-combination-of-subset-strings-buffer-v6-2026-10-29.png"
  publication_state: "test"
  plate_review: "full-and-card-reviewed"
  difficulty: "Easy"
  complexity:
    time: "O(|chars|^k·k)"
    space: "O(k) auxiliary, excluding output"
    friction_model: "At each of k positions, DFS tries every character independently, including one used before; only the path length ends a branch."
  setting: "catacomb-maze-reusable-letter-stamp-alcove"
  setting_line: "a slate catacomb print shop with two reusable clay letter stamps, a two-slot press, and four drying label strips"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "ink stains in the carved a stamp"
    - "tiny splinters along the press rail"
    - "mottled slate wall pits"
    - "curling handmade label edges"
    - "brass hinge scratches on the press"
  learner_inference:
    problem_name_question: "What task uses the same two letters to print every ordered two-letter label?"
    domain_question: "Which recursive choice rule allows a stamp to be reused at the next depth?"
    physical_evidence: "The central press takes a second a while the far rack contains exactly aa, ab, ba, and bb; one complete dark stripe marks the neutral floor rug."
    reveal: "Combination of Subset Strings — DFS and Backtracking"
  depth_layout:
    foreground: "Badger sets two reusable letter stamps beside an empty two-slot strip; Buffer holds a b tile, and a boarded flank door offers a third a after aa is complete."
    midground: "He presses either stamp into each slot, even after using it once."
    background: "The four ordered strips aa, ab, ba, bb dry separately."
  implementation_sequence:
    performer: "badger"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "res := make([]string, 0); btSubsetStr([]byte(str), k, []byte{}, &res)"
        visible_proof: "Badger sets a and b stamps beside an empty two-slot strip."
        handoff: "For chars \"ab\" and k=2, there are two independent choices at each slot."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "for _, ch := range chars { btSubsetStr(chars, k, append(path, ch), res) }"
        visible_proof: "Badger uses one stamp again in the next slot rather than shelving it."
        handoff: "The choices a→b and b→a form different strings."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "if len(path) == k { *res = append(*res, string(path)); return }; return res"
        visible_proof: "Four finished labels hang separately in the far drying rack."
        handoff: "At the completed aa path, save aa and return before a third stamp; the four output strings are aa, ab, ba, bb."
  causal_inference:
    visual_paradox: "one a stamp imprints both slots in a label while the same two stamps produce four ordered labels"
    constraint_question: "Why may the same character be chosen again, and why are ab and ba separate outputs?"
    invariant_rule: "At each of k positions, DFS tries every character independently, including one used before; only the path length ends a branch."
    code_mapping: "for _, ch := range chars { btSubsetStr(chars, k, append(path, ch), res) }; if len(path) == k { *res = append(*res, string(path)); return }"
    counterfactual:
      scenario: "What if Badger retired a letter stamp after its first use?"
      consequence: "The aa and bb labels would disappear even though repetition is allowed."
  anchor:
    technique: "DFS Cartesian product of charset with reuse"
    performer: "badger"
    action: "Badger presses the same clay letter stamp into the next slot without retiring it."
    apparatus: "a slate catacomb print shop with two reusable clay letter stamps, a two-slot press, and four drying label strips"
    expression: "one a stamp imprints both slots in a label while the same two stamps produce four ordered labels"
  support:
    - owner: buffer
      performer: buffer
      doing: "Holding a b tile beside the reusable input stamps."
      face: "Eyes on the two-slot press."
  witness: null
  data:
    representation: "Two reusable letter stamps represent chars; each press slot is one character position in the output string."
    input_sample: "chars=\"ab\", k=2"
    solution_target: "[\"aa\",\"ab\",\"ba\",\"bb\"] (any order)"
  visible_motion: "Only the middle Badger presses a reusable a stamp into the second slot; the other echoes, Buffer, and Destiny remain still."
  sensory_tells:
    - "Brass press hinges show a small vibration ripple at the active stamp."
    - "Wet ink gleams in the newly pressed second a slot."
  event_effects:
    - event: "A label reaches length k."
      evidence: "With chars=ab and k=2, the path aa reaches len(path)==k after reusing a."
      effect: "Save aa and return; no third letter enters that label."
  trap:
    wrong_approach: "Keep recursing after a label already has k=2 letters."
    manifestation: "Destiny peeks from a boarded door beside a third a tile approaching the completed aa strip; the length-k guard saves aa and returns before that overlong continuation."
```

The reviewed 1536×1024 plate remains a local test candidate. The four output labels, length-k trap, and one complete Easy rug stripe are readable at full and card size.

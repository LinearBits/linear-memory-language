# Cartesian Product of Multiple Arrays — a physical invariant

Cartesian Product of Multiple Arrays uses Badger as the scene owner. One parcel takes exactly one item from each shelf; a repeated first-shelf token tries to create a duplicate parcel, but the key stamp admits it only once.

```yaml
room:
  problem: "imp-42-cartesian-product-of-multiple-arrays"
  id: "backtracking-cartesian-product-multiple-arrays-depth-v3-2026-10-27"
  source_room_id: "imp-42-cartesian-product-of-multiple-arrays"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/backtracking-cartesian-product-multiple-arrays-depth-v5-2026-10-29.png"
  publication_state: "test"
  plate_review: "full-and-card-reviewed"
  difficulty: "Medium"
  complexity:
    time: "O(P·m) for P source paths and m lists with fixed-size tokens"
    space: "O(U·m) for U distinct keys plus O(m) recursion, excluding output"
    friction_model: "Badger visits every source path, then length-prefixes and checks a completed parcel's key before copying it."
  setting: "catacomb-maze-one-from-each-shelf"
  setting_line: "a catacomb parcel-packing line with shelves [1,1,2], [3,4], [5], a key stamp, four unique parcels, and one rejected duplicate"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "paper grain on parcel wrappers"
    - "clay digits pressed into physical choice tiles"
    - "rust on tongs hinge"
    - "brass stamp scratches"
    - "grit in the slate conveyor groove"
  learner_inference:
    problem_name_question: "What task makes Badger pack one token from each successive shelf while refusing an identical finished parcel?"
    domain_question: "Which traversal and key set explain the shelf-by-shelf choices and duplicate rejection?"
    physical_evidence: "The first shelf has two identical 1 tokens; three shelves lead to six paths, but a key stamp admits only four unique parcels."
    reveal: "Cartesian Product of Multiple Arrays — DFS and Backtracking"
  depth_layout:
    foreground: "The first Badger sees shelves [1,1,2], [3,4], and [5]; the duplicate 1 stays visible."
    midground: "The active Badger places a 3 tile onto a parcel already holding 1 before visiting the last shelf."
    background: "Four distinct parcels stand in the result bay while a second 1-3-5 is stopped beside the stamp."
  implementation_sequence:
    performer: "badger"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "res := make([][]string, 0); seen := make(map[string]bool); btPermLists(lists, []string{}, &res, seen)"
        visible_proof: "Badger faces three shelves with three, two, and one choices, including two identical 1 tiles."
        handoff: "For [[1,1,2],[3,4],[5]], six source paths lead to four distinct tuples."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "for _, s := range lists[0] { btPermLists(lists[1:], append(path, s), res, seen) }"
        visible_proof: "Badger puts one tile from the current shelf into the parcel before reaching the next shelf."
        handoff: "Both 1 tiles create the same later 1-3-5 parcel, so the complete-path key must decide whether to copy."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: 'if len(lists) == 0 { key := btPathKey(path); if seen[key] { return }; seen[key] = true; row := make([]string, len(path)); copy(row, path); *res = append(*res, row); return }; key += strconv.Itoa(len(s)) + ":" + s + ";"'
        visible_proof: "The stamp rejects the second 1-3-5 while four distinct three-item parcels remain on the shelf."
        handoff: "The duplicate key returns without a copy; the four distinct paths return [1,3,5], [1,4,5], [2,3,5], [2,4,5]."
  causal_inference:
    visual_paradox: "six shelf paths carry valid three-token parcels, yet only four parcels reach the finished shelf"
    constraint_question: "Why does the second 1-3-5 parcel stop after taking one token from each shelf?"
    invariant_rule: "Each recursive call consumes the first remaining list; at an empty list, a length-prefixed tuple key permits one copy and returns on repeats."
    code_mapping: "for _, s := range lists[0] { btPermLists(lists[1:], append(path, s), res, seen) }; key := btPathKey(path); if seen[key] { return }"
    counterfactual:
      scenario: "What if Badger skipped the final key stamp when a shelf repeated an item?"
      consequence: "An identical tuple could appear more than once in the result."
  anchor:
    technique: "DFS Cartesian product with tuple-key deduplication"
    performer: "badger"
    action: "Badger places a 3 tile onto a parcel already holding a 1; the other echoes and stamp remain frozen."
    apparatus: "a catacomb parcel-packing line with three successive shelves [1,1,2], [3,4], [5], four finished parcels, and a duplicate-key stamp"
    expression: "The duplicate 1 yields six source paths, but the key stamp allows only four distinct parcels."
  witness: null
  data:
    representation: "Each shelf is one input list; each parcel contains one string token from each shelf in original list order."
    input_sample: "lists=[[\"1\",\"1\",\"2\"],[\"3\",\"4\"],[\"5\"]]"
    solution_target: "[[\"1\",\"3\",\"5\"],[\"1\",\"4\",\"5\"],[\"2\",\"3\",\"5\"],[\"2\",\"4\",\"5\"]] (any order)"
  visible_motion: "Only the middle Badger places a 3 tile onto the parcel holding 1; the rejected duplicate, stamp, and other echoes are frozen evidence."
  sensory_tells:
    - "The stamp's compressed spring bends under held tension."
    - "A fine puff of chalk dust hangs beside the stopped duplicate parcel."
  event_effects:
    - event: "The second first-shelf 1 yields another completed 1-3-5 parcel."
      evidence: "Both first-shelf 1 tokens form the same length-prefixed key; the second base-case visit finds seen[key] true."
      effect: "The guard returns before copying, leaving one 1-3-5 among four distinct result parcels."
  trap:
    wrong_approach: "Copy every completed source path without checking its key."
    manifestation: "Destiny peers from the boarded flank door beside the stopped second 1-3-5 parcel; accepting it would duplicate the finished 1-3-5."
```

The reviewed 1536×1024 plate remains a local test candidate. Physical tiles, parcels, the peripheral duplicate trap, and two complete Medium rug stripes carry the exact trace without explanatory signs.

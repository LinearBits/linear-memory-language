# Find Most Popular Cost Books — a physical invariant in the Sunlit Linear Pantry

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-hash-maps-find-most-popular-cost-books
  id: hash-maps-popular-cost-books-depth-v3-2026-10-27
  source_room_id: prep-hash-maps-find-most-popular-cost-books
  source_problem_id: prep-hash-maps-find-most-popular-cost-books
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/hash-maps-popular-cost-books-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(n)
    space: O(u)
    friction_model: One pass tallies each distinct cost and a second pass keeps
      matching books in input order.
  setting: sunlit-linear-pantry
  setting_line: the Sunlit Linear Pantry bookshelf with cost pigeonholes and a felt basket
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: What problem is Ness solving with the Sunlit Linear
      Pantry bookshelf with cost pigeonholes and a felt basket?
    domain_question: Why do three inexpensive books beat the unique most expensive book?
    physical_evidence: The most expensive D book stays on the shelf while cheaper A, C, and F win.
    reveal: Find Most Popular Cost Books — count equal costs and keep all books at
      the modal cost
  depth_layout:
    foreground: The shelf holds A:10, B:20, C:10, D:30, E:20, F:10 in that order.
    midground: Cost 10 has three marks, cost 20 has two, and cost 30 has one.
    background: A, C, and F enter the basket in their original shelf order.
  implementation_sequence:
    performer: ness
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "costCount := make(map[int]int); for _, b := range bookList { costCount[b.Cost]++ }"
        visible_proof: The shelf holds A:10, B:20, C:10, D:30, E:20, F:10 in that order.
        handoff: "Full verified input:
          books=[(A,10),(B,20),(C,10),(D,30),(E,20),(F,10)]. Target IDs:
          [A,C,F]."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "bestCost, bestCnt := 0, 0; for cost, cnt := range costCount { if cnt > bestCnt { bestCnt = cnt; bestCost = cost } }"
        visible_proof: Cost 10 has three marks, cost 20 has two, and cost 30 has one.
        handoff: The most popular cost is the price with the largest frequency, not the
          most expensive book.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: "var ids []string; for _, b := range bookList { if b.Cost == bestCost { ids = append(ids, b.ID) } }; return ids"
        visible_proof: A, C, and F enter the basket in their original shelf order.
        handoff: "Return all IDs whose cost has the maximum count: [A,C,F]."
  causal_inference:
    visual_paradox: The most expensive D book stays on the shelf while cheaper A, C, and F win.
    constraint_question: Why do three inexpensive books beat the unique most expensive book?
    invariant_rule: Popularity is the frequency of a price, not the magnitude of that price.
    code_mapping: "costCount := make(map[int]int); for _, b := range bookList { costCount[b.Cost]++ }; bestCost, bestCnt := 0, 0; for cost, cnt := range costCount { if cnt > bestCnt { bestCnt = cnt; bestCost = cost } }; var ids []string; for _, b := range bookList { if b.Cost == bestCost { ids = append(ids, b.ID) } }; return ids"
    counterfactual:
      scenario: What if ness ignored the constraint shown in this room?
      consequence: If Ness chooses the highest price instead, D alone would be
        returned instead of A, C, and F.
  anchor:
    technique: count equal costs and keep all books at the modal cost
    performer: ness
    action: Ness lifts three ten-cost books into a felt-lined basket.
    apparatus: the Sunlit Linear Pantry bookshelf with cost pigeonholes and a felt basket
    expression: The most expensive D book stays on the shelf while cheaper A, C, and F win.
  witness: null
  data:
    representation: the Sunlit Linear Pantry bookshelf with cost pigeonholes and a felt basket
    input_sample: "Full verified input:
      books=[(A,10),(B,20),(C,10),(D,30),(E,20),(F,10)]. Target IDs: [A,C,F]."
    solution_target: "Return all IDs whose cost has the maximum count: [A,C,F]."
  visible_motion: Ness lifts three ten-cost books into a felt-lined basket.
  sensory_tells:
    - Book covers rustle as Ness lifts them.
    - Wooden tally pegs click into their price bins.
  event_effects:
    - event: Ness lifts the books tagged A, C, and F into the basket.
      evidence: Each selected book is tagged 10; the price bins hold three counters at 10, two at 20, and one at 30.
      effect: The basket contains the three books at the modal cost in shelf order.
  difficulty_rug: One neutral jute rug beneath Ness's boots has one complete dark border stripe for Easy.
  subordinate_texture_details:
    - Worn cloth book spines
    - Paper price slips
    - Pigeonhole brass tacks
    - Felt basket liner
    - Cedar shelf grain
    - Soft shelf dust
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.

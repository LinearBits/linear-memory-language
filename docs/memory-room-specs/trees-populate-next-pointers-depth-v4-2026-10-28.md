# Populate Next Pointers to Right — a physical invariant in the Trees wing

The learner watches leo act in rope-maker workshop with a seven-lantern perfect tree, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-trees-populate-next-pointers-to-right
  id: trees-populate-next-pointers-depth-v4-2026-10-28
  source_room_id: prep-trees-populate-next-pointers-to-right
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/trees-populate-next-pointers-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n)
    space: O(1)
    friction_model: Within a perfect tree, connect siblings; if the parent has a next neighbor, connect its right child to that neighbor's left child.
  setting: rope-maker workshop with a seven-lantern perfect tree
  setting_line: rope-maker workshop with a seven-lantern perfect tree
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: How can each parent link its right child to the next parent's left child?
    domain_question: How can each parent link its right child to the next parent's left child?
    physical_evidence: Lanterns5 and6 have different parents but must still be consecutive neighbors on the bottom row.
    reveal: Populate Next Pointers to Right — Perfect-tree same-level linking
  depth_layout:
    foreground: Every upper lantern has exactly two children; rows are1, then2,3, then4,5,6,7.
    midground: Leo knots the cross-parent next rope from lantern5 to6.
    background: Lanterns5 and6 have different parents but must still be consecutive neighbors on the bottom row.
  code_stages:
    - zone: foreground
      code_mapping: leftmost := root
      visible_proof: perfect tree [1,2,3,4,5,6,7] → next links 2→3, 4→5, 5→6, 6→7; 1,3,7→nil. Every upper lantern has exactly two children; rows are1, then2,3, then4,5,6,7.
      handoff: At1 link2→3. On row2 link4→5, bridge5→6 through2.next=3, then6→7.
    - zone: midground
      code_mapping: cur.Left.Next = cur.Right; if cur.Next != nil { cur.Right.Next = cur.Next.Left }
      visible_proof: At parent2, link4→5 and bridge5→6 through2.next=3.
      handoff: Within a perfect tree, connect siblings; if the parent has a next neighbor, connect its right child to that neighbor's left child.
    - zone: background
      code_mapping: cur = cur.Next; leftmost = leftmost.Left
      visible_proof: Blue next ropes read2→3 and4→5→6→7; rightmost next stays nil.
      handoff: At1 link2→3. On row2 link4→5, bridge5→6 through2.next=3, then6→7.
  causal_inference:
    visual_paradox: Lanterns5 and6 have different parents but must still be consecutive neighbors on the bottom row.
    constraint_question: How can each parent link its right child to the next parent's left child?
    invariant_rule: Within a perfect tree, connect siblings; if the parent has a next neighbor, connect its right child to that neighbor's left child.
    code_mapping: cur.Left.Next = cur.Right; if cur.Next != nil { cur.Right.Next = cur.Next.Left }; cur = cur.Next; leftmost = leftmost.Left
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Linking only siblings leaves the cross-parent gap between5 and6.
  anchor:
    technique: Perfect-tree same-level linking
    performer: leo
    action: Leo knots the cross-parent next rope from lantern5 to6.
    apparatus: rope-maker workshop with a seven-lantern perfect tree
    expression: Lanterns5 and6 have different parents but must still be consecutive neighbors on the bottom row.
  witness: null
  data:
    representation: rope-maker workshop with a seven-lantern perfect tree
    input_sample: perfect tree [1,2,3,4,5,6,7]
    worked_trace: At1 link2→3. On row2 link4→5, bridge5→6 through2.next=3, then6→7.
    solution_target: next links 2→3, 4→5, 5→6, 6→7; 1,3,7→nil
  visible_motion: Leo knots the cross-parent next rope from lantern5 to6.
  sensory_tells:
    - A blue cord tightens between5 and6.
    - Brass lantern hooks click against the frame.
  texture_details:
    - rope fibers
    - brass hook patina
    - wood splinters
    - worn wool cuff
    - lamp soot
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.

# Find K Closest to Center — a physical invariant in the Sunlit Linear Pantry

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-hash-maps-find-k-closest-to-center
  id: hash-maps-k-closest-center-depth-v3-2026-10-27
  source_room_id: prep-hash-maps-find-k-closest-to-center
  source_problem_id: prep-hash-maps-find-k-closest-to-center
  grammar: v3.1
  asset_version: v3
  reviewed_preview_asset: /assets/memory-scene-previews/hash-maps-k-closest-center-depth-v3-2026-10-27.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(n log k)
    space: O(k)
    friction_model: The max-heap holds only the k nearest flags while each new point
      is considered once.
  setting: sunlit-linear-pantry
  setting_line: the Sunlit Linear Pantry map table with four coordinate flags and
    a two-slot tray
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: What problem is Ness solving with the Sunlit Linear
      Pantry map table with four coordinate flags and a two-slot tray?
    domain_question: Why is the farthest flag removed from a tray intended for the nearest k?
    physical_evidence: A flag visually far to the right is offered beside the near
      flags, but the two-slot tray rejects it.
    reveal: Find K Closest to Center — retain the k smallest squared distances
  depth_layout:
    foreground: Four coordinate flags stand at (1,3), (-2,2), (5,8), and (0,1).
    midground: The squared distances are 10, 8, 89, and 1; the farthest pin cannot
      fit among two nearest.
    background: The output tray holds (0,1) at distance² 1 and (-2,2) at distance² 8.
  implementation_sequence:
    performer: ness
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: for _, p := range points { d2 := p.X*p.X + p.Y*p.Y;
          heap.Push(&maxHeap, PointDist{p, d2}) }
        visible_proof: Four coordinate flags stand at (1,3), (-2,2), (5,8), and (0,1).
        handoff: "Full verified input: points=[(1,3),(-2,2),(5,8),(0,1)], k=2. Target:
          (0,1) and (-2,2), in either order."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: if maxHeap.Len() > k { heap.Pop(&maxHeap) }
        visible_proof: The squared distances are 10, 8, 89, and 1; the farthest pin
          cannot fit among two nearest.
        handoff: Squared distance preserves distance order without a square root. Pop
          the farthest whenever the max-heap grows beyond k.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: for maxHeap.Len() > 0 { out = append(out,
          heap.Pop(&maxHeap).(PointDist).Point) }; return out
        visible_proof: The output tray holds (0,1) at distance² 1 and (-2,2) at distance² 8.
        handoff: For the complete four-point sample and k=2, return exactly the two
          nearest points; their order is immaterial.
  causal_inference:
    visual_paradox: A flag visually far to the right is offered beside the near
      flags, but the two-slot tray rejects it.
    constraint_question: Why is the farthest flag removed from a tray intended for the nearest k?
    invariant_rule: Squared Euclidean distance preserves order, and a max-heap of
      size k always exposes the least useful retained point.
    code_mapping: if maxHeap.Len() > k { heap.Pop(&maxHeap) }
    counterfactual:
      scenario: What if ness ignored the constraint shown in this room?
      consequence: If Ness keeps the farthest flag whenever the tray overflows, a
        nearby point is lost and the result is wrong.
  anchor:
    technique: retain the k smallest squared distances
    performer: ness
    action: Ness moves the two nearest pin flags into the output tray.
    apparatus: the Sunlit Linear Pantry map table with four coordinate flags and a
      two-slot tray
    expression: A flag visually far to the right is offered beside the near flags,
      but the two-slot tray rejects it.
  witness: null
  data:
    representation: the Sunlit Linear Pantry map table with four coordinate flags
      and a two-slot tray
    input_sample: "Full verified input: points=[(1,3),(-2,2),(5,8),(0,1)], k=2.
      Target: (0,1) and (-2,2), in either order."
    solution_target: For the complete four-point sample and k=2, return exactly the
      two nearest points; their order is immaterial.
  visible_motion: Ness moves the two nearest pin flags into the output tray.
  sensory_tells:
    - A pin clicks into the map board.
    - The two-slot tray makes a small brass chime.
  event_effects: []
  subordinate_texture_details:
    - Map pinholes
    - Scratched brass ruler
    - Linen coordinate cloth
    - Tiny shelf labels
    - Cedar table grain
    - Dust in sunlight
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.

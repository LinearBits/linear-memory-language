# K Closest Points to Origin — a physical invariant in the Math wing

Bruno confirms the two rescued figures on a town-square coordinate map. Their squared-distance plaques remain visible beside the one excluded figure.

```yaml
room:
  problem: prep-math-k-closest-points-to-origin
  id: math-k-closest-points-to-origin-depth-v3-2026-10-27
  source_room_id: prep-math-k-closest-points-to-origin
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/math-k-closest-points-to-origin-depth-v5-2026-10-29.png
  publication_state: test
  plate_review: full-and-card-reviewed
  difficulty: Medium
  complexity:
    time: O(n log n)
    space: O(log n) sort stack
    friction_model: Compare x²+y²; square roots preserve distance order and are unnecessary.
  setting: town-square rescue coordinate map
  setting_line: town-square rescue coordinate map
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which two rescue markers are nearest the origin by straight-line distance?
    domain_question: Why compare x²+y² instead of x alone when choosing the nearest points?
    physical_evidence: The plaques read A(3,3)→18, C(−2,4)→20, and B(5,−1)→26;
      only A and C stand in the two-place red rescue tray.
    reveal: K Closest Points to Origin — Rank by squared Euclidean distance
  depth_layout:
    foreground: points=[[3,3],[5,-1],[-2,4]], k=2 → [[3,3],[-2,4]]
    midground: Bruno gives a thumbs-up after A and C enter the two-place red rescue tray.
    background: A neutral woven rug at the front edge of the map shows two complete dark border stripes.
  code_stages:
    - zone: foreground
      code_mapping: points:=[][]int{{3,3},{5,-1},{-2,4}}; k:=2
      visible_proof: points=[[3,3],[5,-1],[-2,4]], k=2 → [[3,3],[-2,4]]. The complete
        sample remains visible.
      handoff: The visually farther vertical marker may still be closer in squared
        distance than the rightward marker.
    - zone: midground
      code_mapping: distance:=func(p []int)int{return p[0]*p[0]+p[1]*p[1]};
        sort.Slice(points,func(i,j int)bool{return
        distance(points[i])<distance(points[j])})
      visible_proof: Squared distances are 18 for (3,3), 26 for (5,-1), and 20 for
        (-2,4); sort 18,20,26 and keep first two.
      handoff: Compare x²+y²; square roots preserve distance order and are unnecessary.
    - zone: background
      code_mapping: return points[:k]
      visible_proof: The wooden rack sorts A=18, C=20, B=26, and the red result tray keeps A=18 before C=20.
      handoff: Squared distances are 18 for (3,3), 26 for (5,-1), and 20 for (-2,4);
        sort 18,20,26 and keep first two.
  causal_inference:
    visual_paradox: The visually farther vertical marker may still be closer in
      squared distance than the rightward marker.
    constraint_question: Which two rescue markers are nearest the origin by straight-line distance?
    invariant_rule: Compare x²+y²; square roots preserve distance order and are unnecessary.
    code_mapping: distance:=func(p []int)int{return p[0]*p[0]+p[1]*p[1]};
      sort.Slice(points,func(i,j int)bool{return
      distance(points[i])<distance(points[j])}); return points[:k]
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Sorting by x alone would incorrectly prefer a point whose y
        coordinate is far away.
  anchor:
    technique: Rank by squared Euclidean distance
    performer: bruno
    action: Bruno gives a thumbs-up when A and C occupy the two-place rescue tray.
    apparatus: town-square rescue coordinate map
    expression: The visually farther vertical marker may still be closer in squared
      distance than the rightward marker.
  witness: null
  data:
    representation: town-square rescue coordinate map
    input_sample: points=[[3,3],[5,-1],[-2,4]], k=2
    worked_trace: Squared distances are 18 for (3,3), 26 for (5,-1), and 20 for
      (-2,4); sort 18,20,26 and keep first two.
    solution_target: "[[3,3],[-2,4]]"
  visible_motion: Only Bruno raises a thumbs-up; the map points, rescue tray, and rug stay still.
  sensory_tells:
    - The compass foot ticks on the origin tile.
    - Felt muffles two selected markers.
  texture_details:
    - compass brass scuff
    - map paper crease
    - tile-edge chip
    - pencil dust
    - felt tray lint
    - two complete dark stripes on the neutral woven rug
  event_effects:
    - event: Bruno confirms the two rescues with a raised thumb.
      evidence: A and C have squared-distance plaques 18 and 20 in the two-place tray; B remains on the map with 26.
      effect: The selected output is [[3,3],[-2,4]], the two smallest squared distances.
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full and 480px card size for all three coordinates and squared distances, Bruno's single gesture, and two complete Medium rug stripes. It remains a local test preview.

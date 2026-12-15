# Find Smallest Letter Greater Than Target — a physical invariant

Find Smallest Letter Greater Than Target uses Tya as the scene owner. target c cannot take the equal c card, so the caliper reaches f; target j falls through a wrap chute back to c.

```yaml
room:
  problem: "imp-48-find-smallest-letter-greater-than-target"
  id: "imp-next-greater-letter-depth-v3-2026-10-27"
  source_room_id: "imp-48-find-smallest-letter-greater-than-target"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/imp-next-greater-letter-buffer-v5-2026-10-29.png"
  publication_state: "test"
  difficulty: "Easy"
  complexity:
    time: "O(log n)"
    space: "O(1)"
    friction_model: "Binary search the first index with letters[i]>target; if the insertion point is n, return letters[0]."
  setting: "sunlit-pantry-alphabet-card-rail"
  setting_line: "a sunlit whitewashed pantry with sorted c,f,j letter cards, a brass midpoint caliper, a strict-greater gate, and a wraparound return chute"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "sunlit dust on letter cards"
    - "brass caliper thumbprint"
    - "pine shelf grain"
    - "chalk strict-greater mark"
    - "worn return-chute leather"
  learner_inference:
    problem_name_question: "How does Tya find the first strictly greater card and wrap when none exists?"
    domain_question: "How does Tya find the first strictly greater card and wrap when none exists?"
    physical_evidence: "a sunlit whitewashed pantry with sorted c,f,j letter cards, a brass midpoint caliper, a strict-greater gate, and a wraparound return chute"
    reveal: "Find Smallest Letter Greater Than Target — Binary Search"
  depth_layout:
    foreground: "Tya lays sorted c,f,j cards beside the target c; Buffer holds a c tile on the near tabletop."
    midground: "She bisects the rail and discards cards at or below target."
    background: "The first strict-greater card f is lifted; a wrap chute waits after j."
  implementation_sequence:
    performer: "tya"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "lo,hi:=0,len(letters)"
        visible_proof: "Tya puts the target c below the sorted letter rail."
        handoff: "For [c,f,j] and target c, equality is insufficient."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "for lo<hi { mid:=lo+(hi-lo)/2; if letters[mid]<=target { lo=mid+1 } else { hi=mid } }"
        visible_proof: "Tya slides the midpoint marker past equal c toward f."
        handoff: "The lower bound for greater-than-c lands at index one."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "return letters[lo%len(letters)]"
        visible_proof: "Tya holds f while a small chute loops from the far end to c."
        handoff: "Return f for target c; target j would wrap to c."
  causal_inference:
    visual_paradox: "target c cannot take the equal c card, so the caliper reaches f; target j falls through a wrap chute back to c"
    constraint_question: "How does Tya find the first strictly greater card and wrap when none exists?"
    invariant_rule: "Binary search the first index with letters[i]>target; if the insertion point is n, return letters[0]."
    code_mapping: "if letters[mid]<=target { lo=mid+1 } else { hi=mid }; return letters[lo%len(letters)]"
    counterfactual:
      scenario: "What if Tya accepted a card equal to target?"
      consequence: "She would return c instead of the required strictly greater f."
  anchor:
    technique: "upper-bound binary search with wraparound"
    performer: "tya"
    action: "Tya moves the caliper past a midpoint that is not strictly greater."
    apparatus: "a sunlit whitewashed pantry with sorted c,f,j letter cards, a brass midpoint caliper, a strict-greater gate, and a wraparound return chute"
    expression: "target c cannot take the equal c card, so the caliper reaches f; target j falls through a wrap chute back to c"
  support:
    - owner: buffer
      performer: buffer
      doing: "Holding a c tile beside the sorted c,f,j card rail."
      face: "Eyes on the strict-greater comparison."
  witness: null
  data:
    representation: "a sunlit whitewashed pantry with sorted c,f,j letter cards, a brass midpoint caliper, a strict-greater gate, and a wraparound return chute"
    input_sample: "letters=['c','f','j'], target='c'"
    solution_target: "'f'"
  visible_motion: "Only the middle Tya echo performs the active step: Tya moves the caliper past a midpoint that is not strictly greater. The earlier and final echoes remain frozen."
  sensory_tells:
    - "The caliper clicks one notch beyond the equal c card."
    - "A wrap card slides through the leather chute with a soft swish."
  event_effects:
    - event: "Take first greater or wrap"
      evidence: "Tya holds f while a small chute loops from the far end to c."
      effect: "If no card is greater, index n wraps to the first card."
  trap: null
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.

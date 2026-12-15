# Copy List with Random Pointer — a physical invariant in the Family Chain Workshop two-felt-pad cloning bench with dark original and pale fresh leather fobs

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief or directly against the stated valid input.

```yaml
room:
  problem: prep-linked-lists-copy-list-with-random-pointer
  id: linked-lists-copy-random-pointer-depth-v3-2026-10-27
  source_room_id: prep-linked-lists-copy-list-with-random-pointer
  source_problem_id: prep-linked-lists-copy-list-with-random-pointer
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/linked-lists-copy-random-pointer-depth-v4-2026-10-29.png
  publication_state: test
  plate_review: full-and-card-reviewed
  difficulty: Medium
  complexity:
    time: O(n)
    space: O(1) auxiliary plus cloned nodes
    friction_model: Tya makes a new pale fob after each dark original, redirects
      random ribbons through clone successors, then separates the chains.
  setting: family-chain-workshop
  setting_line: the Family Chain Workshop two-felt-pad cloning bench with dark
    original and pale fresh leather fobs
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: How can Tya copy the 7→13 chain without any new ribbon
      touching an original fob?
    domain_question: Which fresh object corresponds to each original next and random target?
    physical_evidence: The copied ribbon returns to the same value but must never
      touch the original object.
    reveal: Copy List with Random Pointer — Interweave, redirect random, detach
  depth_layout:
    foreground: Dark original fobs are 7→13; only original 13 has a random ribbon
      back to original 7.
    midground: The lower fresh 13 ribbon returns to lower fresh 7; no pale link
      touches the dark row.
    background: Dark 7→13 and pale 7→13 now have matching structure and no shared
      node or ribbon.
  implementation_sequence:
    performer: tya
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: >-
          if head == nil { return nil }; for cur := head; cur != nil; { clone := &Node{Val: cur.Val, Next:
          cur.Next}; cur.Next = clone; cur = clone.Next }
        visible_proof: Dark original fobs are 7→13; only original 13 has a random ribbon
          back to original 7.
        handoff: "Verified two-node trace: values=[7,13], random=[null,0]. The target is
          a separate new 7→13 chain with clone 13 random→clone 7."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: >-
          for cur := head; cur != nil; cur = cur.Next.Next { if cur.Random != nil { cur.Next.Random =
          cur.Random.Next } }
        visible_proof: The lower fresh 13 ribbon returns to lower fresh 7; no pale link
          touches the dark row.
        handoff: After interweaving, every original target’s immediate Next is its
          corresponding clone.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >-
          dummy := &Node{}; tail := dummy; for cur := head; cur != nil; { tail.Next = cur.Next; tail =
          tail.Next; cur.Next = cur.Next.Next; cur = cur.Next }; return dummy.Next
        visible_proof: Dark 7→13 and pale 7→13 now have matching structure and no shared
          node or ribbon.
        handoff: Return the pale clone head. This deep-copy rule also covers the catalog
          alias deep-copy-random-pointers.
  causal_inference:
    visual_paradox: The copied ribbon returns to the same value but must never touch
      the original object.
    constraint_question: Why must the pale 13 random ribbon return to pale 7 rather than dark 7?
    invariant_rule: Every next and random edge in the copy must lead to a new
      corresponding node, never into the original list.
    code_mapping: for cur := head; cur != nil; cur = cur.Next.Next { if cur.Random
      != nil { cur.Next.Random = cur.Random.Next } }
    counterfactual:
      scenario: What if Tya copied each value but left clone 13 random pointing into
        the original row?
      consequence: The supposed copy would still depend on the original and would fail
        deep-copy identity.
  anchor:
    technique: Interweave, redirect random, detach
    performer: tya
    action: Tya secures a random ribbon entirely within the fresh cloned chain.
    apparatus: the Family Chain Workshop two-felt-pad cloning bench with dark
      original and pale fresh leather fobs
    expression: The copied ribbon returns to the same value but must never touch the
      original object.
  witness: null
  data:
    representation: the Family Chain Workshop two-felt-pad cloning bench with dark
      original and pale fresh leather fobs
    input_sample: values=[7,13], random=[null,0]
    solution_target: new 7→13 chain; clone 13 random→clone 7; no original references
  visible_motion: Tya secures the source end of clone 13’s red random ribbon; its sewn arrowhead points back to pale clone 7, never to dark original 7.
  sensory_tells:
    - The lower red ribbon tightens with a soft cloth rasp.
    - A fresh gold ring clicks shut on pale clone 7.
  event_effects: []
  subordinate_texture_details:
    - Fresh leather grain
    - Stitch holes
    - Gold ring scratches
    - Ribbon weave
    - Cedar tabletop
    - Felt mat lint
    - Two dark border stripes on the neutral foreground wool rug
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.

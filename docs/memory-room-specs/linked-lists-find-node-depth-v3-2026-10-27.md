# Find Node — a physical invariant in the Family Chain Workshop inspection rail with one movable lamp and bookmark clip

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief or directly against the stated valid input.

```yaml
room:
  problem: prep-linked-lists-find-node
  id: linked-lists-find-node-depth-v3-2026-10-27
  source_room_id: prep-linked-lists-find-node
  source_problem_id: prep-linked-lists-find-node
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/linked-lists-find-node-depth-v4-rug-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(n)
    space: O(1)
    friction_model: Tya follows five Next links at most and stops as soon as the
      requested value appears.
  setting: family-chain-workshop
  setting_line: the Family Chain Workshop inspection rail with one movable lamp
    and bookmark clip
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which actual fob should Tya return when she searches for 4?
    domain_question: Why does returning the matching node preserve its remaining chain?
    physical_evidence: The requested answer includes the remaining chain, although
      the search condition names only a value.
    reveal: Find Node — First matching node traversal
  depth_layout:
    foreground: The intact five-fob chain reads 3→1→4→1→5.
    midground: The lamp passes 3 and 1 before the first 4 fob catches its beam.
    background: The bookmark sits on original fob 4, whose links still lead to 1 and 5.
  implementation_sequence:
    performer: tya
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: cur := head
        visible_proof: The intact five-fob chain reads 3→1→4→1→5.
        handoff: "Full verified input: values=[3,1,4,1,5], val=4. The target is node
          index 2 holding 4, with suffix 4→1→5."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: for cur != nil && cur.Val != val { cur = cur.Next }
        visible_proof: The lamp passes 3 and 1 before the first 4 fob catches its beam.
        handoff: Only follow Next; return as soon as a value equals the requested 4.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: return cur
        visible_proof: The bookmark sits on original fob 4, whose links still lead to 1 and 5.
        handoff: Return node[2], value 4; if no value matches, return nil.
  causal_inference:
    visual_paradox: The requested answer includes the remaining chain, although the
      search condition names only a value.
    constraint_question: Why is the 4→1→5 suffix still reachable from the answer?
    invariant_rule: Return the first matching node pointer itself; its Next links
      preserve the suffix.
    code_mapping: for cur != nil && cur.Val != val { cur = cur.Next }
    counterfactual:
      scenario: What if Tya returned only the integer 4 or a new detached fob with
        value 4?
      consequence: The caller would lose the original node identity and its reachable
        suffix.
  anchor:
    technique: First matching node traversal
    performer: tya
    action: Tya lights and bookmarks the matching fob itself.
    apparatus: the Family Chain Workshop inspection rail with one movable lamp and
      bookmark clip
    expression: The requested answer includes the remaining chain, although the
      search condition names only a value.
  witness: null
  data:
    representation: the Family Chain Workshop inspection rail with one movable lamp
      and bookmark clip
    input_sample: values=[3,1,4,1,5], val=4
    solution_target: node index 2 holding 4, with suffix 4→1→5
  visible_motion: Tya clips a brass bookmark onto the first fob labeled 4, keeping
    its 1→5 suffix attached.
  sensory_tells:
    - The brass bookmark snaps against fob 4.
    - The inspection lamp warms the worn leather label.
  event_effects: []
  subordinate_texture_details:
    - Leather grain
    - Stitch thread
    - Gold-link scratches
    - Worn cedar rail
    - Lamp soot
    - Felt tool mat
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.

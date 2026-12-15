# Is Subtree — a physical invariant in the Trees wing

The learner watches dex act in tailor's felt-tree workshop with a movable stencil, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-trees-is-subtree
  id: trees-is-subtree-depth-v3-2026-10-27
  source_room_id: prep-trees-is-subtree
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/trees-is-subtree-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(nm) worst case
    space: O(h) recursion
    friction_model: At some root, values and left/right shape must match recursively, including empty child positions.
  setting: tailor's felt-tree workshop with a movable stencil
  setting_line: tailor's felt-tree workshop where Badger recursively follows the right branch while Dex holds a movable stencil
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Why does seeing the same first three values fail to prove a subtree match?
    domain_question: Why does seeing the same first three values fail to prove a subtree match?
    physical_evidence: Two branches begin with4,1,2, yet only one is an exact subtree because the other hides an extra0.
    reveal: Is Subtree — Exact shape comparison
  depth_layout:
    foreground: The big tree has two candidate roots labeled4.
    midground: Dex lays the three-node stencil on the left4 and spots the extra0 before moving right.
    background: Badger follows the right branch to the exact4,1,2 match while tiny Destiny opens a hatch with right4 → true; the left branch still hides extra0.
  code_stages:
    - zone: foreground
      code_mapping: if sub == nil { return true }; if root == nil { return false }
      visible_proof: root [3,4,4,1,2,1,2,null,null,0], sub [4,1,2] → true. The big tree has two candidate roots labeled4.
      handoff: The left4 fails at its node2→0 extra child; the right4 matches the stencil at every node and nil.
    - zone: midground
      code_mapping: if a == nil || b == nil { return a == b }; if a.Val != b.Val { return false }
      visible_proof: Left4 matches values4,1,2 but its node2 has an extra0.
      handoff: At some root, values and left/right shape must match recursively, including empty child positions.
    - zone: background
      code_mapping: if sameTree(root, sub) { return true }; return isSubtree(root.Left, sub) || isSubtree(root.Right, sub)
      visible_proof: The right4 has precisely children1 and2 with no descendants.
      handoff: The left4 fails at its node2→0 extra child; the right4 matches the stencil at every node and nil.
  causal_inference:
    visual_paradox: Two branches begin with4,1,2, yet only one is an exact subtree because the other hides an extra0.
    constraint_question: Why does seeing the same first three values fail to prove a subtree match?
    invariant_rule: At some root, values and left/right shape must match recursively, including empty child positions.
    code_mapping: if a == nil || b == nil { return a == b }; if a.Val != b.Val { return false }; if sameTree(root, sub) { return true }; return isSubtree(root.Left, sub) || isSubtree(root.Right, sub)
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Matching only a root value or prefix would accept the left4 despite its extra descendant.
  anchor:
    technique: Exact shape comparison
    performer: dex
    action: Dex lays the three-node stencil on the left4 and spots the extra0 before moving right.
    apparatus: tailor's felt-tree workshop with a movable stencil
    expression: Two branches begin with4,1,2, yet only one is an exact subtree because the other hides an extra0.
  witness: null
  data:
    representation: tailor's felt-tree workshop with a movable stencil
    input_sample: root [3,4,4,1,2,1,2,null,null,0], sub [4,1,2]
    worked_trace: The left4 fails at its node2→0 extra child; the right4 matches the stencil at every node and nil.
    solution_target: "true"
  visible_motion: Dex lays the three-node stencil on the left4 and spots the extra0 before moving right.
  sensory_tells:
    - Felt catches slightly on the extra wooden0.
    - The stencil settles flat on the right branch.
  texture_details:
    - felt nap
    - purple coat seams
    - brass scissors
    - thread spool fibers
    - scratched wood disks
  event_effects: []
  trap: Matching only the first values4,1,2 would accept the left4 despite its extra0; compare nil child positions too.
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.

# Path Sum to K — a physical invariant in the Trees wing

The learner watches bruno act in market counting room with a nine-basket number tree, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-trees-path-sum-to-k
  id: trees-path-sum-k-depth-v3-2026-10-27
  source_room_id: prep-trees-path-sum-to-k
  grammar: v3.1
  asset_version: "v5"
  reviewed_preview_asset: /assets/memory-scene-previews/trees-path-sum-k-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n)
    space: O(h) active prefixes
    friction_model: At each node, count earlier prefix sums equal to currentSum-k; remove the current prefix when backtracking to avoid crossing sibling paths.
  setting: market counting room with a nine-basket number tree
  setting_line: market counting room with a nine-basket number tree
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: How can a running sum find paths that begin below the root?
    domain_question: How can a running sum find paths that begin below the root?
    physical_evidence: Three valid paths total8, although none starts at root10 and one lies on the opposite branch.
    reveal: Path Sum to K — Prefix-sum count with backtracking
  depth_layout:
    foreground: Root10 branches to5 and -3; 5→(3,2), -3→11, 3→(3,-2), 2→1.
    midground: Bruno adds the third glass tally bead for a downward eight-sum path.
    background: Three valid paths total8, although none starts at root10 and one lies on the opposite branch.
  code_stages:
    - zone: foreground
      code_mapping: count := map[int]int{0:1}; answer := 0
      visible_proof: tree [10,5,-3,3,2,null,11,3,-2,null,1], k8 → 3 paths. Root10 branches to5 and -3; 5→(3,2), -3→11, 3→(3,-2), 2→1.
      handoff: Paths are5→3, 5→2→1, and -3→11; prefix 10 is the needed earlier sum at all three endpoints.
    - zone: midground
      code_mapping: sum += node.Val; answer += count[sum-k]; count[sum]++
      visible_proof: When current sum is18, earlier prefix10 yields an eight-sum segment.
      handoff: At each node, count earlier prefix sums equal to currentSum-k; remove the current prefix when backtracking to avoid crossing sibling paths.
    - zone: background
      code_mapping: dfs(node.Left, sum); dfs(node.Right, sum); count[sum]--
      visible_proof: Three colored routes end at3,1,11; sibling branches cannot share their path prefixes.
      handoff: Paths are5→3, 5→2→1, and -3→11; prefix 10 is the needed earlier sum at all three endpoints.
  causal_inference:
    visual_paradox: Three valid paths total8, although none starts at root10 and one lies on the opposite branch.
    constraint_question: How can a running sum find paths that begin below the root?
    invariant_rule: At each node, count earlier prefix sums equal to currentSum-k; remove the current prefix when backtracking to avoid crossing sibling paths.
    code_mapping: sum += node.Val; answer += count[sum-k]; count[sum]++; dfs(node.Left, sum); dfs(node.Right, sum); count[sum]--
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Keeping prefixes after returning from a branch can count a nonexistent path crossing siblings.
  anchor:
    technique: Prefix-sum count with backtracking
    performer: bruno
    action: Bruno adds the third glass tally bead for a downward eight-sum path.
    apparatus: market counting room with a nine-basket number tree
    expression: Three valid paths total8, although none starts at root10 and one lies on the opposite branch.
  witness:
    performer: "badger"
    reaction: "Badger traces a downward 5, 2, 1 path while checking the eight-sum ledger."
    target_of_gaze: "Bruno adding the third glass tally bead"
  data:
    representation: market counting room with a nine-basket number tree
    input_sample: tree [10,5,-3,3,2,null,11,3,-2,null,1], k8
    worked_trace: Paths are5→3, 5→2→1, and -3→11; prefix 10 is the needed earlier sum at all three endpoints.
    solution_target: 3 paths
  visible_motion: Bruno adds the third glass tally bead for a downward eight-sum path.
  sensory_tells:
    - A glass tally bead rings against two others.
    - Wicker creaks as Bruno traces the last route.
  texture_details:
    - wicker basket fibers
    - colored glass tally beads
    - brass counter patina
    - paper tag fray
    - dusty market cloth
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.

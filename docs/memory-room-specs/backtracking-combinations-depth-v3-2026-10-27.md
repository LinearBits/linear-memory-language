# Combinations — a physical invariant

Combinations uses Badger as the scene owner. six different pairs emerge from four seed packets while no basket ever repeats a packet or reverses an earlier choice.

```yaml
room:
  problem: "imp-27-combinations"
  id: "backtracking-combinations-depth-v3-2026-10-27"
  source_room_id: "imp-27-combinations"
  grammar: "v3.1"
  asset_version: "v6"
  reviewed_preview_asset: "/assets/memory-scene-previews/backtracking-combinations-depth-v6-2026-10-29.png"
  publication_state: "test"
  plate_review: "full-and-card-reviewed"
  difficulty: "Medium"
  complexity:
    time: "O(C(n,k)·k)"
    space: "O(k) auxiliary, excluding output"
    friction_model: "The DFS path is strictly increasing; after choosing x, recursion starts at x+1, and a copied length-k path becomes one answer."
  setting: "catacomb-maze-numbered-seed-packet-branch"
  setting_line: "a limestone catacomb seed cellar with four numbered packet niches, an increasing-number turnstile, and six two-packet harvest baskets"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "chalk dust on packet-niche numbers"
    - "frayed burlap packet seams"
    - "tiny brass turnstile rivets"
    - "wet limestone pores"
    - "a loose straw fiber inside each basket"
    - "two complete dark border stripes on one neutral rug beneath foreground Badger"
  learner_inference:
    problem_name_question: "How can Badger list every k-choice subset exactly once without building reversed duplicates?"
    domain_question: "What constraint on the next packet keeps a reversed pair from entering the harvest?"
    physical_evidence: "Four numbered packets feed a one-way brass ratchet; the six finished baskets show each ascending pair exactly once, while Destiny waits with a completed pair behind the side door and Badger stands on a two-stripe Medium rug."
    reveal: "Combinations — DFS and Backtracking"
  depth_layout:
    foreground: "Badger lays out four numbered packets and begins an empty choice path."
    midground: "Badger passes the active pair through a one-way brass ratchet whose ascending teeth block a backward choice."
    background: "Six unique two-packet baskets stand in the result alcove."
  implementation_sequence:
    performer: "badger"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "res := make([][]int, 0); btComb(1, n, k, []int{}, &res)"
        visible_proof: "Badger opens the four packet niches before choosing a pair."
        handoff: "For n=4 and k=2, choices come from packets 1,2,3,4."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "if len(path) == k { row := make([]int, k); copy(row, path); *res = append(*res, row); return }; for num := idx; num <= n-(k-len(path))+1; num++ { btComb(num+1, n, k, append(path, num), res) }"
        visible_proof: "Badger passes the active basket through a brass ratchet with ascending teeth and a one-way arrow."
        handoff: "Stop a loop when too few numbers remain to fill the basket."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "return res"
        visible_proof: "Six distinct two-packet baskets are grouped in the far alcove."
        handoff: "Return exactly six combinations: [1,2], [1,3], [1,4], [2,3], [2,4], [3,4]."
  causal_inference:
    visual_paradox: "six different pairs emerge from four seed packets while no basket ever repeats a packet or reverses an earlier choice"
    constraint_question: "How can Badger list every k-choice subset exactly once without building reversed duplicates?"
    invariant_rule: "The DFS path is strictly increasing; after choosing x, recursion starts at x+1, and a copied length-k path becomes one answer."
    code_mapping: "btComb(num+1, n, k, append(path, num), res)"
    counterfactual:
      scenario: "What if Badger restarted the next pick at 1 after choosing a packet?"
      consequence: "He would repeat pairs in different orders and could reuse a packet."
  anchor:
    technique: "strictly increasing DFS combinations"
    performer: "badger"
    action: "Badger copies one two-packet basket and rewinds his hand to try the next larger packet."
    apparatus: "a limestone catacomb seed cellar with four numbered packet niches, an increasing-number turnstile, and six two-packet harvest baskets"
    expression: "six different pairs emerge from four seed packets while no basket ever repeats a packet or reverses an earlier choice"
  witness: null
  data:
    representation: "Four distinct numbered seed packets represent 1 through n; each basket records a length-k path."
    input_sample: "n=4, k=2"
    solution_target: "[[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]] (any order)"
  visible_motion: "Only the middle Badger echo advances one packet into an active basket; the other echoes are frozen."
  sensory_tells:
    - "A clipped packet tag taps the brass turnstile as Badger advances."
    - "Chalk dust falls when he backs out of a dead-end niche."
  event_effects:
    - event: "An increasing path reaches length two."
      evidence: "Badger copies its two packets into one of six baskets."
      effect: "Record the combination and backtrack to the next larger choice."
  trap:
    wrong_approach: "Keep adding a third seed after a path reaches k=2."
    manifestation: "Destiny peeks from the right trap door with a finished 1,4 pouch and a third seed held back; the length-k guard copies the pair and returns."
```

The reviewed 1536×1024 plate remains a local test candidate. Its six pair baskets, one-way ratchet, peripheral completed-path trap, and two complete rug stripes were checked at full and card size.

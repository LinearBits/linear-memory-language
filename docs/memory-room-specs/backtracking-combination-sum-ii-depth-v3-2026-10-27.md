# Combination Sum II — a physical invariant

Combination Sum II uses Badger as the scene owner. two identical 1 rations may enter one bowl, yet swapping those identical rations never creates a second answer.

```yaml
room:
  problem: "imp-29-combination-sum-ii"
  id: "backtracking-combination-sum-ii-depth-v3-2026-10-27"
  source_room_id: "imp-29-combination-sum-ii"
  grammar: "v3.1"
  asset_version: v6
  reviewed_preview_asset: /assets/memory-scene-previews/backtracking-combination-sum-ii-depth-v6-2026-10-29.png
  publication_state: "test"
  plate_review: "full-and-card-reviewed"
  difficulty: "Medium"
  complexity:
    time: "O(2^n·n) worst case"
    space: "O(n) auxiliary, excluding output"
    friction_model: "Copy and sort the values, recurse from i+1 after taking one item, skip equal values only at the same DFS depth, and stop when the next positive item exceeds the remainder."
  setting: "catacomb-maze-one-use-provision-cubby"
  setting_line: "a catacomb provision cellar with seven numbered ration tokens, a one-use chute, a target-eight balance scale, and four sealed recipe bowls"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "flour dust on the ration shelf"
    - "chipped enamel bowl rims"
    - "frayed twine on numbered token tags"
    - "brass scratches under the balance pan"
    - "cold limestone grit in the one-use chute"
  learner_inference:
    problem_name_question: "How can Badger use each physical ration once while avoiding duplicate combinations from equal values?"
    domain_question: "How can Badger use each physical ration once while avoiding duplicate combinations from equal values?"
    physical_evidence: "Two sorted working rows of seven rations lead to four target-eight bowls; Destiny offers a surplus 10 after the bowl balances, and two complete dark border stripes mark the neutral floor rug."
    reveal: "Combination Sum II — DFS and Backtracking"
  depth_layout:
    foreground: "Badger copies the input rations onto a working shelf; both visible working rows read 1,1,2,5,6,7,10, with the two separate 1s adjacent."
    midground: "He chooses each token once and skips an equal value only when it would start the same sibling branch."
    background: "Four unique target-eight bowls stand in the far pantry arch."
  implementation_sequence:
    performer: "badger"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "sorted := make([]int, len(a)); copy(sorted, a); sort.Ints(sorted); res := make([][]int, 0); btCombSum(sorted, 0, target, []int{}, &res)"
        visible_proof: "The upper cubbies and front ration line both read 1,1,2,5,6,7,10 in ascending order."
        handoff: "The classic input sorts to [1,1,2,5,6,7,10] and the target is 8."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "if target < 0 { return }; if target == 0 { row := make([]int, len(path)); copy(row, path); *res = append(*res, row); return }; for i := idx; i < len(a) && target >= a[i]; i++ { if i > idx && a[i] == a[i-1] { continue }; btCombSum(a, i+1, target-a[i], append(path, a[i]), res) }"
        visible_proof: "Badger passes a chosen token into the one-use chute and closes an equal sibling gate."
        handoff: "A second 1 is legal inside [1,1,6], but must not duplicate an answer from an equal sibling start."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "return res"
        visible_proof: "Four distinct ration bowls balance at eight in the far arch."
        handoff: "Return [1,1,6], [1,2,5], [1,7], and [2,6]."
  causal_inference:
    visual_paradox: "two identical 1 rations may enter one bowl, yet swapping those identical rations never creates a second answer"
    constraint_question: "How can Badger use each physical ration once while avoiding duplicate combinations from equal values?"
    invariant_rule: "Copy and sort the values, recurse from i+1 after taking one item, skip equal values only at the same DFS depth, and stop when the next positive item exceeds the remainder."
    code_mapping: "if i > idx && a[i] == a[i-1] { continue }; btCombSum(a, i+1, target-a[i], append(path, a[i]), res)"
    counterfactual:
      scenario: "What if Badger skipped every second 1 token everywhere?"
      consequence: "The valid [1,1,6] bowl would be lost; equal values are skipped only as sibling starts."
  anchor:
    technique: "sorted DFS with one-use indices and same-depth duplicate skip"
    performer: "badger"
    action: "Badger puts a second 1 into one bowl but refuses to restart an identical sibling branch."
    apparatus: "a catacomb provision cellar with seven numbered ration tokens, a one-use chute, a target-eight balance scale, and four sealed recipe bowls"
    expression: "two identical 1 rations may enter one bowl, yet swapping those identical rations never creates a second answer"
  witness: null
  data:
    representation: "Each ration token is one array element; the balance scale reads the remaining target, and each bowl is one unique combination."
    input_sample: "candidates=[10,1,2,7,6,1,5], target=8"
    solution_target: "[[1,1,6],[1,2,5],[1,7],[2,6]] (any order)"
  visible_motion: "Only the middle Badger echo moves one ration token through the chute; the other echoes hold still."
  sensory_tells:
    - "A duplicate 1 token clinks beside its twin before one enters the same bowl."
    - "The balance needle steadies exactly at eight for a completed recipe."
  event_effects:
    - event: "The remaining target reaches zero."
      evidence: "One of four bowls balances exactly at eight with no token used twice."
      effect: "Snapshot that bowl and rewind to another distinct sibling choice."
  trap: "Destiny tries to add another ration after 1+1+6 reaches 8 and offers 10 against a smaller remainder; DFS returns at zero and breaks past an oversized sorted token."
```

The reviewed 1536×1024 plate remains a local test candidate. Both sorted working rows, four target-eight bowls, Destiny's impossible extra ration, and two complete Medium rug stripes were checked at full and card size.

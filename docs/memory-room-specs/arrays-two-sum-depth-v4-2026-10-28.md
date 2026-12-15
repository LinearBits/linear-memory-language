# Two Sum — selected key-cabinet room

The selected Two Sum painting shows Prof. Quest in the timber hall with an unsorted tray, target 9, and a brass cabinet that remembers earlier values with their zero-based positions. The distinct brute-force pair-scan method has its own second-solution room.

```yaml
room:
  problem: prep-arrays-two-sum
  id: two-sum-shared-cabinet-refined-v1
  source_room_id: prep-arrays-two-sum
  grammar: v3.1
  asset_version: v1
  reviewed_preview_asset: web/public/assets/scene-book/two-sum-shared-cabinet-refined-v1.webp
  publication_state: published
  difficulty: Easy
  complexity:
    time: O(n) expected
    space: O(n)
    friction_model: Quest follows one continuous input aisle; each lookup reaches one earlier hook without walking the cabinet.
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: key-cabinet
  setting_line: A walkable timber hall with brass key cabinet, warm lamps, garden arch, and one-stripe jute rug.
  temporal_mode: three-zone-depth
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Why do tags 2 and 7 meet below the target-9 medallion?
    domain_question: Why does the arriving 7 find an earlier value directly in an unordered input?
    physical_evidence: Stored 2 lifts from the cabinet while arriving 7 is still outside; index pouch [1,3] marks their two positions.
    reveal: Two Sum — one-pass hash-map complement lookup.
  depth_layout:
    foreground: The input tray reads 11,2,15,7 over zero-based index plates 0,1,2,3.
    midground: The brass cabinet stores previously seen values; stored tag 2 lifts toward arriving 7 on one taut cord.
    background: The target-9 medallion hangs above, the result pouch shows [1,3], and Destiny peeks through a side door where pairwise trials are the wrong turn.
  implementation_sequence:
    performer: prof-quest
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: 'seen := map[int]int{}; for i, v := range nums {'
        visible_proof: Earlier tags 11, 2, and 15 have index pouches 0, 1, and 2 in the cabinet; 7 is still incoming.
        handoff: The map stores only earlier values and their positions.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: 'if j, ok := seen[target-v]; ok { return []int{j, i} }'
        visible_proof: Current 7 reaches stored 2 directly because 9-7=2.
        handoff: The stored 2 supplies index 1 and the arriving 7 supplies index 3.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: 'seen[v] = i; return nil'
        visible_proof: The successful pair is returned as [1,3]; 7 has not been hung on the cabinet.
        handoff: On a miss, store the current value only after the lookup, then continue.
  causal_inference:
    visual_paradox: Stored tag 2 lifts without a scan to meet arriving 7 while 11 and 15 stay still.
    constraint_question: Why does only the 2 hook move, and why is 7 not yet stored?
    invariant_rule: Before each index i, seen contains only earlier values; check target-v first, return distinct indices on a match, otherwise store v at i.
    code_mapping: 'if j, ok := seen[target-v]; ok { return []int{j, i} }; seen[v] = i'
    counterfactual:
      scenario: What if Quest hung the current tag before looking for its complement?
      consequence: When target equals twice the current value, the tag could match itself and return the same index twice.
  anchor:
    technique: one-pass hash-map complement lookup
    performer: prof-quest
    action: Quest watches the stored 2 tag lift toward arriving 7 through his magnifying lens.
    apparatus: brass key cabinet with value hooks and zero-based index pouches
    expression: startled recognition at the exact match
  witness: null
  data:
    representation: numbered wooden tags, brass index plates, target medallion, and output pouch
    input_sample: 'nums=[11,2,15,7], target=9'
    solution_target: 'zero-based indices [1,3]'
  visible_motion: Only the stored 2 tag lifts on its cord toward arriving 7.
  sensory_tells:
    - The taut cord visibly vibrates at the lifting hook.
    - Fine dust shakes from the cabinet latch.
  event_effects:
    - event: Arriving 7 calls directly to earlier 2.
      evidence: '9-7=2; 2 was stored at index 1 and 7 arrives at index 3.'
      effect: The position pouch displays [1,3].
  difficulty_rug: One dark border stripe marks Easy.
  trap: null
```

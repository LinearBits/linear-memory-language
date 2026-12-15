# Edit Distance — minimum of three neighboring edits

One canonical child Link Lincoln has brown hair, blue goggles, a green jacket,
belt chains, and exceptionally long bottom-up legs. His deep repair workshop
turns `horse` into `ros` through a two-axis DP workbench.

```yaml
room:
  problem: edit-distance
  id: edit-distance-implementation-depth-v2
  source_room_id: edit-distance
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: '/assets/memory-scene-previews/edit-distance-everyday-v6-buffer-2026-10-29.png'
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(m*n)
    space: O(m*n)
    friction_model: every source-prefix row meets every target-prefix column on one gridded workbench
  setting: tile-weavers-gallery-letter-repair-shop
  setting_line: >
    At a village sign-repair bench, a damaged letter strip must be made to
    match a shorter name strip. Link has three ordinary repair moves: remove a
    loose letter, insert a missing one, or replace a wrong one. A small
    stone-ledger alcove behind the Tile Weaver's bench holds the prefix costs,
    making the string task and its DP method visible without word signs.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      Link lays the damaged horse strip beside the requested ros strip.
      Along the workbench edge, empty-prefix positions show that removing or
      adding letters has a cumulative cost before the first comparison.
    midground: >
      Link pauses at one mismatched pair of letters. Three short tool
      paths reach the neighboring solved prefixes: remove, insert, or replace.
      Where letters already match, a plain diagonal path carries the existing
      cost.
    background: >
      The repaired strip reads ros after horse, rorse, and rose. Three repair
      tickets label replace h with r, delete r, and delete e, while a small
      plaque confirms the full-prefix cost dp[5][3]=3.
  causal_inference:
    visual_paradox: >
      The worn horse strip becomes ros through only three repairs, while each
      mismatch offers three different physical predecessor moves. The least
      costly prior state, not the most visually similar letter, controls the
      next choice.
    constraint_question: Why does each mismatch cell consult exactly the three neighboring prefix states?
    invariant_rule: >
      dp[i][j] is the minimum edits from the first i source letters
      to the first j target letters. The last edit must delete the
      source character, insert the target character, or replace one
      with the other; equal last letters need no extra edit.
    code_mapping: 'dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])'
    counterfactual:
      scenario: What if Link ignored the diagonal replacement option at a mismatch?
      consequence: Replacing h with r could require a delete and insert instead, overestimating the distance.
  anchor:
    technique: two-dimensional edit-distance DP
    performer: link
    action: >
      point to the three repair tickets and final repaired strip
    apparatus: >
      damaged and target letter strips, repair tickets, and a
      local three-predecessor prefix-cost ledger
    expression: focused at the cell, satisfied with the three-edit repair
  support:
    owner: buffer
    mode: two Buffers compare the source and target strings
    action: each Buffer lays a tile beside its own strip
  witness: null
  data:
    representation: >
      physical horse and ros letter strips with three repair tools and a
      prefix-cost workbench
    input_sample: 'word1="horse", word2="ros"'
    solution_target: '3 edits: replace h with r, delete source r, delete e'
  visible_motion: >
    the four transformation rails stay fixed while Link points to the
    first source strip and three repair tickets
  sensory_tells:
    - >
        Paper fibers flare around the falling letter tile.
    - >
        The selected ledger hinge retains a faint metal vibration line from the
        last prefix comparison.
  event_effects:
    - event: Link performs replacement and two deletions
      evidence: 'horse -> rorse -> rose -> ros is a valid sequence of three edits'
      effect: the result strip spells ros and three used repair tools rest beside it
  trap: null
```

The reference table compares delete, insert, and replace costs at mismatches
and copies the diagonal at equal letters.

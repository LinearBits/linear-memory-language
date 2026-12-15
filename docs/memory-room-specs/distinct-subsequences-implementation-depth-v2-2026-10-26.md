# Distinct Subsequences — either repeated A can stitch the shorter name

One canonical Dex Spellman has short spiky violet hair, round glasses,
a purple rune coat, and exceptionally long bottom-up legs. The Tile Weaver’s Gallery makes
the two ways to choose a source A visible as separate colored threads.

```yaml
room:
  problem: imp-76-distinct-subsequences
  id: distinct-subsequences-implementation-depth-v2
  source_room_id: imp-76-distinct-subsequences
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: '/assets/memory-scene-previews/distinct-subsequences-buffer-v6-2026-10-29.png'
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(m*n)
    space: O(m*n)
    friction_model: each source-prefix beam crosses each target-prefix thread in a two-axis weaving grid
  setting: tile-weavers-gallery-subsequence-loom
  setting_line: >
    A textile repair shop has an old A-A-B name strip and a shorter A-B
    target patch. Colored threads may skip either repeated A on the old
    strip but must keep their original order to stitch the target. A stone
    DP alcove behind the loom holds growing counts, so the string task and
    counting method are physical.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  texture_details:
    - raised loom thread fibers
    - worn source-strip pegs
    - stitched target-patch edges
    - chalk dust on DP cards
    - scuffed brass spool rim
  depth_layout:
    foreground: >
      Two small Buffer puppets hold a tiles beside the source and target rails.
      Dex keeps a plain empty-target thread on the spool before
      choosing source letters. This one way to make nothing remains available
      after every source prefix, marked by a small base-case tag.
    midground: >
      Dex reaches the second A on the A-A-B strip. The target needs
      just one A before B; the red thread from the first A passes above this
      peg without touching it, while the blue thread starts here.
    background: >
      Dex counts two completed threads at the same A-B patch.
      Red selected the first source A and B; blue selected the second source
      A and B. The count is visible in complete wool paths and a small tag.
  code_recovery:
    performer: dex
    stages:
      - zone: foreground
        height_ratio: 1
        width_ratio: 0.38
        code_mapping: 'dp := make([][]int, m+1); for i := 0; i <= m; i++ { dp[i] = make([]int, n+1); dp[i][0] = 1 }'
        visible_proof: >
          An empty target has one untouched thread for every source prefix.
        handoff: Set base cases before processing target letters.
      - zone: midground
        height_ratio: 1
        width_ratio: 0.70
        code_mapping: 'dp[i][j] = dp[i-1][j]; if s[i-1] == t[j-1] { dp[i][j] += dp[i-1][j-1] }'
        visible_proof: >
          The second A offers a use-or-skip choice while the target A and B
          hooks stay fixed. The red cord bypasses the second A peg.
        handoff: At a match, add ways that skip the source letter and ways that use it.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: 'return dp[m][n]'
        visible_proof: >
          Two separately colored ordered threads reach the same A-B target
          patch; each selects one of the two source A pegs then source B.
        handoff: Return the number of distinct source-index choices.
  causal_inference:
    visual_paradox: >
      The same short A-B name can be stitched from A-A-B in two distinct
      ways even though the finished letters look identical. The repeated A
      creates different ordered source choices.
    constraint_question: Why does a matching source letter add two DP contributions while a nonmatch adds only skip?
    invariant_rule: >
      dp[i][j] counts index-distinct ways to form the first j target
      letters from the first i source letters. Every way either skips
      source i or, when letters match, uses it after a way to form the
      first j-1 target letters from the first i-1 source letters.
    code_mapping: 'dp[i][j] = dp[i-1][j]; if s[i-1] == t[j-1] { dp[i][j] += dp[i-1][j-1] }'
    counterfactual:
      scenario: What if Dex kept only the use branch when the first source A matched the target A?
      consequence: He would discard the valid path that skips the first A and chooses the second, undercounting the two paths.
  anchor:
    technique: two-dimensional skip-or-use subsequence DP
    performer: dex
    action: >
      draw one shuttle through the use-or-skip fork at the second source A
    apparatus: >
      A-A-B source strip and A-B target patch, ordered red and blue paths, empty-target
      spool, counting alcove
    expression: focused at the fork, delighted by two paths
  support:
    - owner: buffer
      performer: buffer
      doing: two small Buffer puppets hold a tiles by the aab source and ab target rails
      face: eyes on the two ways to select A before B
  witness: null
  data:
    representation: >
      the real A-A-B source strip and A-B target patch with two distinct
      ordered stitching paths
    input_sample: 's="aab", t="ab"'
    solution_target: '2 ways: choose source A at position 1 or 2, then source B at position 3'
  visible_motion: >
    the red and blue wool paths stay fixed as Dex points from the empty
    target spool toward their shared A-B patch
  sensory_tells:
    - >
        One taut thread holds a fine vibration line at the shuttle fork.
    - >
        Loose wool fibers cling to the two finished paths at the target patch.
  event_effects:
    - event: the target A is matched to either of the two source A pegs
      evidence: 'red selects source A1 then B, while blue selects source A2 then B'
      effect: exactly two colored paths reach the same A-B target patch
  trap: null
```

The reference table initializes `dp[i][0]=1`, carries skip ways from the
row above, and adds use ways only when source and target letters match.

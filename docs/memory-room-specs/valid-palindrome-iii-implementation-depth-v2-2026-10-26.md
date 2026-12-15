# Valid Palindrome III — deletions equal length minus LPS

One canonical child Ness has brown wavy side-parted hair, a black detective
jacket, a gold badge, and exceptionally long bottom-up legs. Her deep archive
holds `abcdeca`, a one-dimensional LPS table, and a mirror for `aceca`.

```yaml
room:
  problem: imp-85-valid-palindrome-iii
  id: valid-palindrome-iii-implementation-depth-v2
  source_room_id: imp-85-valid-palindrome-iii
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: /assets/memory-scene-previews/valid-palindrome-iii-everyday-v6-buffer-2026-10-29.png
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(n^2)
    space: O(n)
    friction_model: nested cross-grid comparisons across letter pairs, with one compressed DP row
  setting: subterranean-stone-vault-palindrome-archive
  setting_line: >
    In a damp stone restoration vault, a Tile Weaver's side alcove
    holds a damaged seven-tile keepsake inscription, one compressed
    comparison row, a small saved diagonal token, and a real mirror.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      Ness lays the letter tiles of abcdeca beside the mirror;
      each lone tile can already reflect itself. A pair of empty
      discard recesses makes the repair budget tangible.
    midground: >
      Ness compares outer letter tiles over the stone
      cross-grid while guarding the previous diagonal bead before
      the compressed row is overwritten.
    background: >
      Ness sees aceca reflected perfectly. Only the b
      and d tiles occupy the two discard recesses, so the damaged
      keepsake can be restored within the permitted removals.
  causal_inference:
    visual_paradox: 'Two letters leave a seven-letter rail and the remaining five become a perfect mirror.'
    constraint_question: Why is the minimum deletion count exactly original length minus longest palindromic subsequence length?
    invariant_rule: >
      Keeping a palindromic subsequence of maximum length minimizes
      deletions. The one-dimensional interval DP stores the best
      palindromic-subsequence length, and prev preserves the overwritten
      inner-diagonal value needed when endpoints match.
    code_mapping: 'if s[i] == s[j] { dp[j] = prev+2 } else { dp[j] = max(dp[j], dp[j-1]) }; return n-dp[n-1] <= k'
    counterfactual:
      scenario: What if Ness used the already-overwritten dp[j] as the inner diagonal after a match?
      consequence: The computed LPS length could be inflated and a string could be accepted with too few allowed deletions.
  anchor:
    technique: longest palindromic subsequence with a compressed interval DP row
    performer: ness
    action: lift the crossed b tile beside the final compressed row
    apparatus: seven indexed letter tiles, one DP row, previous-diagonal token, mirror and discard tray
    expression: analytical at the row, quietly relieved at the mirror
  support:
    owner: buffer
    mode: two Buffers compare opposite ends of the retained palindrome rail
    action: each Buffer lifts the matching a tile at its end of aceca
  witness: null
  data:
    representation: 'one source letter rail abcdeca and a retained mirror row aceca'
    input_sample: 's="abcdeca", k=2'
    solution_target: 'true; LPS length 5 and minimum deletions 2'
  visible_motion: Ness lifts the crossed b tile while the seven source letters, two discarded tiles, and retained mirror row stay in view
  sensory_tells:
    - the discarded paper tile brushes the cedar tray
    - the mirror frame gives a small metallic ring
  event_effects:
    - event: Ness discards b and d
      evidence: 'aceca is a palindrome of length five inside the seven-letter source'
      effect: the mirror displays aceca and the discard tray contains exactly two tiles
    - event: the deletion budget is compared with the LPS gap
      evidence: '7-5=2 and k=2'
      effect: the mirror matches and both permitted discard recesses are filled
  trap: null
```

The reference scans `i` backward and `j` forward, preserving the old
`dp[j]` in `tmp` before each overwrite and shifting it into `prev`.

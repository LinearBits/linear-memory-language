# Regular Expression Matching — star repeats at the same pattern index

One canonical Tya has a high ponytail, pink T hoodie, and a physical
memoization head over three times her tiny full body. A deep pattern theater uses physical
`a` tiles, one `a*` gear, a skip exit, and memo cells for `s=aa`, `p=a*`.

```yaml
room:
  problem: imp-82-regular-expression-matching
  id: regex-matching-implementation-depth-v2
  source_room_id: imp-82-regular-expression-matching
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: /assets/memory-scene-previews/regex-matching-buffer-destiny-v6-2026-10-29.png
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(m*n)
    space: O(m*n)
    friction_model: a two-axis state grid memoizes each input-pattern pair once
  setting: tile-weavers-gallery-pattern-theater
  setting_line: >
    The Tile Weaver's Gallery becomes a tailor's fitting bench: two matching
    monogram patches travel along a cloth rail toward one letter-shaped
    repeat stamp. A star-shaped gear permits either another impression or a
    skip; a two-axis card cabinet remembers tried source-and-pattern
    positions.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  texture_details:
    - frayed source-cloth edge
    - nicked repeat-gear teeth
    - chalk-smeared memo cards
    - worn skip-gate hinge
    - dusty trap-door boards
  depth_layout:
    foreground: >
      Two small Buffer puppets hold a tiles beside the source and pattern rails.
      Tya sees two identical single-letter patches beside the tailor's
      repeat stencil. The source cloth and pattern apparatus begin together;
      the first memo card is (0,0) and the skip gate stands ready.
    midground: >
      Tya has already fed the first matching patch through the repeat
      gear. The source rail advanced while the stencil stayed fixed, so the
      gear can accept another matching patch.
    background: >
      Tya feeds the second matching patch through that same
      stationary gear. The source rail can then end while the star gear
      takes its zero-more branch; the matched cloth and exhausted stencil
      meet at the far TRUE card and a subordinate Destiny trap door.
  code_recovery:
    performer: tya
    stages:
      - zone: foreground
        height_ratio: 1
        width_ratio: 0.38
        code_mapping: 'memo := make([][]int, len(s)+1); memo[i][j] = -1; btIsMatch(s,p,0,0,memo)'
        visible_proof: >
          Two matching source patches wait beside one repeat stencil; the
          memo card cabinet has no recorded state yet.
        handoff: Remember results of state pairs to prevent repeated work.
      - zone: midground
        height_ratio: 1
        width_ratio: 0.70
        code_mapping: 'res = btIsMatch(s,p,i,j+2,memo) || (match && btIsMatch(s,p,i+1,j,memo))'
        visible_proof: >
          One patch has passed through the fixed star gear, leaving the
          stencil ready for the next same-letter patch.
        handoff: Star may skip zero copies or consume one matched character and stay on the same pattern item.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: 'if j == len(p) { res = i == len(s) }; if res { memo[i][j] = 1 } else { memo[i][j] = 0 }; return res'
        visible_proof: >
          After the second patch passes, the zero-more gate can end the
          pattern with the source cloth also exhausted.
        handoff: Accept only a full-string match and cache the result.
  causal_inference:
    visual_paradox: >
      Two monogram patches pass a single unchanged stencil position because
      the star-shaped gear keeps the pattern in place while the cloth
      advances.
    constraint_question: Why does consuming a match under a star advance i but leave j on the same pattern character?
    invariant_rule: >
      A star can match zero copies by advancing j by two, or match
      one source character and recursively remain at j for further
      copies. Memoizing each (i,j) caps the state space; success
      requires both strings to be exhausted. Test whether j already equals
      len(p) before reading p[j]; a remaining source suffix then fails.
    code_mapping: 'btIsMatch(s,p,i,j+2,memo) || (match && btIsMatch(s,p,i+1,j,memo))'
    counterfactual:
      scenario: What if Tya advanced j after consuming the first a under a*?
      consequence: The second a would have no pattern character left and aa would be rejected incorrectly.
  anchor:
    technique: memoized matching over source and pattern indices
    performer: tya
    action: >
      feed the second matching patch through the fixed repeat gear
    apparatus: >
      two source patches, one repeat stencil and star gear, skip gate, memo
      card cabinet
    expression: concentrated on the repeat, joyful at the full match
  support:
    - owner: buffer
      performer: buffer
      doing: two small Buffer puppets hold a tiles by the source aa and pattern a* rails
      face: eyes on the stationary starred pattern gear
  witness: null
  data:
    representation: >
      two sewn single-letter patches and one repeat apparatus; exact source
      and pattern remain in data
    input_sample: 's="aa", p="a*"'
    solution_target: 'true; (0,0) -> (1,0) -> (2,0) -> (2,2)'
  visible_motion: a single red thread follows (0,0), (1,0), (2,0), and (2,2) while Tya points to the first memo card
  sensory_tells:
    - the gear teeth ring as the a tile passes
    - chalk dust settles into the memo cell
  event_effects:
    - event: the starred a consumes two source letters
      evidence: 'both source letters are a, so match is true at i=0 and i=1'
      effect: input index reaches two while pattern index remains zero
    - event: the input is exhausted and the star takes its zero-more branch
      evidence: 'j+2 equals len(p)=2 and i equals len(s)=2'
      effect: the match door opens and memo state (0,0) is true
  trap: >
    At terminal state (2,2), both source and pattern are exhausted, so the
    recursive base case returns true. Horned Destiny physically peeks from the
    boarded trap door beside an empty spinning pattern gear, the wrong continuation
    if that return were ignored.
```

The reference recursion branches on a following `*` and caches every
visited `(i,j)` state in a three-valued memo table.

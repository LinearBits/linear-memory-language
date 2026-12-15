# Find anagram substring indices — one letter in, one out

Three graduated echoes of canonical Tya, matched to
`linear-asset/Designed-Asset/memory-language/characters/tya/sheet.png`, keep one three-letter
frame on the published ten-tile source. Its cba and bac windows
both level a 26-slot difference case to zero, so their starts
enter the result tray. Each echo keeps her high side ponytail, open pink hoodie,
white shirt with the red T, and dark pants; a generic girl in pink is not Tya.

```yaml
room:
  problem: prep-strings-find-anagram-substring-indices
  id: anagram-indices-implementation-depth-v2
  source_room_id: prep-strings-find-anagram-substring-indices
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: '/assets/memory-scene-previews/anagram-indices-everyday-v5-rug-2026-10-29.png'
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n)
    space: O(1)
  setting: tile-weavers-gallery
  setting_line: >
    In a walkable village print shop, a long line of loose invitation letters
    passes one hand-sized viewing frame. A separate sample is pinned beside a
    type case, and a tray catches each place where its letters occur again in
    any order. The rails and movable type make the string-matching task
    recognizable before any index is read. Small Buffer holds a letter tile
    below the source rail while Tya slides the frame.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      The smallest Tya sets the sample letters a, b and c into a fixed-width
      frame beside the longer invitation strip. Tactile notches distinguish
      the pieces, so their contents can be compared without reading a start
      index.
    midground: >
      A taller Tya holds the frame over the invitation. A used tile rests
      outside its trailing edge and an incoming tile touches the leading edge;
      paired type-case drawers preserve the one-out, one-in count change. The
      earlier cba match is pinned behind her, while a later bac arrangement
      balances the same drawers.
    background: >
      Full-size Tya places one brass start pin beside an earlier pin in a
      shallow tray. Fine threads lead from the pins to the two matching
      stretches of the invitation. All occupied difference drawers sit flush,
      and no sentence or word plaque explains the result.
  implementation_sequence:
    performer: tya
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.37
        code_mapping: >
          diff:=make([]int,26);
          for i:=0;i<len(p);i++ { diff[p[i]-'a']++ }
        visible_proof: >
          The invitation letters and the separate sample occupy physical
          rails; each type-case drawer holds one letter kind.
        handoff: >
          Count each pattern letter, including repeats,
          before taking any source tile into the window.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: >
          diff[s[i]-'a']--;
          if i>=len(p) { diff[s[i-len(p)]-'a']++ }
        visible_proof: >
          One frame advances on the single source rail, exchanging exactly one
          edge tile while the other matched stretch stays pinned.
        handoff: >
          Subtract the new right letter and restore the
          departed left letter after the frame reaches width p.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >
          if i>=len(p)-1 { ok:=true;
          for _,d:=range diff { if d!=0 { ok=false; break } };
          if ok { out=append(out,i-len(p)+1) } }
        visible_proof: >
          Only the cba and bac stretches balance every drawer; their starting
          places have distinct brass pins.
        handoff: >
          Check all count differences after a complete
          window, then append its starting index if all zero.
  causal_inference:
    visual_paradox: >
      Two different letter orders on one invitation fit the same sample frame:
      the type-case drawers balance in both places, and two physical pins
      preserve where the matching stretches begin.
    constraint_question: >
      Why is exchanging one entering and one leaving tile
      enough, and why must every letter-count difference be zero?
    invariant_rule: >
      After a full-width frame, diff[c] equals the pattern's
      count of c minus the window's count of c. Moving the
      frame one step changes exactly two positions. All
      26 zeros prove the multisets match, including repeats.
    code_mapping: >
      diff[s[i]-'a']--;
      if i>=len(p) { diff[s[i-len(p)]-'a']++ };
      if i>=len(p)-1 { ok:=true;
      for _,d:=range diff { if d!=0 { ok=false; break } };
      if ok { out=append(out,i-len(p)+1) } }
    counterfactual:
      scenario: What if Tya compared only which letters appear?
      consequence: >
        Repeated counts would be ignored. For s=abbaab
        and p=aab, windows abb and bba would be falsely
        accepted even though both have two b tiles.
  anchor:
    technique: fixed-width sliding window with 26 count differences
    performer: tya
    action: >
      place the later matching-start pin beside the earlier pinned start
    apparatus: >
      one invitation letter strip, sample frame, type case, two start pins
    expression: pleased recognition that different orders can balance the same counts
  witness: null
  data:
    representation: >
      one invitation letter strip, a fixed-width sample frame and start pins;
      exact indices remain in the trace
    input_sample: 's=cbaebabacd, p=abc'
    solution_target: 'starts [0,6]'
  visible_motion: >
    full-size Tya places only the later start pin; the earlier pin and both
    sample windows remain still
  sensory_tells:
    - >
        A worn brass frame rail holds one frozen vibration line from its last
        click.
    - >
        Fine paper dust clings to the flush type-case drawers after the last
        match.
  event_effects:
    - event: the first full frame contains cba
      evidence: source indices 0,1,2 hold c,b,a
      effect: every abc count balances and start 0 is recorded
    - event: the frame reaches source indices 6..8
      evidence: those three source tiles hold b,a,c
      effect: every count balances again and start 6 is recorded
  trap: null
```

The green checks belong to two positions on one source rail.
They do not indicate two separate input strings.

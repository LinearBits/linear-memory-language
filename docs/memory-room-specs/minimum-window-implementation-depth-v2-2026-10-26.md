# Minimum window substring — shrink only while covered

Canonical Ness works the brass frame while Buffer carries target deficits
through the published ADBECBANC example. An earlier five-tile
window and the final CBA window are labeled time snapshots;
the nine-tile source board is the only input string.

```yaml
room:
  problem: minimum-window-substring-core
  id: minimum-window-implementation-depth-v2
  source_room_id: minimum-window-substring-core
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: /assets/memory-scene-previews/minimum-window-implementation-depth-v6-buffer-destiny-2026-10-29.png
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(m+n)
    space: O(1)
  setting: tile-weavers-gallery
  setting_line: >
    In the Tile Weaver's Gallery, a tailor searches one long monogram cloth
    ribbon for the shortest frame that includes every patch requested by a
    small three-letter pattern tray. Ceramic type-case drawers carry
    deficits; a brass frame has independently fixed and moving edges.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      Buffer places the three requested single-letter patches in
      separate type-case drawers. The source ribbon passes through the
      gallery only once; the earlier letters remain on the same cloth, not
      duplicate source strings.
    midground: >
      Ness has widened the candidate until every requested patch is
      covered. A pale pinned thread marks the earlier complete ADBEC span;
      its extra filler cloth shows why the left edge can move inward.
    background: >
      Ness locks the shortest complete frame around the adjacent
      C, B and A patches. One more left-edge removal would expose a missing
      requested patch. The earlier wider candidate remains as a pale thread
      over the same ribbon, with no word plaque.
  implementation_sequence:
    performer: ness
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.37
        code_mapping: >
          var freq [128]int;
          for i:=0;i<len(t);i++ { freq[t[i]]++ };
          need:=len(t)
        visible_proof: >
          One cloth ribbon and three single-letter request patches occupy
          separate cases before the frame expands.
        handoff: >
          Count all target copies, including repeated letters,
          and initialize the total missing-copy count.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: >
          if freq[s[r]]>0 { need-- };
          freq[s[r]]--
        visible_proof: >
          A pale thread spans the earlier ADBEC candidate: it covers every
          requested letter but also includes removable filler cloth.
        handoff: >
          Move right across the source. Positive pre-decrement
          frequency means the new tile satisfies a deficit.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >
          for need==0 {
          if r-l+1<minLen { minLen=r-l+1; minStart=l };
          freq[s[l]]++;
          if freq[s[l]]>0 { need++ }; l++ }
        visible_proof: >
          The tight C,B,A frame covers the request exactly; removing its
          leftmost patch would reopen a deficit.
        handoff: >
          While covered, save shorter candidates, return each
          left tile, and stop when a positive deficit reappears.
  causal_inference:
    visual_paradox: >
      A tailor removes cloth from the near edge of an already complete
      monogram frame, yet all requested letters remain covered until the
      exact next stitch would break the requirement.
    constraint_question: >
      Which incoming tiles reduce need, and when does removing
      a left tile actually make the window invalid?
    invariant_rule: >
      freq[c] is how many copies of c the current window still
      needs; negative counts are spare copies. need is the sum
      of all positive deficits. Expand until need reaches zero,
      then contract and record while need stays zero. Removing
      a tile breaks coverage only if its incremented deficit
      becomes positive.
    code_mapping: >
      if freq[s[r]]>0 { need-- }; freq[s[r]]--;
      for need==0 { best=min(best,r-l+1);
      freq[s[l]]++;
      if freq[s[l]]>0 { need++ }; l++ }
    counterfactual:
      scenario: What if Ness raised need whenever she removed any target letter?
      consequence: >
        A spare B would end contraction too early, so a longer
        covered window could remain recorded even though CBA
        is available at indices 4..6.
  anchor:
    technique: character-deficit sliding window with right expansion and left contraction
    performer: ness
    action: >
      lock the narrowest complete cloth frame just before the next left-edge
      removal would lose a requested patch
    apparatus: >
      one source ribbon, three single-letter request patches, type-case
      deficit drawers, final brass frame and earlier pale-thread marker
    expression: focused satisfaction that all targets fit in only three tiles
  support:
    owner: buffer
    mode: Buffer compares source and target character tiles
    action: Buffer carries the target patches into the deficit drawers
  witness: null
  data:
    representation: >
      physical single-letter cloth patches and one adjustable frame; indices
      and lengths stay in the trace
    input_sample: 's=ADBECBANC, t=ABC'
    solution_target: 'CBA at indices 4..6, length 3'
  visible_motion: Ness locks only the final CBA frame
  sensory_tells:
    - one ceramic deficit drawer rattles with visible vibration at the limit of coverage
    - the locked brass frame pin raises a tiny puff of cedar dust
  event_effects:
    - event: the first C enters the right edge at index 4
      evidence: earlier A at 0 and B at 2 already cover the other target letters
      effect: ADBEC becomes a complete length-five candidate
    - event: the left edge passes spare B and E after A at index 6 arrives
      evidence: B appears at indices 2 and 5, so one copy is spare
      effect: the frame can contract to CBA at 4..6 while need stays zero
  trap: 'Destiny opens the separate empty-result side hatch when source AD cannot cover target ABC and minLen stays above len(s); return the empty string after scanning.'
```

The pale earlier-window thread and final brass frame cross the same
source cloth. Its nine stitched patches fix the single input sequence.

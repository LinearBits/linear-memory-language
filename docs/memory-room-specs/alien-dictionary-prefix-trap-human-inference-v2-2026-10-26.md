# Alien Dictionary — prefix guard and bicycle release

This unpublished variant keeps the successful input
`["wrt", "wrf", "er", "ett", "rftt"] → "wertf"` in the main workshop. The
separate side recess tests `["abc", "ab"] → ""`. The latter is invalid before
graph construction: the two words match until `ab` ends, yet the longer word
comes first. No alien letter order can reverse the shorter-prefix rule.

Reviewed preview plate: `web/public/assets/memory-scene-previews/alien-dictionary-prefix-trap-buffer-v5-rug-2026-10-29.png`.
Prompt: `catalog/designed/problems/bike-stand/gigabyte/imp-2-alien-dictionary/variants/prompt-prefix-trap-human-inference-v2-2026-10-26.md`.

```yaml
room:
  problem: imp-2-alien-dictionary
  id: imp-2-alien-dictionary-prefix-trap-human-inference-v2
  source_room_id: imp-2-alien-dictionary
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/alien-dictionary-prefix-trap-buffer-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Hard
  reference: first-mismatch graph construction followed by Kahn topological sort
  complexity:
    time: O(C), C = total input characters, for a fixed 26-letter alphabet
    space: O(1) with fixed 26 letters; O(V+E) if the alphabet is variable
    friction_model: one continuous moss-marked walk from the word rails through the graph board to the bike stand
  setting: bike-stand
  setting_line: >
    Find your wheel first, take care of it, then the next level. A walkable
    arched Graph Wing workshop runs from cedar word rails by the entrance,
    past one directed-cord board, to a fixed bicycle assembly jig with a
    bare wheel-axle socket. The other unbuilt parts wait on the floor.
  texture_details:
    - cedar grain across the five word rails
    - green patina in the directed copper cords
    - rubbed brass at the comparison caliper
    - loose wood shavings beneath the bicycle jig
    - fine dust on the undyed wool rug
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      Five cedar rails hold separate one-letter tiles for wrt, wrf, er,
      ett, rftt from top to bottom. Buffer holds one input letter tile
      beside the rails without moving the fixed comparison caliper.
      A fixed comparison caliper aligns the shared w/r tiles of wrt and wrf
      and stops on their first mismatch, t/f. No character or tool moves here.
    midground: >
      One physical board carries the four first-mismatch constraints
      t→f, w→e, r→t, e→r. The w socket is bare because w is in Gigabyte's
      hands; its cord toward e has gone slack. The e waiting latch is open;
      r, t and f stay clipped. The earlier graph-building state is static.
    background: >
      One canonical Gigabyte lifts the prerequisite-free w wheel toward the
      bare socket of a fixed bicycle assembly jig. Distinct unbuilt hub,
      fork, frame and handlebar parts marked e/r/t/f wait below it. The far
      result rack reads w e r t f as the completed build order; it is an
      output preview, not a second input.
  code_recovery:
    - phase: seed every distinct letter
      code: >
        for _, w := range words { for i := 0; i < len(w); i++ {
        if adj[w[i]] == nil { adj[w[i]] = map[byte]bool{} };
        inDeg[w[i]] += 0 } }
      visible_proof: five distinct bike-letter parts occur across the full word-card group
    - phase: reject reversed prefix before looking for an edge
      code: 'if len(w1) > len(w2) && w1[:len(w2)] == w2 { return "" }'
      visible_proof: the separate abc-over-ab recess has matched a/b tiles and an upper c beyond the lower rail end
    - phase: use only the first mismatch and deduplicate an edge
      code: >
        for j := 0; j < len(w1) && j < len(w2); j++ {
        if w1[j] != w2[j] { if !adj[w1[j]][w2[j]] {
        adj[w1[j]][w2[j]] = true; inDeg[w2[j]]++ }; break } }
      visible_proof: the foreground caliper stops at t/f and the board has one cord per derived constraint
    - phase: release zero-indegree letters and check completion
      code: >
        for ch := range inDeg { if inDeg[ch] == 0 { q = append(q, ch) } };
        for len(q) > 0 { ch := q[0]; q = q[1:]; res = append(res, ch);
        for nb := range adj[ch] { inDeg[nb]--;
        if inDeg[nb] == 0 { q = append(q, nb) } } };
        if len(res) != len(inDeg) { return "" }; return string(res)
      visible_proof: w alone rises; its cord slackens; e unlatches while r/t/f remain closed
  causal_inference:
    visual_paradox: >
      Gigabyte can lift only the w wheel; the cord from its empty board socket
      to e sags and e's waiting latch opens while r, t and f remain held.
    constraint_question: Why may w rise first, and why does e become ready next?
    invariant_rule: >
      A letter enters the queue only when its remaining in-degree is zero.
      Emitting it removes its outgoing constraints; a successor enters only
      when its last prerequisite is removed.
    code_mapping: >
      if inDeg[ch] == 0 { q = append(q, ch) }; ch := q[0];
      res = append(res, ch); for nb := range adj[ch] {
      inDeg[nb]--; if inDeg[nb] == 0 { q = append(q, nb) } }
    counterfactual:
      scenario: What if the w-to-e cord stayed taut after w was mounted?
      consequence: >
        e would still appear to have one prerequisite, so no successor would
        enter the queue. The short result would be rejected by the final
        length check despite this input having a valid order.
  anchor:
    technique: first-mismatch constraints and Kahn topological sort
    performer: gigabyte
    action: lift only w from its bare board socket toward the fixed bicycle assembly jig
    apparatus: cedar word rails, comparison caliper, directed-cord board, zero-indegree part tray and bike jig
    expression: eyes on the freed wheel, mouth open in focused relief, shoulders bearing its weight
  support:
    - owner: buffer
      performer: buffer
      doing: holding one letter tile beside the successful five-word input rails
      face: eyes on the first-mismatch comparison
  witness: null
  inferences: []
  data:
    representation: >
      Five ordered cedar word cards and five distinct stamped unbuilt bicycle
      parts. Repeated letter stamps on the board and output rack are phase
      markers for the same nodes, not additional graph vertices.
    input_sample: 'words = ["wrt", "wrf", "er", "ett", "rftt"]'
    solution_target: '"wertf"'
  visible_motion: Gigabyte lifts only w; the connected cord slackens and e unlatches as one caused release
  sensory_tells:
    - a thin steam wisp above the raised wheel makes the released latch audible
    - the sagging copper cord and cedar dust around the workbench show tension and friction
  event_effects:
    - event: w is emitted from the zero-indegree queue
      evidence: w has no predecessor and w→e is e's only incoming constraint
      effect: w's socket is bare, its cord sags, and e's waiting latch opens at in-degree zero
  trap:
    wrong_approach: skip the longer-word-before-prefix check and accept abc before ab because no differing letters produce an edge
    manifestation: >
      One small cobwebbed boarded door sits ajar on the near left flank.
      Canonical Destiny peeks from behind its leaf with two horns and two
      pointed ears visible. Inside its dim recess, upper a/b/c tiles align
      with lower a/b tiles; the upper c overhangs the lower rail's bare end.
      A small gauge stops there as Destiny tempts the bypass.
    inference:
      visible_cause: the adjacent words agree on a/b and the later word ends before the earlier word
      inferred_mechanism: lexicographic order always places a proper prefix before its longer extension, regardless of alien letter order
      code_consequence: 'if len(w1) > len(w2) && w1[:len(w2)] == w2 { return "" }'
      nearest_confusion: 'ab before abc is allowed by the prefix rule; abc before ab is impossible'
  rug: { material: undyed-wool, stripes: 3 }
  danger: { complexity: O(C), signature: one continuous green-moss route }
  probe:
    room: the arched bicycle workshop with five cedar word cards and a near-left boarded door
    who: Gigabyte raises the free w wheel; horned, pointed-eared Destiny waits behind the side door
    impossible: w lifts and its cord slackens although e/r/t/f remain on the floor
    means: first mismatches create prerequisites, a zero-indegree queue releases letters, and a longer word before its prefix returns empty
  notes: >
    The separate abc/ab vignette is a counterexample, never part of the
    successful five-word input. Buffer is the small string-work support
    beside the word rails. Eight salient groups are counted: Gigabyte; Buffer;
    one main word/part data group; the connected board-and-bike structure;
    the w-release oddity; the neutral rug; the moss runtime route; and the
    Destiny trap vignette. Destiny is inseparable from the trap and has no
    owner or witness role. No formal optional §3.7 cue fits this reference
    trace without a second focal relationship; the prefix inference belongs
    to this room's canonical trap instead.
```

Worked trace: adjacent pairs yield `t→f`, `w→e`, `r→t`, `e→r` and in-degrees
`w=0`, `e=r=t=f=1`. Releasing `w` makes `e=0`; continuing gives `wertf`.
For the separate `["abc", "ab"]` pair, equality holds for the entire shorter
word, so the prefix guard returns `""` before any edge can be added.

Image review remains scoped to this test variant. Its five main cards, separate
prefix pair, one Gigabyte, four constraints, empty w socket, open e latch,
neutral three-stripe rug, moss path, and Destiny door were checked against the
render. The tiny side clue relies on the decode panel to reveal the exact
`return ""` line; no code or sentence is painted into the room.

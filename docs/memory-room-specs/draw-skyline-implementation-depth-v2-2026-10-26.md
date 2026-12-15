# Draw Skyline — active heights reveal roof changes

Three growing echoes of canonical Detective H retain his navy rolled-sleeve
shirt, gold badge, black trousers, and brown boots in a deep skyline shop.

```yaml
room:
  problem: prep-intervals-draw-skyline
  id: draw-skyline-implementation-depth-v2
  source_room_id: prep-intervals-draw-skyline
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: '/assets/memory-scene-previews/draw-skyline-everyday-v4-rug-2026-10-29.png'
  difficulty_rug: One neutral jute rug has three countable dark border stripes for Hard.
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(n^2)
    space: O(n)
    friction_model: sorting two edge events per building, then scanning the counted active-height rack at each event
  setting: sunlit-linear-pantry-skyline-shop
  setting_line: >
    A child on a city sidewalk traces the visible roofline of two overlapping
    apartment blocks on a transparent sheet. A tall amber building starts
    first; a lower blue building begins behind it and outlasts it. A counted
    rack records which roofs still cover the moving street position. The
    recognizable city silhouette makes the skyline task clear without
    coordinate signs.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      Little H places one color-matched start and end token beside each of
      the two overlapping buildings. The blue entrance lies beneath the
      taller amber roof, so it causes no bend in the red outline.
    midground: >
      Taller H has removed the tall amber building's end token. The blue
      building still covers that street position, so the red roof thread
      falls only to the lower blue roof instead of to the sidewalk.
    background: >
      Full-size H draws the amber-to-blue bend of one continuous red roofline
      across the transparent sheet. The thread drops to the sidewalk only
      after blue ends; its bends record the moments when maximum active roof
      height changes.
  implementation_sequence:
    performer: h
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.38
        code_mapping: "events := make([]SkyEvent, 0, len(buildings)*2); for _, b := range buildings { events = append(events, SkyEvent{X: b[0], Height: -b[2]}); events = append(events, SkyEvent{X: b[1], Height: b[2]}) }; sort.Slice(events, func(i, j int) bool { if events[i].X != events[j].X { return events[i].X < events[j].X }; return events[i].Height < events[j].Height })"
        visible_proof: >
          Each of two real building cards supplies one color-matched entrance
          and one exit on the street, not a painted skyline answer.
        handoff: Apply each sorted start or end event, then compare the active maximum.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: "heights := map[int]int{0: 1}; currMax := 0; res := make([][]int, 0); for _, ev := range events { if ev.Height < 0 { heights[-ev.Height]++ } else { heights[ev.Height]--; if heights[ev.Height] == 0 { delete(heights, ev.Height) } }; newMax := 0; for h := range heights { if h > newMax { newMax = h } }"
        visible_proof: >
          Amber ends while blue remains active beneath the same street
          position.
        handoff: The active rack retains only buildings covering the current x plus ground zero.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: "if newMax != currMax { res = append(res, []int{ev.X, newMax}); currMax = newMax } }; return res"
        visible_proof: >
          The outline bends only when the visible highest roof changes, then
          reaches the sidewalk after the last exit.
        handoff: Emit a key point precisely when the maximum changes.
  causal_inference:
    visual_paradox: >
      The tall amber building ends, but the drawn roofline stays raised
      because the lower blue apartment remains behind it. The outline
      follows the highest active roof at every street position.
    constraint_question: Why does the roof fall only to blue rather than to ground when amber ends?
    invariant_rule: >
      After each sorted edge event, the counted rack contains all active
      building heights plus ground zero. A key point is needed only
      when the rack maximum differs from the previously emitted height.
    code_mapping: "events := make([]SkyEvent, 0, len(buildings)*2); for _, b := range buildings { events = append(events, SkyEvent{X: b[0], Height: -b[2]}); events = append(events, SkyEvent{X: b[1], Height: b[2]}) }; sort.Slice(events, func(i, j int) bool { if events[i].X != events[j].X { return events[i].X < events[j].X }; return events[i].Height < events[j].Height }); heights := map[int]int{0: 1}; currMax := 0; res := make([][]int, 0); for _, ev := range events { if ev.Height < 0 { heights[-ev.Height]++ } else { heights[ev.Height]--; if heights[ev.Height] == 0 { delete(heights, ev.Height) } }; newMax := 0; for h := range heights { if h > newMax { newMax = h } }; if newMax != currMax { res = append(res, []int{ev.X, newMax}); currMax = newMax } }; return res"
    counterfactual:
      scenario: What if an ending building always set the roof to zero?
      consequence: The output would omit the still-active blue roof from x=4 through x=6.
  anchor:
    technique: sorted sweep events with counted active heights
    performer: h
    action: >
      draw the next roofline bend after the tall amber building ends
    apparatus: >
      two overlapping translucent apartment models, color-matched edge tokens, counted
      active-roof rack, transparent tracing sheet
    expression: alert as amber leaves, satisfied when blue remains visible
  witness: null
  data:
    representation: >
      two overlapping street buildings and one traced visible roofline;
      coordinates and heights remain in the trace
    input_sample: 'buildings=[[1,4,5],[2,6,3]]'
    solution_target: '[(1,5),(4,3),(6,0)]'
  visible_motion: >
    only full-size H draws the amber-to-blue bend in the red roof thread; building
    tokens and earlier echoes remain still
  sensory_tells:
    - >
        A dry graphite dust line follows the freshly traced roof bend.
    - >
        The removed timber end token retains a short frozen click vibration
        against the active rack.
  event_effects:
    - event: amber A ends at x four
      evidence: 'blue B spans x two through six at height three'
      effect: the roof thread drops from five to three
    - event: blue B ends at x six
      evidence: 'No building remains active to the right of six'
      effect: the thread drops to ground zero
  trap: null
```

The worked sample has distinct edge positions. Its roofline changes are read
after each sorted edge event.

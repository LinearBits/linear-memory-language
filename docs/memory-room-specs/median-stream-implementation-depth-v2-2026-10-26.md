# Find Median in Stream — balanced middle at heap tops

Three growing canonical Bruno echoes keep his bald head, beard, black UNO
shirt, jeans, and boots in a deep two-heap median workshop.

```yaml
room:
  problem: prep-streams-io-find-median-in-stream
  id: median-stream-implementation-depth-v2
  source_room_id: prep-streams-io-find-median-in-stream
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/median-stream-implementation-depth-v4-daily-life-2026-10-29.png
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(log n) per add
    space: O(n)
    friction_model: a red max-heap for the low half and blue min-heap for the high half
  setting: sunlit-linear-pantry-median-workshop
  setting_line: >
    At a neighborhood grocery weighing counter in the sunlit pantry,
    arriving produce parcels split between two velvet baskets. A balance
    keeps the basket sizes nearly equal; the heavy end of the lighter basket
    and light end of the heavier basket remain within reach.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      Small Bruno receives the first two produce parcels, one lighter and
      one heavier. Each basket exposes its boundary parcel, so the halfway
      weight lies between the two without sorting an entire delivery.
    midground: >
      Taller Bruno has handled four arrivals. Two lighter parcels occupy one
      basket and two heavier parcels the other; only their boundary parcels
      touch the balance beam. Earlier baskets are a settled snapshot.
    background: >
      Full-size Bruno handles the fifth arrival. The heavier basket now has
      an extra parcel, so its lightest parcel is poised to return to the
      lighter basket. After that single transfer, the lighter basket exposes
      the middle of all five arrivals.
  implementation_sequence:
    performer: bruno
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.38
        code_mapping: 'm.pushLow(v); m.pushHigh(m.popLow())'
        visible_proof: >
          The first pair of deliveries divides into a lighter and a heavier
          basket, exposing both middle candidates at the rims.
        handoff: Moving low's greatest to high keeps every low value at or below every high value.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: 'if len(m.low)<len(m.high) { m.pushLow(m.popHigh()) }'
        visible_proof: >
          After another settled pair, the baskets hold equal parcel counts
          and only their boundary parcels touch the balance.
        handoff: Low remains equal in size to high or one larger.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: 'if len(m.low)>len(m.high) { return float64(m.peekLow()) }; return float64(m.peekLow()+m.peekHigh())/2'
        visible_proof: >
          The final transfer leaves one extra parcel in low; its exposed top
          is the physical middle of the arriving delivery.
        handoff: One top gives an odd median; two tops average to an even median.
  causal_inference:
    visual_paradox: >
      A grocer can find the middle weight of every growing delivery by
      touching only the exposed parcels at two basket rims; the deeper
      contents never need a full resort.
    constraint_question: Why can Bruno read the median using only one or two exposed heap tops?
    invariant_rule: >
      Every low value is at or below every high value, and low has the
      same number of values as high or one extra. Therefore low's
      maximum and high's minimum are exactly the middle candidates.
    code_mapping: 'm.pushLow(v); m.pushHigh(m.popLow()); if len(m.low)<len(m.high) { m.pushLow(m.popHigh()) }; read m.peekLow() or average both peeks'
    counterfactual:
      scenario: What if Bruno placed each value only in whichever tray was smaller?
      consequence: The order between the halves could fail and their tops would not mark the middle values.
  anchor:
    technique: balanced low max-heap and high min-heap
    performer: bruno
    action: >
      pull the lightest parcel from the heavier basket back to the lighter
      basket to restore its one-parcel lead
    apparatus: >
      two boundary-exposing produce baskets, five parcels of distinct
      weights, brass balance
    expression: focused on balance, pleased when the fifth median resolves to three
  witness: null
  data:
    representation: >
      produce parcels of distinguishable weight and two balanced baskets;
      numeric stream is retained only in the trace
    input_sample: '[1,2,3,4,5]'
    solution_target: '[1,1.5,2,2.5,3]'
  visible_motion: >
    only Bruno transfers the high basket's lightest parcel back to low;
    earlier arrival snapshots are still
  sensory_tells:
    - the brass balance needle shivers after the parcel transfer
    - fine produce dust rises where the returning parcel meets the low basket rim
  event_effects:
    - event: second value arrives
      evidence: 'Low contains one, high contains two after routing'
      effect: >
        the two exposed boundary parcels bracket the halfway weight after an
        even arrival
    - event: fifth value arrives
      evidence: 'Low has one, two, three; high has four, five'
      effect: >
        the low basket exposes the physical middle parcel after the fifth
        arrival
  trap: null
```

The published Go closure pushes through low to high, moves high's minimum
back when necessary, and returns one or two heap tops.

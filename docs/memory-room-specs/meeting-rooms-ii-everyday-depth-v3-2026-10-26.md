# Meeting Rooms II — the community hall needs another key

This unpublished room follows Studio's two sorted arrays of starts and ends.
It is separate from Meeting Rooms III: meetings never wait here, and the
answer is the minimum number of rooms needed for all overlapping bookings.

```yaml
room:
  problem: prep-intervals-meeting-rooms-ii
  id: meeting-rooms-ii-everyday-depth-v3
  source_room_id: prep-intervals-meeting-rooms-ii
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/meeting-rooms-ii-everyday-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n log n)
    space: O(n)
    friction_model: two tiered sorting chutes feed one continuous booking walk
  setting: brass-clockwork-booking-workshop
  setting_line: >
    The community hall's walkable booking office has a row of club-room
    doors, a rack of reusable brass keys, and two independent wooden chutes
    for appointment beginnings and endings. Real paper strips span the
    booked portions of a shared clock rail; nothing is written on the walls.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      Small Bruno sorts each club's start ticket into one chute and its end
      ticket into the other. Five intact appointment strips remain on the
      clock rail, so their real overlaps are visible without painted times.
    midground: >
      Taller Bruno stands at the next start ticket while the earliest end
      ticket is still ahead of it. Three club strips overlap here; every
      existing key is in someone's hand, so one more arriving club would
      require a fresh room. The two chutes stay independent.
    background: >
      Full-size Bruno passes a just-returned key to the club arriving at the
      same instant. The old booking ends exactly where the new strip begins;
      that handoff uses no extra room. The key rack has only the three keys
      required at the busiest overlap.
  implementation_sequence:
    performer: bruno
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.36
        code_mapping: >
          n := len(intervals); starts := make([]int, n); ends := make([]int, n);
          for i, v := range intervals { starts[i] = v[0]; ends[i] = v[1] };
          sort.Ints(starts); sort.Ints(ends)
        visible_proof: >
          Each appointment contributes one beginning and one ending to
          separate ordered chutes; the physical strips preserve each pair.
        handoff: Compare the next beginning with the earliest unconsumed ending.
      - zone: midground
        height_ratio: 0.67
        width_ratio: 0.69
        code_mapping: >
          rooms, endIdx := 0, 0; for i := 0; i < n; i++ {
          if starts[i] < ends[endIdx] { rooms++ } else { endIdx++ } }
        visible_proof: >
          A new club arrives before the earliest occupied room empties;
          the overlap has already put all three keys into use.
        handoff: A strictly earlier start requires another room key.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >
          return rooms
        visible_proof: >
          One strip ends exactly as another begins; the same brass key passes
          between club hands. The rack's highest used-key count is retained.
        handoff: Equality frees and reuses a room; the peak key count is the answer.
  causal_inference:
    visual_paradox: >
      A club arriving at the very instant another leaves gets the same key,
      while an earlier arrival is forced to open another room.
    constraint_question: >
      Why does one incoming club need a new key while the next can reuse one?
    invariant_rule: >
      Sort all starts and ends independently. A start strictly before the
      earliest remaining end increases the number of rooms required;
      otherwise that ending frees a room for the arriving meeting.
      The largest number ever needed is the minimum room capacity.
    code_mapping: >
      sort.Ints(starts); sort.Ints(ends); rooms, endIdx := 0, 0;
      for i := 0; i < n; i++ {
      if starts[i] < ends[endIdx] { rooms++ } else { endIdx++ } };
      return rooms
    counterfactual:
      scenario: What if the arriving club were forced to take a fresh key at an exact end-time tie?
      consequence: >
        The picture would count a false overlap; a room becomes reusable
        when its prior meeting ends, so the answer would be too large.
  anchor:
    technique: sorted-start and sorted-end sweep for peak overlap
    performer: bruno
    action: pass one returned key to the arriving club at the tied handoff
    apparatus: appointment strips, separate sorting chutes, reusable room keys
    expression: relieved that the arriving club can enter without opening another door
  witness: null
  data:
    representation: paper appointment strips and brass keys; exact times stay in the code and study trace
    input_sample: '[[0,9],[4,6],[1,4],[6,8],[2,5]]'
    solution_target: '3 rooms'
  visible_motion: only Bruno passes the returned brass key to the arriving club
  sensory_tells:
    - a fine vibration arc around the key ring makes its handoff clink visible
    - paper fibers lift at the touching ends of the two appointment strips
  event_effects:
    - event: the meetings beginning at zero, one, and two overlap
      evidence: none has ended by the third start
      effect: three room keys are simultaneously in use
    - event: one meeting ends exactly when another begins
      evidence: the [1,4) strip ends as the [4,6) strip begins
      effect: the returned key serves the new booking without increasing the room count
  difficulty_rug: One neutral jute rug under the waiting clubs has two countable dark border stripes for Medium.
  trap: null
```

# Meeting Rooms III — free numbers and busy clocks

Three growing canonical Bruno echoes keep his bald head, beard, black UNO
shirt, jeans, and boots. A deep booking workshop has two numbered rooms.

```yaml
room:
  problem: prep-design-meeting-rooms-iii
  id: meeting-rooms-iii-implementation-depth-v2
  source_room_id: prep-design-meeting-rooms-iii
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/meeting-rooms-iii-implementation-depth-v4-daily-life-2026-10-29.png
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(m log m + m log n)
    space: O(n)
    friction_model: two ordered physical bowls, one for free room numbers and one for busy end times
  setting: sunlit-linear-pantry-booking-workshop
  setting_line: >
    In a wood-paneled community-hall booking office, two meeting booths face
    a wall clock. Paper appointment strips keep their original lengths;
    separate brass bowls hold available booth keys and occupied-booth finish
    markers.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      Small Bruno sorts the four meeting requests by arrival. One long
      appointment has already claimed the left booth and a shorter one the
      right; the remaining two wait on the same booking rail.
    midground: >
      Taller Bruno has already delayed the next request until the right
      booth became free, preserving that request's original strip length.
      Both booths are now occupied until the same later clock mark.
    background: >
      Full-size Bruno slides the final waiting appointment, still the same
      short length, to the newly free left booth. Each booth then has hosted
      two meetings. A tally pointer starts at the left booth and stays there
      because the right booth does not have a strictly larger count.
  implementation_sequence:
    performer: bruno
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.38
        code_mapping: 'sort.Slice(meetings, by start); for busy.Len()>0 && (*busy)[0].end<=s { heap.Push(avail, heap.Pop(busy).(busyItem).room) }'
        visible_proof: >
          Four appointment strips queue by arrival; the first two already
          fill both meeting booths.
        handoff: A room is free only when its current booking has ended by the incoming start.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: 'if avail.Len()>0 { r:=heap.Pop(avail).(int); heap.Push(busy,busyItem{e,r}) } else { b:=heap.Pop(busy).(busyItem); heap.Push(busy,busyItem{b.end+(e-s),b.room}) }'
        visible_proof: >
          The next strip has the same physical duration after waiting for
          the right booth; the final strip still waits for a key.
        handoff: Preserve each meeting duration when it must wait; busy ties use lower room number.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: 'cnt[room]++; res:=0; for i:=1;i<n;i++ { if cnt[i]>cnt[res] { res=i } }; return res'
        visible_proof: >
          Both booths have two completed booking marks. The tally pointer
          rests on the left one because equality cannot move it right.
        handoff: Strictly greater updates keep the lower room on a count tie.
  causal_inference:
    visual_paradox: >
      An appointment requested for an earlier hour begins much later without
      becoming shorter, while the booth that served the most meetings is
      decided by the order of two identical tallies.
    constraint_question: Why must a delayed appointment keep its original strip length, and why does an equal tally leave the winner on the left?
    invariant_rule: >
      Before each start, completed bookings return their rooms to the free
      heap. If no room is free, the earliest-finishing busy room (lowest
      number on equal ends) takes the meeting at that finish time without
      changing its duration. Booking counts break ties by room number.
    code_mapping: 'b:=heap.Pop(busy).(busyItem); heap.Push(busy,busyItem{b.end+(e-s),b.room}); cnt[b.room]++'
    counterfactual:
      scenario: What if Bruno kept the original end of a delayed meeting?
      consequence: The room would appear available before the postponed meeting had consumed its original duration.
  anchor:
    technique: free-room and busy-room min-heaps with duration-preserving delay
    performer: bruno
    action: >
      slide only the final delayed appointment strip into the left booth at
      its new start
    apparatus: >
      two meeting booths, four appointment strips, wall clock, available-key
      and busy-finish bowls
    expression: focused at the delay, pleased that the left booth retains the tally tie
  witness: null
  data:
    representation: >
      physical appointment strips whose lengths preserve meeting durations;
      exact times remain in data
    input_sample: 'n=2, meetings=[[0,10],[1,5],[2,7],[3,4]]'
    solution_target: 'room 0'
  visible_motion: >
    only the final delayed appointment strip slides into the left booth;
    earlier assignments are fixed
  sensory_tells:
    - fine vibration rings remain around the clock bell at the shared release time
    - chalk dust rests beside the two completed booking marks under each booth
  event_effects:
    - event: meeting [2,7) must wait for room one
      evidence: 'Room one finishes at five while room zero remains busy until ten'
      effect: its five-unit strip runs from five to ten
    - event: meeting [3,4) must wait at a tied finish time
      evidence: 'Both busy room clocks show ten, so the lower room number wins'
      effect: room zero receives the one-unit strip from ten to eleven
  trap: null
```

The published Go reference uses a room-number min-heap, an end-time/room
min-heap, and a strict count comparison for the winner.

# Course Schedule — Gigabyte's prerequisite workshop

Three echoes of the established Gigabyte puppet mark three sequential code
blocks. Their intrinsic height and width grow from the near desk to the far
bicycle stand. The board contains the published cycle example: `0→1`, `1→2`,
`2→0`, and `3→4`. The other bicycle hardware is scenery, not graph data.

```yaml
room:
  problem: course-schedule
  id: course-schedule-implementation-depth-v2
  source_room_id: course-schedule
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: '/assets/memory-scene-previews/course-schedule-everyday-v5-rug-2026-10-29.png'
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(V+E)
    space: O(V+E)
  setting: bike-stand
  setting_line: >
    A school bicycle-workshop classroom leads from a desk of five distinct
    lesson notebooks to one bicycle clamped in its assembly stand. Pictographs
    on the notebooks identify real lessons without written labels; directed
    jute cords mean one lesson must be completed before another. A timetable
    rack receives only ready lessons, while a closed cord loop traps three of
    them.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      Small Gigabyte has arranged the five lesson notebooks at the near desk
      and attached the four directed prerequisite cords from the reference
      trace. A bead at each incoming cord shows remaining work; the source
      numbers stay on the trace card, not on every prop.
    midground: >
      A taller Gigabyte stands beside the drained ready-lesson tray. The
      separate prerequisite chain has reached the timetable rack, and its cord
      hangs slack after completion. The other three notebooks remain bound in
      a closed prerequisite loop.
    background: >
      Full-size Gigabyte raises the empty ready tray next to the still-bound
      lessons and the unfinished bicycle. Tiny Destiny opens a bench hatch
      with cycle → nil beside the partial timetable rack, showing why a
      schedule for every lesson cannot be returned.
  implementation_sequence:
    performer: gigabyte
    stages:
      - zone: foreground
        height_ratio: 0.34
        width_ratio: 0.36
        code_mapping: >
          for _, p := range prerequisites { course, pre := p[0], p[1];
          adj[pre] = append(adj[pre], course); indeg[course]++ }
        visible_proof: >
          One incoming bead per prerequisite cord records what each lesson
          still requires.
        handoff: >
          Course 3 has no bead, so it can enter the initial queue.
      - zone: midground
        height_ratio: 0.65
        width_ratio: 0.68
        code_mapping: >
          for i, d := range indeg { if d == 0 { q = append(q, i) } };
          for len(q) > 0 { v := q[0]; q = q[1:]; order = append(order, v);
          for _, nb := range adj[v] { indeg[nb]--;
          if indeg[nb] == 0 { q = append(q, nb) } } }
        visible_proof: >
          The independent lesson chain reaches the timetable rack, then the
          ready tray empties.
        handoff: >
          The queue drains after two courses, so compare the rack length
          against all five courses.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >
          if len(order) != numCourses { return nil }; return order
        visible_proof: >
          Three locked notebooks remain off the timetable; the empty tray and
          incomplete rack force a rejected full schedule.
        handoff: >
          The length check rejects the partial order instead of presenting
          [3,4] as a valid full schedule.
  causal_inference:
    visual_paradox: >
      The ready tray is empty even though three lesson notebooks and the
      bicycle project remain unfinished. A closed chain of prerequisites
      prevents any of those lessons from becoming ready.
    constraint_question: >
      Why does the tray empty before all five courses reach the output rack?
    invariant_rule: >
      Only a course with zero remaining untaken prerequisites enters the
      queue. Removing a course reduces the count of each dependent; a cycle
      with no zero-count vertex cannot be removed.
    code_mapping: >
      for _, nb := range adj[v] { indeg[nb]--;
      if indeg[nb] == 0 { q = append(q, nb) } };
      if len(order) != numCourses { return nil }
    counterfactual:
      scenario: What if the drained queue made [3,4] the returned schedule?
      consequence: >
        Courses 0, 1 and 2 would disappear from the result despite being
        required inputs. The length check must return nil/null instead.
  anchor:
    technique: Kahn breadth-first topological sort with a cycle check
    performer: gigabyte
    action: >
      raise the empty ready-lesson tray beside the locked lesson loop
    apparatus: >
      school lesson notebooks, directed prerequisite cords, ready tray,
      timetable rack, bicycle stand
    expression: worried recognition that the partial order cannot finish
  witness: null
  data:
    representation: >
      five school lesson notebooks and four prerequisite cords; numeric course
      IDs and exact edge directions remain in the trace
    input_sample: 'numCourses=5; prerequisites [course,pre]=[[1,0],[2,1],[0,2],[4,3]] (edges pre→course: 0→1,1→2,2→0,3→4)'
    solution_target: 'null (Go nil); queue processes [3,4] only'
  visible_motion: >
    only full-size Gigabyte raises the empty ready tray; cords, notebooks and
    earlier echoes remain still
  sensory_tells:
    - >
        A faint brass vibration line at the drained tray shows its last rattle.
    - >
        Taut jute fibers and creased notebook corners show the pressure of the
        unbreakable lesson loop.
  event_effects:
    - event: course 3 is removed from the queue
      evidence: its counter is zero and its one outgoing edge leads to course 4
      effect: course 4 loses its single incoming bead and becomes ready
  trap: >
    A small bench hatch reveals Destiny holding cycle → nil when only
    courses 3 and 4 leave the queue; the top-level length guard rejects the
    locked 0→1→2→0 cycle.
```

The exact code uses prerequisite input pairs `[course, pre]` and adds the edge
`pre→course`. The plate's cards show those directed edges rather than the input
pair order. Only the far Gigabyte is in motion; the smaller two are records of
completed implementation stages.

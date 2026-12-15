# Alien Dictionary — three-depth human inference room

The three differently sized figures are graduated echoes of the same canonical
Gigabyte, using `linear-asset/Designed-Asset/memory-language/characters/gigabyte/sheet.png`
as the visual identity reference. Each echo must keep his squat teal body,
amber eyes, purple spine plates, orange freckles, and luminous green belly with
vertical falling dots; a generic dinosaur stand-in is not acceptable. The smallest inspects words, the middle
echo has built the dependency graph, and the full-size Gigabyte releases ready
letters. The single active motion is the first zero-indegree release. The bike
remains clamped in its stand; its parts are the letters, not a rideable vehicle.

```yaml
room:
  problem: imp-2-alien-dictionary
  id: imp-2-alien-dictionary-human-inference-v2
  source_room_id: imp-2-alien-dictionary
  grammar: v3.1
  asset_version: v2
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(C), where C is the total number of input characters
    space: O(1) for a fixed 26-letter alphabet
    friction_model: one full walk along the word rails, then one pass through the letter parts and prerequisite strings
  setting: bike-stand
  setting_line: >
    A fixed bicycle assembly stand sits in the Graph Wing's deep arched
    bridge workshop. Word rails lead from the door to a string-and-bead
    dependency board, then to the clamped bicycle and its output rack.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      A tiny, proportionally scaled Gigabyte echo holds the five sorted cedar word cards
      wrt, wrf, er, ett, rftt. The first adjacent pair is aligned as w-r-t
      above w-r-f, with matching letters still and t/f under one comparison
      caliper. A prefix-length stop is visible but untriggered.
    midground: >
      A wider, taller Gigabyte echo has finished fastening four directed strings:
      t to f, w to e, r to t, e to r. Five letter parts are present even if
      a letter never appeared in a mismatch. Brass incoming-string counters
      read w=0 and e=r=t=f=1; duplicate strings share one hook.
    background: >
      The broadest, tallest full-size Gigabyte stands beside a bicycle clamped
      in its repair stand. Only wheel w has no incoming string, so it rises
      toward the mount; its outgoing string toward e just goes slack. The
      ground-up build sequence w-e-r-t-f is legible on a small result rack;
      e, r, t and f remain in separate brass waiting clips on the floor.
  implementation_stations:
    - phase: inspect and initialize
      code: >
        for _, w := range words { for i := 0; i < len(w); i++ {
        if adj[w[i]] == nil { adj[w[i]] = map[byte]bool{} }; inDeg[w[i]] += 0 } }
      visible_proof: >
        All five distinct letters have physical parts; the near rails hold
        wrt over wrf with one caliper around t/f and a dormant prefix stop.
    - phase: derive the dependency graph
      code: >
        if len(w1) > len(w2) && w1[:len(w2)] == w2 { return "" };
        if w1[j] != w2[j] && !adj[w1[j]][w2[j]] {
        adj[w1[j]][w2[j]] = true; inDeg[w2[j]]++ }; break
      visible_proof: >
        The middle board has exactly four directed links t→f, w→e, r→t,
        e→r, one incoming bead on each successor, and none on w.
    - phase: emit and unlock
      code: >
        if inDeg[ch] == 0 { q = append(q, ch) }; ch := q[0];
        res = append(res, ch); for nb := range adj[ch] {
        inDeg[nb]--; if inDeg[nb] == 0 { q = append(q, nb) } };
        if len(res) != len(inDeg) { return "" }
      visible_proof: >
        Full-size Gigabyte alone lifts wheel w; the w→e cord droops and the
        e waiting clip opens while r, t and f stay closed.
  causal_inference:
    visual_paradox: >
      The wheel marked w lifts from the floor although the other four
      letter parts remain held down by taut strings; the string from w to e
      slackens as w is mounted.
    constraint_question: >
      Why can the large minion lift w first, and when will e become free?
    invariant_rule: >
      Only a letter with zero unprocessed predecessors can enter the queue.
      Emitting that letter removes each outgoing edge and decreases the
      successor's remaining in-degree; a successor enters only at zero.
    code_mapping: >
      if inDeg[ch] == 0 { q = append(q, ch) }; ch := q[0];
      res = append(res, ch); for nb := range adj[ch] {
      inDeg[nb]--; if inDeg[nb] == 0 { q = append(q, nb) } };
      if len(res) != len(inDeg) { return "" }
    counterfactual:
      scenario: What if the w-to-e string stayed taut after w was mounted?
      consequence: >
        e would never reach zero remaining incoming strings, so the queue
        would stop early and the completed letter count would expose a
        false cycle. Decrementing inDeg[e] is necessary.
  anchor:
    technique: first-mismatch graph construction and Kahn topological sort
    performer: gigabyte
    action: lift only the free w wheel toward the fixed bicycle stand
    apparatus: cedar word rails, first-difference caliper, deduplicated directed strings, incoming-string counters, zero-indegree queue tray
    expression: focused relief as the first free wheel becomes mountable
  witness: null
  data:
    representation: cedar word cards and five stamped bicycle-part letter tiles
    input_sample: 'words = ["wrt", "wrf", "er", "ett", "rftt"]'
    solution_target: '"wertf"'
  visible_motion: the large Gigabyte minion lifts only the w wheel
  sensory_tells:
    - a narrow puff of steam from the released brass latch
    - vibration in the slackening copper string and cedar dust beneath the lifted wheel
  event_effects:
    - event: w is emitted from the zero-indegree tray
      evidence: w has no incoming string; the example edges include w to e
      effect: the w-to-e string slackens and e has zero remaining prerequisites
  trap: null
```

The exact implementation also seeds every distinct letter, rejects a longer
word immediately before its own prefix, and adds only the first mismatch of
each adjacent pair. The foreground rail and midground hooks cue those lines;
the room's focal motion cues the queue loop and its termination check.

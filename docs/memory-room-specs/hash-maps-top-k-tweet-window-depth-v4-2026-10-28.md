# Find Top K Tweet Words in Last Window — a physical invariant in the Sunlit Linear Pantry

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-hash-maps-find-top-k-tweet-words-in-last
  id: hash-maps-top-k-tweet-window-depth-v4-2026-10-28
  source_room_id: prep-hash-maps-find-top-k-tweet-words-in-last
  source_problem_id: prep-hash-maps-find-top-k-tweet-words-in-last
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: /assets/memory-scene-previews/hash-maps-top-k-tweet-window-depth-v6-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n + u log u)
    space: O(u)
    friction_model: Filter each slip once, then sort only the distinct words inside
      the time window.
  setting: sunlit-linear-pantry
  setting_line: the Sunlit Linear Pantry clock rail with a sliding five-unit
    bracket and ranking tray; small Buffer holds a DOG word tile beside it
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: What problem is Ness solving with the Sunlit Linear
      Pantry clock rail with a sliding five-unit bracket and ranking tray?
    domain_question: Why can visible CAT@3 and DOG@12 not alter the current ranking?
    physical_evidence: An older CAT slip and a future DOG slip remain visible but
      cannot affect the current rank.
    reveal: Find Top K Tweet Words in Last Window — filter by inclusive time then
      rank word frequencies
  depth_layout:
    foreground: CAT@3, DOG@6, CAT@7, FOX@9, CAT@10, DOG@12 hang on the rail.
    midground: CAT@3 is too old and DOG@12 is future; inside the window CAT=2,
      DOG=1, FOX=1.
    background: The brass output tray places CAT first and DOG second.
  implementation_sequence:
    performer: ness
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "counts := make(map[string]int); for _, tw := range tweets { if tw.Time > now || now-tw.Time > window { continue }; counts[tw.Word]++ }"
        visible_proof: CAT@3, DOG@6, CAT@7, FOX@9, CAT@10, DOG@12 hang on the rail.
        handoff: "Full verified input:
          tweets=[(cat,3),(dog,6),(cat,7),(fox,9),(cat,10),(dog,12)], now=10,
          window=5, k=2. Target: [cat,dog]."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "items := make([]wordFreq, 0, len(counts)); for word, cnt := range counts { items = append(items, wordFreq{word, cnt}) }; sort.Slice(items, func(i, j int) bool { if items[i].cnt != items[j].cnt { return items[i].cnt > items[j].cnt }; return items[i].word < items[j].word })"
        visible_proof: CAT@3 is too old and DOG@12 is future; inside the window CAT=2,
          DOG=1, FOX=1.
        handoff: The lower boundary now-window and upper boundary now are both included.
          DOG wins the one-count tie alphabetically over FOX.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: "if k > len(items) { k = len(items) }; res := make([]string, k); for i := 0; i < k; i++ { res[i] = items[i].word }; return res"
        visible_proof: The brass output tray places CAT first and DOG second.
        handoff: With now=10 and the last 5 time units, return [cat,dog]; FOX loses the
          alphabetical tie with DOG.
  causal_inference:
    visual_paradox: An older CAT slip and a future DOG slip remain visible but
      cannot affect the current rank.
    constraint_question: Why can visible CAT@3 and DOG@12 not alter the current ranking?
    invariant_rule: Only timestamps between now-window and now, inclusive,
      contribute to word counts; ties use alphabetic order.
    code_mapping: "counts := make(map[string]int); for _, tw := range tweets { if tw.Time > now || now-tw.Time > window { continue }; counts[tw.Word]++ }; items := make([]wordFreq, 0, len(counts)); for word, cnt := range counts { items = append(items, wordFreq{word, cnt}) }; sort.Slice(items, func(i, j int) bool { if items[i].cnt != items[j].cnt { return items[i].cnt > items[j].cnt }; return items[i].word < items[j].word }); if k > len(items) { k = len(items) }; res := make([]string, k); for i := 0; i < k; i++ { res[i] = items[i].word }; return res"
    counterfactual:
      scenario: What if ness ignored the constraint shown in this room?
      consequence: If Ness includes CAT@3, CAT is overcounted; if she includes DOG@12,
        future speech changes the present answer.
  anchor:
    technique: filter by inclusive time then rank word frequencies
    performer: ness
    action: Ness drops the CAT and DOG slips into first and second place.
    apparatus: the Sunlit Linear Pantry clock rail with a sliding five-unit bracket
      and ranking tray
    expression: An older CAT slip and a future DOG slip remain visible but cannot
      affect the current rank.
  witness: null
  data:
    representation: the Sunlit Linear Pantry clock rail with a sliding five-unit
      bracket and ranking tray
    input_sample: "Full verified input:
      tweets=[(cat,3),(dog,6),(cat,7),(fox,9),(cat,10),(dog,12)], now=10,
      window=5, k=2. Target: [cat,dog]."
    solution_target: With now=10 and the last 5 time units, return [cat,dog]; FOX
      loses the alphabetical tie with DOG.
  visible_motion: Ness drops the CAT and DOG slips into first and second place.
  sensory_tells:
    - The brass time bracket slides with a faint scrape.
    - Paper slips flutter under Ness’s hand.
  event_effects:
    - event: Ness slides the inclusive 5–10 window across the timestamped slips.
      evidence: CAT@3 and DOG@12 remain outside the bracket; the counting bins show CAT twice, DOG once, and FOX once.
      effect: The ranked tray holds CAT first and DOG second after the alphabetical tie break.
  difficulty_rug: One neutral jute rug beneath the ranked tray has two complete dark border stripes for Medium.
  subordinate_texture_details:
    - Frayed paper slip edges
    - Clock gear teeth
    - Brass rail notches
    - Linen twine knots
    - Cedar counter grain
    - Soft shelf dust
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.

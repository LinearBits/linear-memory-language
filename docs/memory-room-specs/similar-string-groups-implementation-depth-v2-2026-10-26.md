# Similar String Groups — Bruno joins a chain, not just direct neighbors

The published four-string example starts with four separate families.
Three graduated echoes of canonical Bruno Uno compare two pairs,
then merge only the roots they connect. `tars` and `arts` differ in
three positions, yet both enter the same family through `rats`.

```yaml
room:
  problem: imp-9-similar-string-groups
  id: similar-string-groups-implementation-depth-v2
  source_room_id: imp-9-similar-string-groups
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: /assets/memory-scene-previews/similar-string-groups-bruno-buffer-v6-rug-2026-10-29.png
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(n²·L)
    space: O(n)
  setting: compositors-hall
  setting_line: >
    A neighborhood print shop sorts four anagram name badges into
    related families. Each badge uses separate wooden letter tiles;
    shared string roots are represented by joined sorting tables,
    with one little table still apart across the compositor hall. Small Buffer
    holds a letter tile at that separate table while Bruno joins the families.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  texture_details:
    - worn corners on the wooden letter tiles
    - tiny brass screws in the table hinges
    - shallow grain in the sorting tables
    - frayed threads at the carpet edge
    - soft tarnish on the reading lantern
  depth_layout:
    foreground: >
      The smallest Bruno echo lays the tars and rats badge rails
      together. Only one exchange of two physical letter tiles is
      needed. All four badges began on separate sorting tables.
    midground: >
      A taller Bruno echo holds rats beside arts. Their own single
      tile swap joins another table to the first family. Separate
      hinged rails make the two direct links visible, while no
      direct hinge connects tars to arts.
    background: >
      Full-size Bruno alone slides the arts table against the
      tars-and-rats family table. Star remains on its own
      unconnected table; the paired table hinges explain why
      indirect membership still makes one family.
  implementation_sequence:
    performer: bruno
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.37
        code_mapping: >
          parent := make([]int,n); size := make([]int,n);
          for i := range parent { parent[i] = i; size[i] = 1 };
          groups := n
        visible_proof: >
          Each of the four strings starts at its own family table,
          and the counter begins at four.
        handoff: >
          Inspect every pair of given strings position by position.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: >
          diffs := 0; for k := 0; k < len(strs[i]); k++ {
          if strs[i][k] != strs[j][k] { diffs++;
          if diffs > 2 { break } } };
          if diffs == 0 || diffs == 2 {
          similarGroupsUnion(parent,size,&groups,i,j) }
        visible_proof: >
          tars/rats differ at positions 0 and 2, and rats/arts at
          positions 0 and 1. tars/arts differ in three positions, so
          the only direct links drawn are tars↔rats and rats↔arts.
        handoff: >
          Anagrams are similar when they are equal or have exactly
          two mismatched positions; skip pairs with more than two.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >
          rx,ry := similarGroupsFind(parent,x),similarGroupsFind(parent,y);
          if rx == ry { return };
          if size[rx] < size[ry] { rx,ry = ry,rx };
          parent[ry] = rx; size[rx] += size[ry]; *groups--
        visible_proof: >
          The three-word family occupies one table and star occupies
          the other; two successful root merges reduce four to two.
        handoff: >
          Attach the smaller root below the larger one and decrement
          groups only when the roots were different.
  causal_inference:
    visual_paradox: >
      The tars and arts badges cannot be joined by one tile swap,
      yet the print shop places them in one family through rats.
    constraint_question: >
      How can Bruno place words with three mismatches into one group
      without pretending they are directly similar?
    invariant_rule: >
      A union-find root represents the entire transitive component of
      zero-or-two-mismatch links. The group count falls only when a
      qualifying pair has two distinct roots.
    code_mapping: >
      if diffs == 0 || diffs == 2 {
      similarGroupsUnion(parent,size,&groups,i,j) };
      if rx == ry { return }; parent[ry] = rx; *groups--
    counterfactual:
      scenario: What if Bruno compared every word only with the first word tars?
      consequence: >
        arts would miss the qualifying rats↔arts link and start a false
        third group, even though it belongs in the tars/rats component.
  anchor:
    technique: pairwise similarity check with union-find by size
    performer: bruno
    action: join the tars/rats/arts family tables while star stays separate
    apparatus: four letter-tile badge rails and physically hinged family tables
    expression: surprised delight that an indirect swap chain forms one family
  witness: null
  data:
    representation: four anagram name badges assembled from single-letter wooden tiles
    input_sample: 'strs=["tars","rats","arts","star"]'
    solution_target: 'two groups: {tars,rats,arts} and {star}'
  visible_motion: full-size Bruno slides only the smaller family table into the larger one
  sensory_tells:
    - worn wooden tile rails knock lightly on the compositor bench
    - the joined family-table hinges show faint vibration arcs after closing
  event_effects:
    - event: tars and rats join through their two-position swap
      evidence: tars/rats differ only in positions 0 and 2
      effect: the group count drops from four to three
    - event: rats and arts join through their two-position swap
      evidence: rats/arts differ only in positions 0 and 1
      effect: the group count drops from three to two
  trap: null
```

The image shows only the two direct links in the chain. The joined
three-word table represents transitive connectivity, not a false
direct tars–arts similarity.

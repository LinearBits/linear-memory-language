# Log Analyzer — a family-sized physical invariant

Canonical dex acts alone in the family mail-sorting nook with event slips, detachable first stamps, tally drawers, and one total clicker. The learner first sees the concrete event, then infers the problem and its domain from physical evidence before revealing implementation steps.

```yaml
room:
  problem: "prep-design-log-analyzer"
  id: "design-log-analyzer-depth-v3-2026-10-27"
  source_room_id: "prep-design-log-analyzer"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/design-log-analyzer-depth-v5-2026-10-29.png"
  publication_state: "test"
  difficulty: "Easy"
  complexity:
    time: "O(total characters ingested)"
    space: "O(distinct levels)"
    friction_model: "Each arriving slip touches one grand clicker and one keyed drawer; old full slips need not be stored."
  setting: "skyway-relay-tower-family-mail-nook"
  setting_line: "the family mail-sorting nook with event slips, detachable first stamps, tally drawers, and one total clicker"
  temporal_mode: "continuous-narrative"
  style_mode: "hybrid-lore"
  learner_inference:
    problem_name_question: "What system reads a stream of event slips and reports one total plus category counts?"
    domain_question: "What stream-processing domain summarizes categories without keeping every note?"
    physical_evidence: "Incoming event slips, a detachable first stamp, punctuation falling off, one grand counter, and keyed count drawers."
    reveal: "Log Analyzer — Log Aggregation"
  depth_layout:
    foreground: "One arriving note has already rung the brass clicker."
    midground: "Dex handles only the note’s first stamp and the loose punctuation chip."
    background: "Different-looking first stamps lead to the same category drawer after normalization."
  implementation_sequence:
    performer: "dex"
    stages:
      - zone: "foreground"
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "la.Total++; fields:=strings.Fields(line); if len(fields)==0 { return }"
        visible_proof: "One arriving note has already rung the brass clicker."
        handoff: "TOTAL equals all ingested lines; blank lines add no level count."
      - zone: "midground"
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "level:=strings.ToUpper(fields[0]); if strings.HasSuffix(level,\":\") { level=strings.TrimSuffix(level,\":\") }"
        visible_proof: "Dex handles only the note’s first stamp and the loose punctuation chip."
        handoff: "Uppercase the first whitespace-separated token after removing one trailing colon."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "la.ByLevel[level]++; out:=map[string]int{\"TOTAL\":la.Total}; for k,v:=range la.ByLevel { out[k]=v }; return out"
        visible_proof: "Different-looking first stamps lead to the same category drawer after normalization."
        handoff: "Report copies TOTAL and every level count without inventing unseen zero-level keys."
  causal_inference:
    visual_paradox: "two differently formatted slips increase one drawer while a blank slip still increases only the grand total"
    constraint_question: "Which part of a slip decides its drawer, and why does a blank slip still ring the grand counter?"
    invariant_rule: "TOTAL equals every ingested line; byLevel[L] equals only nonblank lines whose first token normalizes to L. Full lines are not retained."
    code_mapping: "level:=strings.ToUpper(fields[0]); if strings.HasSuffix(level,\":\") { level=strings.TrimSuffix(level,\":\") }"
    counterfactual:
      scenario: "What if Dex kept the trailing colon in the category key?"
      consequence: "INFO: and INFO would count in separate drawers rather than the same INFO category."
  anchor:
    technique: "streaming total plus normalized first-token frequency map"
    performer: "dex"
    action: "Dex separates one first stamp from its note and files the normalized stamp."
    apparatus: "the family mail-sorting nook with event slips, detachable first stamps, tally drawers, and one total clicker"
    expression: "Dex peels the first stamp from an incoming household note and drops it into a matching tally drawer while the whole-note clicker rings once."
  witness: null
  data:
    representation: "Incoming event slips, a detachable first stamp, punctuation falling off, one grand counter, and keyed count drawers."
    input_sample: "INFO login; ERROR db; ERROR db"
    solution_target: "TOTAL=3, INFO=1, ERROR=2"
  visible_motion: "Dex separates one first stamp from its note and files the normalized stamp."
  sensory_tells:
    - "The total clicker’s brass bell still vibrates."
    - "Loose paper-fiber dust hangs where the first stamp was peeled."
  event_effects:
    - event: "Dex files one note’s first stamp."
      evidence: "The stamp detaches from an arriving slip and a category drawer receives it."
      effect: "TOTAL and exactly that normalized level count each increase once."
  trap: "Destiny peeks from the cobwebbed side door beside a blank log slip; after Total increases, the empty-line guard returns before assigning a level."
```

The painting was reviewed at full and card size against the sample trace; its only performer is the established LinearBits character. Code cues are Go implementation steps; this candidate remains a local test preview.

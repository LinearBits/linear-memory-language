# Version Control Snapshot — the whole-page family ledger

A daily-life Design room. The visible objects cue the mechanism before the name or domain is revealed.

```yaml
room:
  problem: prep-design-version-control-snapshot
  id: version-control-snapshot-depth-v3-2026-10-27
  source_room_id: prep-design-version-control-snapshot
  grammar: v3.1
  asset_version: "v6"
  reviewed_preview_asset: /assets/memory-scene-previews/design-version-control-snapshot-depth-v6-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: "Set O(m) for m keys in latest map; Get expected O(1)"
    space: "O(v*m) across v copied versions in worst case"
    friction_model: "every edit forces Link to copy the entire inventory page; old sealed pages need zero travel to remain stable"
  setting: subterranean-stone-vault-family-ledger
  setting_line: "A family inventory album has whole-page carbon copies under brass version tabs and one old page sealed beneath glass."
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  inference_prompts:
    problem_name: "What versioned map problem keeps every past key-value page unchanged after a new edit?"
    domain: "Why does full-map copying before each Set give independent snapshot versions rather than per-index history?"
    visible_evidence: "Link copies every item pocket onto a fresh page before changing one toy, and an old sealed page still shows the earlier car."
  depth_layout:
    foreground: "Little Link holds an older full inventory page under glass, with the original red car and other household item tokens."
    midground: "Medium Link slides a carbon sheet over the whole latest page and changes only one car pocket on the copy."
    background: "Full-size Link opens an old brass tab and finds the old car despite the newest page's different car."
  implementation_sequence:
    performer: link
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "return &versionControlSnapshot{history: []map[string]int{{}}}"
        visible_proof: "Little Link holds an older full inventory page under glass, with the original red car and other household item tokens."
        handoff: "Version zero is an independent empty map."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "cur := make(map[string]int, len(vc.history[len(vc.history)-1])+1); for k, v := range vc.history[len(vc.history)-1] { cur[k] = v }; cur[key] = value; vc.history = append(vc.history, cur)"
        visible_proof: "Medium Link slides a carbon sheet over the whole latest page and changes only one car pocket on the copy."
        handoff: "A Set copies all current keys, then changes one on the new map and appends it."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: "if version < 0 || version >= len(vc.history) { return 0, false }; val, ok := vc.history[version][key]; return val, ok"
        visible_proof: "Full-size Link opens an old brass tab and finds the old car despite the newest page's different car."
        handoff: "Get reads only the requested version's map after bounds checking."
  causal_inference:
    visual_paradox: "The newest car changes but an entire earlier inventory page stays exactly as it was."
    constraint_question: "What prevents the new edit from changing the old page too?"
    invariant_rule: "Every version index owns a distinct map; Set copies the latest map before mutation, and Get consults the requested map."
    code_mapping: "if version < 0 || version >= len(vc.history) { return 0, false }; val, ok := vc.history[version][key]; return val, ok"
    counterfactual:
      scenario: "What if Link appended the same map handle without copying it?"
      consequence: "Later edits would retroactively alter every older version's answers."
  anchor:
    technique: "full-map copy on each set with version-indexed history"
    performer: link
    action: "Only Link slides one carbon-copy sheet over the current whole inventory page."
    apparatus: "full inventory pages, carbon sheet, sealed album and brass version tabs"
    expression: "careful pride that the old page stays untouched"
  witness: null
  data:
    representation: "one whole page map per version; toy tokens stand for keys and values"
    input_sample: "set(car,2), set(ball,5), set(car,3); currentVersion 3"
    solution_target: "get(car,1)=(2,true), get(ball,1) missing, get(ball,3)=(5,true)"
  visible_motion: "Only Link slides one carbon-copy sheet over the current whole inventory page."
  sensory_tells:
    - "a brass version tab retains a soft chime"
    - "carbon paper rubs against the copied page"
  event_effects:
    - event: "Link changes the car on the newest copied page"
      evidence: "the earlier sheet is physically sealed and has its own complete inventory"
      effect: "a historical lookup still returns the older car value"
  trap: "History contains versions zero through three; an invalid version four returns zero and false before any page opens, while Destiny offers a nonexistent version-four tab."
```

The question about the problem name is held until after the learner inspects the painting. The technical trace and code are revealed in the room’s implementation steps.

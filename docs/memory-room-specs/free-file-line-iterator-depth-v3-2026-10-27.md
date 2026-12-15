# File Line Iterator — the parked paper strip

Buffer's sequential echoes use one family kitchen file-reader. The same line remains under glass across repeated peeks, and a blank paper strip is still a valid line rather than end of file.

```yaml
room:
  problem: "file-line-iterator-core"
  id: "free-file-line-iterator-depth-v3-2026-10-27"
  source_room_id: "prep-streams-io-file-line-iterator"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/free-file-line-iterator-depth-v5-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(1) per call amortized, plus scanned line length"
    space: "O(L) for one cached line of length L"
    friction_model: "The spool moves at most one line per successful peek and does not turn for repeated peeks."
  setting: "brass-clockwork-kitchen-file-reader-alcove"
  setting_line: "a family kitchen file-reader with a paper spool, covered viewing window, and locked feed wheel"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "needle-felt fuzz on Buffer’s sleeves"
    - "worn grain on the spool desk"
    - "rough paper edges on line strips"
    - "tiny brass screws in the viewing window"
    - "flour dust beside the reader"
  learner_inference:
    problem_name_question: "Why can Buffer peer twice through the window without pulling a second strip?"
    domain_question: "What streaming iterator needs one parked line between hasNext and next?"
    physical_evidence: "One strip under glass, a locked feed wheel, and a fully blank but present successor strip."
    reveal: "File Line Iterator — Streams and I/O"
  depth_layout:
    foreground: "The first Buffer echo scans one paper line from the file spool into the viewing window."
    midground: "The middle echo peers again while that same line and the feed wheel stay still."
    background: "The final echo lifts the parked alpha strip; the blank line is consumed before beta, and tiny Destiny marks the true EOF exit."
  implementation_sequence:
    performer: "buffer"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "if it.scanner.Scan() { it.line=it.scanner.Text(); it.cached=true; return true }; return false"
        visible_proof: "Exactly one paper strip rests in the viewing window."
        handoff: "The cached flag means a line is present even when its text is empty."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "if it.cached { return true }"
        visible_proof: "Buffer sees the same strip again, and the spool wheel is locked."
        handoff: "Repeated hasNext must return true without another Scan call."
      - zone: "background"
        height_ratio: 1.0
        width_ratio: 1.0
        code_mapping: "if !it.hasNext() { return \"\",false }; line:=it.line; it.cached=false; return line,true"
        visible_proof: "One consumed strip leaves the window and exposes the next blank line."
        handoff: "For content alpha\\n\\nbeta, next returns alpha, then an empty string, then beta."
  causal_inference:
    visual_paradox: "two peeks show the exact same paper strip while the blank next strip is still counted as a real line"
    constraint_question: "How can a peek answer availability without consuming a line or mistaking an empty line for EOF?"
    invariant_rule: "cached=true means exactly one successfully scanned line is parked; hasNext does not scan again until next returns that line and clears cached."
    code_mapping: "if it.cached { return true }; if it.scanner.Scan() { it.line=it.scanner.Text(); it.cached=true; return true }; return false"
    counterfactual:
      scenario: "What if Buffer used an empty string to mean no cached line?"
      consequence: "A valid blank line would be mistaken for EOF or rescanned past."
  anchor:
    technique: "one-line lookahead cache"
    performer: "buffer"
    action: "Buffer removes one parked line while the spool waits to scan again."
    apparatus: "paper file spool, one-line viewing window, cached latch, and feed wheel"
    expression: "The feed wheel stays locked through repeated peeks and turns only after a consumed line."
  witness: null
  data:
    representation: "Each strip is one scanned file line without its newline; a blank strip is a successful scan."
    input_sample: "alpha\\n\\nbeta"
    solution_target: "[\"alpha\",\"\",\"beta\"]"
  visible_motion: "Only Buffer's hand lifts the parked strip; the feed wheel and other echoes remain still."
  sensory_tells:
    - "The window latch keeps a slight brass vibration from the last click."
    - "A thin puff of flour dust marks the strip leaving the kitchen reader."
  event_effects:
    - event: "Buffer asks hasNext again before next."
      evidence: "The same strip remains under glass and the wheel does not turn."
      effect: "Return true from the cached flag without scanning another line."
  trap: "An empty line is a successful scan, while only scanner exhaustion means EOF; Destiny's side card reads EOF → false."
```

The generated 1536×1024 plate was checked at full and card size as a local test candidate. The interactive trace distinguishes an empty line from the absent EOF state.

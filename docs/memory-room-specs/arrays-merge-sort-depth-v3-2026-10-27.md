# Merge Sort — a physical invariant in the Arrays wing

The learner first sees link act in the family comic-page workshop with two ordered piles and a brass zipper funnel, then infers the problem and domain before revealing the Go implementation. The miniature shows the sample values and the physical code cues at card size.

```yaml
room:
  problem: "merge-sort"
  id: "arrays-merge-sort-depth-v3-2026-10-27"
  source_room_id: "merge-sort"
  grammar: "v3.1"
  asset_version: "v6"
  reviewed_preview_asset: "/assets/memory-scene-previews/arrays-merge-sort-depth-v6-2026-10-28.png"
  publication_state: "published"
  difficulty: "Medium"
  complexity:
    time: "O(n log n)"
    space: "O(n)"
    friction_model: "Comic piles double at each tier; every page passes one funnel per tier, and a full spare output shelf stores the merged run."
  setting: "sunlit-linear-pantry-workshop"
  setting_line: "the family comic-page workshop with two ordered piles and a brass zipper funnel"
  temporal_mode: "before-after-echo"
  style_mode: "grounded-physical"
  learner_inference:
    problem_name_question: "How can two ordered comic piles become one ordered pile?"
    domain_question: "Which sorting method repeatedly merges neighboring ordered runs?"
    physical_evidence: "Only two pile fronts compete even though each pile contains many pages."
    reveal: "Merge Sort — Merge sorting"
  depth_layout:
    foreground: "Every loose comic page is already a sorted run of width one."
    midground: "At the width-four pass, ordered runs [1,2,5,8] and [3,9] face one six-slot buffer; Link lowers the smaller left front 1."
    background: "Two smaller ordered piles become one wider ordered pile."
  implementation_sequence:
    performer: "link"
    stages:
      -
        zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "for width := 1; width < n; width *= 2"
        visible_proof: "Every loose comic page is already a sorted run of width one."
        handoff: "Bottom-up passes double run width until it covers the full input."
      -
        zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "if nums[i] <= nums[j] { buf[k] = nums[i]; i++ } else { buf[k] = nums[j]; j++ }; k++"
        visible_proof: "At the width-four pass, ordered runs [1,2,5,8] and [3,9] face one six-slot buffer; Link lowers the smaller left front 1."
        handoff: "On a tie, take the left run first to preserve original equal-item order."
      -
        zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "copy(nums[lo:hi+1], buf[lo:hi+1])"
        visible_proof: "The six source page tabs are sorted through run widths 1, 2, and 4; the finished filing shelf reads 1,2,3,5,8,9."
        handoff: "Copy remaining run tails, then restore the merged interval into nums."
  causal_inference:
    visual_paradox: "Only two pile fronts compete even though each pile contains many pages."
    constraint_question: "Why is the next overall page always one of the two visible fronts?"
    invariant_rule: "Each input run is sorted; no hidden page in a run can precede its current front. Merge neighboring runs and double width each pass."
    code_mapping: "if nums[i] <= nums[j] { buf[k] = nums[i]; i++ } else { buf[k] = nums[j]; j++ }; k++"
    counterfactual:
      scenario: "What if Link chose a page from behind the front of a run?"
      consequence: "An earlier page from that same run would be left behind and the output could become unsorted."
  anchor:
    technique: "Merge sorting"
    performer: "link"
    action: "Link lowers left-front page 1 from the width-four run into the shared buffer."
    apparatus: "the family comic-page workshop with two ordered piles and a brass zipper funnel"
    expression: "Only two pile fronts compete even though each pile contains many pages."
  witness: null
  data:
    representation: "the family comic-page workshop with two ordered piles and a brass zipper funnel"
    input_sample: "[5,2,8,1,9,3]"
    solution_target: "[1,2,3,5,8,9]"
  visible_motion: "Link lowers left-front page 1 from the width-four run into the shared buffer."
  sensory_tells:
    - "The brass zipper teeth hum as a page passes."
    - "Loose paper fibers flutter in the window light."
  event_effects: []
  trap: null
```

This 1:12 LinearBits handcrafted miniature was reviewed at full image size for canonical cast, one active motion, and the shown invariant. It is published after gallery-size review.

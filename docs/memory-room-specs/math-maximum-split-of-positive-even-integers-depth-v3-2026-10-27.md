# Maximum Split of Positive Even Integers — a physical invariant in the Math wing

Leo grips the final 16-marble sack after building four distinct even sacks from a tray of 28. Destiny waits behind the blocked next-size trap.

```yaml
room:
  problem: prep-math-maximum-split-of-positive-even-integers
  id: math-maximum-split-of-positive-even-integers-depth-v3-2026-10-27
  source_room_id: prep-math-maximum-split-of-positive-even-integers
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/math-maximum-split-of-positive-even-integers-depth-v5-2026-10-29.png
  publication_state: test
  plate_review: full-and-card-reviewed
  difficulty: Medium
  complexity:
    time: O(sqrt n)
    space: O(sqrt n) output
    friction_model: Take the smallest unused positive even values first, then add
      the leftover even amount to the last chosen value.
  setting: marble-packing worktable with a guarded exit door
  setting_line: marble-packing worktable with a guarded exit door
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: How many distinct positive even sacks can Leo make from 28 marbles?
    domain_question: Where should Leo place the leftover marbles without reducing
      the number of bags?
    physical_evidence: The valid 10+18 split makes two bags while Leo chooses
      four distinct bags; Destiny's ten-marble candidate cannot fit eight remaining.
    reveal: Maximum Split of Positive Even Integers — Greedy distinct even bags
  depth_layout:
    foreground: A tray marked 28 feeds a valid two-bag 10+18 alternative and
      four distinct final bags marked 2,4,6,16 above a two-stripe neutral rug.
    midground: Leo secures the final sixteen-marble bag with a delighted reaction
      to the larger four-bag yield.
    background: A small entry-flank boarded door holds Destiny and the stopped
      ten-marble candidate beside an eight-marble remainder vessel.
  code_stages:
    - zone: foreground
      code_mapping: 'if finalSum%2!=0 { return []int64{} }; cur,sum:=int64(2),int64(0); res:=[]int64{}'
      visible_proof: finalSum=28 → [2,4,6,16]. The complete sample remains visible.
      handoff: A valid 10+18 split yields only two bags; the chosen 2+4+6+16
        split yields four from the same twenty-eight marbles.
    - zone: midground
      code_mapping: 'for sum+cur<=finalSum { res=append(res,cur); sum+=cur; cur+=2 }'
      visible_proof: Take 2,4,6,8 summing20; next 10 would exceed28, so put leftover8
        into the last bag to make16.
      handoff: The next ten-marble candidate exceeds the eight remaining; the
        guarded exit is shown in Destiny's small door.
    - zone: background
      code_mapping: 'res[len(res)-1]+=finalSum-sum; return res'
      visible_proof: The four bags contain 2,4,6,16 marbles.
      handoff: Take 2,4,6,8 summing20; next 10 exceeds eight remaining, so the
        last bag grows from eight to sixteen.
  causal_inference:
    visual_paradox: The next ten-marble candidate is blocked by only eight
      remaining, yet four distinct bags still use all twenty-eight marbles.
    constraint_question: Where should Leo place the leftover marbles without
      reducing the number of bags?
    invariant_rule: Take the smallest unused positive even values first, then add
      the leftover even amount to the last chosen value.
    code_mapping: 'if finalSum%2!=0 { return []int64{} }; for sum+cur<=finalSum { res=append(res,cur); sum+=cur; cur+=2 }; res[len(res)-1]+=finalSum-sum; return res'
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Putting leftover marbles into a new bag would duplicate an even
        size or exceed the total.
  anchor:
    technique: Greedy distinct even bags
    performer: leo
    action: Leo secures the final sixteen-marble bag in the larger four-bag yield.
    apparatus: marble-packing worktable
    expression: Delighted certainty while choosing four bags over the valid
      two-bag alternative.
  witness: null
  data:
    representation: marble-packing worktable
    input_sample: finalSum=28
    worked_trace: Take 2,4,6,8 summing20; next 10 would exceed28, so put leftover8
      into the last bag to make16.
    solution_target: "[2,4,6,16]"
  visible_motion: Leo grips the final sixteen-marble bag with both hands.
  sensory_tells:
    - Linen frays under Leo's grip as he secures the final bag.
    - The blocked ten-marble candidate brushes the small trap-door frame.
  texture_details:
    - marble glass seam
    - linen bag fray
    - chalk count smudge
    - wood table nick
    - brass scoop scratch
    - two complete dark stripes on the neutral woven rug
  event_effects:
    - event: Leo grips the final 16-marble sack after the greedy loop stops at a blocked size 10.
      evidence: The chosen sacks read 2,4,6,16 and the 28-marble tray is empty; the side trap pairs the rejected 10 with only 8 left.
      effect: Adding the 8 leftover marbles to the last chosen sack preserves four distinct even sizes totaling 28.
  trap: >
    One small boarded door on the entry-flank wall holds tiny horned Destiny
    behind its leaf. Within the dim recess, a ten-marble candidate bag presses
    against a vessel marked eight: after 2+4+6+8 have been taken, the next
    distinct even bag would exceed finalSum=28, so the greedy loop must exit
    and its eight leftover marbles are added to the last bag.
```

The handcrafted 1:12 candidate was reviewed at full and 480px card size for the 2+4+6+16 split, blocked 10/8 trap, and two complete Medium rug stripes. It remains a local test preview.

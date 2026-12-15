# Kth Largest Element in an Array — a physical invariant

Kth Largest Element in an Array uses Tya as the scene owner. The first pivot closes the irrelevant side; the sample happens to end sorted when the second pivot fixes rank four.

```yaml
room:
  problem: "imp-49-kth-largest-element-in-an-array"
  id: "imp-kth-largest-quickselect-depth-v3-2026-10-27"
  source_room_id: "imp-49-kth-largest-element-in-an-array"
  grammar: "v3.1"
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/imp-kth-largest-quickselect-depth-v5-2026-10-29.png
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(n) average; O(n²) worst case"
    space: "O(n) copied array, including recursive call stack"
    friction_model: "Copy the input, partition around the first element, and recurse only into the side containing one-based ascending rank n+1-k."
  setting: "sunlit-pantry-pivot-weight-partition"
  setting_line: "a sunlit pantry weight rack with six rank sockets, a closed first-pivot side, a target index-four marker, and Tya lifting weight five"
  temporal_mode: "continuous-narrative"
  style_mode: "hybrid-lore"
  texture_details:
    - "scuffed weight numerals"
    - "brass pivot-divider scratches"
    - "pine rack grain"
    - "powdery chalk index marks"
    - "felt pad under selected weight"
  learner_inference:
    problem_name_question: "Why can Tya discard one entire partition after a pivot lands?"
    domain_question: "Why can Tya discard one entire partition after a pivot lands?"
    physical_evidence: "six rank sockets, the first-pivot shutter, and Tya lifting weight five from index four"
    reveal: "Kth Largest Element in an Array — Quickselect"
  depth_layout:
    foreground: "Six rank sockets make index four visible beneath the weight five that Tya lifts."
    midground: "A shutter after the settled pivot three records the side she stopped exploring."
    background: "The sample's second pivot fixes five at rank four; this particular input happens to end sorted."
  code_recovery:
    - zone: "foreground"
      code_mapping: "n:=len(a); arr:=make([]int,n); copy(arr,a); return btQuickSelect(arr,0,n-1,n+1-k)"
      visible_proof: "Six rank sockets make one-based rank five equivalent to zero-based index four."
    - zone: "midground"
      code_mapping: "pivot:=a[start]; pos:=start; for i:=start+1;i<=end;i++ { if a[i]<pivot { pos++; a[pos],a[i]=a[i],a[pos] } }; a[start],a[pos]=a[pos],a[start]; return pos"
      visible_proof: "The first pivot three settles at index two and its left side closes."
    - zone: "background"
      code_mapping: "pivotIdx:=btPartition(a,start,end); if pivotIdx==k-1 { return a[pivotIdx] }; if k-1<pivotIdx { return btQuickSelect(a,start,pivotIdx-1,k) }; return btQuickSelect(a,pivotIdx+1,end,k)"
      visible_proof: "Tya lifts weight five above empty index-four socket when recursion reaches its rank."
  causal_inference:
    visual_paradox: "the first pivot's left side stays shut, yet the selected weight at index four is the second largest"
    constraint_question: "Why can Tya discard one entire partition after a pivot lands?"
    invariant_rule: "Partition the copied array around its first element, then recurse only into the side containing one-based ascending rank n+1-k; stop when pivotIdx equals k-1."
    code_mapping: "if pivotIdx==k-1 { return a[pivotIdx] }; if k-1<pivotIdx { return btQuickSelect(a,start,pivotIdx-1,k) }; return btQuickSelect(a,pivotIdx+1,end,k)"
    counterfactual:
      scenario: "What if Tya recursed into both partitions after every pivot?"
      consequence: "She would do unnecessary sorting work instead of selecting one rank."
  anchor:
    technique: "recursive first-pivot quickselect on an input copy"
    performer: "tya"
    action: "Tya plants a divider at the pivot's final rank and retains only the target side."
    apparatus: "a pantry weight rack, six rank sockets, a first-pivot shutter, and the selected five weight"
    expression: "the closed first-pivot side is irrelevant once rank four lies on the other side"
  witness: null
  data:
    representation: "the input weights are in the trace; the plate shows their final rank sockets and the closed first-pivot side"
    input_sample: "nums=[3,2,1,5,6,4], k=2"
    solution_target: "5"
  visible_motion: "Tya lifts five from index four while the first-pivot shutter stays closed."
  sensory_tells:
    - "The pivot divider snaps into its final rank slot."
    - "Discarded weights rattle once behind the closed side shutter."
  event_effects:
    - event: "Search only target side"
      evidence: "The second pivot fixes five at index four after recursion ignores the closed left side."
      effect: "When pivot index equals target, that value is the answer."
  trap: "At target index 4, Destiny offers another partition after the selected value 5 is fixed; Tya returns 5 immediately."
```

The generated 1536×1024 plate is a local test candidate. The trace carries the exact catalog input and output while the closed pivot side and index-four socket show the selection.

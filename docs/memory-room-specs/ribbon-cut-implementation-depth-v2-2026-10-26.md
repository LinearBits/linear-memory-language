# Maximum Length of Ribbon Cut — last feasible length

Three increasing echoes of canonical Bruno Uno work in a deep measuring hall.
His bald head, beard, black UNO shirt, jeans, and boots match the retained sheet.

```yaml
room:
  problem: imp-47-maximum-length-of-ribbon-cut
  id: ribbon-cut-implementation-depth-v2
  source_room_id: imp-47-maximum-length-of-ribbon-cut
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/ribbon-cut-implementation-depth-v4-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n log M)
    space: O(1)
    friction_model: each candidate crosses every spool, while a brass caliper halves the possible lengths
  setting: sunlit-linear-pantry-measuring-hall
  setting_line: >
    A neighborhood gift-wrapper works in a long sunlit pantry hall. Three
    rolls of ribbon feed one length-setting cutter; four bow hooks wait at
    the far counter, and a bisecting caliper marks the possible equal cut
    lengths.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      Small Bruno stretches the three unequal ribbon rolls beside the
      caliper. Every hook needs one complete piece of the same length;
      leftover scraps cannot fill a hook.
    midground: >
      Taller Bruno has counted the complete pieces at the shorter candidate
      length. Two rolls yield one usable piece each and the longest yields
      two, so all four bow hooks are filled. A settled trial of a longer cut
      leaves one hook empty.
    background: >
      Full-size Bruno lowers the cutter at the best feasible setting. The
      four complete pieces remain in the bow rack while the longer setting
      is visibly discarded by the caliper; there is no maximum-length
      plaque.
  implementation_sequence:
    performer: bruno
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.38
        code_mapping: 'low, high := 1, max(ribbons); mid := low+(high-low)/2'
        visible_proof: >
          Three gift ribbon rolls have visibly different material extents;
          all four bow hooks require equal complete pieces.
        handoff: Probe an integer length within the current bounds.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: 'for _, r := range ribbons { cnt += r / mid }'
        visible_proof: >
          At the shorter candidate setting, two rolls supply one whole piece
          and the longest supplies two.
        handoff: Count complete pieces and ignore shorter scraps.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: 'if cnt >= k { res = mid; low = mid+1 } else { high = mid-1 }; return res'
        visible_proof: >
          The longer settled trial leaves a hook empty, while the feasible
          setting fills every hook.
        handoff: Search above feasible candidates and below infeasible ones.
  causal_inference:
    visual_paradox: >
      Making each gift ribbon longer leaves fewer complete bows from the
      exact same three rolls, so one full rack can reject every still-longer
      cut length.
    constraint_question: Why does one feasibility count permit discarding half the remaining lengths?
    invariant_rule: 'The complete-piece count sum(r/mid) never increases when mid increases. Lengths at or below a feasible candidate may work; lengths at or above an infeasible candidate cannot.'
    code_mapping: 'cnt += r / mid; if cnt >= k { res = mid; low = mid+1 } else { high = mid-1 }'
    counterfactual:
      scenario: What if Bruno moved the upper bound down after finding four pieces at length four?
      consequence: He could miss a still-feasible longer length and fail to maximize the cut size.
  anchor:
    technique: binary search on a monotonic feasibility predicate
    performer: bruno
    action: >
      lower the cutter once at the greatest length still able to fill all
      four bow hooks
    apparatus: >
      three physical ribbon rolls, equal-length cutter, four bow hooks,
      halving caliper
    expression: concentrated at the cutter, relieved at the final maximum
  witness: null
  data:
    representation: >
      roll lengths shown by material extent and whole-piece hooks; exact
      values stay in data
    input_sample: 'ribbons=[5,7,9], k=4'
    solution_target: 'maximum cut length 4'
  visible_motion: only the length-four guillotine descends through a ribbon
  sensory_tells:
    - felt fibers and chalk dust rise around the cut
    - the brass cutter vibrates at its detent
  event_effects:
    - event: candidate length four is counted across all spools
      evidence: '5/4, 7/4, and 9/4 truncate to 1,1,2 complete pieces'
      effect: the rack holds exactly four equal pieces
    - event: candidate length five is tested
      evidence: '5/5, 7/5, and 9/5 truncate to 1,1,1 complete pieces'
      effect: >
        one bow hook remains empty in the longer trial, so the feasible
        shorter setting stays selected
  trap: null
```

The Go reference increments `low` after a feasible midpoint and decrements
`high` after an infeasible midpoint, retaining the last feasible length.

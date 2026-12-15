# Weighted Job Scheduler — compatible predecessor plus take-or-skip

Three growing canonical Leo echoes retain round glasses, dark tousled hair,
olive jacket, black trousers, and heavy black boots. A deep scheduling
station weighs a long profitable job against three shorter compatible jobs.

```yaml
room:
  problem: prep-intervals-weighted-job-scheduler
  id: weighted-job-scheduler-implementation-depth-v2
  source_room_id: prep-intervals-weighted-job-scheduler
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/weighted-job-scheduler-everyday-v5-rug-2026-10-29.png
  difficulty_rug: One neutral jute rug has three countable dark border stripes for Hard.
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(n log n)
    space: O(n)
    friction_model: an end-sorted tiered card rack and repeated halving searches for compatible predecessors
  setting: subterranean-stone-vault-scheduling-station
  setting_line: >
    A household repair scheduler works from a damp stone planning
    vault. A side trading alcove holds end-sorted appointment ribbons,
    sealed pay envelopes, one predecessor caliper, and take-or-skip
    trays; the appointments still occupy one real worker's calendar.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      Small Leo arranges four home-repair appointments by when
      their calendar ribbons finish. Three shorter visits can fit
      one after another; the fourth stretches across their times.
    midground: >
      Taller Leo aligns the final short visit with the preceding
      finished visit. Their separate pay envelopes combine on the
      take tray because the ribbons never overlap.
    background: >
      Full-size Leo weighs the long visit's sealed envelope against
      the compatible short-visit bundle. The long visit wins this
      sample, and its ribbon excludes the others from the calendar.
  implementation_sequence:
    performer: leo
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.38
        code_mapping: 'sorted := make([]Job, len(jobs)); copy(sorted, jobs); sort.Slice(sorted, func(i, j int) bool { return sorted[i].End < sorted[j].End }); n := len(sorted); dp := make([]int, n); dp[0] = sorted[0].Profit'
        visible_proof: 'The card rack ends at 3,5,19,100 from left to right.'
        handoff: End order makes prior compatible jobs searchable.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: 'if jobs[mid].End <= jobs[idx].Start { res = mid; lo = mid+1 } else { hi = mid-1 }'
        visible_proof: 'B ends at five before C starts at six; A+B+C earns 170.'
        handoff: Binary-search the latest job ending at or before the current start.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: 'for i := 1; i < n; i++ { profit := sorted[i].Profit; prev := lastNotOverlapJob(sorted, i); if prev != -1 { profit += dp[prev] }; if dp[i-1] > profit { dp[i] = dp[i-1] } else { dp[i] = profit } }; return dp[n-1]'
        visible_proof: 'D starts at two and has no compatible earlier job, so take 200 beats skip 170.'
        handoff: Save the best of taking this job with a compatible prefix or skipping it.
  causal_inference:
    visual_paradox: 'One long job blocks all three shorter jobs but earns more than their compatible combination.'
    constraint_question: Why does a long interval win only after comparing its profit against the best skipped prefix?
    invariant_rule: >
      After sorting by end time, dp[i] is the best profit among the
      first i+1 jobs. Taking job i adds its profit to the best prefix
      ending no later than its start; skipping retains dp[i-1].
      Binary search finds the latest compatible predecessor.
    code_mapping: 'prev := lastNotOverlapJob(sorted,i); if prev != -1 { profit += dp[prev] }; if dp[i-1] > profit { dp[i] = dp[i-1] } else { dp[i] = profit }'
    counterfactual:
      scenario: What if Leo always chose the greatest standalone profit before comparing compatible combinations?
      consequence: Another input could have several nonoverlapping smaller jobs whose combined profit is larger.
  anchor:
    technique: end-sorted weighted interval DP with predecessor binary search
    performer: leo
    action: slide the long appointment ribbon onto the take track
    apparatus: four household repair appointment ribbons, pay envelopes, predecessor caliper, take and skip tracks
    expression: thoughtful at the choice, pleased by the 200-profit result
  witness: null
  data:
    representation: four household repair appointments as time ribbons and pay envelopes
    input_sample: 'jobs=[(1,3,50),(3,5,20),(6,19,100),(2,100,200)]'
    solution_target: 'maximum profit 200 by selecting D alone'
  visible_motion: only job D's card slides into the selected track
  sensory_tells:
    - the caliper clicks at a compatible end time
    - chalk dust lifts from the take track
  event_effects:
    - event: C joins the best compatible prefix ending with B
      evidence: 'B ends at five, C starts at six, and 50+20+100=170'
      effect: the skip alternative for D reads 170
    - event: D is compared with that previous best
      evidence: 'D starts at two before A ends at three, so D has no prior compatible card and profit is 200'
      effect: the selected track reads 200
  trap: null
```

The reference Go implementation sorts by end, binary-searches the latest
nonoverlapping earlier job, and computes take versus skip for each job.

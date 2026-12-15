# Maximum Number of Visible Points — unroll the bearings

Three size-graded canonical Tya echoes keep her high dark ponytail, pink hoodie with a single T, blue jeans, and brown boots. A street-photography scene uses one straight groove to make equal bearings physical rather than relying on angle numerals.

```yaml
room:
  problem: prep-math-maximum-number-of-visible-points
  id: visible-points-implementation-depth-v2
  source_room_id: prep-math-maximum-number-of-visible-points
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/visible-points-everyday-v5-2026-10-29.png
  publication_state: test
  plate_review: full-and-card-reviewed
  difficulty: Hard
  complexity:
    time: O(n*log(n))
    space: O(n)
  setting: obsidian-mirror-crypt
  setting_line: >
    A street photographer tries to frame the most friends without moving
    the camera. Three red portrait lamps stand on real stone floor grooves.
    A circular brass bearing rail and one quartz camera slit show how
    directions, rather than distance, determine the shot.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      Small Tya sights from one fixed tripod. Two red portrait lamps are
      different distances along the SAME taut eastward groove from her
      lens. A third red lamp sits northeast on a separate diagonal groove.
      No lamp shares the tripod location. A neutral woven rug sits in the
      unobstructed front floor below the tripod and lamps, with three complete
      parallel dark border stripes.
    midground: >
      Taller Tya stands still by one sorted brass rail. Its three opaque
      bearing cards show two identical straight-groove icons followed by
      one diagonal icon. Three pale copies of those cards continue past
      the seam, with no extra portrait lamps.
    background: >
      Full-size Tya alone rotates a narrow quartz slit to align exactly
      with the eastward groove. It frames the two lamps on that groove;
      the northeast lamp remains outside the slit. The copied cards
      remain only a calculation aid.
  implementation_sequence:
    performer: tya
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.37
        code_mapping: 'a:=math.Atan2(float64(p[1]-location[1]),float64(p[0]-location[0]))*180/math.Pi; angles=append(angles,a)'
        visible_proof: 'Three distinct lamps yield bearings 0, 0 and 45 degrees from one fixed tripod; none is coincident.'
        handoff: Store directions for the noncoincident points.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: 'sort.Float64s(angles); n:=len(angles); for i:=0;i<n;i++ { angles=append(angles,angles[i]+360) }'
        visible_proof: 'The paper cards visibly read 0°,0°,45° followed by pale 360°,360°,405° copies in increasing order, without new lamps.'
        handoff: Unroll the circular order across its seam.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: 'j:=0; for i:=0;i<n;i++ { if j<i { j=i }; for j<i+n && angles[j]-angles[i]<=limit+1e-12 { j++ }; res=max(res,j-i) }; return res+same'
        visible_proof: 'A zero-width slit admits the two eastward lamps sharing one bearing and excludes the diagonal lamp; result is two.'
        handoff: Return the widest count within the allowed view, plus any coincident points.
  causal_inference:
    visual_paradox: 'A narrow viewing slit frames two distant friends because they share one ray, while a nearer off-ray friend is excluded.'
    constraint_question: Why do two lamps count inside a zero-width view, and why do pale copied cards not create new friends?
    invariant_rule: >
      Relative atan2 bearings, not distances, determine visibility.
      Sorting and appending each bearing plus one full turn lets a
      linear two-pointer window cross the circular seam. Its length
      counts original directions in the view; coincident points would
      be counted separately, but this sample has none.
    code_mapping: 'sort.Float64s(angles); for i:=0;i<n;i++ { angles=append(angles,angles[i]+360) }; j:=0; for i:=0;i<n;i++ { if j<i { j=i }; for j<i+n && angles[j]-angles[i]<=limit+1e-12 { j++ }; res=max(res,j-i) }; return res+same'
    counterfactual:
      scenario: What if Tya counted the pale copied cards as new lamps?
      consequence: She would report more friends than the three physical lamps that exist.
  anchor:
    technique: sorted atan2 bearings with circular duplication and sliding window
    performer: tya
    action: rotate the camera slit onto the straight groove carrying two lamps
    apparatus: fixed tripod, three red portrait lamps, six bearing cards and quartz slit
    expression: delighted focus as two separated lamps fit one narrow view
  witness: null
  data:
    representation: three friends as portrait lamps, with two on one ray and one off-ray
    input_sample: 'points=[[2,1],[3,1],[2,2]], angle=0, location=[1,1]'
    solution_target: '2 visible'
  visible_motion: full-size Tya rotates only the viewing slit onto the two-lamp groove
  sensory_tells:
    - brass angle cards click into sorted order around the rail
    - the quartz slit stops against a small felt pad after framing two lamps
  texture_details:
    - brass bearing rail patina
    - quartz slit scratch
    - three complete dark stripes on the neutral woven underfoot rug
  event_effects:
    - event: Tya measures the three relative bearings
      evidence: 'Offsets (1,0) and (2,0) share bearing zero, while (1,1) has bearing forty-five degrees'
      effect: the sorted rail has two matching cards and one separate diagonal card
    - event: the zero-width slit aligns with the shared groove
      evidence: both eastward lamps lie on one ray and the diagonal lamp does not
      effect: exactly two original portrait lamps appear in the view
  trap: null
```

The sample remains a valid execution of the catalog Go reference. The room cue bounds each sliding window to the original three lamps, so pale copies cannot double-count a point. The updated plate was reviewed at full and 480px card size for the exact three-lamp geometry and three complete Hard rug stripes.

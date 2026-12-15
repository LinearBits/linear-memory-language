# Weighted job scheduler — memory room

> Hard · Intervals / Intervals · pattern: Sort by end + DP + binary search · O(n log n)
> Folder: `problems/hotel-booking-board/big-head/prep-intervals-weighted-job-scheduler/` · legacy plate: `memory-scenes/problems/intervals/weighted-job-scheduler.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an array jobs of {start, end, profit} (start < end) in any order, return the maximum total profit of a set of jobs no two of which overlap in time, where a job may start exactly when another ends.
- **Idea:** Sort by end; dp = max(skip, take + best earlier non-overlapping job).
- **Recipe:** sort by end; dp[i]=max(dp[i-1], profit+dp[lastNonOverlap])
- **Equation:** dp[i] = max(dp[i - 1], profit + dp[lastNonOverlap])
- **Tags:** intervals, sorting · **Shared code:** guard-empty, dequeue, enqueue, sort-call, running-best, window-slide, swap, binary-search-mid, dp-transition, binary-search-bound

## The turn (five words)
**Take it, or skip it.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-intervals-weighted-job-scheduler",
  "setting": "hotel-booking-board",
  "kit": "big-head",
  "settingLine": "Joinery loft memory room: four end-ordered job cards above four by-end profit jars.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "leo",
    "action": "Leo’s small upper body and roughly three-times-longer grounded legs mark bottom-up DP as he points to the four by-end state jars 50,70,170,200; Quest and Ness inspect the take-or-skip comparison.",
    "face": "Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base state."
  },
  "support": [
    {
      "owner": null,
      "beacon": "too-hot-too-cold",
      "performer": "prof-quest",
      "doing": "testing hand on the middle mug of five identical mugs standing in the grooves, frost-rimed at one end and steaming at the other, his other hand sliding a partition across the closed-off half",
      "face": "Too cold: leaning in, brows knotted, lips pursed, testing hand still on the middle mug, weight shifted off the rejected half"
    }
  ],
  "cast": [
    "leo",
    "prof-quest",
    "ness"
  ],
  "witness": {
    "human": "ness",
    "doing": "at the jar shelf comparing the compatible 170 path with the overlapping 200 job",
    "face": "Recognition that the long 200-profit job beats the compatible three-job total."
  },
  "null_marker": null,
  "data": "Four jobs in end order J1=(1,3,50), J2=(3,5,20), J3=(6,19,100), J4=(2,100,200). The compatible J1+J2+J3 path earns 170; J4 overlaps them and earns 200 alone.",
  "modifiers": [
    {
      "name": "sorting",
      "where": "the four job cards are displayed in increasing end-time order"
    }
  ],
  "props": [],
  "turn": "Take it, or skip it.",
  "oddity": "The first three compatible job cards feed a 170 jar while the one long overlapping J4 card lights a larger 200 jar.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "Warm even wash from a rafter window down the ledge, sawdust hanging in the air, no pools",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n log n)"
  },
  "trap": "Try every subset of jobs and check each one for overlaps.",
  "probe": {
    "room": "the joinery loft with four job cards and four by-end profit jars",
    "who": "Leo with a small upper body over roughly three-times-longer grounded legs pointing to the by-end DP jars, with Quest and Ness observing",
    "impossible": "The first three compatible job cards feed a 170 jar while the one long overlapping J4 card lights a larger 200 jar.",
    "means": "sort by end, use last-compatible search and take-or-skip DP; best values after each job are 50,70,170,200, so max profit is 200"
  },
  "notes": "Worked-example audit: Exact published four jobs: J1+J2+J3 are compatible for 170, while J4 overlaps all and wins alone with 200. The old visual cue had the wrong silhouette and no exact worked case; the final Leo has a small upper body and visibly dominant grounded legs."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`hotel-booking-board`](../../../../assets/settings/hotel-booking-board/prompt.md) — Hotel booking board
- Anchor beacon: [`big-head`](../../../../assets/beacons/big-head/prompt.md) performed by [LEO](../../../../memory-language/characters/leo/leo.md)
- Support beacon: [`too-hot-too-cold`](../../../../assets/beacons/too-hot-too-cold/prompt.md) performed by [PROF. QUEST](../../../../memory-language/characters/prof-quest/prof-quest.md)
- Witness: [NESS](../../../../memory-language/characters/ness/ness.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n log n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_457 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Joinery loft memory room: four end-ordered job cards above four by-end profit jars.

[CAST:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions.

[BEACON:big-head performed by LEO] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Leo’s small upper body and roughly three-times-longer grounded legs mark bottom-up DP as he points to the four by-end state jars 50,70,170,200; Quest and Ness inspect the take-or-skip comparison.; Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base state.

[CAST:PROF. QUEST] Prof. Quest — white-haired explorer, goggles on the forehead, giant backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi proportions.

[BEACON:too-hot-too-cold performed by PROF. QUEST] a narrowing place (sliding partitions or stacked grooves closing off visibly half); at the exact middle of what remains, the tested thing with steam or frost on it; one bare hand on it — testing hand on the middle mug of five identical mugs standing in the grooves, frost-rimed at one end and steaming at the other, his other hand sliding a partition across the closed-off half; Too cold: leaning in, brows knotted, lips pursed, testing hand still on the middle mug, weight shifted off the rejected half

[WITNESS:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions. — at the jar shelf comparing the compatible 170 path with the overlapping 200 job; Recognition that the long 200-profit job beats the compatible three-job total.

[MODIFIERS] sorting: the four job cards are displayed in increasing end-time order

[DATA] Four jobs in end order J1=(1,3,50), J2=(3,5,20), J3=(6,19,100), J4=(2,100,200). The compatible J1+J2+J3 path earns 170; J4 overlaps them and earns 200 alone.

[ODDITY] The first three compatible job cards feed a 170 jar while the one long overlapping J4 card lights a larger 200 jar.

[TONE] steady craft, medium: Warm even wash from a rafter window down the ledge, sawdust hanging in the air, no pools. Only NESS reacts; every other character holds their calm working expression.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one long diagonal run with a short switchback at each landing (O(n log n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Try every subset of jobs and check each one for overlaps.)
```

## Recall probe (§15)
1. **Which room?** the joinery loft with four job cards and four by-end profit jars
2. **Who is in it, doing what?** Leo with a small upper body over roughly three-times-longer grounded legs pointing to the by-end DP jars, with Quest and Ness observing
3. **What is impossible?** The first three compatible job cards feed a 170 jar while the one long overlapping J4 card lights a larger 200 jar.
4. **What does it mean?** sort by end, use last-compatible search and take-or-skip DP; best values after each job are 50,70,170,200, so max profit is 200

## Encoder notes
Worked-example audit: Exact published four jobs: J1+J2+J3 are compatible for 170, while J4 overlaps all and wins alone with 200. The old visual cue had the wrong silhouette and no exact worked case; the final Leo has a small upper body and visibly dominant grounded legs.

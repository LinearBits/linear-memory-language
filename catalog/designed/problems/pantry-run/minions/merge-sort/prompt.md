# Merge sort — memory room

> **Selected scene-texture painting:** [`room-audit-scene-texture-v1.png`](variants/room-audit-scene-texture-v1.png) teaches this room.

> Medium · Arrays / Sorting · pattern: Bottom-up merge sort · O(n log n)
> Folder: `problems/pantry-run/minions/merge-sort/` · legacy plate: `memory-scenes/problems/sorting/merge-sort.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer array nums, sort it in place into non-decreasing order with merge sort (repeatedly merging adjacent sorted runs); the function returns nothing.
- **Idea:** Treat each element as a sorted run, compare adjacent run fronts into a temporary buffer, copy the merged range back into `nums`, and double run width each pass.
- **Recipe:** treat each value as a run; merge neighboring runs into a buffer; write back; double the run width
- **Tags:** array, sorting · **Shared code:** running-best, window-slide, binary-search-mid

## The turn (five words)
**merge neighbours, widths double each pass**

## Room spec (selected scene texture under grammar v2.14)
```json
{
  "id": "merge-sort",
  "setting": "pantry-run",
  "kit": "minions",
  "settingLine": "A deep, walkable stone pantry with two sorted source runs feeding one shallow temporary merge tray and an empty return groove leading back to the six-slot array rail.",
  "anchor": {
    "owner": null,
    "beacon": "minions",
    "performer": "dex",
    "action": "At the final width-four pass, sorted runs [1,2,5,8] and [3,9] feed the temporary buffer; after 1,2, Dex chooses held 3 over the remaining left front 5 before the buffer writes back to the same array.",
    "face": "Two-fronts appraisal: brows level, lips pressed, eyes on chosen 3 rather than competing 5, one hand lowering 3 toward the third buffer slot, weight centred"
  },
  "support": [],
  "cast": [
    "dex",
    "ness",
    "tya"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Input [5,2,8,1,9,3]. Bottom-up width-one merges give [2,5,1,8,3,9] as three sorted pairs; width-two merges give [1,2,5,8,3,9] as sorted runs [1,2,5,8] and [3,9]. In the final merge, the active buffer holds [1,2], Dex holds selected 3, the left source has two empty consumed sockets then 5,8, and the right source has one empty consumed socket then 9. The finished buffer [1,2,3,5,8,9] writes back to the same six-slot array; the near input and far result rows are depth-staged time records, not extra active values.",
  "modifiers": [
    {
      "name": "sorting",
      "where": "A separate grounded two-person lineup has Ness taller at screen-left and Tya shorter at screen-right, both on one floor level. Unnumbered one-slot, two-slot, and four-slot wooden braces recede along the aisle to cue run-width doubling while the active tray merges the four-slot and two-slot sorted runs."
    }
  ],
  "props": [],
  "turn": "merge neighbours, widths double each pass",
  "oddity": "An empty polished return groove curls from the temporary tray around the rug and rejoins the far array rail while Dex is still building the buffer, joining the two time states of one array.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "golden-hour wash down the run onto the table, dust motes, lifted chins",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n log n)"
  },
  "trap": null,
  "probe": {
    "room": "the deep stone pantry with two sorted source runs, a temporary tray, and a return groove to the array rail",
    "who": "full-size Dex chooses 3 over 5 while two half-size Dex copies tend the source runs and Ness and Tya stand in height order",
    "impossible": "the temporary tray's empty return groove curls back to the far rail's already completed state of the same array",
    "means": "merge adjacent sorted runs by comparing their fronts into a buffer, then double the run width"
  },
  "notes": "The selected scene-texture painting uses [5,2,8,1,9,3]. Bottom-up passes double run width: 1 to 2 to 4, with the final comparison using sorted runs [1,2,5,8] and [3,9], not two three-value top-down halves. Active values appear once: buffer 1,2; held 3; left source 5,8; right source 9. Near original input and far final writeback are time records. The shallow tray is temporary working storage; remove output-bench, whose canonical meaning is a returned result collection and conflicts with mutation of the input array. Dex and two half-size Dex copies perform the merge; Ness and Tya provide the distinct-height grounded Sorting lineup. Reviewed legacy O(n log n) picture hangs on an interior wall of the 3D room and has no runtime text. Two visible textures mark the competing source and return path: a splintered chip on the left source tray lip beneath 5 and a frayed slash in the amber rug field beside the empty return groove, clear of the two cream stripes. No trap is authored."
}
```

## Assets this room uses
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — deep stone pantry and walkable central aisle
- Anchor beacon: [`minions`](../../../../assets/beacons/minions/prompt.md) performed by [DEX](../../../../memory-language/characters/dex/dex.md)
- Grounded Sorting lineup: [NESS](../../../../memory-language/characters/ness/ness.md) and [TYA](../../../../memory-language/characters/tya/tya.md), visibly different heights on one floor level
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — Medium amber, two cream stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n log n)

The shallow merge tray is temporary DATA staging with a visible return groove to the original array rail. Do not use [`output-bench`](../../../../assets/props/output-bench/prompt.md): that prop encodes a separately returned result collection, while this problem mutates `nums` and returns nothing.

## Render prompt — selected scene

```text
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still, warm stone pantry, soft rounded forms and expressive canonical faces. Eye-level doorway camera, 16:9, one believable warm primary light. Deep focus from the near input record through the working tray to the far writeback rail; foreground, middle ground, and far plane have a walkable route. No captions or runtime text; only physical jar numerals and Tya's costume T may be readable.

[SETTING] A deep pantry aisle with honey-pine cubbies on both walls. A small near-door original-input record sits on a ledge; two sorted source trays flank Dex in the middle; a six-slot temporary merge tray sits within his reach; a narrow empty polished return groove loops around the rug edge from that tray to the far six-slot array rail. The far row is the same array after writeback, at a later depth station.

[CAST:DEX] Dex — boy wizard with wild purple hair and long rune-covered coat, no glasses; full-size, eyes on the smaller candidate 3 rather than 5, one open hand lowering the held jar 3 toward the third buffer slot. Two and only two uniformly half-height Dex copies on the floor, same hair, face and costume; one tends each source tray, with clear gaps from full-size Dex and each other.

[DATA CUE:height-lineup] Ness, lean teen with long dark curls, black jacket and gold badge, stands taller at image-left; Tya, small girl with high ponytail and pink hoodie over a T tee, stands shorter at image-right. They form one separate grounded sorting line on the same floor level, secondary to Dex. No anonymous person, extra witness, numbered person, or raised platform.

[MODIFIER:sorting] Show small unnumbered wooden grouping braces of one, two, and four slots along the aisle as the run width doubles toward the far source trays. The active final pass merges sorted four-slot run [1,2,5,8] with two-slot run [3,9], not two three-value top-down halves.

[DATA] Near source record exactly [5,2,8,1,9,3]. The ACTIVE six values occur once each: temporary buffer slots 1 and 2 are filled, with four empty slots ahead; Dex holds the single selected 3; the left four-slot source tray has two empty consumed slots then 5 and 8; the right two-slot source tray has one empty consumed slot then 9. This freeze means Dex chose 3 over competing front 5. Far later writeback record exactly [1,2,3,5,8,9]. Do not fill the buffer in advance or duplicate any active jar.

[ODDITY] The empty polished return groove curls around the rug and joins the far rail's already completed state of the same array while the buffer is still being filled. Keep the groove shallow and walkable, never a dark opening or trapdoor; put no extra jar on it.

[TONE] Warm triumph with golden-hour wash, lifted focus, gentle pantry dust. The minions work quietly; Ness and Tya wait in height order.

[RUG] Medium difficulty: unmistakably amber rug with exactly two countable cream border stripes.

[CLIMB] A modest unlit side-wall picture of one long diagonal stair with repeated short switchbacks, the reviewed legacy O(n log n) channel. No letters, Big-O text, minion walkers, or competing environmental runtime. No trapdoor is authored.

[TEXTURE] A splintered chip marks the left source tray's wooden lip directly below competing 5; a short frayed slash cuts the plain amber rug beside the empty return groove, clear of both cream stripes. Keep the stair picture on the interior wall of this 3D room.
```

## Recall probe (§15)
1. **Which room?** the deep stone pantry with two source trays, a temporary buffer, and a return groove to the original array rail
2. **Who is in it, doing what?** full-size Dex chooses 3 over 5 while two half-size Dex copies tend the source runs; Ness and Tya stand in height order
3. **What is impossible?** the empty return groove joins the far rail's already completed state of the same array while Dex still fills the buffer
4. **What does it mean?** merge adjacent sorted runs into a temporary buffer, write back into the input array, and double run width each pass

## Review state
The reviewed scene-texture painting is selected for this room. The selected `variants/room-extended.png` remains historical source art using [3,1,4,2], a separately complete output bench, literal wall runtime text, an un-authored floor hatch, and an extra Tya outside the authored cast.

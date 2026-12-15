# Remove duplicates in place — memory room

> **Selected scene-texture painting:** [`room-audit-scene-texture-v2.png`](variants/room-audit-scene-texture-v2.png) teaches this room.

> Easy · Arrays / Arrays · pattern: Two pointers · O(n)
> Folder: `problems/pantry-run/long-arms/prep-arrays-remove-duplicates-in-place/` · legacy plate: `memory-scenes/problems/arrays/remove-duplicates-in-place.webp` (reference only)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a sorted integer array, write each distinct value once into its front slots, preserve their order, and return the retained prefix length. Values beyond that prefix do not matter.
- **Idea:** Read every value; write only when it differs from the preceding value.
- **Recipe:** If `nums[i] != nums[i - 1]`, set `nums[w] = nums[i]` and increment `w`.
- **Tags:** array · **Shared code:** guard-empty, visited-mark

## The turn (five words)
**write only when value changes**

## Room spec
```json
{
  "id": "prep-arrays-remove-duplicates-in-place",
  "setting": "pantry-run",
  "kit": "long-arms",
  "settingLine": "Walkable brick cellar pantry with a neutral one-stripe rug near the doorway, one waist-high five-slot jar run in the middle, and a floor passage into a distinct pantry room beyond.",
  "anchor": {
    "owner": null,
    "beacon": "long-arms",
    "performer": "link",
    "action": "Link's long straight write arm ends on slot three, where he has copied the 3 from slot five under his long straight read arm. The five live slots read [1,2,3,2,3]; both tail jars remain physically present. His empty hands rest flat on the two relevant lids, with no extra arm or carried prop.",
    "face": "brows raised, lips pressed, eyes following the read hand at the fifth slot while his feet remain planted"
  },
  "support": [],
  "cast": [
    "link",
    "prof-quest"
  ],
  "witness": {
    "human": "prof-quest",
    "doing": "standing clear of the run at mid-depth with empty hands and goggles on his forehead",
    "face": "eyes wide and mouth open at the wooden prefix stop moving by itself after the third slot"
  },
  "null_marker": null,
  "data": "Original sorted input [1,1,2,2,3] is engraved in small numerals beneath the five positions. After the final distinct 3 is copied from slot five to slot three, the live array is [1,2,3,2,3]. The wooden stop after slot three marks retained prefix [1,2,3] and return value 3; slots four and five remain visible.",
  "modifiers": [
    {
      "name": "sorting",
      "where": "the five original numerals under the run are already nondecreasing, with no hand sorting them"
    },
    {
      "name": "duplicate detection",
      "where": "matching original pairs 1,1 and 2,2 are unmistakable beneath the run; the copied live values make the retained prefix distinct"
    }
  ],
  "props": [],
  "turn": "write only when value changes",
  "oddity": "a wooden prefix stop has ratcheted into the divider after slot three on its own, marked only with the numeral 3; it marks how much to return without removing either tail jar",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "one warm lantern key light on the brick run, with soft spill into the far passage; quiet cellar dust",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "one near-flank boarded door stands ajar with tiny Destiny behind its leaf; inside, a cramped wrong-turn shelf physically shows removed duplicate jars and the remaining jars being shoved left repeatedly",
  "probe": {
    "room": "brick pantry with a five-slot jar run, a stop after slot three, and two tail jars still there",
    "who": "Link touches source slot five and destination slot three with his two stretched arms while Quest watches the stop",
    "impossible": "the wooden prefix stop ratchets itself into place after the third slot without shrinking the run",
    "means": "scan the sorted array once; copy each new value forward, keep the tail physically present, and return the prefix length 3"
  },
  "notes": "Learn Example 1 uses [1,1,2,2,3] and returns 3. The pictured post-write array is [1,2,3,2,3], not a shortened array. The fifth 3 is the read source and the third 3 is the write destination. The stop marks the logical prefix only. Lid-state props open-lids-behind and skipped-lid demand a longer run and misstate the five-value example, so neither belongs here. Keep Link's belt chains off his hands. Easy uses a neutral rug with one border stripe; O(n) is one broad continuous green floor route through the far passage, never a wall picture. No magical copy effect or prose labels. Texture review candidate: a bold splinter below the prefix stop after slot three and a separate broken floor tile to the right of the rug; all data numerals and the one-stripe border remain clear. The reviewed scene-texture painting is selected for this room."
}
```

## Assets this room uses
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md)
- Anchor beacon: [`long-arms`](../../../../assets/beacons/long-arms/prompt.md) performed by [LINK](../../../../memory-language/characters/link/link.md)
- Witness: [PROF. QUEST](../../../../memory-language/characters/prof-quest/prof-quest.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — neutral fill, one border stripe
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still, soft rounded forms, expressive faces, cinematic deep focus from near rug to far room. Realistic walkable human-scale interior, eye-level doorway camera, 16:9. No captions, signage, or readable text except numerals, single letters, arithmetic symbols, small arrowheads, and canonical costume text. One primary warm lantern light.

[SETTING] A brick cellar pantry with near, middle, and far traversable floor. One modest waist-high five-slot wooden jar run crosses the midground without filling the room. A second pantry room is visible through the far passage.

[CAST:LINK] Goggled boy in a green jacket; short chains stay clipped to his belt. His torso and legs remain normal.

[BEACON:long-arms performed by LINK] Exactly two impossibly long, narrow, straight jacket sleeves with locked elbows extend from his shoulders. One flat empty hand rests on the lid of the third jar, the write destination; the other rests on the lid of the fifth jar, the read source. No third limb, carried prop, or luminous transfer. His eyes follow the read source.

[WITNESS:PROF. QUEST] White-haired explorer with forehead goggles, backpack, and khaki jacket. He stands clear of the run with empty hands, eyes wide and mouth open at the stop moving by itself.

[MODIFIERS] Original sorted values and their repeated pairs are visible only as five small numerals beneath the matching positions: 1,1,2,2,3. There is no hand sorting or duplicate deletion.

[DATA] Five large live jar numerals read exactly 1,2,3,2,3 from left to right. The 3 in slot three was copied from the 3 in slot five. A wooden prefix stop sits exactly after slot three and bears only the numeral 3. The retained prefix is 1,2,3; both tail jars 2,3 remain visible in slots four and five.

[ODDITY] The wooden stop has just ratcheted into place by itself after slot three, with all five jar slots and both tail jars intact.

[TEXTURE] A bold splinter cracks the wood below the prefix stop after slot three. A separate broken floor tile lies right of the rug; keep its single difficulty stripe untouched.

[TONE] Steady craft in warm lantern light. Quest alone reacts; Link stays focused.

[RUG] Neutral fill with exactly one understated border stripe, partly underfoot near the doorway.

[CLIMB] A single broad, continuous green moss-and-foliage route crosses the floor from near to middle to a distinct far room, expressing linear travel without text or wall art.

[TRAP] One near-flank boarded door stands ajar. Tiny Destiny peeks from behind the leaf. A small physical wrong-turn clue inside shows removed duplicate jars and neighbors being repeatedly shoved left; keep it secondary to the main five-slot run.
```

## Recall probe
1. **Which room?** Brick pantry with five jar slots, a stop after three, and both tail jars intact.
2. **Who is in it, doing what?** Link reaches from source slot five to destination slot three while Quest watches.
3. **What is impossible?** The stop ratchets itself after slot three without shrinking the run.
4. **What does it mean?** Write a new sorted value forward only when it changes; return the retained prefix length.

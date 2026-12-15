# Next permutation — memory room

> **Selected scene-texture painting:** [`room-audit-scene-texture-v1.png`](variants/room-audit-scene-texture-v1.png) teaches this room.

> Medium · Arrays / Arrays · pattern: Scan from right · O(n)
> Folder: `problems/pantry-run/long-arms/prep-arrays-next-permutation/` · legacy plate: `memory-scenes/problems/arrays/next-permutation.webp` (reference only)

## The problem, in one breath
- **Ask:** Given an integer array nums, rearrange it in place into the next lexicographically greater permutation; if nums is already the largest arrangement (non-increasing), rearrange it into ascending order. Nothing is returned: nums itself is the result.
- **Idea:** From the right find the dip, swap with next-bigger, flip the tail up.
- **Recipe:** i: first nums[i]<nums[i+1]; j: rightmost >nums[i]; swap; reverse suffix.
- **Worked example:** `[1,3,5,4,2]` → swap pivot `3` with successor `4` → `[1,4,5,3,2]` → reverse suffix `[5,3,2]` → `[1,4,2,3,5]`.

## The turn (five words)
**swap the dip, flip tail**

## Room spec
```json
{
  "id": "prep-arrays-next-permutation",
  "setting": "pantry-run",
  "kit": "long-arms",
  "settingLine": "Deep tiled locker pantry: one waist-high five-slot jug shelf, a traversable green floor route past it, and a distinct far passage; no window.",
  "anchor": {
    "owner": null,
    "beacon": "long-arms",
    "performer": "ness",
    "action": "After the pivot 3 has swapped with its rightmost larger successor 4, Ness places a flat hand on each end of the descending suffix [5,3,2] to reverse it in place.",
    "face": "brows raised, lips pressed, head and eyes turned toward the right-hand 2, weight square behind the shelf"
  },
  "support": [],
  "cast": [
    "ness"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Five small engravings on the lip of the same shelf preserve full input [1,3,5,4,2]. Five live jugs above show the post-swap state [1,4,5,3,2]. Swapping the tail ends 5 and 2 around the stationary 3 gives [1,4,2,3,5].",
  "modifiers": [
    {
      "name": "reversal",
      "where": "the single three-slot tail section under jugs [5,3,2] turns about in place behind Ness's hands; the fixed prefix [1,4] stays still"
    }
  ],
  "props": [],
  "turn": "swap the dip, flip tail",
  "oddity": "The wooden tail section begins to swivel around its center under Ness's palms, carrying only the last three jugs toward ascending order.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "one cool overhead lamp deep in the locker pantry, long shadows on the tiled floor, and green moss following one continuous walkable route toward the far passage",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Generate and sort every permutation to find the next: many differently ordered miniature jug rows recede into the dim boarded-door recess.",
  "probe": {
    "room": "the deep tiled locker pantry with one five-jug shelf and a green route to a far passage",
    "who": "Ness behind the shelf with long straight arms and flat palms on tail jugs 5 and 2",
    "impossible": "the three-slot tail shelf starts turning around while the first two slots remain fixed",
    "means": "scan right for pivot 3, swap it with rightmost larger value 4, then reverse suffix [5,3,2] to reach [1,4,2,3,5]"
  },
  "notes": "This room uses Learn Example 2 so the suffix reversal is nontrivial. The original input is engraved compactly on the SAME shelf, not staged as a second array. The current jugs show exactly one post-swap state, [1,4,5,3,2], with no duplicates. The first two jugs [1,4] stay fixed. Ness performs long-arms on the current tail endpoints 5 and 2; the reversed result is [1,4,2,3,5]. Only long-arms fires: the backward scan and pivot swap are scalar steps, while the converging tail reversal is the two-pointer action. The single neutral rug has two border stripes for Medium. Continuous green floor growth carries worst-case O(n); no runtime wall picture or architectural window. One ajar boarded trap door at the near flank holds tiny Destiny and a dim repeated-permutation clue. The room has distinct foreground, middle, and far depth. The climb field records the verified complexity for legacy spec consumers; the reviewed plate uses environmental danger rather than a climb picture. Texture review candidate: a bold crack cuts the shelf face at the boundary after the fixed prefix [1,4], and a separate rug slash sits below the rotating tail; neither crosses a numeral or rug stripe. The reviewed scene-texture painting is selected for this room."
}
```

## Assets this room uses
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md)
- Anchor: [`long-arms`](../../../../assets/beacons/long-arms/prompt.md) performed by [Ness](../../../../memory-language/characters/ness/ness.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — neutral, two stripes under the current grammar
- Trap: [`trap-door`](../../../../assets/channels/trap-door/prompt.md) with [Destiny](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt
```
[STYLE] Cinematic handcrafted 1:12 miniature diorama still, 16:9, doorway eye-level camera, deep focus, human-scale walkable room. One cool primary overhead lamp deep in the room. No captions or signage; only numerals on the data props.
[SETTING] Deep tiled locker pantry with one waist-high five-slot jug shelf. A broad walkable floor continues through foreground, middle ground, and a distinct far passage. No architectural window or wall picture.
[CAST:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions.
[BEACON:long-arms performed by NESS] Arms at least three times canon length, elbows locked, horizontal at shoulder height, sleeves stretched to match, one flat palm on jug 5 and one flat palm on jug 2; torso and legs canon; span wider than Ness is tall. Only Ness has stretched arms. Her gaze follows the right-hand 2 as she begins the suffix reversal.
[MODIFIERS] The one wooden three-slot tail section under 5,3,2 turns about around its center. The two prefix slots remain fixed. One subtle wood scuff arc marks the turn, without glow or another row.
[DATA] Five original input values 1,3,5,4,2 appear as small unobtrusive engravings on the front lip of the SAME shelf. Five live jugs above show exactly 1,4,5,3,2 after the pivot swap. Each jug appears once. Reversing 5,3,2 yields 2,3,5 and the final permutation 1,4,2,3,5; do not paint a second output array.
[ODDITY] The tail shelf turns under Ness's two palms, so the descending tail flips into ascending order in place.
[TEXTURE] A bold crack cuts the shelf face at the fixed-prefix/tail boundary after 4; a separate diagonal slash tears the rug below the rotating tail. Keep both off numerals, hands, and rug stripes.
[TONE] Quiet suspense, medium; one cool lamp deep in the room, long tiled-floor shadows. Ness's face shows concentrated skepticism aimed at her right-hand 2.
[RUG] One neutral undyed rug with exactly two pale border stripes, underfoot, one full stripe band visible.
[DANGER] Worst-case O(n): broad green moss and foliage trace one continuous walkable floor route into the far room, without obscuring Ness or the array. No stairs, diagram, complexity text, or framed runtime picture.
[TRAP] One near-flank cobwebbed boarded door slightly ajar; tiny russet Destiny peeks from behind its leaf. Many miniature differently ordered jug rows recede in the dim recess to suggest brute-force generation and sorting of every permutation.
```

## Recall probe
1. **Which room?** The deep tiled locker pantry with one five-jug shelf.
2. **Who is in it, doing what?** Ness's straight long arms bracket tail jugs 5 and 2.
3. **What is impossible?** The three-slot tail section turns around without moving the fixed prefix.
4. **What does it mean?** Find the dip from the right, swap pivot 3 with successor 4, reverse the remaining suffix to get `[1,4,2,3,5]`.

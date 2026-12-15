# The Number of Weak Characters in the Game — memory room

> Medium · Sorting / Sorting · pattern: Sort (attack desc, defense asc) + Max Sweep · O(n log n)
> Folder: `problems/pantry-run/magnifying-glass/prep-sorting-the-number-of-weak-characters-in-the-game/` · legacy plate: `memory-scenes/problems/sorting/prep-sorting-the-number-of-weak-characters-in-the-game.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an array properties where properties[i] = [attack, defense] describes a game character, return the number of weak characters — characters for which some other character has both strictly greater attack and strictly greater defense.
- **Idea:** Sort by attack **descending**, ties by defense **ascending**.
- **Recipe:** Sort by attack **descending**, ties by defense **ascending**; Sweep left-to-right tracking `maxDef`; if `defense < maxDef`, it's weak
- **Tags:** sorting · **Shared code:** sort-call

## The turn (five words)
**Weak means below the best.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-sorting-the-number-of-weak-characters-in-the-game",
  "setting": "pantry-run",
  "kit": "magnifying-glass",
  "settingLine": "Cellar bin run under low vaults: unnumbered bins, a wall post with a sliding peg, one hanging lamp.",
  "anchor": {
    "owner": null,
    "beacon": "magnifying-glass",
    "performer": "prof-quest",
    "action": "Quest scans three sorted shield-bearers, marks only (4,3) weak under running max defense 4, then raises the max to 5 for final (1,5).",
    "face": "Flustered scramble — knees bent, arms juggling, mouth open, eyes and goggles turned to the shield shrinking under his lens."
  },
  "support": [],
  "cast": [
    "prof-quest"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Input (attack,defense) pairs [[1,5],[10,4],[4,3]] sort by attack descending into [(10,4),(4,3),(1,5)]. Running maximum defense is 4,4,5; only (4,3) has both coordinates beaten, so weak count 1.",
  "modifiers": [
    {
      "name": "sorting",
      "where": "the lineup already graded tallest attack nearest the door, equal heights ordered smaller shield first"
    }
  ],
  "props": [
    {
      "id": "high-water-peg",
      "where": "the sliding peg on the wall post, standing at the largest shield seen so far along the run"
    }
  ],
  "turn": "Weak means below the best.",
  "oddity": "Only the shield of (4,3) flashes red under the lens; (10,4) and (1,5) remain unmarked.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "One low lamp pool along the bin run, long shadows thrown behind the lineup, dusty still air.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n log n)"
  },
  "trap": "Compare every character against every other to see who is dominated — the double loop the ordering removes.",
  "probe": {
    "room": "the vaulted cellar bin run with a row of grey shield-bearers and a peg on the wall post",
    "who": "a white-haired explorer inspecting the best-defense peg at 6 beside the (1,5) shield",
    "impossible": "only (5,2) and (1,5) flash red before the explorer completes the scan",
    "means": "sort attack descending with defense ascending on ties, sweep once, and count everyone whose shield is under the running best"
  },
  "notes": "Comparator sort followed by one running-defense maximum; there is no technique beacon, so the bin run anchors under Quest’s magnifying glass. Three source pairs appear in sorted scan order after the input label. Only (4,3) is weak because (10,4) exceeds both its coordinates. Quest keeps the direct-contact reaction. Element count 4."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`magnifying-glass`](../../../../assets/beacons/magnifying-glass/prompt.md) performed by [PROF. QUEST](../../../../memory-language/characters/prof-quest/prof-quest.md)
- Prop: [`high-water-peg`](../../../../assets/props/high-water-peg/prompt.md) — best-so-far / running max or min, updated inside the loop
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n log n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_318 words after the style block, budget 340 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Cellar bin run under low vaults: unnumbered bins, a wall post with a sliding peg, one hanging lamp.

[CAST:PROF. QUEST] Prof. Quest — white-haired explorer, goggles on the forehead, giant backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi proportions.

[BEACON:magnifying-glass performed by PROF. QUEST] a dinner-plate-sized magnifying glass an inch from one structure detail mid-operation (a tag on its one hook, the top plate lifted), a brush in the other hand — Quest scans three sorted shield-bearers, marks only (4,3) weak under running max defense 4, then raises the max to 5 for final (1,5).; Flustered scramble — knees bent, arms juggling.

[MODIFIERS] sorting: the lineup already graded tallest attack nearest the door, equal heights ordered smaller shield first · high-water-peg: the sliding peg on the wall post, standing at the largest shield seen so far along the run

[DATA] Input (attack,defense) pairs [[1,5],[10,4],[4,3]] sort by attack descending into [(10,4),(4,3),(1,5)]. Running maximum defense is 4,4,5; only (4,3) has both coordinates beaten, so weak count 1.

[ODDITY] Only the shield of (4,3) flashes red under the lens; (10,4) and (1,5) remain unmarked.

[TONE] quiet suspense, medium: One low lamp pool along the bin run, long shadows thrown behind the lineup, dusty still air. The single primary source sits deep in the room, not at the door (deep-source exception, named).

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one long diagonal run with a short switchback at each landing (O(n log n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Compare every character against every other to see who is dominated — the double loop the ordering removes.)
```

## Recall probe (§15)
1. **Which room?** the vaulted cellar bin run with a row of grey shield-bearers and a peg on the wall post
2. **Who is in it, doing what?** a white-haired explorer inspecting the best-defense peg at 6 beside the (1,5) shield
3. **What is impossible?** only (5,2) and (1,5) flash red before the explorer completes the scan
4. **What does it mean?** sort attack descending with defense ascending on ties, sweep once, and count everyone whose shield is under the running best

## Encoder notes
Comparator sort followed by one running-defense maximum; there is no technique beacon, so the bin run anchors under Quest’s magnifying glass. Three source pairs appear in sorted scan order after the input label. Only (4,3) is weak because (10,4) exceeds both its coordinates. Quest keeps the direct-contact reaction. Element count 4.

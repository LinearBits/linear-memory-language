# Number of Good Paths — memory room

> Hard · Graphs / Reference problems · pattern: Union-Find + sort by value · O(n log n)
> Folder: `problems/detective-corkboard/family-table/imp-18-number-of-good-paths/` · legacy plate: `memory-scenes/problems/graphs/imp-18-number-of-good-paths.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a tree of n nodes with values vals[i] and its n − 1 undirected edges, return the number of distinct good paths: simple paths whose two endpoints hold the same value and that contain no node with a larger value. Each single node counts, and a path and its reverse count once.
- **Idea:** Sort nodes by value; process in ascending order using Union-Find.
- **Recipe:** Union-Find + sort by value; Sort nodes by value; process in ascending order using Union-Find
- **Tags:** graph, union-find, sorting · **Shared code:** sort-call, window-slide, hashmap-count, union-find

## The turn (five words)
**Join upward; count equal endpoints.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-18-number-of-good-paths",
  "setting": "detective-corkboard",
  "kit": "family-table",
  "settingLine": "Brick-vaulted archive cellar: low arches, a cork wall of numbered portraits, two mismatched tables butted beneath.",
  "anchor": {
    "owner": null,
    "beacon": "family-table",
    "performer": "h",
    "action": "One palm flat on each butted table, joining two clusters of equal-pebble portraits; the head chair at the seam, lower-value portraits already gathered behind him.",
    "face": "Joining joy — brows soft, lids open, closed-mouth smile, chin up, arms wide, one hand flat on each table, weight centred."
  },
  "support": [],
  "cast": [
    "h",
    "dex"
  ],
  "witness": {
    "human": "dex",
    "doing": "mid-depth beside the cork wall, a ledger open and forgotten on his forearm",
    "face": "Eureka wonder — eyes and mouth round, brows high, arms lifting toward the portraits refusing the seam, weight on the toes."
  },
  "null_marker": null,
  "data": "Published five nodes have values [1,3,2,1,3] and edges 0–1, 1–2, 2–3, 2–4. Five singleton paths plus the equal-value pair 1–2–4 give six good paths.",
  "modifiers": [
    {
      "name": "sorting",
      "where": "the portraits hung along the rail in rising pebble order, no hand on them"
    },
    {
      "name": "frequency counting",
      "where": "identical pebble groups clustered per table — the size of each equal-valued family at its head chair"
    }
  ],
  "props": [
    {
      "id": "graph-clusters-components",
      "where": "two portrait clusters on the cork with bare cork between, one string crossing the gap"
    }
  ],
  "turn": "Join upward; count equal endpoints.",
  "oddity": "Every portrait holding more pebbles than the pair in his hands lifts off the cork and hangs, refusing the seam until its own turn.",
  "tone": {
    "register": "warm triumph",
    "intensity": "theatrical",
    "light": "Warm lamplight from the cellar stair washing door-side over the tables, motes lifting under the low brick arches.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n log n)"
  },
  "trap": "Walk every pair of nodes and check the largest value along the path between them.",
  "probe": {
    "room": "a brick-vaulted archive cellar with two mismatched tables butted under a corkboard",
    "who": "the tallest man in the cast joining the tables, one palm on each",
    "impossible": "higher-numbered portraits lifting off the cork and refusing the seam until their turn",
    "means": "sort nodes by value, union each node with neighbours of value at most its own, then count pairs inside each family."
  },
  "notes": "Union-find fires family-table; sorting by value and the per-root counting are modifiers. Graph room again but kept architecturally apart from its neighbour (cellar vault versus marble hall) and differing in anchor, human, register and oddity. H cast for the adult frame and appraisal range; Dex cast beacon-free as witness because family-table's joining joy is the working face and the portraits lift out of his hands' reach — no direct contact. Three characters, one reaction face."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`detective-corkboard`](../../../../assets/settings/detective-corkboard/prompt.md) — Detective case room
- Anchor beacon: [`family-table`](../../../../assets/beacons/family-table/prompt.md) performed by [H](../../../../memory-language/characters/h/h.md)
- Witness: [DEX](../../../../memory-language/characters/dex/dex.md)
- Prop: [`graph-clusters-components`](../../../../assets/props/graph-clusters-components/prompt.md) — connected components — the outer loop over unvisited nodes
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n log n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_380 words after the style block, budget 415 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Brick-vaulted archive cellar: low arches, a cork wall of numbered portraits, two mismatched tables butted beneath.

[CAST:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human.

[BEACON:family-table performed by H] two visibly different tables butted with a seam, one cluster of objects per table, a single larger chair at the head, no one seated; one hand flat on each table — One palm flat on each butted table, joining two clusters of equal-pebble portraits; the head chair at the seam, lower-value portraits already gathered behind him.; Joining joy — brows soft, lids open.

[WITNESS:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions. — mid-depth beside the cork wall, a ledger open and forgotten on his forearm; Eureka wonder — eyes and mouth round, brows high.

[MODIFIERS] sorting: the portraits hung along the rail in rising pebble order, no hand on them · frequency counting: identical pebble groups clustered per table — the size of each equal-valued family at its head chair · graph-clusters-components: two portrait clusters on the cork with bare cork between, one string crossing the gap

[DATA] Published five nodes have values [1,3,2,1,3] and edges 0–1, 1–2, 2–3, 2–4. Five singleton paths plus the equal-value pair 1–2–4 give six good paths.

[ODDITY] Every portrait holding more pebbles than the pair in his hands lifts off the cork and hangs, refusing the seam until its own turn.

[TONE] warm triumph, theatrical: Warm lamplight from the cellar stair washing door-side over the tables, motes lifting under the low brick arches. Only DEX reacts; every other character holds their calm working expression.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one long diagonal run with a short switchback at each landing (O(n log n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Walk every pair of nodes and check the largest value along the path between them.)
```

## Recall probe (§15)
1. **Which room?** a brick-vaulted archive cellar with two mismatched tables butted under a corkboard
2. **Who is in it, doing what?** the tallest man in the cast joining the tables, one palm on each
3. **What is impossible?** higher-numbered portraits lifting off the cork and refusing the seam until their turn
4. **What does it mean?** sort nodes by value, union each node with neighbours of value at most its own, then count pairs inside each family.

## Encoder notes
Union-find fires family-table; sorting by value and the per-root counting are modifiers. Graph room again but kept architecturally apart from its neighbour (cellar vault versus marble hall) and differing in anchor, human, register and oddity. H cast for the adult frame and appraisal range; Dex cast beacon-free as witness because family-table's joining joy is the working face and the portraits lift out of his hands' reach — no direct contact. Three characters, one reaction face.

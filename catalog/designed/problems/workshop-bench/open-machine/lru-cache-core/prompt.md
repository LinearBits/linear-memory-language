# LRU cache — approved Design memory room

> Medium · System Design / Foundation · O(1) get/put · Memory Room Grammar v2.15

## Approved painting

- [Selected painting](./variants/room-grammar-v2-15-review.png)
- [Approved teaching brief](./variants/prompt-grammar-v2-15-review.md)
- Review date: 2026-10-20.
- Review note: Ahmed approved the redesigned Design room painting and its v2.15 teaching brief on 2026-10-20.

## Teaching and art direction

Image: [room-grammar-v2-15-review.png](room-grammar-v2-15-review.png). Ahmed approved this painting for the Design room on 2026-10-20.

### Teaching contract

- **Problem and bound:** capacity 3; before, least to most recent, `[1,2,3]`; `put(4, value)` evicts 1; after, least to most recent, `[2,3,4]`. `get` and `put` are expected `O(1)` under ordinary hash-table assumptions; storage is `O(capacity)`.
- **Locus and anchor:** one teal three-bay open machine on a bench in a brick workshop. Prof. Quest, in his canonical explorer outfit, has both wrists inside the panel at the rightmost clasp. The entrance rug, open aisle, bench, and rear alcove give walkable near, middle, and far depth.
- **Structure:** the three upper key tags `2,3,4` each point by a short cord to the same-numbered miniature doubly clasped chain node below. The chain reads `2–3–4` from the eviction end to the most-recent end: the left bare ring is the dummy tail, and the right bare ring is the dummy head. The plain end rings hold no data; small pouches on nodes hold values. The machine's feed slot, lever, and delivery lip suggest `put`, `get`, and a returned value without labels.
- **One action and turn:** Quest presses fixed catches beside 4; the rightmost link clips itself to the most-recent end while detached node 1 and its tag eject together into the bin. The paired ejection preserves the map/list invariant and makes `tail.prev` the evicted key. Quest's raised brows, parted mouth, and forward lean react to the moving clasp beside his hands.
- **Channels:** one neutral rug with two border stripes for Medium; clear, still air for expected constant-time work; an ajar boarded recess near the entrance with Destiny and tags checked one by one for the wrong full-map scan at eviction.
- **Scene texture:** split bench edge beside the active clasp, chipped machine paint, scuffed floor brick, frayed rug corner, dented bin rim, and worn backpack seams. These stay smaller than the action and do not cover hands, face, numbers, or the aisle.
- **Route contrast:** compared with `file-line-iterator-core`, the structure, anchor, performer, and oddity differ. Compared with `prep-design-amount-of-new-area-painted-each-day`, this is a brick-bay machine with Quest and paired self-ejection; the paint room uses a timber workshop, Bruno, and miniature jump links across two intervals.

The still freezes the new-key `put` case. The accompanying LRU memory card (`web/src/content/memoryCards/design.ts`) holds the `get` hit/miss, update-existing-key, and capacity-one cases; the room keeps the grammar's one-action limit.

### Render prompt

Built-in imagegen edit mode used the previous selected room and Prof. Quest sheet as visual references, then refined the numbered pairs and end rings. This is the final authored prompt for the candidate scene:

```text
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and §3b, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9; traversable foreground, middle ground, and far-room depth.
No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] One teal three-bay cache machine on a brick-workshop bench; a clear entrance aisle runs past the bench to a dim rear alcove.

[CAST:PROF. QUEST] Prof. Quest — white-haired explorer, goggles on the forehead, giant
backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi
proportions.

[BEACON:open-machine performed by PROF. QUEST] a workshop bench with a machine on it,
panel off, miniature hooks, a plate tower, a rope-line, bins, or a miniature chain inside;
both wrists deep in the opening; no gears — Quest presses fixed catches beside 4; raised
brows, parted mouth, gaze on its self-closing clasp. His hands never touch the chain.

[DATA] Upper tags 2,3,4 cord directly to matching lower chain links 2,3,4 left-to-right;
old tag/link 1 fall into the bin. Bare end rings, paired clasps, value pouches.

[ODDITY] At Quest's touched catches, 4's clasp shuts itself while old tag/link 1 eject together.

[TONE] Steady craft, medium intensity. Warm raking light beside the doorway; only Quest reacts, leaning toward the clasp. The air stays clear.

[RUG] Neutral undyed rug with 2 border stripes, underfoot, one full stripe band clear,
understated. No difficulty color.

[DANGER] Expected O(1) per operation with ordinary hashing; stable neutral surfaces, still clear air, unobstructed floor. No runtime diagram or second light.

[TRAP] Flank recess: boarded door ajar, Destiny peeks; sequential hanging tags imply scanning.

[TEXTURE] Bench split beside clasp, chipped machine paint, floor scuff, frayed rug corner, dented bin rim, worn backpack seam. Keep every face, hand, numeral and route clear.
```

## Authored room language

The room spec below mirrors [rooms.json](../../../rooms.json), the source used for the decoder and database seed. The painting above is its approved visual cue.

```json
{
  "id": "lru-cache-core",
  "setting": "workshop-bench",
  "kit": "open-machine",
  "settingLine": "A deep brick workshop holds a teal three-bay cache machine with paired key tags and a linked chain on its bench.",
  "anchor": {
    "owner": null,
    "beacon": "open-machine",
    "performer": "prof-quest",
    "action": "Prof. Quest presses fixed catches beside key 4 as its link joins the most-recent end and key 1 ejects with its map tag.",
    "face": "Quest leans toward the self-closing clasp with raised brows and a parted mouth."
  },
  "support": [],
  "cast": [
    "prof-quest"
  ],
  "witness": null,
  "null_marker": null,
  "data": "capacity3; before 1,2,3; put4; after 2,3,4; evict1.",
  "modifiers": [],
  "props": [],
  "turn": "New key ejects oldest linked pair",
  "oddity": "The new link clips itself at the most-recent end while the old tail node and its matching key tag eject together.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "One warm raking task light crosses the bench; the room air stays clear.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(1) per operation"
  },
  "trap": "Scan every key to find the oldest during a full new put — the list tail already identifies the eviction target.",
  "probe": {
    "room": "the deep brick workshop with one teal cache machine",
    "who": "Prof. Quest presses fixed catches beside key 4 as its link joins the most-recent end and key 1 ejects with its map tag.",
    "impossible": "The new link clips itself at the most-recent end while the old tail node and its matching key tag eject together.",
    "means": "map each key to its list node; a get hit or existing-key put moves that node behind head; a full new put unlinks tail.prev and deletes its key from the map"
  },
  "notes": "Approved v2.15 painting shows the map/list pairing, dummy end rings, paired eviction of key 1, and five subordinate surface textures."
}
```

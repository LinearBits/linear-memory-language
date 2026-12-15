# Version control snapshot — approved Design memory room

> Medium · System Design / Design · O(k) set · O(1) average get · Memory Room Grammar v2.15

## Approved painting

- [Selected painting](./variants/room-grammar-v2-15-review.png)
- [Approved teaching brief](./variants/prompt-grammar-v2-15-review.md)
- Review date: 2026-10-20.
- Review note: Ahmed approved the redesigned Design room painting and its v2.15 teaching brief on 2026-10-20.

## Teaching and art direction

### Teaching contract

- Version 0 is an empty map. `set(a,1)` creates version 1 with a→1; `set(b,2)` creates version 2 with a→1 and b→2.
- The published queries `get(a,0)` and `get(b,1)` both miss, returning `(0,false)` twice. The two red 0/X cups stand for those outputs.
- Three separate binder pages remain immutable. Every set copies the previous full page, then changes the new copy.
- At the near-left trap door, one overwritten page would make past versions incorrect.

### Room direction

Bruno, bald and bearded in his canonical black UNO shirt and dark overalls, works an anchored brass control with both hands inside the binder machine. A single task lamp anchors a deep workshop. A neutral two-stripe rug marks Medium. Chipped stone, scratched brass, cracked plaster, worn page corners, scuffed leather, and frayed rug edges add small texture.

### Review checks

- Confirm pages `0:{}`, `1:{a:1}`, `2:{a:1,b:2}` and both misses `a@0`, `b@1`.
- Confirm the old pages are physically distinct and the overwritten-page trap is subordinate.
- Confirm both hands grip the fixed control and Bruno's gaze stays on the three immutable pages.

## Authored room language

The room spec below mirrors [rooms.json](../../../rooms.json), the source used for the decoder and database seed. The painting above is its approved visual cue.

```json
{
  "id": "prep-design-version-control-snapshot",
  "setting": "workshop-bench",
  "kit": "open-machine",
  "settingLine": "A deep, walkable design workshop holds a binder machine holding immutable version pages inside one open bench machine.",
  "anchor": {
    "owner": null,
    "beacon": "open-machine",
    "performer": "bruno",
    "action": "Bruno, bald and bearded in his canonical black UNO shirt and dark overalls, works an anchored brass control with both hands inside the binder machine.",
    "face": "Bruno studies the older immutable page while a new copy changes."
  },
  "support": [],
  "cast": [
    "bruno"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Published input: {   \"ops\": [     {\"kind\": \"set\", \"key\": \"a\", \"value\": 1},     {\"kind\": \"set\", \"key\": \"b\", \"value\": 2},     {\"kind\": \"get\", \"key\": \"a\", \"version\": 0},     {\"kind\": \"get\", \"key\": \"b\", \"version\": 1}   ] }; output: [[0, false], [0, false]].",
  "modifiers": [],
  "props": [],
  "turn": "New copy preserves prior version page",
  "oddity": "Three separate binder pages remain immutable. Every set copies the previous full page, then changes the new copy.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "One task lamp lights the actor and changing miniature state across a deep, walkable workshop.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(k) set · O(1) average get"
  },
  "trap": "Keep one map and undo writes to answer old versions — the earlier value is gone the moment it is overwritten.",
  "probe": {
    "room": "the deep design workshop with its binder machine holding immutable version pages",
    "who": "Bruno, bald and bearded in his canonical black UNO shirt and dark overalls, works an anchored brass control with both hands inside the binder machine.",
    "impossible": "Three separate binder pages remain immutable. Every set copies the previous full page, then changes the new copy.",
    "means": "every write copies the latest board, adds the key, and appends it; a read indexes the board for that version and reports whether the hook was hung"
  },
  "notes": "Approved v2.15 painting: Version 0 is an empty map. set(a,1) creates version 1 with a→1; set(b,2) creates version 2 with a→1 and b→2."
}
```

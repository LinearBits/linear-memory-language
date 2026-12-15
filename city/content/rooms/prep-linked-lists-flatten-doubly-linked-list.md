# prep-linked-lists-flatten-doubly-linked-list — Memory Language room prompt

Setting: Chain workshop with an exact four-node doubly linked main line and a three-node child branch under node 2.
Anchor: Badger climbs from node 2 down its 7↔8↔9 child branch before returning to node 3.
Cast: link
Data staging: Main 1↔2↔3↔4; node 2 child 7↔8↔9. Flatten depth-first to 1↔2↔7↔8↔9↔3↔4; clear child pointers.
Impossible moment: the child chain under Badger straightens into the main line as he climbs down, its tail link reaching up unaided to clip the next link.
Tone: quiet suspense; dim workshop, Badger's headlamp the one pool on the child chain, long shadows up the wall, still air
Complexity cue: O(n)
Wrong turn: splice the sibling before the child, or drop the child's tail — preorder means child first and the tail becomes prev.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: chain workshop with main 1↔2↔3↔4 and child 7↔8↔9 from node 2 / Badger exploring the child branch before the next main node / the child branch straightening into the seven-node doubly linked result / stack = [head]; pop; link prev<->node; push next then child so child pops first; clear child; prev = node

Reviewed image keys: memory-scenes/problems/linked-lists/flatten-doubly-linked-list/extended.2c18dc323bc8.webp

# prep-design-dictionary-and-spell — Memory Language room prompt

Setting: A deep, walkable design workshop holds a nested letter-drawer trie with word-end bells inside one open bench machine.
Anchor: Leo, in huge glasses, olive jacket, and oversized boots, operates fixed catches inside the open cabinet and recognizes the shared prefix.
Cast: leo
Data staging: staged input: {   "words": ["cat", "cats", "car", "card"],   "ops": [     {"kind": "search", "word": "cat"},     {"kind": "search", "word": "ca"},     {"kind": "suggest", "prefix": "ca", "limit": 3}   ] }; output: [   true,   false,   ["car", "card", "cat"] ].
Impossible moment: Badger follows the depth-first letter-order branch r, d, then backtracks to t. The first three bells glow, the s bell stays dim after the limit of three, and three small output coins mark the result count.
Tone: steady craft; One task lamp lights the actor and changing miniature state across a deep, walkable workshop.
Complexity cue: O(L) add/search, O(P + K·L²) suggest
Wrong turn: Keep the words in a plain list and scan every one of them for each search and each prefix query — the trie answers both by walking only the query's own letters.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: the deep design workshop with its nested letter-drawer trie with word-end bells / Leo, in huge glasses, olive jacket, and oversized boots, operates fixed catches inside the open cabinet and recognizes the shared prefix. / Badger follows the depth-first letter-order branch r, d, then backtracks to t. The first three bells glow, the s bell stays dim after the limit of three, and three small output coins mark the result count. / hold the words in a trie — one drawer per letter, shared prefixes sharing their outer drawer; a closed box marks a whole word, so search walks the word's letters and reads the box, and suggest walks the prefix's letters then goes depth-first through everything under that drawer, stopping at the limit

Reviewed image keys: memory-scenes/problems/design/dictionary-and-spell/visual-cue.39acc681847d.webp

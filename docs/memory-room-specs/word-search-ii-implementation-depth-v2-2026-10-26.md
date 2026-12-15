# Word Search II — Badger opens only matching trie drawers

The published board holds the paths `oath` and `eat`, while `pea`
and `rain` cannot be traced through adjacent cells. Three graduated
echoes of canonical Badger build one shared prefix wall, walk the
board without reusing a tile, and lift a found word's terminal flag
so it cannot be reported twice.

```yaml
room:
  problem: imp-45-word-search-ii
  id: word-search-ii-implementation-depth-v2
  source_room_id: imp-45-word-search-ii
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/word-search-ii-everyday-v4-rug-2026-10-29.png
  difficulty_rug: One neutral jute rug has three countable dark border stripes for Hard.
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(m·n·3^L)
    space: O(total word chars)
  setting: catacomb-trie-maze
  setting_line: >
    A library word-search game occupies a broad table inside the
    Backtracking Wing's Catacomb Maze. One square floor of wooden
    letter tiles sits beside nested prefix drawers and a small
    collection tray; the room has no written labels or answer sign.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      The smallest, narrowest Badger loads the four requested
      word patterns into one shared prefix drawer wall. The
      reference letter board is a single worn game table;
      each board square is its own one-letter wooden tile.
    midground: >
      A taller, wider Badger stands still beside two previous
      search threads. One follows the oath tiles, another the
      eat tiles in a separate search. Each turns only across
      tile edges, never revisits a tile within its own path,
      and the unused patterns end where no matching neighbor exists.
    background: >
      Full-size Badger alone lifts eat's terminal token from its
      prefix drawer. Oath's token already rests in the collection
      tray. A flipped board tile nearby shows how a visited square
      is temporarily blocked and then restored for another search;
      there is no result plaque or printed sentinel mark.
  implementation_sequence:
    performer: badger
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.37
        code_mapping: >
          root := &trieNode{}; for _,w := range words {
          cur := root; for i := 0; i < len(w); i++ {
          idx := w[i]-'a'; if cur.children[idx] == nil {
          cur.children[idx] = &trieNode{} };
          cur = cur.children[idx] }; cur.word = w }
        visible_proof: >
          Four word cards feed a single wall of nested letter drawers,
          not four independent board walks.
        handoff: >
          Start a board DFS from every tile, carrying the current
          trie node with the letter path.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: >
          if r < 0 || r >= m || c < 0 || c >= n ||
          board[r][c] == '#' { return };
          ch := board[r][c]; child := node.children[ch-'a'];
          if child == nil { return };
          board[r][c] = '#';
          btWordSearchII(board,m,n,r+1,c,child,res);
          btWordSearchII(board,m,n,r-1,c,child,res);
          btWordSearchII(board,m,n,r,c+1,child,res);
          btWordSearchII(board,m,n,r,c-1,child,res);
          board[r][c] = ch
        visible_proof: >
          Blue oath and amber eat follow orthogonal cells whose
          letters are successive trie children. Missing next
          children close a branch, and '#' blocks cell reuse
          until the original letter is restored on return.
        handoff: >
          Prune immediately when the trie has no child for the
          next board letter; restore a marked tile after recursion.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >
          if child.word != "" {
          *res = append(*res,child.word); child.word = "" };
          return res
        visible_proof: >
          The oath and eat flags move to the two-slot result tray.
          Lifting a terminal flag clears it, so a second route
          cannot append the same word again.
        handoff: >
          Collect a terminal word once, clear its trie marker,
          and return the two found words.
  causal_inference:
    visual_paradox: >
      The word-game board has many letters, but only two requested
      patterns reach terminal drawers. The same t tile can serve
      different restored searches without being reused in one path.
    constraint_question: >
      Why can Badger stop a corridor as soon as its trie drawer
      is missing, and how can the t tile serve a later path
      without being reused inside the first path?
    invariant_rule: >
      The carried trie node spells exactly the letters on the
      currently '#'-marked board path. Only a child matching the
      next orthogonal tile may extend it. Restoring the tile on
      return frees it for other paths; clearing a terminal word
      prevents duplicate output.
    code_mapping: >
      child := node.children[ch-'a']; if child == nil { return };
      if child.word != "" {
      *res = append(*res,child.word); child.word = "" };
      board[r][c] = '#'; board[r][c] = ch
    counterfactual:
      scenario: What if Badger left a found terminal word flag in its drawer?
      consequence: >
        A word reachable by another valid path could be appended
        twice. On this board, adding dictionary word at would
        allow two paths ending at the shared t tile.
  anchor:
    technique: shared-trie-guided board DFS with temporary marks and backtracking
    performer: badger
    action: lift the eat terminal flag after its orthogonal path completes
    apparatus: one letter-tile game board, path threads, shared prefix drawers, collection tray
    expression: intent satisfaction when a prefix becomes a word exactly once
  witness: null
  data:
    representation: one letter-tile word-search game board and four requested word patterns
    input_sample: 'board=["oaan","etae","ihkr","iflv"], words=["oath","pea","eat","rain"]'
    solution_target: 'found=["oath","eat"] and count=2'
  visible_motion: full-size Badger lifts only the eat terminal word flag
  sensory_tells:
    - a brass trie drawer clicks shut when a missing child stops a route
    - the lifted eat flag taps the wooden two-word result tray
  event_effects:
    - event: an explored board letter has no child in the carried trie node
      evidence: pea and rain lack complete orthogonal paths on the exact board
      effect: that route goes dark without exploring deeper cells
    - event: the eat path reaches a trie terminal word
      evidence: adjacent board cells (1,3)e→(1,2)a→(1,1)t spell eat
      effect: eat enters the result tray and its terminal marker clears
  trap: null
```

The two colored threads show separate DFS paths. The shared t tile
is restored between searches, so neither path reuses a marked cell.

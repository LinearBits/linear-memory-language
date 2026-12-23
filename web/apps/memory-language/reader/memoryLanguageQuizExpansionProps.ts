import { cipherQuestion } from './memoryLanguageCipherQuestion';
import type { MemoryLanguageQuizChapter } from './memoryLanguageQuizTypes';

export const QUIZ_EXPANSION_PROP_CHAPTERS: readonly MemoryLanguageQuizChapter[] = [
  {
    id: 'props-of-cabinets-and-chains',
    title: 'Props of cabinets and chains',
    eyebrow: 'Chapter 11 · Cabinet props',
    summary:
      'Tags, hooks, rings and carabiners: the small hardware of maps, lists, landings and stacks.',
    accent: '#c78be8',
    questions: [
      cipherQuestion({
        artKey: 'prop/map-bare-tag-vs-keyed-tag',
        prompt:
          'Two matching boards hang side by side: one hook holds a bare numbered tag, the other holds the same tag with a small pouch tied on beside it. What contrast is shown?',
        hint: 'Both hooks are occupied; the only difference is whether anything hangs beside the tag.',
        imageAlt:
          'Two small wooden tag boards hang side by side on a pale wall. On the left board a single numbered brass-ringed tag hangs alone from its hook; on the right board the same numbered tag hangs with a little drawstring pouch tied on beside it, and both boards are otherwise bare.',
        choices: [
          { id: 'set-vs-map', label: 'One key stored alone, one key with an attached value' },
          { id: 'failed-lookup', label: 'A lookup that found no key at all' },
        ],
        correctChoice: 'set-vs-map',
        explanation:
          'This is the set-versus-map contrast because both hooks hold their tag and the only difference is the pouch of contents tied beside one of them. A failed lookup would require a hook left completely bare with no tag hanging at all. In code, a set keeps the key alone while a map hangs a value on the same key — seen.add(key) versus table[key] = value.',
      }),
      cipherQuestion({
        artKey: 'prop/bare-hook',
        prompt:
          'A single brass hook set in a wooden lattice board holds nothing at all — no tag, no pouch. What does the empty hook say?',
        hint: 'Notice there is no tag at all on the hook, not even a bare one without a pouch.',
        imageAlt:
          'A close view of a wooden lattice board in warm lamplight; a single brass hook set in it is completely empty, with no tag, ring, or pouch hanging from it, and only pale wall shows through the lattice behind it.',
        choices: [
          { id: 'map-miss', label: 'The searched key is missing — the lookup failed' },
          { id: 'bare-key', label: 'A key stored alone, with no attached value' },
        ],
        correctChoice: 'map-miss',
        explanation:
          'This is a miss because the hook is completely empty, so nothing hangs at this spot. A key stored alone would require a bare tag still hanging on the hook without any pouch beside it. In code, key not in table is true and the not-found branch runs.',
      }),
      cipherQuestion({
        artKey: 'prop/queue-two-counters-deque',
        prompt:
          'A roped waiting line runs between two matching wooden service counters, one standing at each end. How can this line be served?',
        hint: 'Count the counters and notice that each end of the rope line can release a person.',
        imageAlt:
          'A straight waiting line marked by brass stanchions and rope runs down a warm hallway floor, and a small wooden service counter stands at each end of it — two matching counters, one at the front and one at the back, each with its own open serving window facing the line.',
        choices: [
          { id: 'deque', label: 'A deque: add and remove at both ends' },
          { id: 'plain-queue', label: 'An ordinary queue: exit at the front only' },
        ],
        correctChoice: 'deque',
        explanation:
          'This is a deque because a service counter stands at both ends of the rope line, so either end can take in or release the next person. An ordinary queue would require a single booth at the front while the rear stays open only for joining. In code, append, appendleft, pop, and popleft all run in constant time on the same container.',
      }),
      cipherQuestion({
        artKey: 'prop/dummy-ring',
        prompt:
          "A plain unmarked steel ring hangs from a wall hook, and the chain's first link is clipped beneath it. What is the ring?",
        hint: 'The ring carries no size or number of its own and hangs above link one, outside the chain.',
        imageAlt:
          'From a sturdy wall hook hangs a plain polished steel ring with no marking, number, or size grading of its own; the first link of a chain is clipped through the bottom of the ring, and the rest of the chain hangs from that link in quiet workshop light.',
        choices: [
          { id: 'dummy-head', label: 'A placeholder head hung before the first real node' },
          { id: 'first-value-node', label: 'The first value-carrying node of the chain' },
        ],
        correctChoice: 'dummy-head',
        explanation:
          'This is a dummy head because the ring is plain and unmarked, encoding no value, and exists only so the first real link has something steady to hang from. The first value-carrying node would require an actual chain link whose size reads as its number rather than a featureless ring. In code, hang a placeholder node in front of the head so insertions and deletions at the front need no special case.',
      }),
      cipherQuestion({
        artKey: 'prop/carabiner-saved-next',
        prompt:
          'While a hanging chain is being reworked, a carabiner on a knotted rope stays clipped to the link just past the open joint. What does the clip preserve?',
        hint: 'The clip grips mid-chain and holds its link only for as long as the rewiring lasts.',
        imageAlt:
          'In a workshop, a hanging chain is mid-repair: one connection stands open while a bright metal carabiner on a short knotted rope stays clipped through the link just past the working point, holding that link steady off to the side until the joint is closed again.',
        choices: [
          { id: 'saved-next', label: 'The next link, saved in a temporary before rewiring' },
          { id: 'dummy-head', label: 'A placeholder head hung before the first link' },
        ],
        correctChoice: 'saved-next',
        explanation:
          'This is the saved next reference because the carabiner temporarily grips the following link so it cannot fall away while the current joint is undone. A placeholder head would require a plain permanent ring hanging above the first link, not a clip holding mid-chain. In code, store next_node = current.next before redirecting current.next during a reversal.',
      }),
      cipherQuestion({
        artKey: 'prop/list-link-size-sorted',
        prompt:
          'Four steel chain links lie in a row, each larger than the one before. What do the growing sizes record?',
        hint: 'Check what kind of object carries each number: pieces made to clip one into another.',
        imageAlt:
          'Four polished steel chain links lie side by side on a plain workbench, arranged left to right from a small link to an extra-large one, each noticeably bigger than its neighbour, with none of them clipped together yet.',
        choices: [
          { id: 'node-values', label: "Each node's value, shown as its link's size" },
          { id: 'array-slots', label: 'A sorted run of array slots' },
        ],
        correctChoice: 'node-values',
        explanation:
          "This is a chain's node values because each carrier is an interlocking link whose physical size is the number it holds, laid out small to large. A sorted run of array slots would require fixed vessels resting in numbered positions rather than links that clip one into the next. In code, once clipped in this order, walking next pointers reads node.val in ascending order — a sorted list.",
      }),
      cipherQuestion({
        artKey: 'prop/rail-end-cap',
        prompt:
          'On a stair landing the handrail stops at a post finished with a smooth ball cap, and nothing continues past it. What does the cap mark?',
        hint: 'The post ends the rail and holds nothing; look for anything stored or continuing beyond it.',
        imageAlt:
          'A quiet wooden stair landing where the handrail runs to a final upright post topped with a smooth ball cap; past the post there is only plain wall and floor, with no further rail, opening, or step continuing beyond it, and nothing hanging on the post itself.',
        choices: [
          { id: 'null-child', label: 'A null child: the branch ends, the call returns' },
          { id: 'node-value', label: 'The value stored at this landing' },
        ],
        correctChoice: 'null-child',
        explanation:
          'This is a null child because the ball-capped post closes off the rail with nothing stored on it and nothing built past it. A stored value would require a wall niche holding a countable pile at this landing rather than a bare terminating post. In code, the check if node is None returns immediately — the base case of the descent.',
      }),
      cipherQuestion({
        artKey: 'prop/landing-niche-value',
        prompt:
          "Set into the landing's wall, a square niche holds a small pile of grey pebbles. What does the pile stand for?",
        hint: 'Something countable is genuinely stored in the recess — the niche is not empty.',
        imageAlt:
          'A square niche recessed into the plaster wall of a stair landing, holding a small tidy pile of smooth grey pebbles; the pebbles are the only objects kept inside the recess.',
        choices: [
          { id: 'node-value', label: 'The value stored at the current node' },
          { id: 'null-child', label: 'A null child: nothing beyond this point' },
        ],
        correctChoice: 'node-value',
        explanation:
          "This is the node's stored value because the niche visibly keeps a countable pile of pebbles right at the landing. A null child would require a bare capped post ending the rail with nothing stored and nothing beyond. In code, read or compare node.val at the current node before choosing where to descend.",
      }),
      cipherQuestion({
        artKey: 'prop/plate-and-lid',
        prompt:
          'A domed lid caps a tall tower of plates, fitting the topmost plate exactly. What is the lid doing?',
        hint: 'The dome pairs off with the newest plate only; nothing pairs with the plates buried below.',
        imageAlt:
          'A tall tower of cream plates rises from a round cork coaster, and resting on the topmost plate sits a single domed metal lid whose rim fits that plate exactly; the lower plates are uncovered and identical, with no other lids anywhere nearby.',
        choices: [
          { id: 'pair-matching', label: 'Matching pairs: each closer claims the newest opener' },
          { id: 'plain-tower', label: 'A plain plate tower: push and pop only' },
        ],
        correctChoice: 'pair-matching',
        explanation:
          'This is pair matching on the tower because the domed lid claims exactly the plate that currently sits on top, the newest one placed. A plain plate tower would require plates alone arriving and leaving with nothing pairing off against the top. In code, when a closing character arrives, pop the top opener and check the two match.',
      }),
      cipherQuestion({
        artKey: 'prop/drag-scuffs',
        prompt:
          'A small pale table has been dragged across the floor to join a big dark table that shows no scuffs at all. What rule moved it?',
        hint: 'Follow the scuff trail: only the smaller table travelled, and the larger never moved at all.',
        imageAlt:
          "A grand dark dining table stands settled in place while a small pale side table has been pulled right up against it; a trail of pale drag scuffs runs across the floorboards behind the small table only, and the big table's legs sit clean with no marks around them.",
        choices: [
          { id: 'union-by-size', label: 'Union by size: the smaller group joins the larger' },
          { id: 'path-compression', label: 'Path compression: members move up beside the head' },
        ],
        correctChoice: 'union-by-size',
        explanation:
          'This is union by size because the drag scuffs trail behind the small pale table alone, showing the smaller side was hauled over while the larger stayed put. Path compression would require seats shifting along one table so far members sit directly beside the head, not a second table arriving. In code, attach the root of the smaller set under the root of the larger whenever two sets union.',
      }),
    ],
  },
  {
    id: 'props-of-boards-and-floors',
    title: 'Props of boards and floors',
    eyebrow: 'Chapter 12 · Board props',
    summary: 'Corkboards, tiles, drawers and spacers: state written onto the surfaces of the room.',
    accent: '#6ee0c8',
    questions: [
      cipherQuestion({
        artKey: 'prop/graph-clusters-components',
        prompt:
          'A corkboard holds three separate huddles of pinned photos, red string linking faces only inside each huddle and never across. What does the board record?',
        hint: 'Count the islands of string; no thread crosses between groups and no photo is turned over.',
        imageAlt:
          'A cork noticeboard on a wooden wall carries three tidy huddles of small pinned photographs. Short runs of red string zigzag between the faces inside each huddle, while wide bare cork separates the huddles and not a single thread crosses the gap between them. Every photo lies face up under warm lamplight.',
        choices: [
          { id: 'connected-components', label: 'Separate connected components' },
          { id: 'visited-set', label: 'A visited set marked by turned-over photos' },
        ],
        correctChoice: 'connected-components',
        explanation:
          'This is a set of connected components because the red string ties photos together only inside each separate huddle and no thread bridges the bare cork between them. A visited set would require photos flipped to their blank backs as the search marks them done. In code, run a search from each unmarked node and count how many separate starts the whole board needs.',
      }),
      cipherQuestion({
        artKey: 'prop/corkboard-photo-flip',
        prompt:
          'On a corkboard, one strung photo still shows its face while its neighbour on the same red string has been turned to its blank back. What does the turned photo mean?',
        hint: 'Everything hangs on one continuous string; the only difference is which photos have been turned over.',
        imageAlt:
          'A small cork noticeboard holds a short run of red string with three pinned photographs along it: a photograph facing outward, a second photograph turned so only its blank grey back shows, and a third photograph facing outward. The string links all three in one continuous line across the cork.',
        choices: [
          { id: 'visited-set', label: 'Already-explored nodes marked as done' },
          { id: 'connected-components', label: 'Separate connected components' },
        ],
        correctChoice: 'visited-set',
        explanation:
          'This is the visited set because the turned photo shows its blank back while still hanging on the same string as its face-up neighbour, recording that this stop is already done. Separate connected components would require several string groups with bare cork between them and no photo turned over. In code, add each node to a seen set on arrival so the traversal never processes it twice.',
      }),
      cipherQuestion({
        artKey: 'prop/edge-list-on-the-desk',
        prompt:
          'A fan of photos lies loose on a desk, each binder clip holding two small prints together as a pair, and nothing is pinned or strung up yet. What form is the input in?',
        hint: 'Each clip joins exactly two photographs into one pairing, and nothing has been pinned or strung up yet.',
        imageAlt:
          'A wooden desk under warm lamplight holds a loose fan of photographs spread like dealt cards. Each pair of prints is held together by its own small binder clip, two photos to a clip, each print showing a single figure. The clipped pairs lie unpinned and unstrung, overlapping casually where they fell on the bare desktop.',
        choices: [
          { id: 'raw-edge-list', label: 'A raw list of pairs to convert first' },
          { id: 'adjacency-ready', label: 'A neighbour map ready to traverse' },
        ],
        correctChoice: 'raw-edge-list',
        explanation:
          "This is the raw edge list because each binder clip joins exactly two photos into one recorded pairing and the clipped pairs lie loose on the desk in no useful order. A neighbour map ready to traverse would require the photos pinned up and strung so every figure's neighbours hang together in one place. In code, loop over the pairs to build a map from each node to its neighbours before any traversal starts.",
      }),
      cipherQuestion({
        artKey: 'prop/skirting-bounds',
        prompt:
          "A chequered floor stops a hand's width short of every wall, held back by a plain continuous wooden skirting strip running the whole perimeter. What does the strip stand for?",
        hint: "The strip is continuous furniture at the floor's edge; nothing in the frame is a palm-sized chip you could carry.",
        imageAlt:
          "A floor of alternating dark and light squares fills a small room, stopping a hand's width short of every wall. A plain continuous wooden skirting strip runs the whole perimeter behind the last row of squares, unbroken at every corner, and a walker's booted foot pauses at the final square, held back at the strip.",
        choices: [
          { id: 'bounds-check', label: 'The out-of-range test at the edge' },
          { id: 'stored-position', label: 'One board square carried as a chip' },
        ],
        correctChoice: 'bounds-check',
        explanation:
          "This is the bounds check because the skirting strip runs the whole perimeter unbroken and every square stops a hand's width short of it, marking exactly where a step would leave the board. A stored position would require a palm-sized chip patterned like the floor, carried in a hand, on a plate, or hung as a tag. In code, test that the row and column stay within range before touching any cell.",
      }),
      cipherQuestion({
        artKey: 'prop/laid-over-tiles',
        prompt:
          'Beside a chequered tile floor sits a loose pile of plain white tiles, unmarked and resting off the board. What are the spares for?',
        hint: 'The spare tiles are blank and rest off the board; no tower holds a marked square on top.',
        imageAlt:
          'A section of floor laid with alternating dark and light tiles, and beside it, clear of the pattern, a casual pile of plain white tiles leaning slightly where they were set down. The spares carry no markings and none of them has been placed onto the patterned floor yet.',
        choices: [
          { id: 'copy-simulation', label: 'Blank material for a working copy' },
          { id: 'explicit-dfs-stack', label: 'Cells piled up waiting to be explored' },
        ],
        correctChoice: 'copy-simulation',
        explanation:
          'This is a working copy because the spare tiles are blank material set beside the board, ready to take the next state without disturbing the original floor. A pile of waiting cells would require marked board squares riding a plate tower, each one naming a spot still to visit. In code, write the next step into a second grid so the current grid stays unchanged while you read it.',
      }),
      cipherQuestion({
        artKey: 'prop/checker-chip-state',
        prompt:
          'A single small chequered chip, pierced by a hole in one corner, sits on its own away from any floor. What does the little chip claim?',
        hint: 'It is one small piece made to be kept or strung, not fresh material for laying.',
        imageAlt:
          'One small square chip patterned in black and white checks rests alone on a plain surface. A neat round hole is drilled through one corner, sized for a string or a hook, and the chip is far too small to patch a floor. Nothing else shares the frame with it.',
        choices: [
          { id: 'stored-position', label: 'One board square carried as a value' },
          { id: 'spare-copy-tile', label: 'A spare blank tile for a working copy' },
        ],
        correctChoice: 'stored-position',
        explanation:
          "This is a stored position because the chip miniaturises one board square and its corner hole lets it be strung, hung, or dropped into any container as a value. A spare copy tile would require a plain blank piece sized to lie flat in the floor's pattern. In code, pack the row and column into one value, such as a tuple or r * cols + c, and keep it in whatever container the walk uses.",
      }),
      cipherQuestion({
        artKey: 'prop/next-cells-plate-tower',
        prompt:
          'A tower of plates stands on a cork mat with a chequered board square riding its top plate, and more marked squares set beside it. What is the tower holding?',
        hint: "A single marked board square rides the tower's top plate and only it is reachable next; the squares beside the base lie spent and discarded.",
        imageAlt:
          "A neat tower of cream plates rises from a round cork mat. On the topmost plate lies a small square marked in black and white checks, and a few spent marked squares lie discarded in a loose group beside the tower's base, each patterned like a piece of floor.",
        choices: [
          { id: 'explicit-dfs-stack', label: 'Cells waiting on an explicit stack' },
          { id: 'copy-simulation', label: 'Spare tiles for a working copy' },
        ],
        correctChoice: 'explicit-dfs-stack',
        explanation:
          'This is an explicit stack of pending cells because marked board squares ride the plate tower and only the top one can be taken next. Spare copy material would require plain blank tiles resting beside a floor with no tower holding them in order. In code, push neighbouring cells onto a stack and pop the most recent one to continue the depth-first walk without recursion.',
      }),
      cipherQuestion({
        artKey: 'prop/drawer-depth-matches-trench',
        prompt:
          "A badger's trench runs three tiles across a chequered floor, and exactly three lettered drawers stand open beside it, one drawer per trenched tile. What does the matching depth track?",
        hint: 'Count the open drawers against the trenched tiles — one drawer per tile of the dig.',
        imageAlt:
          "A badger's freshly dug trench runs three tiles across a chequered floor of dark and light squares. Beside it, a pale wooden cabinet holds lettered drawers nested inside one another, and exactly three stand open in a telescoping line — one open drawer per trenched tile — the innermost drawer hanging out over the tile at the trench's head.",
        choices: [
          { id: 'dfs-with-trie-node', label: 'A floor walk that carries its letter path along' },
          { id: 'plain-trie-lookup', label: 'A word lookup in the drawers alone' },
        ],
        correctChoice: 'dfs-with-trie-node',
        explanation:
          'This is a search that carries its letter path because exactly one drawer stands open for every trenched tile, so each step of the dig opens one drawer deeper. A word lookup alone would require the drawer wall in its own room, with no trench in the floor matching its open depth drawer for tile. In code, pass the current trie child into the recursive grid call so the word path and the walk advance together.',
      }),
      cipherQuestion({
        artKey: 'prop/trie-closed-box-end-of-word',
        prompt:
          'Inside an open drawer, a small pale wooden box rests beside the smaller inner drawers, its lid firmly shut — a real box present in its place. What does it mark?',
        hint: 'The box itself is there; only its shut lid carries the message, not an absence.',
        imageAlt:
          'A pale wooden drawer stands open, and resting on its flat floor beside a row of smaller drawers nested within it sits one small box of pale smooth wood, its close-fitting lid seated firmly shut. The box is whole and clearly present, filling its spot completely, with no gap where it rests.',
        choices: [
          { id: 'end-of-word-flag', label: 'A complete word ends here' },
          { id: 'missing-child', label: 'An empty slot where nothing is stored' },
        ],
        correctChoice: 'end-of-word-flag',
        explanation:
          "This is the end-of-word flag because a real box sits present and shut on the open drawer's floor beside its inner drawers, positively marking that a full word finishes at this spot. A missing value would require the drawer opening onto bare wood with no box and no inner drawers at all. In code, set node.is_end = True at the final letter so lookups can tell a whole word from a mere prefix.",
      }),
      cipherQuestion({
        artKey: 'prop/spacer-blanks',
        prompt:
          'Letter tiles spell out a word on a rack, then a plain grey tile is deliberately set in place before the next word begins. What is the grey tile doing?',
        hint: 'A real tile occupies that spot on purpose; it separates words rather than leaving a hole.',
        imageAlt:
          'A wooden rack holds a row of cream tiles bearing the letters T, H and E, followed by one plain grey tile with no marking, seated snugly in the row where further lettered tiles would continue. Every position on the rack is filled and nothing is missing from the line.',
        choices: [
          { id: 'delimiter', label: 'A separator between words' },
          { id: 'missing-letter', label: 'A missing letter left as an empty slot' },
        ],
        correctChoice: 'delimiter',
        explanation:
          'This is a separator because a real grey tile is placed on purpose between one word and the next, and the rack shows no gap anywhere. A missing letter would require an empty hole in the row where a tile should sit. In code, split the text on the marker character so each word between markers comes out as its own piece.',
      }),
    ],
  },
  {
    id: 'props-of-shelves-and-machines',
    title: 'Props of shelves and machines',
    eyebrow: 'Chapter 13 · Machine props',
    summary:
      'Troughs, flaps, levers and mirrored shelves: the moving parts of streams, heaps and designs.',
    accent: '#f27ba0',
    questions: [
      cipherQuestion({
        artKey: 'prop/board-loose-slat-tray',
        prompt:
          'Five coloured slats lie tossed at random angles in a wooden tray beside the booking board. What does the tray hold?',
        hint: 'Check whether the slats follow any order at all before a single one reaches the board.',
        imageAlt:
          'A shallow wooden tray holds five painted slats in different colours, each lying at its own careless angle so ends cross and overlap with no two aligned; the tray simply waits, and nothing has been lifted out or placed anywhere yet.',
        choices: [
          { id: 'sort-first', label: 'Unsorted input awaiting a sort by start' },
          { id: 'merged-board', label: 'Intervals already merged onto the board' },
        ],
        correctChoice: 'sort-first',
        explanation:
          "This is the unsorted input awaiting its sort because the slats lie at careless crossing angles in a holding tray, not yet placed in any run. Intervals already merged onto the board would require tidy aligned slats slotted into the board's rows with their overlaps combined. In code, call intervals.sort(key=start) before the merging sweep begins.",
      }),
      cipherQuestion({
        artKey: 'prop/stream-k-trough',
        prompt:
          'A grey trough offers exactly three box slots with an exit ramp, and as a new box arrives the oldest slides out. What is the trough keeping?',
        hint: 'Count the slots: the capacity never grows, so something must leave for each arrival.',
        imageAlt:
          "A squat grey metal trough divided into three equal box-sized slots, two of them filled by parcels, while a third parcel tips down a short exit ramp at the trough's open end, making room at the far end for whatever comes next.",
        choices: [
          { id: 'fixed-window', label: 'A fixed-size window of the latest arrivals' },
          { id: 'unbounded-queue', label: 'A queue that keeps every arrival' },
        ],
        correctChoice: 'fixed-window',
        explanation:
          'This is a fixed-size window over the stream because the trough owns exactly three slots and the oldest box must slide down the exit ramp whenever a new one arrives. A queue that keeps every arrival would require the line to grow longer with each box instead of holding a constant three. In code, append the new item and evict the oldest so the buffer always holds the last k.',
      }),
      cipherQuestion({
        artKey: 'prop/peek-flap',
        prompt:
          'A rubber flap curls up inside its metal frame so the slot beneath can be seen, yet nothing rolls forward on the belt. What operation is this?',
        hint: 'The flap only opens a view; watch whether the item actually leaves its slot.',
        imageAlt:
          'A pale rubber flap curls upward inside a riveted metal frame mounted above a short stub of belt, opening a narrow gap that reveals the slot behind it, while the belt itself lies still and nothing has moved past the frame.',
        choices: [
          { id: 'peek', label: 'peek(): read the next item without removing it' },
          { id: 'next', label: 'next(): consume the item and move on' },
        ],
        correctChoice: 'peek',
        explanation:
          "This is peek() because the flap merely lifts to show what sits in the slot while the belt stays still and the item keeps its place. next() would require the flap swinging clear as the item rolls forward off the belt and out of the slot. In code, return the front value without advancing the iterator's position.",
      }),
      cipherQuestion({
        artKey: 'prop/lazy-switch',
        prompt:
          'In an open breaker box, one master toggle sits flipped above two rows of small switches that remain untouched. What does the flip record?',
        hint: 'Only the top toggle has moved; every smaller switch below still waits unchanged.',
        imageAlt:
          'An open grey breaker box on a wall with its door swung aside; a single large master toggle at the top is thrown to one side, wired down to two neat rows of much smaller switches that all still sit in their original positions.',
        choices: [
          {
            id: 'lazy-propagation',
            label: 'A pending update noted at the parent, pushed down later',
          },
          { id: 'eager-update', label: 'Every child updated immediately on the spot' },
        ],
        correctChoice: 'lazy-propagation',
        explanation:
          'This is lazy propagation because only the master toggle has been flipped while the rows of child switches below sit untouched, the change recorded once at the top. Updating every child immediately would require each small switch already thrown to match the master. In code, mark the pending change on the parent node and push it down only when a query or update descends.',
      }),
      cipherQuestion({
        artKey: 'prop/bench-slot-lever-lip',
        prompt:
          'A cream box offers only a slot, one lever, and a small lip tray, while its side panel leans open to show an empty hollow. What do the three fittings claim?',
        hint: 'The panel is only leaned aside for the viewer; every working touch goes through the front fittings.',
        imageAlt:
          'A cream-painted box on a bench carrying a brass slot, a single brass lever, and a shallow brass lip tray along its face; its side panel is lifted away and leaned against it, exposing a plain hollow interior with nothing to grab.',
        choices: [
          { id: 'public-api', label: 'The few public controls callers may use' },
          { id: 'internal-state', label: 'The hidden internal workings callers reach into' },
        ],
        correctChoice: 'public-api',
        explanation:
          'This is the public API because the slot, lever, and lip tray are the only fittings offered for use, and the hollow behind the leaned-open panel gives a caller nothing else to hold. Hidden internal workings for callers would require reachable machinery inside that outside hands are meant to operate. In code, expose a few named methods and keep every helper and field private behind them.',
      }),
      cipherQuestion({
        artKey: 'prop/armful-batch',
        prompt:
          'A boy hugs three stacked boxes in a single armful while more boxes wait behind him on the bench. How is the work being taken?',
        hint: 'Count how many boxes travel in one trip compared with how many wait.',
        imageAlt:
          'A boy leans back slightly to balance three boxes stacked chin-high in his arms, gripping the pile as one load, while several more boxes sit in a patient row on the wooden bench behind him waiting for a later trip.',
        choices: [
          { id: 'batch', label: 'A whole chunk processed per trip' },
          { id: 'one-at-a-time', label: 'One item handled per pass' },
        ],
        correctChoice: 'batch',
        explanation:
          'This is batch processing because three boxes travel together as one armful, so each trip moves a whole chunk of the waiting work. One item handled per pass would require a single box in hand with the rest untouched until the next trip. In code, take items in groups of k and process each group in one pass instead of looping item by item.',
      }),
      cipherQuestion({
        artKey: 'prop/lashed-pair',
        prompt:
          "A paper tag marked 4 is lashed to a gold trophy's handle with rope so the two can only travel together. What does the lashing say?",
        hint: 'The rope means neither piece can move or be stored without the other.',
        imageAlt:
          'A gleaming gold trophy with twin handles stands alone; a small paper tag bearing the number 4 is bound tightly to one handle by several turns of thin rope, knotted so the tag and the trophy cannot be parted.',
        choices: [
          { id: 'pair-as-one', label: 'A value and its label carried as one pair' },
          { id: 'separate-values', label: 'Two items stored in separate places' },
        ],
        correctChoice: 'pair-as-one',
        explanation:
          "This is a pair carried as one value because the rope lashes the tag to the trophy's handle, so the number and the object move, sit, and get stored together. Two items stored in separate places would require the tag hanging on its own board away from the trophy. In code, push the tuple (priority, item) so both parts travel through the structure as one entry.",
      }),
      cipherQuestion({
        artKey: 'prop/two-plate-towers-queue',
        prompt:
          'A plate flies from a tilted tower on one cork mat onto a second tower on another mat. Why pour plates between two towers?',
        hint: 'The pour reverses the order, so the oldest plate ends up on top of the second tower.',
        imageAlt:
          'Two cork mats sit side by side: the left tower of cream plates tilts mid-pour as a single plate arcs through the air toward the shorter right-hand tower, where earlier-thrown plates have already begun to build up.',
        choices: [
          { id: 'two-stack-queue', label: 'A queue built from two stacks by pouring' },
          { id: 'restack', label: 'One stack being tidied back into place' },
        ],
        correctChoice: 'two-stack-queue',
        explanation:
          'This is a queue built from two stacks because plates pour from the in-tower onto the out-tower, reversing their order so the oldest plate becomes the accessible top. One stack being tidied back into place would require the plates returning to the tower they came from in the same order. In code, when the out-stack is empty, pop everything from the in-stack onto it, then serve from the out-stack for first-in-first-out order.',
      }),
      cipherQuestion({
        artKey: 'prop/memo-jars-on-the-works',
        prompt:
          'Three glass jars, each already filled with white contents, sit on a plank directly in front of a nest of brass gears. Why are the jars there?',
        hint: 'The jars are already filled before the gears move; something is consulted first.',
        imageAlt:
          'Three squat glass jars packed with pale filling stand in a row on a rough wooden plank; close behind them, large interlocked brass gears wait motionless, the jars placed squarely between the viewer and the machine.',
        choices: [
          { id: 'memo-lookup', label: 'A memo checked before each recursive call' },
          { id: 'pure-recursion', label: 'Plain recursion recomputing every branch' },
        ],
        correctChoice: 'memo-lookup',
        explanation:
          'This is a memo lookup before the recursive call because the filled jars stand in front of the gears, so stored answers are consulted before the machine is allowed to turn again. Plain recursion recomputing every branch would require bare turning gears with no filled jars waiting in front of them. In code, return memo[key] when it exists and only recurse and store the result when it does not.',
      }),
      cipherQuestion({
        artKey: 'prop/two-mirrored-shelves-median',
        prompt:
          'Two mirrored staircase shelves climb toward one centre post, gold trophies rising the same number of steps on each side. What is the furniture keeping?',
        hint: 'The two sides stay the same size, so the middle is always readable at the post.',
        imageAlt:
          'Two wooden staircase shelves built as mirror images meet at a single centre post; gold trophies stand on the steps of both sides, climbing symmetrically toward the middle so neither wing holds more than the other.',
        choices: [
          { id: 'two-heaps', label: 'Two balanced heaps meeting at the median' },
          { id: 'single-heap', label: 'One heap holding every trophy' },
        ],
        correctChoice: 'two-heaps',
        explanation:
          'This is two balanced heaps because the mirrored shelves hold equal halves that meet at the centre post, so the middle value is always waiting where they join. One heap holding every trophy would require a single staircase with only its topmost step accessible and no meeting point in the middle. In code, keep a max-heap for the lower half and a min-heap for the upper half, rebalancing so their sizes differ by at most one.',
      }),
    ],
  },
];

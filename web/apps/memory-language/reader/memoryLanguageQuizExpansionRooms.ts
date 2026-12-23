import { cipherQuestion } from './memoryLanguageCipherQuestion';
import type { MemoryLanguageQuizChapter } from './memoryLanguageQuizTypes';

export const QUIZ_EXPANSION_ROOM_CHAPTERS: readonly MemoryLanguageQuizChapter[] = [
  {
    id: 'helper-steps-and-rooms',
    title: 'Helper steps and working rooms',
    eyebrow: 'Chapter 8 · Helpers and rooms',
    summary:
      'Subordinate steps drawn into the data, then the first rooms: read the structure off the walls.',
    accent: '#79cfa0',
    questions: [
      cipherQuestion({
        artKey: 'modifier/reversal',
        prompt:
          'Buffer shows A B C D on the upper rail and D C B A below it. Every letter stays upright. What helper step is this?',
        hint: 'The positions change from one end of the sequence to the other; no walker retraces a failed path.',
        imageAlt:
          'Buffer works beside two rails of upright wooden letter tiles. The upper rail reads A B C D; the lower rail reads D C B A.',
        choices: [
          { id: 'reversal', label: 'Reverse the sequence in place' },
          { id: 'failed-backtrack', label: 'A failed backtracking branch' },
        ],
        correctChoice: 'reversal',
        explanation:
          'This is a sequence reversal because the order A B C D becomes D C B A while each letter remains upright. A failed backtracking branch would require a figure walking back empty-handed along a path it tried. In code, swap elements from both ends toward the middle or read the sequence from the back.',
      }),
      cipherQuestion({
        artKey: 'modifier/running-total-or-prefix-accumulation',
        prompt:
          'A jug with graduated level marks fills drop by drop as it is carried along a row of numbered bins, its level only rising. What helper step does the vessel infer?',
        hint: 'Watch the marked level climb as the vessel moves forward; nothing here is being handed back to anyone.',
        imageAlt:
          'A glass measuring jug with moulded level marks held above a straight row of small numbered bins, drops falling in so the level creeps upward, while a half-filled twin jug stands waiting at the far end of the row.',
        choices: [
          { id: 'running-total', label: 'A running total carried forward' },
          { id: 'returned-basket', label: "A subproblem's result returned in a basket" },
        ],
        correctChoice: 'running-total',
        explanation:
          "This is a running total because the graduated jug keeps its level and rises a little over every bin it passes along the row. A returned subproblem result would require a laughing bearer holding a basket out at arm's length, not a marked measuring vessel that only accumulates. In code, carry total += x through the scan, storing each level if the accumulated row is needed later.",
      }),
      cipherQuestion({
        artKey: 'modifier/duplicate-detection',
        prompt:
          'Tya finds two jars with identical blue stripes on the table beside one orange jar and a rail of switches. What does the matching pair announce?',
        hint: 'The message is carried by the exact twins, not by the one jar that merely looks different.',
        imageAlt:
          'Tya stands at a table with two matching blue-striped jars and one orange jar; a rail of small switches sits in the foreground.',
        choices: [
          { id: 'seen-hit', label: 'A seen-set hit: this value appeared before' },
          { id: 'oddity', label: "The room's oddity: one strange standout" },
        ],
        correctChoice: 'seen-hit',
        explanation:
          "This is a seen-set hit because the two blue-striped jars are exact twins, the same value turning up a second time. The room's oddity would require one unlike item to carry the message; here that is the orange jar. In code, test if x in seen before inserting, and act when the membership check comes back true.",
      }),
      cipherQuestion({
        artKey: 'setting/pantry-run',
        prompt:
          'Six identical lidded bins stand in one straight row and lids are lifted at several different positions along it. Which structure is the room itself?',
        hint: 'Any lid, even one in the middle, opens directly; nothing waits to be served from a front.',
        imageAlt:
          'A straight run of six matching wooden bins set side by side on the floor, each with its own hinged lid, several lids propped open at scattered positions while the others stay shut.',
        choices: [
          { id: 'array', label: 'Array / list' },
          { id: 'queue', label: 'Queue' },
        ],
        correctChoice: 'array',
        explanation:
          'This is an array because the room is one straight run of identical bins and any lid, even mid-row, lifts directly. A queue would require a roped lane with a separate rear entrance and a front booth where only the earliest arrival is served. In code, keep values in adjacent slots and read or write any position straight by its index.',
      }),
      cipherQuestion({
        artKey: 'setting/compositor-bench',
        prompt:
          'A long bench rail holds tiles reading c, b, a, e, b in one row beside a flat type case. Which structure is this workbench?',
        hint: 'Every tile carries exactly one letter and the row reads in order like a word.',
        imageAlt:
          'A long dark wooden bench holding a rail of small square tiles marked c, b, a, e, b in a single row, a shallow flat case of spare tiles beside it and a stool pulled up to the bench.',
        choices: [
          { id: 'string', label: 'String' },
          { id: 'array', label: 'Array / list' },
        ],
        correctChoice: 'string',
        explanation:
          'This is a string because every tile on the rail carries a single letter and the row reads in order like text. An array would require a run of identical bins that could hold anything, not lettered tiles on a type rail. In code, treat the value as an ordered sequence of characters read and indexed by position.',
      }),
      cipherQuestion({
        artKey: 'setting/key-cabinet',
        prompt:
          'A wooden rack of many identical brass hooks holds numbered tags on some hooks while other hooks hang bare. Which structure is the cabinet?',
        hint: "A tag's number names its own hook directly, and a bare hook means the number was never stored.",
        imageAlt:
          'A wooden rack of rails carrying many matching brass hooks, numbered tags hanging on some of the hooks while the other hooks are left bare.',
        choices: [
          { id: 'hash-map', label: 'Hash map / set' },
          { id: 'array', label: 'Array / list' },
        ],
        correctChoice: 'hash-map',
        explanation:
          "This is a hash map because each numbered tag hangs on the one hook its number names, and a bare hook shows a number that was never stored. An array would require one straight run of identical bins where a value's slot says nothing about the value itself, so finding whether a number was ever stored means walking the row bin by bin. In code, store and fetch each value directly by its key instead of scanning for it.",
      }),
      cipherQuestion({
        artKey: 'setting/chain-workshop',
        prompt:
          'Several iron chains hang from beams, with each link connected only to the next. Which structure do the chains model?',
        hint: 'A link holds nothing but its neighbour; the only way to a far link is through every link before it.',
        imageAlt:
          'Several iron chains hang from beams, each metal link connecting to the next in one continuous sequence.',
        choices: [
          { id: 'linked-list', label: 'Linked list' },
          { id: 'array', label: 'Array / list' },
        ],
        correctChoice: 'linked-list',
        explanation:
          'This is a linked list because each link connects to the next, so a far link is reached only by following the chain through every link before it. An array would require a rack of side-by-side bins where any position opens directly. In code, give each node a value and a next reference and walk the nodes one hop at a time.',
      }),
      cipherQuestion({
        artKey: 'setting/detective-corkboard',
        prompt:
          'Pinned portrait photos on a corkboard are joined by taut red string running in every direction between them. Which structure is the case room?',
        hint: 'The strings cross and loop freely between photos; no photo sits above the others as a single parent.',
        imageAlt:
          'A corkboard holds portrait photos joined by taut red strings that run between the pictures in many directions.',
        choices: [
          { id: 'graph', label: 'Graph' },
          { id: 'tree', label: 'Tree' },
        ],
        correctChoice: 'graph',
        explanation:
          'This is a graph because the strings join photos in any direction, crossing and looping with no single photo set above the rest. A tree would require every photo hanging beneath exactly one parent with branches that never link back across. In code, keep an adjacency list mapping each node to all of its neighbours.',
      }),
      cipherQuestion({
        artKey: 'setting/tiled-floor',
        prompt:
          'A wooden-framed floor of black and cream tiles runs in neat rows and columns with nothing standing on any tile. Which structure is the floor?',
        hint: 'Every cell lies open and reachable; no walls stand on the tiles to close a path.',
        imageAlt:
          'A flat wooden-framed floor laid with alternating black and cream tiles in straight rows and columns, the whole surface bare and open with nothing built or standing on any tile.',
        choices: [
          { id: 'grid', label: 'Grid / matrix' },
          { id: 'maze', label: 'Maze' },
        ],
        correctChoice: 'grid',
        explanation:
          'This is a grid because the floor is an open field of tiles in straight rows and columns with nothing standing on any cell. A maze would require waist-high walls planted over the tiles, closing corridors and leaving dead ends. In code, address each cell as matrix[row][col] and step between neighbours by row and column offsets.',
      }),
      cipherQuestion({
        artKey: 'setting/partition-maze',
        prompt:
          'Waist-high cream walls with wooden caps stand on a checkered tile base, carving turning corridors and visible dead ends. Which structure is the room?',
        hint: 'The standing walls, not the tiles beneath them, carry the meaning: some paths close, one plan reads from above.',
        imageAlt:
          'A square arrangement of waist-high cream partition walls topped with wooden caps, standing on a base of checkered tiles, the corridors between the walls turning and several passages closing before they reach anywhere, the whole plan readable from above.',
        choices: [
          { id: 'maze', label: 'Maze' },
          { id: 'grid', label: 'Grid / matrix' },
        ],
        correctChoice: 'maze',
        explanation:
          'This is a maze because waist-high walls stand on the checkered base, carving corridors that turn and close in visible dead ends. A plain grid would require the tiles left bare, every cell open with nothing built on the floor. In code, mark cells open or blocked and search onward only through the passable neighbours.',
      }),
    ],
  },
  {
    id: 'rooms-of-record',
    title: 'Rooms of record and machines',
    eyebrow: 'Chapter 9 · Rooms of record',
    summary: 'Shelves, boards, conveyors, panels and benches: the structures that keep the score.',
    accent: '#5fb2e8',
    questions: [
      cipherQuestion({
        artKey: 'setting/trophy-shelf',
        prompt:
          'A stepped shelf keeps its biggest gold trophy in the tallest top cubby, and a metal bin waits beside it for whichever trophy loses its slot when a newcomer arrives. Which structure is this room?',
        hint: 'Watch the shape and the bin: a vertical shelf whose top slot is the only one ever served, with a bin waiting for whatever loses its place.',
        imageAlt:
          'A stepped wooden shelf of three cubbies rises like a podium, the tallest cubby holding the biggest gold trophy while smaller trophies sit lower down the steps, and a plain metal bin stands beside the shelf, waiting to catch whichever trophy is nudged off when a newcomer takes its place.',
        choices: [
          { id: 'heap', label: 'Heap (priority queue)' },
          { id: 'sorted-shelf', label: 'A fully sorted shelf' },
        ],
        correctChoice: 'heap',
        explanation:
          'This is a heap because the shelf exists to serve its top slot: the biggest trophy sits highest, only the top is ever lifted off, and the bin waits to catch whichever trophy loses its place when a newcomer is ranked in. A fully sorted shelf would require a plain readable row you could take from anywhere, with no watched top slot, no bin waiting for a loser when a newcomer arrives, and no rule that only the top is ever served. In code, push items freely and pop only the top, restoring just the top-most guarantee after each change.',
      }),
      cipherQuestion({
        artKey: 'setting/hotel-booking-board',
        prompt:
          "Coloured bars of different lengths lie along a plank board's ledges, each bar stretching a different distance along its ledge, with key tags hanging near a brass rod. What does this room store?",
        hint: 'Watch the widths: every bar covers a start and an end, not a single spot for a single key.',
        imageAlt:
          "A flat plank board carries rows of ledges; coloured wooden bars of clearly different lengths rest along the ledges, each covering a longer or shorter stretch of its row, while a brass rod and a few key tags hang at the board's side.",
        choices: [
          { id: 'intervals', label: 'Intervals — booked start-to-end spans' },
          { id: 'hash-map', label: 'A hash map of keys and hooks' },
        ],
        correctChoice: 'intervals',
        explanation:
          'This is an interval board because each coloured bar runs from where it starts to where it ends along its ledge, so every entry on a ledge is a span with a width. A hash map would require a free-standing rack of identical hooks, one tag per hook, with no board behind them and nothing spanning a distance. In code, keep pairs of start and end values and check bars for overlap before placing a new one.',
      }),
      cipherQuestion({
        artKey: 'setting/conveyor-slot',
        prompt:
          'Parcels emerge one after another from a wall opening onto a moving belt. What kind of data does this room carry?',
        hint: 'Each arrival passes the observer in order; the belt offers no way to revisit earlier parcels.',
        imageAlt:
          'A grey conveyor belt carries three plain parcels out of a wall opening in sequence, with the first parcel already farther along the belt.',
        choices: [
          { id: 'stream', label: 'A stream — items seen once as they pass' },
          { id: 'queue', label: 'A queue holding everyone until served' },
        ],
        correctChoice: 'stream',
        explanation:
          'This is a stream because parcels arrive on the moving belt one at a time and pass out of view; earlier arrivals are not available to revisit. A queue would require a held line where each waiting item stays until it is served from the front. In code, process each element as it arrives, keep only a small running summary, and never expect to revisit the whole input.',
      }),
      cipherQuestion({
        artKey: 'setting/gear-machine',
        prompt:
          'Inside a wall cabinet, a big brass gear marked 10 meshes down through 5 to 1, each wheel turning the next smaller one. What does this working machine encode?',
        hint: 'Every gear repeats the same job on a smaller wheel, and the tiny 1 gear is where the turning stops.',
        imageAlt:
          'An open wooden cabinet set into a stone wall reveals working brass machinery: a large gear stamped 10 meshes into a middle gear stamped 5, which meshes into a small gear stamped 1, each wheel visibly driving the next smaller wheel while the cabinet doors stand open and no hands reach inside.',
        choices: [
          { id: 'recursion', label: 'Recursion — the call stack turning' },
          { id: 'design-system', label: 'A system being designed on a bench' },
        ],
        correctChoice: 'recursion',
        explanation:
          'This is recursion because each gear performs the same turning job on a visibly smaller gear, and the smallest wheel marked 1 is the stopping case. A designed system would require the machine opened on a workbench with hands inside it and its few outer controls laid out for inspection. In code, the function calls itself on a smaller input until the base case at size one returns.',
      }),
      cipherQuestion({
        artKey: 'setting/lantern-corridors',
        prompt:
          'Three doorways open off one stone junction and each corridor hangs its own lantern, some glowing nearer and brighter than others. What kind of map is this room?',
        hint: 'Each doorway carries its own lamp: the corridors are not equal, and the light prices every step.',
        imageAlt:
          'A cutaway room shows a stone-floored junction where three arched doorways meet; each corridor beyond hangs its own brass lantern, one close and bright, the others receding with dimmer light, so every doorway advertises a different depth of glow from the same hub.',
        choices: [
          { id: 'weighted-graph', label: 'A weighted map — corridors with costs' },
          { id: 'maze', label: 'A maze of equal passages' },
        ],
        correctChoice: 'weighted-graph',
        explanation:
          'This is a weighted map because every corridor off the junction carries its own lantern and its own depth of light, so each doorway has a different price. A maze would require low anonymous walls, dead ends, and passages that all cost the same single step. In code, store each edge with its own weight and pick the next move by cheapest known total, not by door count.',
      }),
      cipherQuestion({
        artKey: 'setting/breaker-panel',
        prompt:
          'An open wall panel tiers its switches — one big, then two, then four — and one throw of an upper switch controls everything wired beneath it. Which structure is the panel?',
        hint: 'The upper switches are not just parents: each one acts on the whole stretch of small switches below it in a single throw.',
        imageAlt:
          'A grey metal panel stands open on a wall showing tiers of switches in three sizes: one large switch at the top, two medium switches beneath it, and four small switches along the bottom, with wiring that runs from each upper switch down to the whole group of smaller switches it governs.',
        choices: [
          { id: 'segment-tree', label: 'A segment tree — one switch per span' },
          { id: 'plain-tree', label: 'An ordinary parent–child tree' },
        ],
        correctChoice: 'segment-tree',
        explanation:
          'This is a segment tree because each upper switch commands the entire stretch of switches beneath it, so one throw answers for a whole span at once. An ordinary tree would require parent-and-child connections alone, with no single control acting over a full block of leaves. In code, each node stores an aggregate for its span so a range query or update touches only a few covering nodes.',
      }),
      cipherQuestion({
        artKey: 'setting/workshop-bench',
        prompt:
          'A cream machine sits open on a workbench: outside, just a slot, a lever and a tray; inside, hands arrange plates and tags to serve them. What kind of room is this?',
        hint: 'Read the bench, the opened panel, and the few outer controls: the room is about choosing the parts, not running them.',
        imageAlt:
          'A cream-coloured machine box stands open on a sturdy wooden workbench; its outer face offers only a narrow slot, a single lever and a shallow tray, while the removed panel reveals tidy plates and small tags inside, a pair of hands resting among them, arranging the parts to serve those few outside controls.',
        choices: [
          { id: 'design-room', label: 'A design room — parts chosen to serve a few controls' },
          { id: 'recursion', label: 'Recursion — nested self-similar gears' },
        ],
        correctChoice: 'design-room',
        explanation:
          'This is a design room because the machine sits opened on the bench with hands arranging its inner plates and tags to serve the few outer controls — the slot, lever and tray. Recursion would require working self-similar gears, each wheel driving a visibly smaller one down to a smallest stopping wheel. In code, expose a small public interface and choose the private structures behind it before any algorithm runs.',
      }),
      cipherQuestion({
        artKey: 'prop/cross-empty-slot',
        prompt:
          "Between two bins that each hold a block, the middle lidded bin stands open and empty with nothing in anyone's hands. What does that empty slot claim?",
        hint: 'Check for a carrier: no hand or arm holds the missing block anywhere, so nothing is merely in transit.',
        imageAlt:
          'Three lidded wooden bins sit in a row on a flat board; the left and right bins each hold a single solid block, while the middle bin stands open and completely empty, and no figure, hand or held object appears anywhere around the row.',
        choices: [
          { id: 'missing-value', label: 'None — a genuinely missing value' },
          { id: 'swap-temp', label: 'The temp slot of an in-place swap' },
        ],
        correctChoice: 'missing-value',
        explanation:
          "This is a missing value because the middle bin is simply empty between two full neighbours and no one is holding the absent block. A swap's temporary would require a carrier caught mid-move, one block held under an arm while its bin briefly stands empty. In code, the slot reads as None or null, so guard with a check before using it.",
      }),
    ],
  },
  {
    id: 'props-of-the-run',
    title: 'Props of the run',
    eyebrow: 'Chapter 10 · Run props',
    summary: 'Pegs, lids, vessels and racks along the pantry run and the letter rail.',
    accent: '#e8a13e',
    questions: [
      cipherQuestion({
        artKey: 'prop/adjacent-hands',
        prompt:
          'A boy rests one hand on each of two touching boxes numbered 3 and 4 in the same row. What is he checking?',
        hint: 'Mind the distance between his hands: the two boxes share an edge.',
        imageAlt:
          'A boy stands square to a row of numbered boxes and lays one palm flat on the box marked 3 and the other palm on the box marked 4; the two boxes sit directly against each other, and his hands span nothing wider than that touching pair.',
        choices: [
          { id: 'adjacent-pair', label: 'A comparison of each neighbouring pair in turn' },
          { id: 'two-ends', label: 'Two far-apart positions closing toward each other' },
        ],
        correctChoice: 'adjacent-pair',
        explanation:
          'This is an adjacent-pair comparison because his hands rest on two boxes that touch, weighing each neighbour against the next. Two far-apart positions closing inward would require his hands at opposite ends of the row with untouched boxes between them. In code, compare a[i] with a[i + 1] as the loop walks the row.',
      }),
      cipherQuestion({
        artKey: 'prop/under-arm-temp',
        prompt:
          'A boy pins one block under his arm while lifting a second block out of a bin, right beside an emptied bin. What is the tucked block?',
        hint: 'The tucked block is not leaving the room; it is bound for the very bin the other block is being lifted out of.',
        imageAlt:
          'A boy clamps a single wooden block under one arm while his hands lift another block up out of an open bin; the bin directly beside it sits empty, and both bins stay side by side in the same row.',
        choices: [
          { id: 'swap-temp', label: 'A value held briefly so two slots can trade places' },
          { id: 'output-carry', label: 'A result being carried off to a separate output pile' },
        ],
        correctChoice: 'swap-temp',
        explanation:
          'This is the temporary of an in-place swap because the tucked block stays beside the two bins, headed for the slot the lifted block is vacating, while the emptied bin takes the lifted block. A result carried to an output pile would require the boy walking the block away toward a separate surface. In code, write temp = a[i]; a[i] = a[j]; a[j] = temp.',
      }),
      cipherQuestion({
        artKey: 'prop/output-bench',
        prompt:
          'Wooden blocks lie in a neat row on one end of a plain trestle bench that stands apart from the storage row. What is the bench for?',
        hint: 'The blocks rest on their own second surface, away from where the originals live.',
        imageAlt:
          'A plain trestle bench stands on its own, and three wooden blocks are set in a tidy row along one end of it, with open space left beside them; no bins or shelves touch the bench, so whatever is placed here has been moved onto a clean separate surface and laid down in order.',
        choices: [
          { id: 'result-collection', label: 'A separate result collection being appended to' },
          { id: 'in-place-edit', label: 'The input row being edited in place' },
        ],
        correctChoice: 'result-collection',
        explanation:
          'This is a growing result collection because finished blocks are laid in order on their own bench, leaving space for the next one at the end. In-place editing would require the blocks rearranged inside their original bins with no second surface at all. In code, append each kept or transformed value to a new output array instead of overwriting the input.',
      }),
      cipherQuestion({
        artKey: 'prop/open-lids-behind',
        prompt:
          'Along a wall row of orange bins, the first three lids are flipped open and every later lid is still shut. What does the open stretch mark?',
        hint: 'Nothing is held up in triumph; the open lids form one unbroken front of finished work.',
        imageAlt:
          'A straight row of orange bins runs along a wall; the first three bins have their lids flipped fully open in a continuous run, while every bin after them remains shut, and no hands, held blocks, or figures interrupt the quiet boundary between opened and unopened.',
        choices: [
          { id: 'processed-prefix', label: 'The processed part of the row so far' },
          { id: 'early-stop', label: 'An early stop after the target was found' },
        ],
        correctChoice: 'processed-prefix',
        explanation:
          'This is the processed prefix of the row because a contiguous run of opened lids simply marks how far the walk has already reached. An early stop after a find would require a held block raised beside the last open bin, ending the search for good. In code, everything before index i has been handled and everything from i onward has not.',
      }),
      cipherQuestion({
        artKey: 'prop/lidded-run-ahead',
        prompt:
          'Beside three opened bins a boy raises a single block in his hand, and every bin ahead of him keeps its lid on. What just happened?',
        hint: 'The raised block is the point: the shut lids ahead will now never be opened.',
        imageAlt:
          'A boy stands beside a row of bins holding one wooden block triumphantly up in his hand; the three bins behind him have open lids, while the bins stretching ahead of him all keep their lids firmly shut, untouched by his walk.',
        choices: [
          { id: 'break-on-found', label: 'Break out of the loop the moment the target is found' },
          { id: 'processed-prefix', label: 'Only the processed stretch of an ongoing walk' },
        ],
        correctChoice: 'break-on-found',
        explanation:
          'This is an early break because the raised block shows the search has its answer, so the lidded bins ahead will never be opened. A mere processed prefix would require an empty-handed walker whose front of open lids keeps advancing. In code, return or break as soon as the match is found instead of finishing the loop.',
      }),
      cipherQuestion({
        artKey: 'prop/skipped-lid',
        prompt:
          'A boy walks a row of bins opening lids, yet one lid in the middle stays shut while bins past it stand open again. What happened at the shut bin?',
        hint: 'Check what happens after the shut lid: the walk clearly carried on past it.',
        imageAlt:
          'A boy moves along a row of wooden bins lifting lids as he goes; most bins stand open, but one bin in the middle keeps its lid closed while the bins on both sides of it are already open, showing his walk passed over that single bin and kept going.',
        choices: [
          {
            id: 'conditional-skip',
            label: 'A conditional skip that moves straight to the next item',
          },
          { id: 'break-stop', label: 'A break that ends the walk at that bin' },
        ],
        correctChoice: 'conditional-skip',
        explanation:
          'This is a conditional skip because the single shut lid sits between opened bins, so the walk passed over that one item and carried on. A break would require every lid after the shut bin to stay closed with the walk finished there. In code, use continue to jump to the next iteration when the current item fails the condition.',
      }),
      cipherQuestion({
        artKey: 'prop/prefix-vessel-row',
        prompt:
          'Seven jars stand on one shelf, each filled a little higher than the jar to its left, above a row of card boxes. What does the rising row keep?',
        hint: 'Every intermediate level is kept in its own jar rather than one jar being refilled.',
        imageAlt:
          'Seven glass jars stand in a single line on a shelf, their fill levels climbing steadily from the low jar at the left end to the fullest jar at the right, and beneath the shelf a matching row of card boxes sits in the same order.',
        choices: [
          { id: 'stored-prefix-row', label: 'A stored row of running totals, one per position' },
          { id: 'single-running-vessel', label: 'A single running-total vessel' },
        ],
        correctChoice: 'stored-prefix-row',
        explanation:
          'This is a stored prefix-sum row because every jar keeps its own intermediate level, one preserved total above each box in order. A single running vessel would require one jar alone being topped up as the walk moves along the boxes. In code, build prefix[i] = prefix[i - 1] + a[i] once, then answer range sums by subtracting two entries.',
      }),
      cipherQuestion({
        artKey: 'prop/two-end-vessels',
        prompt:
          'Two ringed glass jugs face opposite directions, one nearly full while the other has barely started. What do the opposed jugs mean?',
        hint: 'Count the vessels and note their opposite facing and their opposite progress.',
        imageAlt:
          'Two matching glass jugs marked with level rings stand together facing opposite ways; the jug turned one direction is filled almost to its top ring, while the jug turned the other way holds only a shallow first pour.',
        choices: [
          { id: 'two-end-passes', label: 'Two running totals built from opposite ends' },
          { id: 'stored-total-row', label: 'A whole shelf of stored totals, one per position' },
        ],
        correctChoice: 'two-end-passes',
        explanation:
          'This is two accumulating passes from opposite ends because exactly two vessels face away from each other, one pass nearly done and the other just begun. A whole shelf of stored totals would require one vessel per position lined up in a single rising direction. In code, fill left[i] from the front and right[i] from the back, then combine both at each index.',
      }),
      cipherQuestion({
        artKey: 'prop/lazy-susan-ring-buffer',
        prompt:
          'Small trays sit in a closed circle on a round turntable, a few holding blocks, with one marker peg fixed at the rim. How does this storage work?',
        hint: 'The circle has no open end; the marker shows where the front currently sits as trays are reused.',
        imageAlt:
          'A round wooden turntable carries a complete circle of small trays around its edge, several trays holding a single block and the rest empty, while one peg stands fixed at the rim like a signpost marking the current tray; the circle closes on itself with no first or last tray.',
        choices: [
          { id: 'ring-wraparound', label: 'A fixed ring reused with wrap-around positions' },
          { id: 'growing-line', label: 'A straight waiting line that keeps growing' },
        ],
        correctChoice: 'ring-wraparound',
        explanation:
          'This is a circular buffer because the trays form a closed ring where the front travels around and old trays are reused once cleared. A straight growing line would require an open-ended row with a separate back for arrivals and front for departures. In code, address slot (head + i) % capacity so positions wrap instead of extending.',
      }),
      cipherQuestion({
        artKey: 'prop/pigeonhole-bucket-rack',
        prompt:
          'A row of open cubbies stands on a plinth: one cubby is piled with cubes, one holds a single cube, and the rest sit empty. How are things being filed?',
        hint: 'No cubby wears a tag; where a cube goes is decided by position alone.',
        imageAlt:
          'A long rack of identical open cubbies stands in one row on a plinth; one cubby holds a tall pile of small cubes, another holds a single cube, and the remaining cubbies stand empty, with no labels, tags, or pouches anywhere on the woodwork.',
        choices: [
          { id: 'index-by-value', label: 'Buckets addressed directly by a value or count' },
          { id: 'keyed-map', label: 'A keyed map of labelled pouches' },
        ],
        correctChoice: 'index-by-value',
        explanation:
          "This is index-by-value bucketing because the bare consecutive cubbies carry no labels, so a cube's home is chosen by its number alone. A keyed map would require tags or pouches naming each slot before anything could be filed under them. In code, place each item at bucket[value] or bucket[count] and read the rack in order.",
      }),
      cipherQuestion({
        artKey: 'prop/high-water-peg',
        prompt:
          'A dark peg sits partway up a vertical slot in a tall wooden post, with empty track above it. What does the peg record?',
        hint: 'The peg sits on a height scale, not on the row itself, and it climbs only when something taller beats it.',
        imageAlt:
          'A tall wooden post stands upright with a narrow vertical slot cut down its face, and a single dark peg is fixed partway up the slot with empty track above and below it. The post rises beside a run of storage bins.',
        choices: [
          { id: 'best-so-far', label: 'A best-so-far record that only moves when beaten' },
          { id: 'loop-position', label: "A marker for the loop's current position" },
        ],
        correctChoice: 'best-so-far',
        explanation:
          'This is a best-so-far record because the peg sits at a level on a vertical measuring slot and only climbs when a new value passes it. A current-position marker would require the peg travelling along the row of bins, advancing one place per step. In code, keep best = max(best, current) updated inside the loop.',
      }),
      cipherQuestion({
        artKey: 'prop/string-type-case',
        prompt:
          'A dark wooden case is built as a fixed grid of square compartments; a few hold small piles of white tiles and the rest sit empty. How are counts being kept?',
        hint: 'The compartments are carved in advance and stay put even when empty.',
        imageAlt:
          'A dark wooden case lies open, divided into a fixed grid of identical square compartments built into the wood itself; a few compartments hold neat little piles of white tiles while most stand empty, yet every compartment exists whether or not anything is in it.',
        choices: [
          { id: 'frequency-array', label: 'A fixed-size frequency array indexed by character' },
          { id: 'hash-map', label: 'A growable hash map of counts' },
        ],
        correctChoice: 'frequency-array',
        explanation:
          "This is a fixed-size frequency array because every compartment is built into the case in advance and empty slots still exist. A growable hash map would require pouches or tags added one by one only when a new key first appears. In code, declare int counts[26] and increment counts[ch - 'a'] for each character.",
      }),
    ],
  },
];

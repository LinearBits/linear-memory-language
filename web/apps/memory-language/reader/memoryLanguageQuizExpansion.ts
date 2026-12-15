import { cipherQuestion } from './memoryLanguageCipherQuestion';
import { MEMORY_LANGUAGE_QUIZ_MOVED_CORE_QUESTIONS } from './memoryLanguageQuizCore';
import type { MemoryLanguageQuizChapter } from './memoryLanguageQuizTypes';

/**
 * Chapters 6–13 of the quiz path: picture quizzes for the remaining
 * beacons, modifiers, rooms and props, authored against the grammar showcase.
 * Inference cues add chapter 14 in `memoryLanguageQuizInferences.ts`.
 *
 * Every question here claims its scene through `artKey`; the image path
 * resolves to the published sheet so the quiz shows the whole room, not the
 * tight 4:3 hero crop. Chapter question counts stay even so the quiz
 * dialog's two-up spreads never straddle a chapter.
 */
export const MEMORY_LANGUAGE_QUIZ_EXPANSION_CHAPTERS: readonly MemoryLanguageQuizChapter[] = [
  {
    id: 'paradigm-signs',
    title: 'Read the strategy signs',
    eyebrow: 'Chapter 6 · Paradigm signs',
    summary: 'Name the strategy from helpers, sheets, baskets, barriers, and machines.',
    accent: '#f2917a',
    questions: [
      MEMORY_LANGUAGE_QUIZ_MOVED_CORE_QUESTIONS.minions,
      cipherQuestion({
        artKey: 'beacon/minion-basket',
        prompt:
          "A laughing helper strides in holding out a full basket of nuts at arm's length. What does the basket he carries stand for?",
        hint: 'The basket arrives already full and delivered in one piece, not filling gradually.',
        imageAlt:
          "A small boy mid-stride with an open-mouthed laugh carries a woven basket piled with nuts, holding it out in both hands at arm's length as he walks toward the centre of the room, chin up and weight forward on his front foot.",
        choices: [
          { id: 'returned-result', label: "A subproblem's returned result, ready to combine" },
          { id: 'running-total', label: 'One running-total vessel filling as it counts' },
        ],
        correctChoice: 'returned-result',
        explanation:
          "This is a subproblem's returned result because the laughing carrier arrives with the basket already full, delivered whole for the waiting combiner. A running-total vessel would require a measuring cup or graduated tank filling gradually as items are counted in one by one. In code, a recursive call returns its computed value to the caller that combines it.",
      }),
      cipherQuestion({
        artKey: 'beacon/rolled-sheet',
        prompt:
          'Tya keeps two values on one clipboard while an earlier sheet drops into the bin at her boot. What does discarding the earlier sheet mean?',
        hint: 'Watch where every earlier sheet ends up once a newer value replaces it.',
        imageAlt:
          'Tya has a compact head and upper torso above an enlarged lower body. She holds a clipboard with two numerals, one above the other, and drops an unmarked torn page into a bin; no table or row of old answers remains.',
        choices: [
          { id: 'rolled-state', label: 'Keep only the live DP values; discard old rows' },
          { id: 'memo-table', label: 'A retained memo table of every solved answer' },
        ],
        correctChoice: 'rolled-state',
        explanation:
          'This is rolled-state bottom-up DP because the enlarged lower body marks building from earlier answers, while the two retained values and discarded blank pages show that the full table is not kept. A retained memo table would require earlier answers kept consultable instead of discarded. In code, initialize the base values and advance prev and curr from the recurrence using O(1) auxiliary space.',
      }),
      cipherQuestion({
        artKey: 'beacon/barrier',
        prompt:
          'A striped bar rests across a sawhorse at the mouth of a passage and the ground beyond it is untouched. What does the blocked entrance mean?',
        hint: 'Check the ground past the bar for footprints; nobody has ever walked there.',
        imageAlt:
          'A wooden sawhorse carrying a yellow-and-black striped bar stands square across the entrance to a passage, seen front-on; the floor beyond the bar is clean and unmarked, with no footprints leading in or out of the blocked opening.',
        choices: [
          { id: 'pruning', label: 'Pruning: the branch is cut before it is entered' },
          { id: 'backtracking', label: 'A failed branch undone after walking it' },
        ],
        correctChoice: 'pruning',
        explanation:
          'This is pruning because the striped bar blocks the passage while the ground beyond stays unmarked, so the walk never began. A failed branch undone after walking would require out-and-back footprints and an empty-handed figure retreating along them. In code, test the bound first and skip the recursive call entirely when it cannot beat the best.',
      }),
      cipherQuestion({
        artKey: 'beacon/family-table',
        prompt:
          'A dark table of mugs has been pushed flush against a pale table of plates so they now stand as one surface. What operation just happened?',
        hint: 'The two groups joined wholesale in one push; nobody compares items one at a time.',
        imageAlt:
          'A heavy dark wooden table crowded with mugs stands pressed flush against a smaller pale table laid with plates, their edges touching so the two surfaces read as one continuous top, with every mug and plate still resting exactly where it stood.',
        choices: [
          { id: 'union-find', label: 'Union-find: two whole groups merged into one set' },
          { id: 'merge-sorted', label: 'Merging two sorted runs one item at a time' },
        ],
        correctChoice: 'union-find',
        explanation:
          'This is union-find joining two sets because the whole tables are pushed flush in a single move and every item stays where it stood. Merging two sorted runs would require someone holding the two front items, comparing them, and lowering the smaller into a new combined row. In code, union(a, b) links one root under the other so both groups share a representative.',
      }),
      cipherQuestion({
        artKey: 'beacon/re-link',
        prompt:
          'Of three hanging chains, only the middle one runs under a beam where its links have been opened and fastened again in a doubled arrangement. What work is shown?',
        hint: 'The re-clipping itself is underway; no single link waits safely on a side clip.',
        imageAlt:
          'Three chains hang from a workshop ceiling; the middle chain passes under a wooden beam where several of its links have been opened and fastened again in a doubled arrangement, while the outer two chains hang plain and untouched.',
        choices: [
          { id: 'rewiring', label: 'Pointer rewiring: links re-clipped to new neighbours' },
          { id: 'saved-next', label: 'A saved-next temporary held on a spare clip' },
        ],
        correctChoice: 'rewiring',
        explanation:
          "This is pointer rewiring because the middle chain's links are already opened and clipped to new neighbours, the surgery itself in progress. A saved-next temporary would require one single link held aside on its own spare carabiner before any re-clipping begins. In code, redirect node.next to its new successor to splice, reverse, or merge the list.",
      }),
      cipherQuestion({
        artKey: 'beacon/chalk-pair',
        prompt:
          'A boy raises chalk over a blackboard where one arrow maps three coins straight to a grid of nine. What kind of solution is on the board?',
        hint: 'One written rule jumps from input to answer with no chain of intermediate values.',
        imageAlt:
          'A wide-eyed boy holds a stick of chalk above a blackboard-topped table; on the slate, a single drawn arrow leads from a cluster of three coins to a neat grid of nine, with nothing written between the two ends of the arrow.',
        choices: [
          { id: 'closed-form', label: 'A closed-form rule: compute the answer directly' },
          { id: 'table-buildup', label: 'A table of sub-answers built up step by step' },
        ],
        correctChoice: 'closed-form',
        explanation:
          'This is a closed-form rule because a single chalk arrow carries the three coins straight to the grid of nine with nothing computed in between. A table of sub-answers built up step by step would require rows of intermediate results filled in before the final cell. In code, return the answer from one arithmetic expression instead of iterating toward it.',
      }),
      cipherQuestion({
        artKey: 'beacon/byte-switches',
        prompt:
          'A hand flips one of eight identical brass toggles mounted in a single flat row, some up and some down. What is being worked?',
        hint: 'All eight toggles are the same size; none governs a span of switches beneath it.',
        imageAlt:
          'A flat wooden board holds a single row of eight identical brass toggle switches, several tipped up and the rest down, while a hand reaches in to flip one toggle on its own without disturbing any of its neighbours.',
        choices: [
          { id: 'bit-manipulation', label: 'Bit manipulation: flags set and cleared in place' },
          { id: 'range-panel', label: 'A range panel: master switches governing spans' },
        ],
        correctChoice: 'bit-manipulation',
        explanation:
          'This is bit manipulation because eight equal toggles sit in one flat row and each is flipped on its own, a single position simply set or cleared. A range panel would require tiered switch sizes, with one upper master switch visibly governing the whole span of switches beneath it. In code, use masks and shifts to set, clear, or test single positions in an integer.',
      }),
      cipherQuestion({
        artKey: 'beacon/magnifying-glass',
        prompt:
          'A startled boy studies a pegboard of hooks and a numbered tag through a magnifying glass, a brush in his other hand. What does the glass say about the problem?',
        hint: "Nothing is being built or operated; the room's own furniture is under the lens.",
        imageAlt:
          'A boy with raised eyebrows leans close to a free-standing pegboard of identical hooks, holding a round magnifying glass up to one hook where a numbered tag hangs, a small brush ready in his other hand and nothing being assembled or operated anywhere in the frame.',
        choices: [
          { id: 'structure-star', label: 'The structure itself is the whole idea' },
          { id: 'object-design', label: 'Designing a new object around its controls' },
        ],
        correctChoice: 'structure-star',
        explanation:
          "This is the structure itself as the whole idea because the glass magnifies the room's own furniture, studied exactly as it stands with nothing being built. Designing a new object would require an open machine on a bench with hands working its slot and lever while its insides show. In code, the task is to understand and use the structure's behaviour, not to invent a new class around it.",
      }),
      cipherQuestion({
        artKey: 'beacon/open-machine',
        prompt:
          'A boy works the slot and lever on the outside of a green machine while its open side shows tagged chains within. What does this pairing mean?',
        hint: 'Read both faces at once: few outside controls, working parts exposed within.',
        imageAlt:
          "A boy stands at a green metal machine, one hand posting something into a slot and the other resting on a lever, while the machine's removed side panel reveals rows of small tagged chains hanging inside its body.",
        choices: [
          { id: 'object-design', label: 'Designing the object: an API outside, structures inside' },
          { id: 'structure-star', label: 'One existing structure studied as the star' },
        ],
        correctChoice: 'object-design',
        explanation:
          "This is object design because the few outside controls are being worked at the same moment the open panel shows the parts arranged inside. One existing structure studied as the star would require a magnifying glass over the room's own furniture with nothing operated or under construction. In code, expose a small public API and choose the internal structures that make each call cheap.",
      }),
    ],
  },
  {
    id: 'field-signs',
    title: 'Read the signs in the field',
    eyebrow: 'Chapter 7 · Field signs',
    summary:
      'Boards, weighted paths, movement and piles: working signs that carry a technique into a scene.',
    accent: '#e8c14b',
    questions: [
      cipherQuestion({
        artKey: 'beacon/booking-board',
        prompt:
          'Coloured stay bars fill six room rows while one upright brass line crosses every row at a single position. What technique is the line performing?',
        hint: 'Notice the line cuts across all rows at one shared instant instead of framing a run of items in one row.',
        imageAlt:
          'A varnished wooden wall board divided into six horizontal room rows, each holding coloured bars of different lengths that start and end at different grooves; a single upright brass rod stands at one position crossing all six rows at once, with numbered key hooks along the bottom edge.',
        choices: [
          { id: 'sweep-line', label: 'A sweep line over active intervals' },
          { id: 'sliding-window', label: 'One sliding window over a row' },
        ],
        correctChoice: 'sweep-line',
        explanation:
          'This is a sweep line because the single upright rod crosses every room row at one shared position, reading which coloured bars are active at that instant. A sliding window would require one frame whose two edges bound a contiguous run of items inside a single row. In code, sort the endpoints, advance one coordinate, and update the active count as each start or end passes it.',
      }),
      cipherQuestion({
        artKey: 'beacon/tile-march',
        prompt:
          'A floor of black and cream tiles holds one strict alternation evenly from edge to edge, with no centre where change begins. What work does this floor mark?',
        hint: 'Ask whether the pattern radiates from one starting tile or has been stamped uniformly across the board.',
        imageAlt:
          'A level floor of square tiles in alternating black and cream runs back to a low wooden backstop, viewed straight on; every tile carries the same finish, the strict alternation holds evenly from edge to edge, and no tile sits out of step, with no marks radiating from any single point.',
        choices: [
          { id: 'cell-rule', label: 'One rule applied cell by cell, in place' },
          { id: 'flood-fill', label: 'A flood fill spreading from one source' },
        ],
        correctChoice: 'cell-rule',
        explanation:
          'This is matrix simulation because the strict alternation holds uniformly across the whole floor, as if one rule had been stamped on each tile in turn. A flood fill would require a visible source tile with the change spreading outward from it in growing rings. In code, loop over rows and columns and apply the same update to every cell in place.',
      }),
      MEMORY_LANGUAGE_QUIZ_MOVED_CORE_QUESTIONS.lampCarrier,
      cipherQuestion({
        artKey: 'beacon/shortest-rope',
        prompt:
          'Between three stools, the shortest rope is already tied joining two of them while longer ropes still lie loose on the floor. What rule picked that rope?',
        hint: 'Ropes simply connect stools into one network; there is no start point, destination, or lamp.',
        imageAlt:
          'Three wooden stools stand apart on a plain floor; the shortest of several ropes is knotted taut between two of them, while visibly longer coils of rope remain unpicked on the floorboards nearby, and no figure or lantern appears anywhere in the frame.',
        choices: [
          { id: 'kruskal', label: 'Kruskal: connect with the cheapest rope first' },
          { id: 'dijkstra', label: 'Dijkstra: settle the nearest junction from a source' },
        ],
        correctChoice: 'kruskal',
        explanation:
          "This is Kruskal's cheapest-edge-first rule because the shortest rope from the loose pool is tied first, simply connecting stools with no start or destination in sight. Dijkstra would require a traveller settling junctions outward from one source, lamp in hand, along routes of growing distance. In code, sort the edges by weight and add each one that joins two different components.",
      }),
      cipherQuestion({
        artKey: 'beacon/long-arms',
        prompt:
          "One figure's arms stretch impossibly far so each hand rests at an opposite far end of the frame. What does this reach announce?",
        hint: 'See where the hands land: at the two extreme ends, not around one small maintained region.',
        imageAlt:
          'A boy stands in a T-pose at the centre while both arms stretch to impossible lengths, the right hand reaching the far right of the picture and the left arm running clean off the left edge, his small body suspended between the two distant hands.',
        choices: [
          { id: 'two-pointers', label: 'Two pointers spanning the full range' },
          { id: 'sliding-window', label: "One sliding window's two edges" },
        ],
        correctChoice: 'two-pointers',
        explanation:
          'This is the two-pointer span because the impossibly long arms plant one hand at each far end of the row at the same moment. A sliding window would require one frame bounding a small contiguous region rather than a reach across the entire span. In code, set left and right to the two ends and move them toward each other by the comparison at each side.',
      }),
      cipherQuestion({
        artKey: 'beacon/shuffled-deck',
        prompt:
          'With her eyes shut, a dealer fans a full deck and lifts one drawn card high above the rest. What does the draw mean?',
        hint: 'Her closed eyes and the unbroken undivided fan matter more than the single lifted card.',
        imageAlt:
          'A woman with both eyes firmly shut fans a whole deck of blue-backed cards in one hand, the fan smooth and unbroken, while her other hand lifts a single drawn card high above the spread; nothing separates the cards into groups on either side.',
        choices: [
          { id: 'random-pick', label: 'A random pick from the whole collection' },
          { id: 'partition-pivot', label: 'A pivot at a partition divider' },
        ],
        correctChoice: 'random-pick',
        explanation:
          "This is a random pick because the dealer's eyes are shut and the card rises from an unbroken fan with no order consulted and nothing separating the cards. A partition pivot would require a visible divider with the drawn card standing between two separated groups. In code, choose an index with a random generator, as in a shuffle step or a randomized quickselect draw.",
      }),
      cipherQuestion({
        artKey: 'beacon/null-doorway',
        prompt:
          'A blank-eyed grey figure fills the lit doorway and a boy pulls back before ever stepping through. What is the doorway saying?',
        hint: 'The boy never entered: the blocking figure rejects the move before any work could fail.',
        imageAlt:
          'A featureless grey silhouette with pale blank eyes stands motionless, filling a warmly lit doorway, while a worried boy on a checkered path leans away from it, weight back, one hand drawn against his chest as he retreats without having crossed the threshold.',
        choices: [
          { id: 'invalid-marker', label: 'This placement is invalid — skip it' },
          { id: 'failed-backtrack', label: 'A failed branch being undone' },
        ],
        correctChoice: 'invalid-marker',
        explanation:
          'This is the invalidity marker because the blank-eyed figure blocks the doorway and the boy recoils before the step is ever taken. A failed backtracking branch would require an empty-handed return along his own footprints with a placed choice visibly undone. In code, run the validity check first and skip the candidate when it fails, before any recursive call is made.',
      }),
      cipherQuestion({
        artKey: 'modifier/frequency-counting',
        prompt:
          'Ben and Dex see three 1 tags together, two 2 tags together, and one 3 tag on its own. What helper step does this infer?',
        hint: 'Count the matching tags in each tray; the group size records how often that value appears.',
        imageAlt:
          'Ben and Dex stand beside three trays of matching number tags: three 1 tags, two 2 tags and one 3 tag.',
        choices: [
          { id: 'counter-map', label: 'A counter map tallying repeats' },
          { id: 'greater-value', label: 'Greater value shown by height' },
        ],
        correctChoice: 'counter-map',
        explanation:
          'This is a counter map because each tray records how often its tag appears: 1 occurs three times, 2 twice, and 3 once. The greater-value cue would require standing figures whose body heights encode magnitude, not grouped copies of an item. In code, walk the items and update freq[x] += 1 so each group becomes a stored count.',
      }),
      cipherQuestion({
        artKey: 'modifier/visited-or-seen',
        prompt:
          'A digger moves through a stone-walled maze leaving a continuous trench through every corridor he has entered so far. What does the trench infer in code?',
        hint: 'The marks only trail behind the forward-moving digger; nobody is retracing them empty-handed.',
        imageAlt:
          'A badger grips a pickaxe inside a stone-walled maze, standing at fresh unbroken ground; behind him one continuous dug trench runs through the corridors he has already walked.',
        choices: [
          { id: 'visited-set', label: 'A visited set marking explored ground' },
          { id: 'failed-backtrack', label: 'A failed branch walked back' },
        ],
        correctChoice: 'visited-set',
        explanation:
          'This is a visited set because the trench passively marks every corridor already entered while the digger keeps breaking fresh ground ahead. A failed backtracking branch would require the digger walking his own marks back empty-handed and undoing a choice. In code, add each reached state to a seen collection and skip any corridor already in it.',
      }),
      cipherQuestion({
        artKey: 'modifier/partitioning',
        prompt:
          'A glowing rod stands upright in a row of pebble jars, holding three jars on one side and one on the other. What step does the rod infer?',
        hint: 'The rod stays planted between two groups; no hand is drawing anything blind.',
        imageAlt:
          'A slim glowing rod stands upright across a row of small jars filled with pebbles, planted firmly between them so three jars sit together on its left and a single jar sits apart on its right, the light of the rod marking a clean standing boundary.',
        choices: [
          { id: 'partitioning', label: 'Partition into two regions at a divider' },
          { id: 'random-pick', label: 'A random pick from an unordered fan' },
        ],
        correctChoice: 'partitioning',
        explanation:
          'This is partitioning because the rod stands planted between the jars, keeping two meaningful groups apart with a lasting boundary. A random draw would require a blind pick lifted from an unbroken fan with nothing standing between groups. In code, sweep an index across the row and swap items so everything passing the predicate ends on one side of the boundary.',
      }),
    ],
  },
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

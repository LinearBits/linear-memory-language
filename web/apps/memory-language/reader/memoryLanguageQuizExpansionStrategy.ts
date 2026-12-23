import { cipherQuestion } from './memoryLanguageCipherQuestion';
import { MEMORY_LANGUAGE_QUIZ_MOVED_CORE_QUESTIONS } from './memoryLanguageQuizCore';
import type { MemoryLanguageQuizChapter } from './memoryLanguageQuizTypes';

export const QUIZ_EXPANSION_STRATEGY_CHAPTERS: readonly MemoryLanguageQuizChapter[] = [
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
];

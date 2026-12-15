import { MEMORY_LANGUAGE_QUIZ_IMAGES } from '@/content/_generated/memoryLanguageQuizImages';
import { MEMORY_LANGUAGE_CIPHER_ART } from '@/content/_generated/memoryLanguageCipherArt';
import { CIPHER_THUMB } from '@/lib/memory/cipherArtGeometry';
import { cipherQuestion } from './memoryLanguageCipherQuestion';
import type {
  MemoryLanguageQuizChapter,
  MemoryLanguageQuizQuestion,
} from './memoryLanguageQuizTypes';

function feedback(explanation: string) {
  return { correct: explanation, wrong: explanation };
}

/**
 * Chapters 1–5: the original bespoke-shoot quizzes. Keep this payload separate
 * so their chapter pages do not download the later cipher and inference lessons.
 */
const CORE_CHAPTERS = [
  {
    id: 'keepers-and-first-signs',
    title: 'Read the first movement',
    eyebrow: 'Chapter 1 · Keepers and first signs',
    summary: 'Read breadth, depth, recursion, and memoization from how work moves.',
    accent: '#4fc8c4',
    questions: [
      {
        id: 'gigabyte-ripples',
        prompt: 'Gigabyte lands and raised ripples spread ring by ring. What traversal is moving?',
        hint: 'Follow the frontier: an entire ring finishes before the next ring begins.',
        imagePath: '/assets/memory-language/quiz/gigabyte-ripples.webp',
        imageAlt:
          'Gigabyte, a chubby teal lizard with purple spines, frozen just after a jump while physical concentric rings rise from the stone floor and spread into the surrounding corridors.',
        choices: [
          { id: 'bfs', label: 'Breadth-first search (BFS)' },
          { id: 'dfs', label: 'Depth-first search (DFS)' },
        ],
        correctChoice: 'bfs',
        feedback: feedback(
          'This is breadth-first search because Gigabyte’s raised ground rings advance one complete frontier at a time. Depth-first search would require one tunnel or branch carried to its deepest point. In code, process a queue level by level before moving to the next distance.',
        ),
      },
      {
        id: 'badger-deep-tunnel',
        prompt:
          'Badger digs one tunnel to the bottom while side tunnels wait in darkness. What is he doing?',
        hint: 'Track one branch from entrance to dead end, then notice where he must return.',
        imagePath: '/assets/memory-language/quiz/badger-deep-tunnel.webp',
        imageAlt:
          'Badger in miner overalls and a headlamp swinging his pickaxe at the deepest lit branch of a mine, while a long trail of footprints passes many untouched side-tunnel entrances.',
        choices: [
          { id: 'dfs-backtracking', label: 'Depth-first search and backtracking' },
          { id: 'bfs', label: 'Breadth-first search' },
        ],
        correctChoice: 'dfs-backtracking',
        feedback: feedback(
          'This is depth-first search with backtracking because Badger pushes one branch to the bottom before returning to the next opening. Breadth-first search would require frontier rings visiting every tunnel at the same depth together. In code, choose a neighbour, recurse fully, return, and then try the next neighbour.',
        ),
      },
      {
        id: 'gear-nest',
        prompt:
          'Smaller gears repeat the same job inside larger gears until the smallest one stops. What does the nest mean?',
        hint: 'Each level performs the same operation; the smallest gear is the terminating case.',
        imagePath: '/assets/memory-language/quiz/gear-nest.webp',
        imageAlt:
          'A tall open wooden mechanism contains a descending chain of interlocking brass gears, each turning a smaller matching stage until the tiniest gear reaches the bottom stop.',
        choices: [
          { id: 'pure-recursion', label: 'Pure recursion' },
          { id: 'object-design', label: 'Object-oriented design' },
        ],
        correctChoice: 'pure-recursion',
        feedback: feedback(
          'This is pure recursion because each smaller gear repeats the same job and the smallest gear supplies the base case. Object-oriented design would require distinct collaborating machines with different responsibilities rather than self-similar nested work. In code, call the same function on a smaller input until the base condition returns.',
        ),
      },
      {
        id: 'dex-big-head',
        prompt:
          'Dex has an enormous head and checks an earlier solved jar before its cached result returns to the waiting caller’s jar. What is reused?',
        hint: 'Only the head is enlarged: it marks the top-down, memory-first direction.',
        imagePath: '/assets/memory-language/quiz/dex-big-head.webp',
        imageAlt:
          'Dex with a head larger than his small body points at a completed memo jar while a bright stream carries that cached result back to a waiting caller’s jar.',
        choices: [
          { id: 'memoization-dp', label: 'Top-down memoization: reuse the cached answer' },
          { id: 'headache', label: 'He only has a headache' },
        ],
        correctChoice: 'memoization-dp',
        feedback: feedback(
          'This is top-down memoization because Dex’s oversized head marks the memory-first direction and his finger checks an earlier stored result before more recursive work. A headache would require a pained gesture with no completed jar being consulted and no cached result streaming back to the waiting caller. Bottom-up tabulation uses the opposite body rule: the waist-down lower body is three times the waist-to-crown upper part while the head stays canon-sized. In code, look the arguments up in the memo table before recursing and store each computed result under that key.',
        ),
      },
    ],
  },
  {
    id: 'search-and-order',
    title: 'Tell the searches apart',
    eyebrow: 'Chapter 2 · Search and order',
    summary: 'Use the number of windows, the discarded space, and the room architecture.',
    accent: '#f0b23e',
    questions: [
      {
        id: 'too-hot-too-cold',
        prompt:
          'A hand tests the middle hot-or-cold jar and the shelf panels close around a narrower half. What search is this?',
        hint: 'Watch what disappears after one comparison: one whole side becomes impossible.',
        imagePath: '/assets/memory-language/quiz/too-hot-too-cold.webp',
        imageAlt:
          'Seven glass jars run from icy frost at the left to rising steam at the right. A hand tests the middle jar while a wooden shutter hides the three colder jars, leaving the warmer half open.',
        choices: [
          { id: 'binary-search', label: 'Binary search' },
          { id: 'linear-scan', label: 'Linear scan' },
        ],
        correctChoice: 'binary-search',
        feedback: feedback(
          'This is binary search because the middle jar is tested and one impossible half is removed in a single move. A linear scan would require touching jars one after another without halving the remaining space. In code, compute the midpoint and move either the low or high boundary past it.',
        ),
      },
      {
        id: 'split-staircase',
        prompt:
          'At a numbered split landing, a comparison closes one whole staircase with a rope. Which lookup does the room encode?',
        hint: 'The value at the current landing decides which entire branch can no longer contain the target.',
        imagePath: '/assets/memory-language/quiz/split-staircase.webp',
        imageAlt:
          'H stands at a wooden split landing facing down the well, one flight closed by a rope and the other branch open beneath the numbered niche.',
        choices: [
          { id: 'bst-lookup', label: 'Binary-search-tree lookup' },
          { id: 'trie-lookup', label: 'Trie lookup' },
        ],
        correctChoice: 'bst-lookup',
        feedback: feedback(
          'This is binary-search-tree lookup because a value comparison at one numbered landing discards an entire left or right subtree. Trie lookup would require a path selected by successive letters in nesting drawers or letter-labelled branches. In code, compare with the node value and recurse or iterate into only the possible child.',
        ),
      },
      {
        id: 'two-windows',
        artKey: 'beacon/two-windows',
        prompt:
          'Two separate frames each mark one tile on two parallel rails. How are these positions used?',
        hint: 'Each frame marks a position on its own sequence; they do not enclose one shared range.',
        imagePath: MEMORY_LANGUAGE_CIPHER_ART['beacon/two-windows']!.thumb,
        imageWidth: CIPHER_THUMB.width,
        imageHeight: CIPHER_THUMB.height,
        imageAlt:
          'Two distinct glassless wooden frames stand upright on two separate parallel numbered tile rails, each frame exactly one tile wide and marking a current item on its own rail.',
        choices: [
          { id: 'two-pointers', label: 'Two independent pointers, one per sequence' },
          { id: 'sliding-window', label: 'One sliding window over a shared range' },
        ],
        correctChoice: 'two-pointers',
        feedback: feedback(
          'This is the two-pointer technique over two sequences because each single-tile frame marks a position on its own rail. A sliding window would require one shared frame enclosing a contiguous maintained range. In code, compare the current items at i and j and advance the appropriate index in its own sequence, as when merging two sorted arrays.',
        ),
      },
      {
        id: 'sliding-window',
        prompt:
          'One real window frame glides along a row while its two edges keep one active region. What pattern is this?',
        hint: 'Treat the two sides as boundaries of one object, not as two independent travellers.',
        imagePath: '/assets/memory-language/quiz/sliding-window.webp',
        imageAlt:
          'Ness keeps one hand on each upright of one broad wooden frame spanning a contiguous tile run, so both edges visibly belong to the same sliding region.',
        choices: [
          { id: 'sliding-window', label: 'Sliding window' },
          { id: 'two-pointers', label: 'Two independent pointers' },
        ],
        correctChoice: 'sliding-window',
        feedback: feedback(
          'This is a sliding window because one physical frame maintains a single contiguous region as its boundaries move. Two independent pointers would require two separate frames or markers with distinct positions and jobs. In code, expand one edge, update the window state, and shrink the other edge when the invariant breaks.',
        ),
      },
    ],
  },
  {
    id: 'motion-and-state',
    title: 'Read cycles and ordered state',
    eyebrow: 'Chapter 3 · Motion and state',
    summary: 'Compare two cycle tests, the two stack pop rules, and ordered data against a heap.',
    accent: '#6aa6f5',
    questions: [
      {
        id: 'two-walkers',
        prompt:
          'H takes the fast stride behind Leo on the same looping track until their paths meet. What detects the cycle?',
        hint: 'Compare their speeds; the loop is proven when the faster traveller catches the slower one.',
        imagePath: '/assets/memory-language/quiz/two-walkers.webp',
        imageAlt:
          'Canonical H takes long fast strides behind canonical Leo taking shorter steps on the same circular Big O City park track, with both footprint trails curving in one direction toward a meeting.',
        choices: [
          { id: 'floyd-cycle', label: 'Floyd fast-and-slow cycle detection' },
          { id: 'ordinary-two-pointers', label: 'Ordinary two-pointer scan' },
        ],
        correctChoice: 'floyd-cycle',
        feedback: feedback(
          'This is Floyd cycle detection because one walker moves faster on the same closed route until the two positions meet. An ordinary two-pointer scan would require independently directed positions on a non-looping range rather than a speed difference on one cycle. In code, advance one pointer once and the other twice until they meet or the route ends.',
        ),
      },
      {
        id: 'looping-footprints',
        artKey: 'beacon/looping-footprints',
        prompt:
          'Fresh footprints arrive at an older matching footprint on the same route. What proves the loop?',
        hint: 'The decisive evidence is not a sad return; it is recognizing a state that was marked earlier.',
        imagePath: MEMORY_LANGUAGE_CIPHER_ART['beacon/looping-footprints']!.thumb,
        imageWidth: CIPHER_THUMB.width,
        imageHeight: CIPHER_THUMB.height,
        imageAlt:
          'One ring of grey boot prints closes on itself across a pale floor, the newest marks meeting the stretch of route crossed earlier.',
        choices: [
          { id: 'visited-cycle', label: 'Visited-set cycle detection' },
          { id: 'failed-backtrack', label: 'A failed backtracking branch' },
        ],
        correctChoice: 'visited-cycle',
        feedback: feedback(
          'This is visited-set cycle detection because the current footprint matches a location that was marked on an earlier visit. A failed backtracking branch would require an empty-handed return from a blocked choice and a visible undo. In code, stop when the next state is already in the seen set and otherwise add it before continuing.',
        ),
      },
      {
        id: 'taller-arrival',
        prompt:
          'A taller arrival makes shorter waiting figures leave from the same end until order returns. What structure behavior is this?',
        hint: 'Watch which figures are removed and where; only the obstructing top figures leave.',
        imagePath: '/assets/memory-language/quiz/taller-arrival.webp',
        imageAlt:
          'On a one-ended wooden platform, H steps toward the exposed right end while shorter Tya and Dex step down and away from it. Ness remains on the platform behind H.',
        choices: [
          { id: 'monotonic-stack', label: 'Monotonic stack' },
          { id: 'sorted-lineup', label: 'An already sorted lineup' },
        ],
        correctChoice: 'monotonic-stack',
        feedback: feedback(
          'This is a monotonic stack because the taller arrival repeatedly removes shorter figures from the accessible end until the height invariant is restored. An already sorted lineup would require everyone to remain calmly in order with no arrival triggering removals. In code, pop while the top violates the monotonic rule and then push the new value.',
        ),
      },
      cipherQuestion({
        artKey: 'beacon/shorter-arrival',
        prompt:
          'Dex arrives shorter than H and Ness, who step aside from the exposed end. What stack rule fired?',
        hint: 'The newcomer is shorter; taller waiting values leave until the height order holds again.',
        imageAlt:
          'Canonical Dex enters from the right while taller canonical H and Ness yield from the height-ordered line to his left.',
        choices: [
          { id: 'histogram-stack', label: 'Pop taller bars when a shorter height arrives' },
          { id: 'next-greater-stack', label: 'Pop shorter values when a taller height arrives' },
        ],
        correctChoice: 'histogram-stack',
        explanation:
          'This is the inverse monotonic-stack rule because shorter Dex arrives at the exposed end and taller values yield, fixing their right boundary in a histogram. A next-greater stack would require a taller newcomer to pop shorter waiting values. In code, pop while stack top height is greater than the current height, then push the current index.',
      }),
      cipherQuestion({
        artKey: 'beacon/height-lineup',
        prompt:
          'H, Ness and Tya stand calmly in descending height from left to right. What do their body heights encode?',
        hint: 'Compare the three distinct people, tallest on the left and shortest on the right; nobody is stepping aside.',
        imageAlt:
          'Canonical H, Ness and Tya stand on one grounded row, with their body heights descending from left to right; each waits calmly with hands at the sides.',
        choices: [
          { id: 'greater-value', label: 'Greater value shown by body height' },
          { id: 'frequency-piles', label: 'Frequency groups counting repeats' },
        ],
        correctChoice: 'greater-value',
        explanation:
          'This is the greater-value cue because the three distinct standing figures descend in height from left to right, so taller bodies read as larger values. Frequency counting would require repeated identical goods grouped by value so that the number of copies can be counted, never standing people. In code, read the comparison a < b as asking which figure stands taller.',
      }),
      cipherQuestion({
        artKey: 'beacon/shelf-rank',
        prompt:
          'A new trophy goes onto a small ranked shelf while the weakest one is tipped into a bin below. What loop is running?',
        hint: 'The shelf holds a fixed number of slots, and only the current worst keeper is evicted.',
        imageAlt:
          'A frowning boy lifts a gleaming trophy toward a high wooden shelf whose few slots hold trophies stepped by size, while his other hand nudges the smallest trophy off the shelf edge so it drops toward an open metal bin waiting on the floor.',
        choices: [
          { id: 'size-k-heap', label: 'A size-k heap keeping the top few' },
          { id: 'monotonic-stack', label: 'A monotonic stack popping to restore order' },
        ],
        correctChoice: 'size-k-heap',
        explanation:
          'This is a size-k heap loop because the shelf keeps only a fixed handful of slots and the weakest keeper is evicted the moment a stronger newcomer arrives. A monotonic stack would require arrivals and removals at one accessible end, popping neighbours until the order invariant returns. In code, push each item and, when the container grows past k, pop the weakest so only the best k remain.',
      }),
    ],
  },
  {
    id: 'strategy-shapes',
    title: 'Recognize strategy shapes',
    eyebrow: 'Chapter 4 · Strategy shapes',
    summary: 'Tell finished order, active sorting, greedy commitment, and failed return apart.',
    accent: '#b48df2',
    questions: [
      {
        id: 'sorted-jars',
        prompt:
          'Every jar already stands from smallest to largest and nobody is grabbing one. What does that order say?',
        hint: 'Look for a complete ordered run, then check whether a hand has removed the best item.',
        imagePath: '/assets/memory-language/quiz/sorted-jars.webp',
        imageAlt:
          'Tya stands back from seven pottery jars already arranged in one calm uninterrupted run from smallest to largest, with no missing slot, reaching hand, basket, or selected jar.',
        choices: [
          { id: 'sorting-prerequisite', label: 'Sorting happened or is required first' },
          { id: 'greedy-choice', label: 'A greedy choice is happening now' },
        ],
        correctChoice: 'sorting-prerequisite',
        feedback: feedback(
          'This is a sorting prerequisite because every jar forms one complete ordered run with no selected object or gap. A greedy choice would require the locally best jar already in hand and an empty place where it stood. In code, sort the collection by the needed key before the main scan or selection step.',
        ),
      },
      cipherQuestion({
        artKey: 'modifier/sorting',
        prompt:
          'Tya moves a jar into its size-correct place among the others before scanning them. Which helper step is active?',
        hint: 'Her hands are changing the order now; no locally best jar has been taken for a final answer.',
        imageAlt:
          'Canonical Tya actively moves one glass jar into its size-correct position among the other jars on a workbench, her hands still adjusting the row.',
        choices: [
          { id: 'sorting', label: 'Sorting the input before the main scan' },
          { id: 'greedy-choice', label: 'Taking the current best as a final choice' },
        ],
        correctChoice: 'sorting',
        explanation:
          'This is active sorting because Tya is moving a jar into its size-correct place so the whole row can be scanned in order afterward. An already ordered row would require no further movement, while a greedy choice would require removing one best feasible jar for a final decision. In code, sort by the relevant key before the later traversal or selection.',
      }),
      {
        id: 'greedy-grab',
        prompt:
          'One best visible object is already in hand and a gap remains in its graded row. What choice rule fired?',
        hint: 'The important move is the irreversible grab now, not merely the order of the row.',
        imagePath: '/assets/memory-language/quiz/greedy-grab.webp',
        imageAlt:
          'A person holding the best object taken from a visibly graded horizontal row, with a clear empty gap where it stood and every remaining object still untouched.',
        choices: [
          { id: 'greedy', label: 'Greedy choice' },
          { id: 'sorting', label: 'Sorting only' },
        ],
        correctChoice: 'greedy',
        feedback: feedback(
          'This is a greedy choice because the locally best visible object has been taken now and will not be revisited. Sorting alone would require an ordered collection with no selected object, gripping hand, or gap. In code, choose the best currently feasible option, commit it, and continue without undoing it.',
        ),
      },
      {
        id: 'sad-return',
        prompt:
          'A character returns empty-handed from a blocked branch and removes the latest choice. What happened?',
        hint: 'Look for both pieces of evidence: the failed route and the deliberate undo before another try.',
        imagePath: '/assets/memory-language/quiz/sad-return.webp',
        imageAlt:
          'Ness returns along her own footprints from a blocked branch with a broken jar, lifting her latest choice token off its peg at the fork before trying another path.',
        choices: [
          { id: 'failed-backtracking', label: 'A failed branch in backtracking' },
          { id: 'reversal', label: 'A sequence reversal' },
        ],
        correctChoice: 'failed-backtracking',
        feedback: feedback(
          'This is a failed backtracking branch because the character returns from a blocked choice and visibly undoes the latest placement before trying another route. Reversal would require an entire procession or row reoriented along the route it came from without a failed choice. In code, remove the last choice after the recursive attempt fails and continue with the next candidate.',
        ),
      },
    ],
  },
  {
    id: 'structure-rooms',
    title: 'Know the room on sight',
    eyebrow: 'Chapter 5 · Structure rooms',
    summary: 'Finish by reading the architecture before any character begins to move.',
    accent: '#3ddc84',
    questions: [
      {
        id: 'stairwell-landing',
        prompt:
          'A landing branches into child flights above and below. Which data structure is the place itself?',
        hint: 'Read parent-and-child architecture, not the technique a visitor might perform on it.',
        imagePath: '/assets/memory-language/quiz/stairwell-landing.webp',
        imageAlt:
          'A walkable stairwell landing that splits into multiple child flights connected through parent landings, with ordinary railings and no letter sequence or nesting drawer cabinet.',
        choices: [
          { id: 'tree', label: 'Tree' },
          { id: 'trie', label: 'Trie' },
        ],
        correctChoice: 'tree',
        feedback: feedback(
          'This is a tree because the stairwell branches from parent landings into child flights as one visible hierarchy. A trie would require successive letter choices arranged as nesting drawers or letter-labelled paths. In code, represent each node with references to its children and traverse the hierarchy from the root.',
        ),
      },
      {
        id: 'nesting-drawers',
        prompt:
          'Opening one letter drawer reveals the next letter drawers deeper inside. Which structure is this room?',
        hint: 'The route is built one character at a time and shared beginnings use the same early drawers.',
        imagePath: '/assets/memory-language/quiz/nesting-drawers.webp',
        imageAlt:
          'One pale wooden drawer marked C opens to a smaller drawer marked A. Inside A, two little drawers marked T and R sit side by side, so both letter paths share the same first two drawers.',
        choices: [
          { id: 'trie', label: 'Trie' },
          { id: 'tree', label: 'General tree' },
        ],
        correctChoice: 'trie',
        feedback: feedback(
          'This is a trie because each nested drawer contributes the next letter and shared prefixes reuse the same opening path. A general tree would require branching parent-and-child structure without character-by-character prefix furniture. In code, follow or create one child edge for each successive character in the key.',
        ),
      },
      {
        id: 'plate-tower',
        prompt:
          'Only the top plate can be removed from a tall tower and new plates land on that same end. What structure is it?',
        hint: 'Notice that the newest item is the first item available to leave.',
        imagePath: '/assets/memory-language/quiz/plate-tower.webp',
        imageAlt:
          'A tall stable tower of cream plates rests on a small stand while a single plate lifts straight from the top, leaving all lower plates trapped beneath the newest accessible one.',
        choices: [
          { id: 'stack', label: 'Stack' },
          { id: 'queue', label: 'Queue' },
        ],
        correctChoice: 'stack',
        feedback: feedback(
          'This is a stack because both insertion and removal happen at the exposed top, so the newest plate leaves first. A queue would require a separate entrance and exit with the oldest item leaving from the front. In code, push and pop at the same end in last-in-first-out order.',
        ),
      },
      {
        id: 'ticket-hallway',
        prompt:
          'New ticket holders enter at the back while the earliest holder exits at the front. What structure runs the hallway?',
        hint: 'Follow arrival time from one end to the other; nobody can jump ahead.',
        imagePath: '/assets/memory-language/quiz/ticket-hallway.webp',
        imageAlt:
          'Four ticket holders wait in a single brass-rope lane at a wooden service booth. The first holder receives service at the front while a new holder joins behind everyone else at the open rear.',
        choices: [
          { id: 'queue', label: 'Queue' },
          { id: 'stack', label: 'Stack' },
        ],
        correctChoice: 'queue',
        feedback: feedback(
          'This is a queue because newcomers join at the rear while the earliest waiting person leaves from the separate front. A stack would require adding and removing from one exposed top so the newest item leaves first. In code, enqueue at the back and dequeue from the front in first-in-first-out order.',
        ),
      },
    ],
  },
] as const satisfies readonly MemoryLanguageQuizChapter[];

const MOVED_CORE_QUESTIONS = [
  {
    id: 'minions',
    prompt:
      'Small matching copies solve separate halves and return partial results to the full-size person. What strategy is this?',
    hint: 'Follow the work outward into independent pieces and then back inward to one combined answer.',
    imagePath: '/assets/memory-language/quiz/minions.webp',
    imageAlt:
      'One full-size person waits with open hands while several matching miniature copies gather around separate sides of the same table and return toward the larger figure at the centre.',
    choices: [
      { id: 'divide-conquer', label: 'Divide and conquer' },
      { id: 'memoization', label: 'Memoization' },
    ],
    correctChoice: 'divide-conquer',
    feedback: feedback(
      'This is divide and conquer because smaller matching workers solve separate subproblems and return partial results for combination. Memoization would require one oversized head consulting previously stored answers instead of parallel-looking copies returning halves. In code, split the input, recurse on each part, and combine the returned results.',
    ),
  },
  {
    id: 'lamp-carrier',
    prompt:
      'A lantern carrier chooses the nearest unsettled junction while unequal corridors remain dark. What path method is this?',
    hint: 'The corridors do not cost the same, so the next place is chosen by the cheapest known distance.',
    imagePath: '/assets/memory-language/quiz/lamp-carrier.webp',
    imageAlt:
      'A small green traveller raises a square brass lantern at a three-way stone junction; the short smooth doorway glows while longer stepped and winding routes remain progressively darker.',
    choices: [
      { id: 'dijkstra', label: 'Dijkstra shortest path' },
      { id: 'bfs', label: 'Breadth-first search' },
    ],
    correctChoice: 'dijkstra',
    feedback: feedback(
      'This is Dijkstra shortest path because the lantern settles the nearest remaining junction across corridors with unequal costs. Breadth-first search would require equal-cost steps spreading as unweighted frontier rings. In code, take the smallest tentative distance from a priority queue and relax its outgoing edges.',
    ),
  },
] as const satisfies readonly MemoryLanguageQuizQuestion[];

function withImageDimensions(question: MemoryLanguageQuizQuestion): MemoryLanguageQuizQuestion {
  const image = MEMORY_LANGUAGE_QUIZ_IMAGES[question.imagePath];
  return image
    ? {
        ...question,
        imageWidth: image.width,
        imageHeight: image.height,
        imageSources: image.sources,
      }
    : question;
}

export const MEMORY_LANGUAGE_QUIZ_MOVED_CORE_QUESTIONS = {
  minions: withImageDimensions(MOVED_CORE_QUESTIONS[0]),
  lampCarrier: withImageDimensions(MOVED_CORE_QUESTIONS[1]),
};

export const MEMORY_LANGUAGE_QUIZ_CORE_CHAPTERS: readonly MemoryLanguageQuizChapter[] =
  CORE_CHAPTERS.map((chapter) => ({
    ...chapter,
    questions: chapter.questions.map(withImageDimensions),
  }));

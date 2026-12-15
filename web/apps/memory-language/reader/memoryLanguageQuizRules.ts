import type { MemoryLanguageQuizChapter } from './memoryLanguageQuizTypes';
import { cipherQuestion } from './memoryLanguageCipherQuestion';

export const MEMORY_LANGUAGE_QUIZ_RULES_CHAPTER: MemoryLanguageQuizChapter = {
  id: 'separate-the-signals',
  title: 'Separate the signals',
  eyebrow: 'Chapter 15 · Core signals',
  summary:
    'Read the body for DP direction, count rug stripes for difficulty, and read the environment for runtime.',
  accent: '#80b88e',
  questions: [
    cipherQuestion({
      artKey: 'beacon/big-head',
      prompt:
        'Tya has an enormous head above a tiny body and reaches for a ready-made star beside unused dough. Which direction does her body mark?',
      hint: 'The enlarged head and the already finished object work together; no new answer is being built.',
      imageAlt:
        'Tya has an enormously enlarged head over a tiny narrow body and reaches toward a finished star above a jar; a cutter and untouched dough sit nearby, with no enlarged lower body.',
      choices: [
        { id: 'top-down', label: 'Top-down memoization: check an already solved state' },
        { id: 'bottom-up', label: 'Bottom-up tabulation: construct the next state' },
      ],
      correctChoice: 'top-down',
      explanation:
        'This is top-down memoization because the enlarged head marks memory-first lookup and the finished star can be reused without cutting another. Bottom-up tabulation would require the enlarged lower-body silhouette and construction from completed earlier answers. In code, check memo[state] before recursing, return a cached answer when present, and store newly computed results.',
    }),
    cipherQuestion({
      artKey: 'state/building-from-solved-states',
      prompt:
        'Tya has a compact upper body above greatly enlarged legs and keeps two earlier values on a clipboard. What direction does that silhouette mark?',
      hint: 'Separate the lower-body direction cue from the clipboard that limits how many earlier values remain.',
      imageAlt:
        'Tya has an enlarged waist-down body beneath a compact head and chest, holds a clipboard with two vertically arranged numerals, and drops an earlier blank page into the bin beside her boot.',
      choices: [
        { id: 'top-down', label: 'Top-down memoization: look up a previously solved state' },
        { id: 'bottom-up', label: 'Bottom-up DP: build from completed earlier states' },
      ],
      correctChoice: 'bottom-up',
      explanation:
        'This is bottom-up DP because the enlarged lower body marks construction from base states toward later answers; the clipboard additionally limits the retained state. Top-down memoization would require the enlarged head and a lookup of an already solved state before recursive work. In code, initialize base values and evaluate each next recurrence only after its dependencies are ready.',
    }),
    cipherQuestion({
      artKey: 'difficulty/easy',
      prompt: 'One continuous border stripe surrounds this neutral rug. What can you conclude?',
      hint: 'Count complete border bands; a rug describes the catalog level, while the room describes runtime.',
      imageAlt:
        'A neutral oatmeal rug lies flat on a wooden floor with one continuous dark border stripe fully visible around its plain center; no second or third border stripe appears.',
      choices: [
        { id: 'easy', label: 'Easy catalog difficulty; runtime is a separate signal' },
        { id: 'constant', label: 'Constant runtime, regardless of the surrounding room' },
      ],
      correctChoice: 'easy',
      explanation:
        'This is Easy catalog difficulty because the rug has exactly one countable border stripe. Constant runtime would require the clear, still environmental signature and a verified O(1) reference bound, not a stripe count. In code, analyze the reference solution independently of its catalog difficulty; even an Easy problem may take quadratic time.',
    }),
    cipherQuestion({
      artKey: 'difficulty/medium',
      prompt: 'Two separate border stripes surround an undyed rug. Which rating do they encode?',
      hint: 'The number of border bands is the signal; neither the neutral fabric nor any nearby color changes it.',
      imageAlt:
        'An undyed oatmeal rug rests flat with two separate concentric dark border stripes enclosing a plain center, both bands visible and countable along the same edge.',
      choices: [
        { id: 'quadratic', label: 'Quadratic runtime from the pair of borders' },
        { id: 'medium', label: 'Medium catalog difficulty' },
      ],
      correctChoice: 'medium',
      explanation:
        'This is Medium catalog difficulty because two distinct border stripes encode the middle catalog level. Quadratic runtime would require orange heat shimmer and scattered embers across the room, backed by a verified O(n²) bound. In code, determine complexity from the operations and input sizes rather than the difficulty label.',
    }),
    cipherQuestion({
      artKey: 'difficulty/hard',
      prompt: 'Three border stripes surround a neutral rug. Must the algorithm be slow?',
      hint: 'The rug reports a catalog rating; runtime is independently represented by the surrounding environment.',
      imageAlt:
        'A neutral oatmeal rug has three separate concentric dark border stripes around an undecorated center, with every band individually countable and no color-coded difficulty patch.',
      choices: [
        { id: 'independent', label: 'No: it is Hard, and its solution may still be linear' },
        { id: 'factorial', label: 'Yes: three stripes guarantee factorial runtime' },
      ],
      correctChoice: 'independent',
      explanation:
        'This is Hard catalog difficulty because three rug stripes encode the catalog rating alone. Factorial runtime would require the volcano, ash, and threatened threshold signature plus a verified O(n!) reference bound. In code, a Hard problem can still have an O(n) solution when its invariant enables one pass.',
    }),
    cipherQuestion({
      artKey: 'climb/no-climb',
      prompt:
        'The room has clear still air and an entirely unobstructed floor. Which recorded growth family does this signal?',
      hint: 'Read the environmental disturbance, not the rug, the character’s mood, or a stopwatch.',
      imageAlt:
        'A quiet workshop has clear still air, stable neutral surfaces, and an open stone floor with no moving dust, growing foliage, embers, flame fronts, or threatened opening.',
      choices: [
        { id: 'logarithmic', label: 'O(log n): logarithmic growth' },
        { id: 'constant', label: 'O(1): constant growth' },
      ],
      correctChoice: 'constant',
      explanation:
        'This is the constant-time environmental signature because the room stays clear, still, and unobstructed. Logarithmic growth would require a small local draft and moving dust near an opening. In code, use O(1) only for a fixed amount of work relative to the named input size, preserving any expected or amortized qualification.',
    }),
    cipherQuestion({
      artKey: 'climb/short-switchback',
      prompt:
        'A small draft lifts the curtain and stirs a little dust beside one opening. Which growth family is pictured?',
      hint: 'The disturbance is mild and local, without a continuous plant-covered route through the room.',
      imageAlt:
        'A workshop curtain lifts beside an opening, with two drifting leaves and one small dust swirl nearby; the rest of the stone floor remains clear and still.',
      choices: [
        { id: 'logarithmic', label: 'O(log n): logarithmic growth' },
        { id: 'linear', label: 'O(n): linear growth' },
      ],
      correctChoice: 'logarithmic',
      explanation:
        'This is the logarithmic environmental signature because a small local draft creates only a brief disturbance. Linear growth would require green foliage tracing one continuous route through the room. In code, a verified constant-factor reduction of the remaining search space at each step can give O(log n) iterations.',
    }),
    cipherQuestion({
      artKey: 'climb/one-straight-run',
      prompt:
        'Green moss and foliage trace one continuous route through the room. Can a traversal bounded by O(V + E) use this family?',
      hint: 'Count total work over vertices plus edges; two different symbols do not by themselves mean a product.',
      imageAlt:
        'Green moss and leafy growth trace one continuous route through a workshop, with leaves near the floor and a clear walkable path beside the growth; no golden cross-gusts or embers appear.',
      choices: [
        { id: 'quadratic', label: 'No: having V and E always makes it quadratic' },
        { id: 'linear', label: 'Yes: linear in the total vertices plus edges visited' },
      ],
      correctChoice: 'linear',
      explanation:
        'This is the linear growth family because one continuous green route represents work proportional to the total input traversed. Quadratic growth would require repeated-effort heat and a verified product such as n times n, rather than a sum of sizes. In code, processing each vertex and edge a bounded number of times takes O(V + E), with both size variables retained in the explanation.',
    }),
    cipherQuestion({
      artKey: 'climb/run-with-switchback-landings',
      prompt:
        'Repeated golden cross-gusts interrupt a continuous green route. Which growth family does the extra repeated work mark?',
      hint: 'Keep both visual ingredients: the continuous route and the repeated cross-gusts add different information.',
      imageAlt:
        'A continuous green moss route passes through a workshop while three separate golden leaf-and-dust eddies cross it at different depths, with clear gaps and no orange embers.',
      choices: [
        { id: 'linearithmic', label: 'Linear times logarithmic, such as O(n log n)' },
        { id: 'linear', label: 'A plain O(n) traversal with no extra factor' },
      ],
      correctChoice: 'linearithmic',
      explanation:
        'This is the linear-times-logarithmic family because repeated golden cross-gusts add work along the continuous green route. A plain linear traversal would require the green route without those repeated cross-gusts. In code, preserve the verified bound, including a distinct k in O(n log k) when n operations each work on a structure of size k.',
    }),
    cipherQuestion({
      artKey: 'climb/run-doubling-back',
      prompt:
        'Orange heat shimmer and scattered embers cover a wide floor area, with safe steps between them. What does the room encode?',
      hint: 'This is pressure throughout the environment; the neutral rug’s border count has another job.',
      imageAlt:
        'Orange heat shimmer and scattered glowing embers spread across a wide area of a workshop floor, leaving safe clear stone steps between them; no flame fronts close the exits.',
      choices: [
        { id: 'hard', label: 'Hard catalog difficulty, whatever the reference runtime' },
        { id: 'quadratic', label: 'Repeated-effort growth, such as a verified O(n²) bound' },
      ],
      correctChoice: 'quadratic',
      explanation:
        'This is the repeated-effort environmental family because orange heat and scattered embers create broad pressure while safe steps remain. Hard catalog difficulty would require three rug border stripes, independently of the room’s runtime state. In code, retain O(n²) for two full n-sized nested ranges, or keep O(a × c) when the two ranges have independent sizes.',
    }),
    cipherQuestion({
      artKey: 'climb/stairs-splitting-at-every-landing',
      prompt:
        'Separate flame fronts multiply along the room edges while smoke narrows the exit. Which growth family does this signal?',
      hint: 'Look for multiplying fronts and shrinking exits; there is no volcano pressing toward the threshold.',
      imageAlt:
        'Separate flame fronts advance along both workshop edges and smoke narrows the rear exit while the central floor stays clear; no volcano appears through the opening.',
      choices: [
        { id: 'exponential', label: 'Exponential growth, such as O(2ⁿ)' },
        { id: 'factorial', label: 'Factorial growth, such as O(n!)' },
      ],
      correctChoice: 'exponential',
      explanation:
        'This is the exponential growth family because separate multiplying flame fronts and smoke close the room’s exits. Factorial growth would require the volcano, ash, and lava pressure threatening an existing threshold. In code, retain the verified base and output cost, such as O(n × 2ⁿ) when every subset is materialized rather than merely counted.',
    }),
    cipherQuestion({
      artKey: 'climb/fan-at-every-landing',
      prompt:
        'A volcano beyond an existing opening sends ash and lava glow toward the threatened threshold. Which growth family is this?',
      hint: 'The volcano and pressure at the threshold distinguish this scene from separate fires at the room edges.',
      imageAlt:
        'A volcano is visible through a workshop’s arched opening, with ash and approaching lava glow pressing toward the nearest threshold while the room’s objects remain intact.',
      choices: [
        { id: 'exponential', label: 'Exponential growth, such as O(2ⁿ)' },
        { id: 'factorial', label: 'Factorial growth, such as O(n!)' },
      ],
      correctChoice: 'factorial',
      explanation:
        'This is the factorial growth family because the volcano and threatened threshold encode the most severe runtime environment. Exponential growth would require multiplying flame fronts at room edges rather than the volcano signature. In code, enumerating all permutations gives n! arrangements, with an additional n factor when copying each complete arrangement.',
    }),
  ],
};

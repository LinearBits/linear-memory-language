import { MEMORY_LANGUAGE_CIPHER_ART } from '@/content/_generated/memoryLanguageCipherArt';
import { MEMORY_LANGUAGE_PUBLIC_INFERENCES } from '@/content/_generated/memoryLanguagePublicInferences2026_10_24';
import { cipherArtKey } from './cipherArtKeys';
import type {
  MemoryLanguageQuizChapter,
  MemoryLanguageQuizQuestion,
} from './memoryLanguageQuizTypes';

function sentence(value: string): string {
  return /[.!?]$/.test(value) ? value : `${value}.`;
}

function choiceLabel(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export const MEMORY_LANGUAGE_QUIZ_INFERENCE_CHAPTER: MemoryLanguageQuizChapter = {
  id: 'read-between-the-clues',
  title: 'Read between the clues',
  eyebrow: 'Chapter 14 · Inference cues',
  summary:
    'Read visible cause and effect: reuse, stale answers, shared work, limits, state changes, and time.',
  accent: '#d69d5b',
  questions: MEMORY_LANGUAGE_PUBLIC_INFERENCES.map((rule): MemoryLanguageQuizQuestion => {
    const artKey = cipherArtKey.inference(rule.id);
    const art = MEMORY_LANGUAGE_CIPHER_ART[artKey];
    const answerOrder = [...rule.id].reduce(
      (hash, character) => (Math.imul(hash, 31) + character.charCodeAt(0)) >>> 0,
      0,
    );
    const correct = { id: 'inferred', label: choiceLabel(rule.meaning) };
    const nearMiss = { id: 'near-miss', label: choiceLabel(rule.nearMiss) };
    const explanation = `This is ${rule.meaning} because ${sentence(rule.inference)} ${rule.nearMiss} would require ${sentence(rule.nearMissRequires)} In code, ${sentence(rule.code)}`;
    return {
      id: `inference-${rule.id}`,
      artKey,
      prompt: rule.question,
      hint: rule.hint,
      imagePath: art?.sheet ?? `/assets/memory-language/cipher/${artKey}-sheet.webp`,
      imageAlt: rule.observation,
      imageWidth: art?.sheetWidth ?? 1200,
      imageHeight: art?.sheetHeight ?? 900,
      ...(art ? { imageSources: art.sheetSources } : {}),
      choices: answerOrder % 2 === 0 ? [correct, nearMiss] : [nearMiss, correct],
      correctChoice: 'inferred',
      feedback: { correct: explanation, wrong: explanation },
    };
  }),
};

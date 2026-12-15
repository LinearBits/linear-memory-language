import { MEMORY_LANGUAGE_CIPHER_ART } from '@/content/_generated/memoryLanguageCipherArt';
import type {
  MemoryLanguageQuizChoice,
  MemoryLanguageQuizQuestion,
} from './memoryLanguageQuizTypes';

export function cipherQuestion(question: {
  artKey: string;
  prompt: string;
  hint: string;
  imageAlt: string;
  choices: readonly [MemoryLanguageQuizChoice, MemoryLanguageQuizChoice];
  correctChoice: string;
  explanation: string;
}): MemoryLanguageQuizQuestion {
  const art = MEMORY_LANGUAGE_CIPHER_ART[question.artKey];
  return {
    id: question.artKey.replace('/', '-'),
    artKey: question.artKey,
    prompt: question.prompt,
    hint: question.hint,
    imagePath: art?.sheet ?? `/assets/memory-language/cipher/${question.artKey}-sheet.webp`,
    imageAlt: question.imageAlt,
    ...(art
      ? {
          imageWidth: art.sheetWidth,
          imageHeight: art.sheetHeight,
          imageSources: art.sheetSources,
        }
      : {}),
    choices: question.choices,
    correctChoice: question.correctChoice,
    feedback: { correct: question.explanation, wrong: question.explanation },
  };
}

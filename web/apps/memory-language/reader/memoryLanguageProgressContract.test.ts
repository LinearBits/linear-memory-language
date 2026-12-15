import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { MEMORY_LANGUAGE_PROGRESS_VERSION } from '@/store/persistence/memoryLanguageGuestProgress';
import {
  MEMORY_LANGUAGE_QUIZ_CHAPTERS,
  MEMORY_LANGUAGE_QUIZ_QUESTION_COUNT,
} from './memoryLanguageQuizData';

const backendManifest = new URL(
  '../../../../../linear-bits-oss/backend/internal/domains/learning/learning/memory_language_progress_api.go',
  import.meta.url,
);

describe('Memory Language progress contract', () => {
  it.skipIf(!existsSync(backendManifest))(
    'syncs every published question under the existing passport version',
    () => {
      const source = readFileSync(backendManifest, 'utf8');
      const ids = /ids := \[\]string\{([\s\S]*?)\n\t\t\}/.exec(source)?.[1];
      expect(ids).toBeDefined();
      const accepted = [...ids!.matchAll(/"([a-z0-9-]+)"/g)].map((match) => match[1]!);
      const published = MEMORY_LANGUAGE_QUIZ_CHAPTERS.flatMap((chapter) =>
        chapter.questions.map((question) => question.id),
      );
      expect(accepted.sort()).toEqual(published.sort());
      expect(Number(/maxMemoryLanguageCompletedQuestions\s*=\s*(\d+)/.exec(source)?.[1])).toBe(
        MEMORY_LANGUAGE_QUIZ_QUESTION_COUNT,
      );
      expect(/memoryLanguageProgressVersion\s*=\s*"([^"]+)"/.exec(source)?.[1]).toBe(
        MEMORY_LANGUAGE_PROGRESS_VERSION,
      );
    },
  );
});

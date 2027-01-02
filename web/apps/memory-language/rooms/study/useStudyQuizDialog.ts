import { lazy } from 'react';
import { loadMemoryLanguageQuizDialog } from '@/lib/memory/memoryLanguageQuizHost';
import { createRuntimeToken, type AppRuntime } from '@/lib/runtime/appRuntimeTypes';
import { useAppRuntime } from '@/lib/runtime/RuntimeContext';

const createQuizDialog = (runtime: AppRuntime) => lazy(() => loadMemoryLanguageQuizDialog(runtime));
const quizDialog = createRuntimeToken<ReturnType<typeof createQuizDialog>>('memory-language/studyQuiz');

export function useStudyQuizDialog() {
  return useAppRuntime().get(quizDialog, createQuizDialog);
}

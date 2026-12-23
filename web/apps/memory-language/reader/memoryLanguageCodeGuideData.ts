import { CODE_GUIDE_CORE_CHAPTERS } from './memoryLanguageCodeGuideCore';
import { CODE_GUIDE_VARIATION_CHAPTERS } from './memoryLanguageCodeGuideCatalog';
import { CODE_GUIDE_GRAPH_DATA_CHAPTER } from './memoryLanguageCodeGuideGraph';
import type {
  CodeGuideChapter,
  CodeGuideEntry,
  CodeGuideSpread,
} from './memoryLanguageCodeGuideTypes';

export type { CodeGuideChapter, CodeGuideEntry, CodeGuideSpread };

export const MEMORY_LANGUAGE_CODE_GUIDE_CHAPTERS: readonly CodeGuideChapter[] = [
  ...CODE_GUIDE_CORE_CHAPTERS,
  ...CODE_GUIDE_VARIATION_CHAPTERS,
  CODE_GUIDE_GRAPH_DATA_CHAPTER,
];

export const MEMORY_LANGUAGE_CODE_GUIDE_SPREADS: readonly CodeGuideSpread[] =
  MEMORY_LANGUAGE_CODE_GUIDE_CHAPTERS.flatMap((chapter) => {
    const spreads: CodeGuideSpread[] = [];
    for (let index = 0; index < chapter.entries.length; index += 2) {
      const first = chapter.entries[index];
      const second = chapter.entries[index + 1];
      if (first && second) spreads.push({ chapter, entries: [first, second] });
    }
    return spreads;
  });

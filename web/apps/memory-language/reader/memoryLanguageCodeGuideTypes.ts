import type { ProgrammingLanguage } from '@/lib/programmingLanguage';

export type CodeGuideEntry = Readonly<{
  id: string;
  title: string;
  cue: string;
  imageIds: readonly string[];
  assets?: readonly CodeGuideVisual[];
  code: Readonly<Record<ProgrammingLanguage, string>>;
  note?: string;
}>;

type CodeGuideVisual = Readonly<{
  src: string;
  alt: string;
  label: string;
}>;

export type CodeGuideChapter = Readonly<{
  id: string;
  title: string;
  accent: string;
  entries: readonly CodeGuideEntry[];
}>;

export type CodeGuideSpread = Readonly<{
  chapter: CodeGuideChapter;
  entries: readonly [CodeGuideEntry, CodeGuideEntry];
}>;

export function entry(
  id: string,
  title: string,
  cue: string,
  imageIds: readonly string[],
  java: string,
  python: string,
  go: string,
  note?: string,
): CodeGuideEntry {
  return { id, title, cue, imageIds, code: { java, python, go }, ...(note ? { note } : {}) };
}

export function guideEntry(
  id: string,
  title: string,
  cue: string,
  assetName: string,
  alt: string,
  java: string,
  python: string,
  go: string,
  note?: string,
): CodeGuideEntry {
  return {
    id,
    title,
    cue,
    imageIds: [],
    assets: [{ src: `/assets/memory-language/guide/${assetName}`, alt, label: title }],
    code: { java, python, go },
    ...(note ? { note } : {}),
  };
}

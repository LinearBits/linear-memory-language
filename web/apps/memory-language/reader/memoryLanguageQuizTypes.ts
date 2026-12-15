/** The City Decoder quiz's shapes, apart from the chapter data that imports them. */
export type MemoryLanguageQuizChoice = Readonly<{
  id: string;
  label: string;
}>;

type MemoryLanguageQuizFeedback = Readonly<{
  correct: string;
  wrong: string;
}>;

export type MemoryLanguageQuizQuestion = Readonly<{
  id: string;
  /**
   * Cipher-art questions carry the manifest key their scene is cropped from
   * (`beacon/rolled-sheet`); the original quiz-shoot questions have none. The
   * data test resolves every key against the art manifest so a question can
   * never point at a scene that does not exist.
   */
  artKey?: string;
  prompt: string;
  hint: string;
  imagePath: string;
  imageAlt: string;
  imageWidth?: number;
  imageHeight?: number;
  imageSources?: readonly { src: string; width: number }[];
  choices: readonly [MemoryLanguageQuizChoice, MemoryLanguageQuizChoice];
  correctChoice: string;
  feedback: MemoryLanguageQuizFeedback;
}>;

export type MemoryLanguageQuizChapter = Readonly<{
  id: string;
  title: string;
  eyebrow: string;
  summary: string;
  accent: string;
  questions: readonly MemoryLanguageQuizQuestion[];
}>;

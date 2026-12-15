import { describe, expect, it } from 'vitest';
import { chooseBuildStepLanguage } from './depthLanguageSteps';

const steps = [
  { fact: { id: 'input' }, snippet: 'left, right := 0, len(nums)-1' },
  { fact: { id: 'data' }, snippet: null },
  { fact: { id: 'result' }, snippet: 'return nil' },
];

const translations = {
  java: { input: 'int low = 0, high = numbers.length - 1;', result: 'return null;' },
  python: { input: 'low, high = 0, len(numbers) - 1' },
};

describe('chooseBuildStepLanguage', () => {
  it('uses the learner’s language when every step that shows code has a translation', () => {
    const choice = chooseBuildStepLanguage({
      steps,
      authored: 'go',
      wanted: 'Java',
      translations,
      solution: undefined,
    });
    expect(choice.language).toBe('java');
    expect([...(choice.snippets ?? [])]).toEqual([
      ['input', 'int low = 0, high = numbers.length - 1;'],
      ['result', 'return null;'],
    ]);
  });

  it('keeps the authored Go when a step is missing from the translation', () => {
    expect(
      chooseBuildStepLanguage({
        steps,
        authored: 'go',
        wanted: 'python',
        translations,
        solution: undefined,
      }),
    ).toEqual({ language: 'go', snippets: null });
  });

  it('keeps the authored Go for Go learners, rooms with no translation, and prose cues', () => {
    const base = { steps, translations, solution: undefined };
    expect(chooseBuildStepLanguage({ ...base, authored: 'go', wanted: 'go' }).language).toBe('go');
    expect(
      chooseBuildStepLanguage({ ...base, authored: 'go', wanted: 'java', translations: null })
        .snippets,
    ).toBeNull();
    expect(chooseBuildStepLanguage({ ...base, authored: null, wanted: 'java' })).toEqual({
      language: null,
      snippets: null,
    });
  });

  it('re-checks the translation against the solution the learner loaded', () => {
    const base = { steps, authored: 'go', wanted: 'java', translations };
    const reference = 'int low = 0, high = numbers.length - 1;\nreturn null;';
    expect(
      chooseBuildStepLanguage({ ...base, solution: { lang: 'java', text: reference } }).language,
    ).toBe('java');
    expect(
      chooseBuildStepLanguage({ ...base, solution: { lang: 'java', text: 'return null;' } }),
    ).toEqual({ language: 'go', snippets: null });
  });
});

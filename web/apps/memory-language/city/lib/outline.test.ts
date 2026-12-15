import { describe, expect, it } from 'vitest';
import { parseMarkdown, type Block, type Heading } from './markdown';
import { outlineEntries } from './outline';

const headings = parseMarkdown(
  '# Grammar\n\n## 1. Prime Rules\n\n### Walkable rooms\n\n#### Doors\n\n## 2. The Room Sentence\n',
).filter((block: Block): block is Heading => block.type === 'heading');

const texts = (entries: readonly Heading[]) => entries.map((heading) => heading.text);

describe('the grammar outline', () => {
  it('lists chapters and their sections, never the title or deeper headings', () => {
    expect(texts(outlineEntries(headings, ''))).toEqual([
      '1. Prime Rules',
      'Walkable rooms',
      '2. The Room Sentence',
    ]);
  });

  it('keeps to chapters when subsections are off', () => {
    expect(texts(outlineEntries(headings, '  ', false))).toEqual([
      '1. Prime Rules',
      '2. The Room Sentence',
    ]);
  });

  it('finds any heading below the title, at any depth, ignoring case', () => {
    expect(texts(outlineEntries(headings, 'DOOR', false))).toEqual(['Doors']);
    expect(texts(outlineEntries(headings, 'grammar'))).toEqual([]);
  });
});

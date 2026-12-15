import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { parseMarkdown, type Block } from './markdown';
import { parseInline, plainText, slugify } from './markdownInline';

const grammarPath = join(
  dirname(fileURLToPath(import.meta.url)),
  '../../../../../../linear-bits-oss/web/public/erp-apps/big-o-city/content/memory-language/grammar.md',
);

describe('inline marks', () => {
  it('reads strong, emphasis, and code spans', () => {
    expect(parseInline('a **bold** and _soft_ and *lean* `x_y`')).toEqual([
      { type: 'text', text: 'a ' },
      { type: 'strong', children: [{ type: 'text', text: 'bold' }] },
      { type: 'text', text: ' and ' },
      { type: 'em', children: [{ type: 'text', text: 'soft' }] },
      { type: 'text', text: ' and ' },
      { type: 'em', children: [{ type: 'text', text: 'lean' }] },
      { type: 'text', text: ' ' },
      { type: 'code', text: 'x_y' },
    ]);
  });

  it('leaves snake_case words, lone stars, and escapes as text', () => {
    expect(parseInline('null_marker and deep_source')).toEqual([
      { type: 'text', text: 'null_marker and deep_source' },
    ]);
    expect(plainText(parseInline('2 * 3 = 6, A\\* search'))).toBe('2 * 3 = 6, A* search');
  });

  it('keeps markup inside code spans literal', () => {
    expect(parseInline('**`a**b`**')).toEqual([
      { type: 'strong', children: [{ type: 'code', text: 'a**b' }] },
    ]);
  });

  it('allows web and in-page links only', () => {
    expect(parseInline('[docs](https://example.com/a)')).toEqual([
      {
        type: 'link',
        href: 'https://example.com/a',
        children: [{ type: 'text', text: 'docs' }],
      },
    ]);
    expect(parseInline('[top](#prime-rules)')[0]).toMatchObject({
      type: 'link',
      href: '#prime-rules',
    });
    expect(parseInline('[x](javascript:alert)')).toEqual([
      { type: 'text', text: '[x](javascript:alert)' },
    ]);
  });
});

describe('blocks', () => {
  it('slugs headings like GitHub and numbers repeats', () => {
    const blocks = parseMarkdown(
      '# Title — v2\n\n## 3. Owners, Beacons & Cast\n\n## Notes\n\n## Notes',
    );
    expect(blocks.map((block) => (block.type === 'heading' ? block.id : block.type))).toEqual([
      'title--v2',
      '3-owners-beacons--cast',
      'notes',
      'notes-1',
    ]);
    expect(slugify('§3.7 Inference cues')).toBe('37-inference-cues');
  });

  it('nests lists by indentation and joins wrapped lines', () => {
    const [list] = parseMarkdown(
      '1. **First** item\n   wraps here\n   - child one\n   - child two\n2. Second\n\n10. Tenth',
    ) as [Extract<Block, { type: 'list' }>];
    expect(list.ordered).toBe(true);
    expect(list.items).toHaveLength(3);
    expect(plainText(list.items[0]!.children)).toBe('First item wraps here');
    expect(list.items[0]!.sublists[0]!.items.map((item) => plainText(item.children))).toEqual([
      'child one',
      'child two',
    ]);
    expect(plainText(list.items[2]!.children)).toBe('Tenth');
  });

  it('reads task lists', () => {
    const [list] = parseMarkdown('- [ ] open\n- [x] done') as [Extract<Block, { type: 'list' }>];
    expect(list.items.map((item) => item.checked)).toEqual([false, true]);
  });

  it('reads tables with alignment and escaped pipes', () => {
    const [table] = parseMarkdown(
      '| A | B |\n| :-- | --: |\n| `x|y` | 1 \\| 2 |\n| **z** | 3 |',
    ) as [Extract<Block, { type: 'table' }>];
    expect(table.align).toEqual(['left', 'right']);
    expect(table.rows).toHaveLength(2);
    expect(plainText(table.rows[0]![0]!)).toBe('x|y');
    expect(plainText(table.rows[0]![1]!)).toBe('1 | 2');
  });

  it('keeps fenced code verbatim and reads quotes and rules', () => {
    const blocks = parseMarkdown(
      '```yaml\nroom:\n  **not bold**\n```\n\n> **Quote**\n\n---\n\nText',
    );
    expect(blocks[0]).toEqual({
      type: 'code',
      lang: 'yaml',
      text: 'room:\n  **not bold**',
    });
    expect(blocks[1]).toMatchObject({ type: 'quote' });
    expect(blocks[2]).toEqual({ type: 'rule' });
    expect(blocks[3]).toMatchObject({ type: 'paragraph' });
  });
});

describe('the Memory Language grammar', () => {
  const blocks = parseMarkdown(readFileSync(grammarPath, 'utf8'));
  const headings = blocks.filter((block) => block.type === 'heading');

  it('parses every heading with a unique slug', () => {
    expect(headings[0]).toMatchObject({ level: 1 });
    expect(headings[0]?.text).toMatch(/^The Memory Room Grammar/);
    expect(headings.length).toBeGreaterThan(50);
    expect(new Set(headings.map((heading) => heading.id)).size).toBe(headings.length);
  });

  it('turns the pipe tables into tables', () => {
    const tables = blocks.filter((block) => block.type === 'table');
    expect(tables.length).toBeGreaterThan(10);
    for (const table of tables) {
      for (const row of table.rows) expect(row.length).toBeLessThanOrEqual(table.head.length + 1);
    }
  });
});

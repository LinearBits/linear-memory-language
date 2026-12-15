import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { MEMORY_ROOM_GRAMMAR } from '@/content/_generated/memoryRoomGrammar';
import { InlineMd } from './InlineMd';

const html = (text: string, extra: Partial<Parameters<typeof InlineMd>[0]> = {}) =>
  renderToStaticMarkup(<InlineMd text={text} {...extra} />);

describe('InlineMd', () => {
  it('renders bold, italic, code and links', () => {
    expect(html('a **bold** and _italic_ and `code` and [x](http://y)')).toBe(
      'a <b>bold</b> and <i>italic</i> and <code class="memlang-code">code</code> and <a href="http://y" target="_blank" rel="noreferrer">x</a>',
    );
  });

  it('refuses javascript: and data: link targets', () => {
    expect(html('[x](javascript:alert(1))')).toBe('x');
    expect(html('[x](data:text/html,hi)')).toBe('x');
  });

  it('nests italic and code inside bold without looping (shared-regex re-entrancy)', () => {
    expect(html('**Badger inside a maze = _DFS_ with `dfs(u)`.** tail **two**')).toBe(
      '<b>Badger inside a maze = <i>DFS</i> with <code class="memlang-code">dfs(u)</code>.</b> tail <b>two</b>',
    );
  });

  it('leaves word-internal underscores and lone asterisks alone', () => {
    expect(html('snake_case stays; a * b stays; 2 * 3')).toBe(
      'snake_case stays; a * b stays; 2 * 3',
    );
  });

  it('unescapes markdown escapes', () => {
    expect(html('A\\* heuristic and a \\| pipe')).toBe('A* heuristic and a | pipe');
  });

  it('turns § references into in-page jumps when the section exists', () => {
    const onJump = vi.fn();
    const out = html('see §3.2 and §5a and §8a(b) and §99', {
      grammar: MEMORY_ROOM_GRAMMAR,
      onJump,
    });
    expect(out).toContain('href="#memlang-3-2"');
    expect(out).toContain('href="#memlang-5a"');
    expect(out).toContain('href="#memlang-8a"');
    expect(out).toContain('§99');
    expect(out).not.toContain('href="#memlang-99"');
  });

  it('can drop the leading bold lead', () => {
    expect(html('**Walkable.** Every room is a place.', { dropLead: true })).toBe(
      'Every room is a place.',
    );
  });

  it('renders every cell of the generated grammar without throwing', () => {
    let cells = 0;
    for (const section of MEMORY_ROOM_GRAMMAR.sections) {
      for (const block of section.blocks) {
        if (block.kind === 'table') {
          for (const row of block.rows)
            for (const cell of row) {
              html(cell, { grammar: MEMORY_ROOM_GRAMMAR, onJump: () => {} });
              cells += 1;
            }
        }
      }
    }
    expect(cells).toBeGreaterThan(400);
  });
});

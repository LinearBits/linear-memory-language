import type {
  GrammarBlock,
  GrammarListItem,
  MemoryRoomGrammar,
} from '@/shell/memoryLanguageContentSeam';
import { InlineMd } from './InlineMd';

/**
 * Generic renderer for grammar blocks — paragraphs, (nested / checklist) lists,
 * tables, code, quotes. Sections with a bespoke layout pick the blocks they
 * need and hand the rest here, so nothing in the doc is ever dropped.
 */

export interface BlocksProps {
  blocks: readonly GrammarBlock[];
  grammar: MemoryRoomGrammar;
  onJump: (id: string) => void;
  /** Skip horizontal rules (the doc separates sections with them). */
  hideRules?: boolean;
}

export function GrammarBlocks({ blocks, grammar, onJump, hideRules = true }: BlocksProps) {
  return (
    <>
      {blocks.map((block, i) => (
        <GrammarBlockView
          key={i}
          block={block}
          grammar={grammar}
          onJump={onJump}
          hideRules={hideRules}
        />
      ))}
    </>
  );
}

function GrammarBlockView({
  block,
  grammar,
  onJump,
  hideRules = true,
}: {
  block: GrammarBlock;
  grammar: MemoryRoomGrammar;
  onJump: (id: string) => void;
  hideRules?: boolean;
}) {
  switch (block.kind) {
    case 'paragraph':
      return (
        <p className="memlang-p">
          <InlineMd text={block.text} grammar={grammar} onJump={onJump} />
        </p>
      );
    case 'list':
      return (
        <GrammarList
          ordered={block.ordered}
          items={block.items}
          grammar={grammar}
          onJump={onJump}
        />
      );
    case 'table':
      return (
        <GrammarTable header={block.header} rows={block.rows} grammar={grammar} onJump={onJump} />
      );
    case 'code':
      return (
        <pre className="memlang-pre" data-lang={block.lang || undefined}>
          <code>{block.text}</code>
        </pre>
      );
    case 'quote':
      return (
        <blockquote className="memlang-quote">
          <InlineMd text={block.text} grammar={grammar} onJump={onJump} />
        </blockquote>
      );
    case 'heading':
      return (
        <h4 className="memlang-h4">
          <InlineMd text={block.text} grammar={grammar} onJump={onJump} />
        </h4>
      );
    case 'rule':
      return hideRules ? null : <hr className="memlang-hr" />;
    default:
      return null;
  }
}

function GrammarList({
  ordered,
  items,
  grammar,
  onJump,
  className,
}: {
  ordered: boolean;
  items: readonly GrammarListItem[];
  grammar: MemoryRoomGrammar;
  onJump: (id: string) => void;
  className?: string;
}) {
  const Tag = ordered ? 'ol' : 'ul';
  const isChecklist = items.some((item) => item.checked !== undefined);
  return (
    <Tag
      className={`memlang-list${isChecklist ? ' memlang-list--check' : ''}${className ? ` ${className}` : ''}`}
    >
      {items.map((item, i) => (
        <li key={i} className={item.checked !== undefined ? 'memlang-check' : undefined}>
          {item.checked !== undefined ? (
            <span className="memlang-check-box" aria-hidden>
              {item.checked ? '☑' : '☐'}
            </span>
          ) : null}
          <span className="memlang-li-text">
            <InlineMd text={item.text} grammar={grammar} onJump={onJump} />
          </span>
          {item.children?.map((child, j) => (
            <GrammarBlockView key={j} block={child} grammar={grammar} onJump={onJump} />
          ))}
        </li>
      ))}
    </Tag>
  );
}

function GrammarTable({
  header,
  rows,
  grammar,
  onJump,
  className,
}: {
  header: readonly string[];
  rows: readonly (readonly string[])[];
  grammar: MemoryRoomGrammar;
  onJump: (id: string) => void;
  className?: string;
}) {
  return (
    <div className={`memlang-table-wrap${className ? ` ${className}` : ''}`}>
      <table className="memlang-table">
        {header.length ? (
          <thead>
            <tr>
              {header.map((cell, i) => (
                <th key={i} scope="col">
                  <InlineMd text={cell} grammar={grammar} onJump={onJump} />
                </th>
              ))}
            </tr>
          </thead>
        ) : null}
        <tbody>
          {rows.map((row, r) => (
            <tr key={r}>
              {row.map((cell, c) => (
                <td key={c}>
                  <InlineMd text={cell} grammar={grammar} onJump={onJump} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

import { Fragment, type ReactNode } from 'react';
import { safeHref } from '@linearbits/shared/blocks';
import type { MemoryRoomGrammar } from '@/content/memoryRoomGrammar/types';
import { resolveSectionRef } from '@/content/memoryRoomGrammar/grammarModel';

/**
 * Renders the grammar doc's inline markdown — `**bold**`, `_italic_`,
 * `` `code` ``, `[text](url)`, and `§3.2`-style section references (which become
 * in-page links) — as React nodes. No HTML is ever injected.
 */

export interface InlineMdProps {
  text: string;
  grammar?: MemoryRoomGrammar;
  onJump?: (sectionId: string) => void;
  /** Drop the leading `**Lead.**` run (used when a card title already shows it). */
  dropLead?: boolean;
}

const TOKEN =
  /(`[^`]*`)|(\*\*(?:[^*]|\*(?!\*))+?\*\*)|((?:^|(?<=[\s(—–\/>]))_(?:[^_]|_(?=\w))+?_(?=[\s).,;:!?—–\/<]|$))|(\[([^\]]+)\]\(((?:[^()\s]|\([^)]*\))+)\))|(§\s?\d+[a-z]?(?:\.\d+)?(?:\([a-z]\))?)/g;

export function InlineMd({ text, grammar, onJump, dropLead }: InlineMdProps) {
  const source = dropLead ? text.replace(/^\s*\*\*[^*]+\*\*\s*/, '') : text;
  return <>{renderInline(source, grammar, onJump, 0)}</>;
}

function renderInline(
  text: string,
  grammar: MemoryRoomGrammar | undefined,
  onJump: ((id: string) => void) | undefined,
  depth: number,
): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let key = 0;
  const push = (node: ReactNode) => out.push(<Fragment key={key++}>{node}</Fragment>);
  const plain = (s: string) => (s ? push(unescape(s)) : undefined);

  // matchAll clones TOKEN's state per iterator, so nested bold/italic renders
  // can re-enter renderInline without resetting the outer loop's lastIndex.
  for (const m of text.matchAll(TOKEN)) {
    if (m.index > last) plain(text.slice(last, m.index));
    const [whole, code, bold, italic, link, linkText, linkHref, ref] = m;
    if (code) {
      push(<code className="memlang-code">{code.slice(1, -1)}</code>);
    } else if (bold) {
      const inner = bold.slice(2, -2);
      push(<b>{depth < 3 ? renderInline(inner, grammar, onJump, depth + 1) : unescape(inner)}</b>);
    } else if (italic) {
      const inner = italic.slice(1, -1);
      push(<i>{depth < 3 ? renderInline(inner, grammar, onJump, depth + 1) : unescape(inner)}</i>);
    } else if (link && linkText && linkHref) {
      const href = safeHref(linkHref);
      if (href === '#') {
        push(linkText);
      } else {
        push(
          <a href={href} target="_blank" rel="noreferrer">
            {linkText}
          </a>,
        );
      }
    } else if (ref) {
      const target = grammar ? resolveSectionRef(grammar, ref) : null;
      if (target && onJump) {
        push(
          <a
            href={`#memlang-${target}`}
            className="memlang-ref"
            onClick={(e) => {
              e.preventDefault();
              onJump(target);
            }}
          >
            {ref}
          </a>,
        );
      } else {
        push(ref);
      }
    } else {
      plain(whole);
    }
    last = m.index + whole.length;
  }
  if (last < text.length) plain(text.slice(last));
  return out;
}

function unescape(s: string): string {
  return s.replace(/\\([*_|`[\]\\])/g, '$1');
}

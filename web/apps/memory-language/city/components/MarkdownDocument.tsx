import { memo, type ReactNode } from 'react';
import { chromeText, cn, focusRing } from '@linearbits/sdk/ui';
import { focusLanding, landingRing } from '@memory/chrome/focus';
import type { Align, Block, ListBlock } from '../lib/markdown';
import type { Inline } from '../lib/markdownInline';

/** DOM id for a heading slug; the prefix keeps the grammar's ids clear of the app's. */
function headingDomId(slug: string): string {
  return `boc-grammar-${slug}`;
}

/**
 * Scrolls a heading into view; `focus` also moves focus there, as following an
 * in-page link does, with a focus ring for a keyboard reader.
 */
export function scrollToHeading(slug: string, { focus = false } = {}): void {
  const heading = document.getElementById(headingDomId(slug));
  heading?.scrollIntoView({ block: 'start' });
  if (focus && heading) focusLanding(heading, { preventScroll: true });
}

function Inlines({ nodes }: { readonly nodes: readonly Inline[] }) {
  return (
    <>
      {nodes.map((node, index) => {
        switch (node.type) {
          case 'text':
            return node.text;
          case 'strong':
            return (
              <strong key={index} className="font-semibold text-ink">
                <Inlines nodes={node.children} />
              </strong>
            );
          case 'em':
            return (
              <em key={index}>
                <Inlines nodes={node.children} />
              </em>
            );
          case 'code':
            return (
              <code
                key={index}
                className="rounded-[4px] bg-panel2 px-1 py-px font-mono text-[0.85em] text-ink"
              >
                {node.text}
              </code>
            );
          case 'link': {
            const anchor = node.href.startsWith('#') ? node.href.slice(1) : null;
            return (
              <a
                key={index}
                href={anchor ? `#${headingDomId(anchor)}` : node.href}
                {...(anchor
                  ? {
                      onClick: (event) => {
                        event.preventDefault();
                        scrollToHeading(anchor, { focus: true });
                      },
                    }
                  : { target: '_blank', rel: 'noreferrer' })}
                className={cn(focusRing, 'text-[var(--eh-ink)] underline underline-offset-2')}
              >
                <Inlines nodes={node.children} />
              </a>
            );
          }
        }
      })}
    </>
  );
}

const HEADING_CLASS: Record<number, string> = {
  1: 'heading-title mt-2 mb-3',
  2: 'heading-section mt-8 mb-3 border-b border-border-default pb-2',
  3: 'heading-subSection mt-6 mb-2',
  4: 'heading-default mt-5 mb-2',
  5: 'heading-compact mt-4 mb-1.5',
  6: 'heading-compact mt-4 mb-1.5 text-foreground-light',
};

function alignClass(align: Align | undefined): string | undefined {
  return align === 'center' ? 'text-center' : align === 'right' ? 'text-end' : undefined;
}

function List({ list }: { readonly list: ListBlock }) {
  const Tag = list.ordered ? 'ol' : 'ul';
  return (
    <Tag
      {...(list.ordered && list.start !== 1 ? { start: list.start } : {})}
      className={cn('my-2 grid gap-1 ps-6', list.ordered ? 'list-decimal' : 'list-disc')}
    >
      {list.items.map((item, index) => (
        <li
          key={index}
          className={cn('ps-1 marker:text-ink3', item.checked !== null && 'list-none -ms-5')}
        >
          {item.checked !== null && (
            <span aria-hidden="true" className="me-1.5 inline-block w-4 text-[var(--eh-ink)]">
              {item.checked ? '☑' : '☐'}
            </span>
          )}
          <Inlines nodes={item.children} />
          {item.sublists.map((sublist, subIndex) => (
            <List key={subIndex} list={sublist} />
          ))}
        </li>
      ))}
    </Tag>
  );
}

function BlockView({ block }: { readonly block: Block }): ReactNode {
  switch (block.type) {
    case 'heading': {
      const Tag = `h${Math.min(6, Math.max(2, block.level))}` as 'h2';
      return (
        <Tag
          id={headingDomId(block.id)}
          tabIndex={-1}
          className={cn(
            'scroll-mt-3 leading-tight text-ink',
            landingRing,
            HEADING_CLASS[block.level],
          )}
        >
          <Inlines nodes={block.children} />
        </Tag>
      );
    }
    case 'paragraph':
      return (
        <p className="my-2.5">
          <Inlines nodes={block.children} />
        </p>
      );
    case 'list':
      return <List list={block} />;
    case 'table':
      return (
        <div className="my-3 max-w-full overflow-x-auto rounded-[var(--radius)] border border-border-default bg-surface-100 print:overflow-visible">
          <table className={cn(chromeText.xs, 'w-full border-collapse text-start')}>
            <thead className="bg-surface-75 text-text">
              <tr>
                {block.head.map((cell, index) => (
                  <th
                    key={index}
                    scope="col"
                    className={cn(
                      'border-b border-border-default px-2.5 py-1.5 align-bottom font-semibold',
                      alignClass(block.align[index]),
                    )}
                  >
                    <Inlines nodes={cell} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr key={rowIndex} className="border-b border-border-default last:border-b-0">
                  {row.map((cell, index) => (
                    <td
                      key={index}
                      className={cn(
                        'min-w-[8rem] px-2.5 py-1.5 align-top',
                        alignClass(block.align[index]),
                      )}
                    >
                      <Inlines nodes={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'code':
      return (
        <pre className="my-3 max-w-full overflow-x-auto rounded-[var(--radius)] border border-border-default bg-surface-75 p-3 font-mono text-[12px] leading-relaxed text-text print:overflow-visible print:whitespace-pre-wrap">
          <code>{block.text}</code>
        </pre>
      );
    case 'quote':
      return (
        <blockquote className="my-3 rounded-[var(--radius)] border border-border-default border-s-[3px] border-s-brand bg-surface-75 py-2 ps-4 pe-3 text-foreground-light">
          {block.children.map((child, index) => (
            <BlockView key={index} block={child} />
          ))}
        </blockquote>
      );
    case 'rule':
      return <hr className="my-6 border-border-default" />;
  }
}

/** Renders parsed Markdown blocks as React text: nothing is injected as HTML. */
export const MarkdownDocument = memo(function MarkdownDocument({
  blocks,
}: {
  readonly blocks: readonly Block[];
}) {
  return (
    <div className={cn(chromeText.sm, 'leading-relaxed text-ink2')}>
      {blocks.map((block, index) => (
        <BlockView key={index} block={block} />
      ))}
    </div>
  );
});

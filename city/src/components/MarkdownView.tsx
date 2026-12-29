import type { ReactNode } from 'react';
import { marked, type Token, type Tokens } from 'marked';

// The grammar links to its neighbors in docs/, which this site does not publish.
const DOCS_URL = 'https://github.com/LinearBits/linear-memory-language/blob/main/docs/';

function linkTarget(href: string): string | null {
  if (/^(?:https?:\/\/|#|\/(?!\/))/.test(href)) return href;
  return /^[\w-][\w./-]*\.md(?:#[\w-]*)?$/.test(href) ? `${DOCS_URL}${href}` : null;
}

function tokensToPlainText(tokens: Token[] | undefined): string {
  if (!tokens) return '';
  return tokens
    .map((token) => {
      switch (token.type) {
        case 'strong':
        case 'em':
        case 'del':
        case 'link':
        case 'heading':
        case 'paragraph':
        case 'blockquote':
          return tokensToPlainText((token as { tokens?: Token[] }).tokens);
        case 'text': {
          const t = token as Tokens.Text;
          return t.tokens ? tokensToPlainText(t.tokens) : t.text;
        }
        case 'codespan':
        case 'code':
        case 'escape':
          return (token as { text: string }).text;
        case 'image':
          return (token as Tokens.Image).text;
        case 'br':
        case 'space':
          return ' ';
        default:
          return 'raw' in token && typeof token.raw === 'string' ? token.raw : '';
      }
    })
    .join('');
}

function renderInlineTokens(tokens: Token[] | undefined, keyPrefix: string): ReactNode[] {
  if (!tokens) return [];
  return tokens.map((token, idx) => {
    const k = `${keyPrefix}-${idx}`;
    switch (token.type) {
      case 'codespan':
        return <code key={k}>{(token as Tokens.Codespan).text}</code>;
      case 'strong':
        return <strong key={k}>{renderInlineTokens((token as Tokens.Strong).tokens, k)}</strong>;
      case 'em':
        return <em key={k}>{renderInlineTokens((token as Tokens.Em).tokens, k)}</em>;
      case 'del':
        return <del key={k}>{renderInlineTokens((token as Tokens.Del).tokens, k)}</del>;
      case 'br':
        return <br key={k} />;
      case 'escape':
        return (token as Tokens.Escape).text;
      case 'link': {
        const link = token as Tokens.Link;
        const target = linkTarget(link.href);
        const label = renderInlineTokens(link.tokens, k);
        if (!target) return <span key={k}>{label}</span>;
        const external = target.startsWith('http');
        return (
          <a
            key={k}
            href={target}
            target={external ? '_blank' : undefined}
            rel={external ? 'noreferrer noopener' : undefined}
          >
            {label}
          </a>
        );
      }
      case 'text': {
        const t = token as Tokens.Text;
        return t.tokens ? renderInlineTokens(t.tokens, k) : t.text;
      }
      // Raw HTML is intentionally rendered as inert text (no dangerouslySetInnerHTML).
      case 'html':
        return (token as Tokens.HTML).text;
      default:
        return 'text' in token && typeof token.text === 'string' ? token.text : '';
    }
  });
}

function renderList(list: Tokens.List, key: string): ReactNode {
  const items = list.items.map((item, idx) => {
    const itemKey = `${key}-${idx}`;
    const children: ReactNode[] = [];
    item.tokens.forEach((child, cIdx) => {
      const ck = `${itemKey}-${cIdx}`;
      if (child.type === 'list') {
        children.push(renderList(child as Tokens.List, ck));
      } else if (child.type === 'text') {
        const t = child as Tokens.Text;
        children.push(
          <span key={ck}>{t.tokens ? renderInlineTokens(t.tokens, ck) : t.text}</span>,
        );
      } else if (child.type === 'paragraph') {
        children.push(
          <p key={ck}>{renderInlineTokens((child as Tokens.Paragraph).tokens, ck)}</p>,
        );
      } else if (child.type === 'space') {
        // Ignore inter-block list whitespace.
      } else {
        children.push(renderBlockToken(child, ck));
      }
    });
    return <li key={itemKey}>{children}</li>;
  });

  return list.ordered ? (
    <ol key={key} start={typeof list.start === 'number' ? list.start : undefined}>
      {items}
    </ol>
  ) : (
    <ul key={key}>{items}</ul>
  );
}

function renderBlockToken(token: Token, key: string): ReactNode {
  switch (token.type) {
    case 'space':
    case 'def':
      return null;
    case 'code': {
      const code = token as Tokens.Code;
      return (
        <pre key={key}>
          <code>{code.text}</code>
        </pre>
      );
    }
    case 'hr':
      return <hr key={key} />;
    case 'heading': {
      const h = token as Tokens.Heading;
      const content = renderInlineTokens(h.tokens, key);
      if (h.depth === 1) return <h1 key={key}>{content}</h1>;
      if (h.depth === 2) return <h2 key={key}>{content}</h2>;
      if (h.depth === 3) return <h3 key={key}>{content}</h3>;
      return <h4 key={key}>{content}</h4>;
    }
    case 'blockquote': {
      const bq = token as Tokens.Blockquote;
      return (
        <blockquote key={key}>
          <div className="md-prose">
            {bq.tokens.map((child, idx) => renderBlockToken(child, `${key}-${idx}`))}
          </div>
        </blockquote>
      );
    }
    case 'table': {
      const tbl = token as Tokens.Table;
      const headerLabel = tbl.header
        .map((cell) => stripMarkdownText(tokensToPlainText(cell.tokens)))
        .filter(Boolean)
        .join(', ');
      return (
        <div
          key={key}
          className="md-table-wrap"
          role="region"
          aria-label={`Table: ${headerLabel}`}
          tabIndex={0}
        >
          <table>
            <thead>
              <tr>
                {tbl.header.map((cell, ci) => (
                  <th key={ci}>{renderInlineTokens(cell.tokens, `${key}-th-${ci}`)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tbl.rows.map((row, ri) => (
                <tr key={ri}>
                  {tbl.header.map((_, ci) => (
                    <td key={ci}>
                      {renderInlineTokens(row[ci]?.tokens, `${key}-td-${ri}-${ci}`)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
    case 'list':
      return renderList(token as Tokens.List, key);
    case 'paragraph':
      return <p key={key}>{renderInlineTokens((token as Tokens.Paragraph).tokens, key)}</p>;
    case 'text': {
      const t = token as Tokens.Text;
      return <p key={key}>{t.tokens ? renderInlineTokens(t.tokens, key) : t.text}</p>;
    }
    case 'html':
      return <p key={key}>{(token as Tokens.HTML).text}</p>;
    default:
      return null;
  }
}

export function InlineMarkdown({ text }: { text: string }) {
  const tokens = marked.Lexer.lexInline(text, { gfm: true });
  return <>{renderInlineTokens(tokens, 'inline')}</>;
}

export function stripMarkdownText(text: string): string {
  const withoutRefs = text.replace(/\([^)]*§\d[^)]*\)/g, '');
  const tokens = marked.Lexer.lexInline(withoutRefs, { gfm: true });
  return tokensToPlainText(tokens).replace(/\s+/g, ' ').trim();
}

export function MarkdownView({ markdown }: { markdown: string }) {
  const tokens = marked.lexer(markdown.replace(/\r\n/g, '\n'), { gfm: true });
  return (
    <div className="md-prose">
      {tokens.map((token, idx) => renderBlockToken(token, `blk-${idx}`))}
    </div>
  );
}

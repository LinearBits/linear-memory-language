import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BookOpenText, ExternalLink, FileText, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { Btn, chromeText, cn, focusRing, Skeleton, SkeletonText } from '@linearbits/sdk/ui';
import { LoadFailed } from '@memory/chrome/feedback';
import { Stack } from '@memory/chrome/layout';
import { Page } from '@memory/chrome/Page';
import { PanelBoundary } from '@memory/chrome/PanelBoundary';
import { useKeys } from '@memory/chrome/useKeys';
import { usePref } from '@memory/chrome/usePref';
import { useQueryParam } from '@memory/chrome/useQueryParam';
import { GRAMMAR_URL, SOURCE_URL } from '../paths';
import { fetchStatic } from '../lib/catalog';
import { parseMarkdown, type Block, type Heading } from '../lib/markdown';
import { outlineEntries } from '../lib/outline';
import { GrammarContents } from '../components/GrammarContents';
import { MarkdownDocument, scrollToHeading } from '../components/MarkdownDocument';
import { OutLink } from '../components/parts';

type Load =
  | { readonly status: 'loading' }
  | { readonly status: 'error' }
  | { readonly status: 'ready'; readonly blocks: readonly Block[] };

const headerLinkClass = cn(
  chromeText.xs,
  focusRing,
  'inline-flex min-h-8 items-center gap-1 rounded-[var(--radius)] px-2 text-foreground-light transition-colors hover:text-text',
);

function isHeading(block: Block): block is Heading {
  return block.type === 'heading';
}

/** `/learn/memory/city/grammar`: the Memory Language grammar with a contents rail (`?section=<slug>`). */
export default function GrammarPage() {
  const [section, setSection] = useQueryParam('section', '');
  const [load, setLoad] = useState<Load>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);
  const [filter, setFilter] = useState('');
  const [contentsOpen, setContentsOpen] = usePref<boolean>('big-o-city.grammar.contents', true);
  const [subsections, setSubsections] = usePref<boolean>('big-o-city.grammar.subsections', true);
  const focusFilterOnMount = useRef(false);
  const scrolledTo = useRef<string | null>(null);

  const attachFilter = useCallback((input: HTMLInputElement | null) => {
    if (input && focusFilterOnMount.current) {
      focusFilterOnMount.current = false;
      input.focus();
    }
  }, []);

  useKeys(
    {
      '/': () => {
        focusFilterOnMount.current = true;
        setContentsOpen(true);
      },
    },
    !contentsOpen && load.status === 'ready',
  );

  useEffect(() => {
    const controller = new AbortController();
    fetchStatic(GRAMMAR_URL, controller.signal)
      .then((response) => response.text())
      .then(
        (text) => setLoad({ status: 'ready', blocks: parseMarkdown(text) }),
        (error: unknown) => {
          if (controller.signal.aborted) return;
          console.error('[big-o-city] grammar unavailable', error);
          setLoad({ status: 'error' });
        },
      );
    return () => controller.abort();
  }, [attempt]);

  const headings = useMemo(
    () => (load.status === 'ready' ? load.blocks.filter(isHeading) : []),
    [load],
  );
  const title = headings.find((heading) => heading.level === 1)?.text ?? 'Memory Language grammar';
  const contents = useMemo(
    () => outlineEntries(headings, filter, subsections),
    [headings, filter, subsections],
  );

  useEffect(() => {
    if (load.status !== 'ready' || !section || scrolledTo.current === section) return;
    scrolledTo.current = section;
    scrollToHeading(section);
  }, [load.status, section]);

  const open = (slug: string) => {
    scrolledTo.current = slug;
    scrollToHeading(slug, { focus: true });
    setSection(slug);
  };

  return (
    <Page
      icon={BookOpenText}
      title="Memory Language grammar"
      description={
        load.status === 'ready'
          ? `${title}: the open standard every memory room follows.`
          : 'The open standard every memory room follows.'
      }
      fill
      actions={
        <>
          {load.status === 'ready' && (
            <Btn
              icon={
                contentsOpen ? (
                  <PanelLeftClose aria-hidden="true" className="rtl:-scale-x-100" />
                ) : (
                  <PanelLeftOpen aria-hidden="true" className="rtl:-scale-x-100" />
                )
              }
              onClick={() => setContentsOpen(!contentsOpen)}
              aria-pressed={contentsOpen}
              title="Show or hide the contents rail"
            >
              Contents
            </Btn>
          )}
          <OutLink href={GRAMMAR_URL} className={headerLinkClass}>
            <FileText aria-hidden="true" className="size-3.5" />
            Markdown
          </OutLink>
          <OutLink href={SOURCE_URL} className={headerLinkClass}>
            <ExternalLink aria-hidden="true" className="size-3.5" />
            Source and licenses
          </OutLink>
        </>
      }
    >
      {load.status === 'loading' ? (
        <div aria-busy="true" className="flex min-h-0 flex-1 flex-col md:flex-row">
          {contentsOpen && (
            <Stack
              tight
              className="h-[35%] shrink-0 overflow-hidden border-b border-border-default bg-studio p-2 md:h-auto md:w-72 md:border-e md:border-b-0"
            >
              <Skeleton className="h-8 w-full" />
              <SkeletonText lines={6} />
            </Stack>
          )}
          <Stack tight className="max-w-3xl min-w-0 flex-1 px-[var(--hpad,1rem)] py-3">
            <Skeleton className="h-6 w-1/2" ariaLabel="Loading the grammar" />
            <SkeletonText lines={8} />
          </Stack>
        </div>
      ) : load.status === 'error' ? (
        <div className="flex flex-1 items-center justify-center p-[var(--hpad,1rem)]">
          <LoadFailed
            title="The grammar could not be loaded"
            error="Check your connection and try again."
            onRetry={() => {
              setLoad({ status: 'loading' });
              setAttempt((n) => n + 1);
            }}
            className="w-full max-w-lg"
          />
        </div>
      ) : (
        <div className="flex min-h-0 flex-1 flex-col md:flex-row print:block">
          {contentsOpen && (
            <GrammarContents
              contents={contents}
              filter={filter}
              onFilterChange={setFilter}
              subsections={subsections}
              onSubsectionsChange={setSubsections}
              current={section || null}
              onOpen={open}
              inputRef={attachFilter}
            />
          )}
          <article className="min-h-0 min-w-0 flex-1 overflow-y-auto bg-studio px-[var(--hpad,1rem)] py-4 print:overflow-visible">
            <div className="max-w-[90ch]">
              <PanelBoundary what="the grammar document">
                <MarkdownDocument blocks={load.blocks} />
              </PanelBoundary>
            </div>
          </article>
        </div>
      )}
    </Page>
  );
}

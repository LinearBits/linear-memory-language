import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useAppRuntime } from '@/lib/runtime/RuntimeContext';
import {
  BookOpenTextIcon,
  ExternalLinkIcon,
  FileTextIcon,
  PanelLeftCloseIcon,
  PanelLeftOpenIcon,
} from 'lucide-react';
import { Btn, chromeText, cn, focusRing, Skeleton, SkeletonText } from '@linearbits/sdk/ui';
import { LoadFailed } from '@memory/chrome/feedback';
import { Stack } from '@memory/chrome/layout';
import { PanelBoundary } from '@memory/chrome/PanelBoundary';
import { useKeys } from '@memory/chrome/useKeys';
import { GRAMMAR_URL, SOURCE_URL } from '../paths';
import { fetchStatic } from '../lib/catalog';
import { parseMarkdown, type Block, type Heading } from '../lib/markdown';
import { outlineEntries } from '../lib/outline';
import { GrammarContents } from './GrammarContents';
import { MarkdownDocument, scrollToHeading } from './MarkdownDocument';
import { OutLink } from './parts';

const headerLinkClass = cn(
  chromeText.xs,
  focusRing,
  'inline-flex min-h-8 items-center gap-1 rounded-[var(--radius)] px-2 text-foreground-light transition-colors hover:text-text',
);

function isHeading(block: Block): block is Heading {
  return block.type === 'heading';
}

export interface GrammarDocumentViewProps {
  readonly section: string;
  readonly onSectionChange: (slug: string) => void;
  readonly contentsOpen: boolean;
  readonly onToggleContents: () => void;
  readonly subsections: boolean;
  readonly onSubsectionsChange: (next: boolean) => void;
  readonly showToolbar?: boolean | undefined;
}

export function GrammarDocumentView({
  section,
  onSectionChange,
  contentsOpen,
  onToggleContents,
  subsections,
  onSubsectionsChange,
  showToolbar = true,
}: GrammarDocumentViewProps) {
  const runtime = useAppRuntime();
  const [filter, setFilter] = useState('');
  const focusFilterOnMount = useRef(false);
  const scrolledTo = useRef<string | null>(null);

  const attachFilter = useCallback((input: HTMLInputElement | null) => {
    if (input && focusFilterOnMount.current) {
      focusFilterOnMount.current = false;
      input.focus();
    }
  }, []);

  const grammarQuery = useQuery(
    {
      queryKey: ['memory-language', 'grammar-doc', GRAMMAR_URL],
      queryFn: async ({ signal }) => {
        try {
          const response = await fetchStatic(GRAMMAR_URL, signal);
          return parseMarkdown(await response.text());
        } catch (error: unknown) {
          if (!signal.aborted) {
            console.error('[big-o-city] grammar unavailable', error);
          }
          throw error;
        }
      },
      staleTime: Infinity,
      retry: false,
    },
    runtime.queryClient,
  );
  const load = grammarQuery.isError
    ? ({ status: 'error' } as const)
    : grammarQuery.data
      ? ({ status: 'ready', blocks: grammarQuery.data } as const)
      : ({ status: 'loading' } as const);

  useKeys(
    {
      '/': () => {
        focusFilterOnMount.current = true;
        if (!contentsOpen) onToggleContents();
      },
    },
    !contentsOpen && load.status === 'ready',
  );

  const headings = useMemo(
    () => (load.status === 'ready' ? load.blocks.filter(isHeading) : []),
    [load],
  );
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
    onSectionChange(slug);
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      {showToolbar ? (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-default bg-surface-75 px-3 py-1.5">
          <div className="flex items-center gap-2 text-[12px] text-foreground-light">
            <BookOpenTextIcon aria-hidden="true" className="size-3.5 text-[var(--eh-ink)]" />
            <span>The open standard every memory room follows.</span>
          </div>
          <div className="flex items-center gap-1.5">
            {load.status === 'ready' && (
              <Btn
                icon={
                  contentsOpen ? (
                    <PanelLeftCloseIcon aria-hidden="true" className="size-4 rtl:-scale-x-100" />
                  ) : (
                    <PanelLeftOpenIcon aria-hidden="true" className="size-4 rtl:-scale-x-100" />
                  )
                }
                onClick={onToggleContents}
                aria-pressed={contentsOpen}
                title="Show or hide the contents rail"
              >
                Contents
              </Btn>
            )}
            <OutLink href={GRAMMAR_URL} className={headerLinkClass}>
              <FileTextIcon aria-hidden="true" className="size-3.5" />
              Markdown
            </OutLink>
            <OutLink href={SOURCE_URL} className={headerLinkClass}>
              <ExternalLinkIcon aria-hidden="true" className="size-3.5" />
              Source and licenses
            </OutLink>
          </div>
        </div>
      ) : null}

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
            onRetry={() => void grammarQuery.refetch()}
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
              onSubsectionsChange={onSubsectionsChange}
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
    </div>
  );
}

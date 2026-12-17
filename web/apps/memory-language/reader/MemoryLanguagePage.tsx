import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { Skeleton } from '@linearbits/sdk/ui';
import { MemoryRouteBoundary } from '@memory/chrome/MemoryRouteBoundary';
import { MemorySystemStrip } from '@memory/chrome/MemorySystemStrip';
import { publicAppUrl } from '@linearbits/shared/api/config';
import { usePageSeo } from '@/hooks/useDocumentTitle';
import { canOpenAdminConsole } from '@/lib/adminAccess';
import { decodeRoutePart, pathnameRest, subscribeAppUrl } from '@/lib/navigation/appRoute';
import { seoRoute } from '@/lib/seo';
import { useAuthOptional } from '@/platform/session/authContext';
import { useAppHeader } from '@/shell/AppHeaderContext';
import { NotFoundPanel } from '@/shell/NotFoundPanel';
import { buildMemoryLanguageSeo } from '@/lib/memory/memoryLanguageSeo';
import { MEMORY_LANGUAGE_CHAPTER_INDEX } from './memoryLanguageChapterIndex';
import { MEMORY_LANGUAGE_CORE_CHAPTER_IDS } from '@/lib/memory/memoryLanguageCoreChapterIds';
import './memoryLanguagePage.css';

const MemoryLanguageBiblePage = lazy(() =>
  import('./MemoryLanguageBiblePage').then((m) => ({ default: m.MemoryLanguageBiblePage })),
);
/** Loads a chapter payload and owns that chapter page's SEO. */
const MemoryLanguageCoreChapterRoute = lazy(() =>
  Promise.all([import('./MemoryLanguageChapterPage'), import('./memoryLanguageQuizCore')]).then(
    ([page, data]) => ({
      default: ({ chapterId }: { chapterId: string }) => (
        <page.MemoryLanguageChapterRoute
          chapterId={chapterId}
          chapters={data.MEMORY_LANGUAGE_QUIZ_CORE_CHAPTERS}
        />
      ),
    }),
  ),
);
const MemoryLanguageExtendedChapterRoute = lazy(() =>
  Promise.all([import('./MemoryLanguageChapterPage'), import('./memoryLanguageQuizData')]).then(
    ([page, data]) => ({
      default: ({ chapterId }: { chapterId: string }) => (
        <page.MemoryLanguageChapterRoute
          chapterId={chapterId}
          chapters={data.MEMORY_LANGUAGE_QUIZ_CHAPTERS}
        />
      ),
    }),
  ),
);

const MEMORY_LANGUAGE_ROOT = 'learn/memory-language';

export function readMemoryLanguageChapterId(pathname?: string): string | null | undefined {
  const current = pathname ?? (typeof location === 'undefined' ? '' : location.pathname);
  const rest = pathnameRest(current);
  if (rest === MEMORY_LANGUAGE_ROOT) return null;
  if (!rest.startsWith(`${MEMORY_LANGUAGE_ROOT}/`)) return undefined;
  const parts = rest.slice(MEMORY_LANGUAGE_ROOT.length + 1).split('/');
  if (parts.length !== 1 || !parts[0]) return undefined;
  return decodeRoutePart(parts[0]) || undefined;
}

function useMemoryLanguageChapterId(): string | null | undefined {
  const [chapterId, setChapterId] = useState(() => readMemoryLanguageChapterId());
  useEffect(() => {
    const sync = () => setChapterId(readMemoryLanguageChapterId());
    window.addEventListener('popstate', sync);
    const unsubscribe = subscribeAppUrl(sync);
    return () => {
      window.removeEventListener('popstate', sync);
      unsubscribe();
    };
  }, []);
  return chapterId;
}

/** The hub and a missing chapter: both answer from the light chapter index. */
function MemoryLanguageIndexSeo({ missing }: { missing: boolean }) {
  const route = seoRoute('learn-memory-language');
  usePageSeo(
    useMemo(
      () =>
        buildMemoryLanguageSeo({
          origin: publicAppUrl(),
          route,
          chapters: MEMORY_LANGUAGE_CHAPTER_INDEX,
          ...(missing ? { missing: true } : {}),
        }),
      [missing, route],
    ),
  );
  return null;
}

export function MemoryLanguagePage() {
  const chapterId = useMemoryLanguageChapterId();
  const chapter =
    typeof chapterId === 'string'
      ? MEMORY_LANGUAGE_CHAPTER_INDEX.find((item) => item.id === chapterId)
      : undefined;
  const missing = chapterId === undefined || (typeof chapterId === 'string' && !chapter);
  useAppHeader({ title: chapter?.title ?? 'BigO City' });
  const auth = useAuthOptional();

  if (missing) {
    return (
      <>
        <MemoryLanguageIndexSeo missing />
        <NotFoundPanel message="This Memory language chapter does not exist." />
      </>
    );
  }
  if (chapter) {
    const ChapterRoute = MEMORY_LANGUAGE_CORE_CHAPTER_IDS.some((id) => id === chapter.id)
      ? MemoryLanguageCoreChapterRoute
      : MemoryLanguageExtendedChapterRoute;
    return (
      <MemoryRouteBoundary label={chapter.title}>
        <Suspense
          fallback={
            <div className="memlang-page p-6" role="status" aria-label={`Loading ${chapter.title}`}>
              <Skeleton className="h-64 w-full" />
            </div>
          }
        >
          <ChapterRoute key={chapter.id} chapterId={chapter.id} />
        </Suspense>
      </MemoryRouteBoundary>
    );
  }

  // The public guide paints while identity settles; private review stays in the admin console.
  const settling = Boolean(auth?.configured && auth.loading && !auth.authUnavailable);
  const isAdmin = !settling && canOpenAdminConsole(auth?.profile ?? null);

  return (
    <div className="memlang-page-gate" data-testid="memory-language-page" data-view="showcase">
      <MemorySystemStrip activeHref="/learn/memory-language" />
      <MemoryLanguageIndexSeo missing={false} />
      {isAdmin ? (
        <div className="memlang-admin-switch">
          <span className="memlang-admin-switch-badge">Admin</span>
          <a href="/admin/content?section=memory">Open private Memory Language review →</a>
        </div>
      ) : null}
      <MemoryRouteBoundary label="Memory Language">
        <Suspense
          fallback={
            <div className="memlang-page p-6" role="status" aria-label="Loading Memory Language">
              <Skeleton className="h-64 w-full" />
            </div>
          }
        >
          <MemoryLanguageBiblePage />
        </Suspense>
      </MemoryRouteBoundary>
    </div>
  );
}

import { useEffect, useMemo, useRef, useState } from 'react';
import tocRaw from '../data/grammar-toc.json';
import type { GrammarSectionData, GrammarTocEntry } from '../data/types';
import { MarkdownView } from '../components/MarkdownView';
import { IconArrowLeft, IconArrowRight, IconSearch } from '../components/Icons';

const toc = tocRaw as GrammarTocEntry[];

// Lazy-load individual grammar sections on demand so the initial bundle stays fast.
const sectionLoaders = import.meta.glob<{ default: GrammarSectionData }>(
  '../data/grammar-sections/*.json',
);

const GROUP_ORDER = [
  'Human Inference v3.1',
  'Foundation',
  'Cast & Symbols',
  'World & Staging',
  'Signals & Emotion',
  'Authoring & Recall',
  'Reference',
];

function readInitialSection(): string {
  const param = new URLSearchParams(window.location.search).get('section');
  if (param && toc.some((entry) => entry.id === param)) return param;
  return toc[0]?.id ?? '';
}

export function GrammarPage() {
  const [edition, setEdition] = useState<'all' | 'v3' | 'v2'>('all');
  const [search, setSearch] = useState('');
  const [activeId, setActiveId] = useState<string>(readInitialSection);
  const [loaded, setLoaded] = useState<Record<string, GrammarSectionData>>({});
  const [loading, setLoading] = useState(false);
  const [loadErrorId, setLoadErrorId] = useState<string | null>(null);
  const [reloadNonce, setReloadNonce] = useState(0);
  const [tocOpen, setTocOpen] = useState(false);
  const articleRef = useRef<HTMLElement>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return toc.filter((entry) => {
      if (edition !== 'all' && entry.edition !== edition) return false;
      if (!q) return true;
      return `${entry.num} ${entry.title} ${entry.fullTitle} ${entry.group} ${entry.summary}`
        .toLowerCase()
        .includes(q);
    });
  }, [edition, search]);

  const grouped = useMemo(() => {
    const buckets = new Map<string, GrammarTocEntry[]>();
    for (const entry of filtered) {
      const list = buckets.get(entry.group) ?? [];
      list.push(entry);
      buckets.set(entry.group, list);
    }
    return GROUP_ORDER.filter((g) => buckets.has(g)).map((group) => ({
      group,
      entries: buckets.get(group)!,
    }));
  }, [filtered]);

  useEffect(() => {
    if (!activeId || loaded[activeId]) return;
    const loader = sectionLoaders[`../data/grammar-sections/${activeId}.json`];
    if (!loader) return;
    let alive = true;
    setLoading(true);
    setLoadErrorId(null);
    loader()
      .then((mod) => {
        if (alive) {
          setLoaded((prev) => ({ ...prev, [activeId]: mod.default }));
          setLoading(false);
        }
      })
      .catch(() => {
        if (alive) {
          setLoadErrorId(activeId);
          setLoading(false);
        }
      });
    return () => {
      alive = false;
    };
  }, [activeId, loaded, reloadNonce]);

  function selectSection(id: string) {
    setActiveId(id);
    setTocOpen(false);
    const url = new URL(window.location.href);
    url.searchParams.set('section', id);
    window.history.replaceState(null, '', url);
    // The pressed button can leave the page: the contents close, and the last section has no Next.
    articleRef.current?.focus({ preventScroll: true });
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
  }

  const activeIndex = toc.findIndex((entry) => entry.id === activeId);
  const activeMeta = toc[activeIndex] ?? toc[0];
  const activeData = activeMeta ? loaded[activeMeta.id] : undefined;
  const prev = activeIndex > 0 ? toc[activeIndex - 1] : null;
  const next = activeIndex >= 0 && activeIndex < toc.length - 1 ? toc[activeIndex + 1] : null;

  return (
    <div className="container">
      <header className="page-intro">
        <p className="page-kicker">Complete specification · v3.1 & v2.19</p>
        <h1 className="page-title">The Grammar</h1>
        <p className="page-lead">
          All 40 sections of the Memory Language specification—from the Human Inference causal
          engine and palace wings to owners, beacons, light law, emotional scores, and the
          retrieval loop.
        </p>
      </header>

      <div className="filter-bar">
        <div className="search-wrap">
          <IconSearch className="search-icon" width={16} height={16} />
          <input
            id="grammar-filter"
            name="grammar-filter"
            type="search"
            className="search-input"
            placeholder="Filter grammar topics…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Filter grammar sections"
          />
        </div>
        <div className="seg-group" role="group" aria-label="Grammar edition">
          {(
            [
              ['all', `All (${toc.length})`],
              ['v3', `v3.1 (${toc.filter((e) => e.edition === 'v3').length})`],
              ['v2', `v2.19 (${toc.filter((e) => e.edition === 'v2').length})`],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              className="seg-btn"
              aria-pressed={edition === key}
              onClick={() => setEdition(key)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grammar-layout">
        <div>
          <button
            type="button"
            className="btn btn-secondary btn-sm grammar-toc-toggle"
            aria-expanded={tocOpen}
            onClick={() => setTocOpen((v) => !v)}
          >
            <span>{tocOpen ? 'Hide table of contents' : `Browse ${filtered.length} sections`}</span>
            <span className="mono" style={{ color: 'var(--brass)' }}>{activeMeta?.num}</span>
          </button>
          <aside
            className="grammar-sidebar"
            data-collapsed={tocOpen ? 'false' : 'true'}
            aria-label="Grammar table of contents"
          >
          {grouped.length === 0 ? (
            <p style={{ color: 'var(--ink-muted)', fontSize: '13.5px', padding: '12px 8px' }}>
              No sections match “{search.trim()}”.{' '}
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => {
                  setSearch('');
                  setEdition('all');
                }}
              >
                Reset filters
              </button>
            </p>
          ) : (
            grouped.map(({ group, entries }) => (
              <div key={group}>
                <div className="grammar-group-title">{group}</div>
                {entries.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    className="toc-item"
                    aria-current={entry.id === activeMeta?.id ? 'true' : undefined}
                    onClick={() => selectSection(entry.id)}
                  >
                    <span className="toc-num">{entry.num}</span>
                    <span>{entry.title}</span>
                  </button>
                ))}
              </div>
            ))
          )}
        </aside>
        </div>

        <article
          ref={articleRef}
          tabIndex={-1}
          aria-label={activeMeta?.fullTitle}
          className="grammar-article"
        >
          {activeMeta && (
            <div className="article-meta">
              <span className={`pill ${activeMeta.edition === 'v3' ? 'pill-emerald' : 'pill-brass'}`}>
                {activeMeta.edition === 'v3' ? 'v3.1 Human Inference' : 'v2.19 Base Reference'}
              </span>
              <span className="pill">{activeMeta.group}</span>
              <span className="mono" style={{ fontSize: '12px', color: 'var(--ink-dim)' }}>
                {Math.max(1, Math.round(activeMeta.bytes / 1024))} KB
              </span>
            </div>
          )}

          {loading && !activeData ? (
            <p role="status" style={{ color: 'var(--ink-muted)' }}>Loading section…</p>
          ) : activeData ? (
            <MarkdownView markdown={activeData.markdown} />
          ) : loadErrorId === activeMeta?.id ? (
            <div className="empty-state" role="alert">
              <h3>Could not load section</h3>
              <p>Check your connection and try loading this section again.</p>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setReloadNonce((n) => n + 1)}
              >
                Retry
              </button>
            </div>
          ) : (
            <p style={{ color: 'var(--ink-muted)' }}>Select a section to begin reading.</p>
          )}

          <nav className="article-pager" aria-label="Section navigation">
            {prev ? (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => selectSection(prev.id)}
              >
                <IconArrowLeft width={15} height={15} />
                {prev.num}: {prev.title}
              </button>
            ) : (
              <span />
            )}
            {next && (
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => selectSection(next.id)}
              >
                {next.num}: {next.title}
                <IconArrowRight width={15} height={15} />
              </button>
            )}
          </nav>
        </article>
      </div>
    </div>
  );
}

import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import { matchesRoom, updateGalleryUrl, type GalleryRoom } from './gallery';
import type { PageId } from './data/types';
import { buildPageUrl, hrefForPage, PAGES, readRouteFromSearch } from './router';
import { IconBrand, IconClose, IconGitHub, IconMenu } from './components/Icons';
import { OverviewPage } from './pages/OverviewPage';
import { GrammarPage } from './pages/GrammarPage';
import { AlphabetPage } from './pages/AlphabetPage';
import { CastPage } from './pages/CastPage';
import { CuesPage } from './pages/CuesPage';
import { CityPage } from './pages/CityPage';
import { LibraryPage } from './pages/LibraryPage';
import { ExtendPage } from './pages/ExtendPage';

const repoUrl = 'https://github.com/LinearBits/linear-memory-language';
const base = import.meta.env.BASE_URL;

export function App() {
  const initialQuery = new URLSearchParams(window.location.search);
  const embedded = initialQuery.get('embed') === '1';

  const [page, setPage] = useState<PageId>(() =>
    readRouteFromSearch(window.location.search, embedded),
  );
  const [chamber, setChamber] = useState<string | null>(initialQuery.get('chamber'));
  const [problem, setProblem] = useState<string | null>(initialQuery.get('problem'));
  const [search, setSearch] = useState<string>(initialQuery.get('q') ?? '');
  const [course, setCourse] = useState<string>(initialQuery.get('course') ?? '');
  const [menuOpen, setMenuOpen] = useState(false);

  const [rooms, setRooms] = useState<GalleryRoom[]>([]);
  const [catalogStatus, setCatalogStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [catalogTry, setCatalogTry] = useState(0);
  const mainRef = useRef<HTMLElement>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const shownPage = useRef(page);

  useEffect(() => {
    if (embedded) return;
    let mounted = true;
    setCatalogStatus('loading');
    fetch(`${base}data/rooms.json`)
      .then((response) => {
        if (!response.ok) throw new Error(`Room catalog ${response.status}`);
        return response.json() as Promise<GalleryRoom[]>;
      })
      .then((data) => {
        if (!mounted) return;
        setRooms(data);
        setCatalogStatus('ready');
      })
      .catch(() => {
        if (mounted) setCatalogStatus('error');
      });
    return () => {
      mounted = false;
    };
  }, [catalogTry, embedded]);

  // The link that opened the page may be gone with the menu, so the keyboard continues in the content.
  useEffect(() => {
    if (shownPage.current === page) return;
    shownPage.current = page;
    mainRef.current?.focus({ preventScroll: true });
  }, [page]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      menuToggleRef.current?.focus();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    const onPopState = () => {
      const params = new URLSearchParams(window.location.search);
      setPage(readRouteFromSearch(window.location.search, embedded));
      setChamber(params.get('chamber'));
      setProblem(params.get('problem'));
      setSearch(params.get('q') ?? '');
      setCourse(params.get('course') ?? '');
      setMenuOpen(false);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [embedded]);

  useEffect(() => {
    if (embedded) return;
    const meta = PAGES.find((p) => p.id === page);
    document.title =
      page === 'overview'
        ? 'The Memory Language — A Human Language for Learning'
        : `${meta?.label ?? 'Explore'} · The Memory Language`;
  }, [page, embedded]);

  const navigate = useCallback((next: PageId, event?: MouseEvent<HTMLAnchorElement>) => {
    if (event) {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      event.preventDefault();
    }
    setMenuOpen(false);
    if (next === page) return;
    setPage(next);
    const url = buildPageUrl(next);
    window.history.pushState(null, '', url);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [page]);

  const selectChamber = useCallback(
    (id: string) => {
      setChamber(id);
      const url = new URL(window.location.href);
      url.searchParams.set('chamber', id);
      if (embedded) window.history.replaceState(null, '', url);
      else window.history.pushState(null, '', url);
    },
    [embedded],
  );

  const selectProblem = useCallback(
    (id: string | null) => {
      setProblem(id);
      const url = updateGalleryUrl(new URL(window.location.href), search, course, id);
      // Stepping from room to room is one visit: Back leaves it instead of replaying every step.
      if (id && problem) window.history.replaceState(null, '', url);
      else window.history.pushState(null, '', url);
    },
    [search, course, problem],
  );

  const updateFilters = useCallback(
    (text: string, courseId: string) => {
      setSearch(text);
      setCourse(courseId);
      const selected = rooms.find((entry) => entry.id === problem);
      const nextProblem = selected && matchesRoom(selected, text, courseId) ? selected.id : null;
      setProblem(nextProblem);
      const url = updateGalleryUrl(new URL(window.location.href), text, courseId, nextProblem);
      window.history.replaceState(null, '', url);
    },
    [rooms, problem],
  );

  if (embedded) {
    return <CityPage embedded chamber={chamber} onSelectChamber={selectChamber} />;
  }

  const paintingCount = rooms.reduce((sum, r) => sum + r.imageKeys.length, 0);

  return (
    <div className="app-shell">
      <a
        href="#main"
        className="skip-link"
        onClick={(event) => {
          event.preventDefault();
          mainRef.current?.focus();
        }}
      >
        Skip to content
      </a>
      <header className="site-header">
        <div className="container site-header-inner">
          <a
            href={hrefForPage('overview')}
            className="brand"
            onClick={(e) => navigate('overview', e)}
          >
            <span className="brand-mark" aria-hidden="true">
              <IconBrand />
            </span>
            <span className="brand-text">
              <span className="brand-name">Memory Language</span>
              <span className="brand-sub">Open Learning Grammar</span>
            </span>
          </a>

          <nav className="primary-nav" aria-label="Primary navigation">
            {PAGES.map((item) => (
              <a
                key={item.id}
                href={hrefForPage(item.id)}
                className="nav-link"
                aria-current={page === item.id ? 'page' : undefined}
                onClick={(e) => navigate(item.id, e)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a
              href={repoUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="repo-pill"
            >
              <IconGitHub />
              Source
            </a>
            <button
              ref={menuToggleRef}
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <IconClose /> : <IconMenu />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <nav id="mobile-nav" className="mobile-drawer" aria-label="Mobile navigation">
          {PAGES.map((item) => (
            <a
              key={item.id}
              href={hrefForPage(item.id)}
              className="mobile-nav-link"
              aria-current={page === item.id ? 'page' : undefined}
              onClick={(e) => navigate(item.id, e)}
            >
              <span>{item.label}</span>
              <span style={{ fontSize: '12px', color: 'var(--ink-dim)' }}>{item.description}</span>
            </a>
          ))}
          <a
            href={repoUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="mobile-nav-link mobile-nav-link--row"
            style={{ marginTop: '12px', borderColor: 'var(--rule-strong)' }}
          >
            <span>GitHub repository</span>
            <IconGitHub />
          </a>
        </nav>
      )}

      <main id="main" ref={mainRef} tabIndex={-1} className="page-main">
        {page === 'overview' && (
          <OverviewPage
            roomCount={rooms.length}
            paintingCount={paintingCount}
            onNavigate={navigate}
          />
        )}
        {page === 'grammar' && <GrammarPage />}
        {page === 'alphabet' && <AlphabetPage />}
        {page === 'cast' && <CastPage />}
        {page === 'cues' && <CuesPage />}
        {page === 'city' && (
          <CityPage embedded={false} chamber={chamber} onSelectChamber={selectChamber} />
        )}
        {page === 'library' && (
          <LibraryPage
            rooms={rooms}
            catalogStatus={catalogStatus}
            search={search}
            course={course}
            problem={problem}
            onUpdateFilters={updateFilters}
            onSelectProblem={selectProblem}
            onRetryCatalog={() => setCatalogTry((count) => count + 1)}
          />
        )}
        {page === 'extend' && <ExtendPage />}
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <h2 className="footer-brand-title">The Memory Language</h2>
              <p className="footer-copy">
                An open visual-spatial language for turning abstract knowledge into memorable
                rooms. Created by LinearBits, with Big O City as Dialect 01.
              </p>
            </div>
            <div>
              <h3 className="footer-heading">Language</h3>
              <ul className="footer-list">
                <li><a href={hrefForPage('grammar')} onClick={(e) => navigate('grammar', e)}>The Grammar</a></li>
                <li><a href={hrefForPage('alphabet')} onClick={(e) => navigate('alphabet', e)}>Memory Alphabet</a></li>
                <li><a href={hrefForPage('cast')} onClick={(e) => navigate('cast', e)}>The Cast</a></li>
                <li><a href={hrefForPage('cues')} onClick={(e) => navigate('cues', e)}>Inference Cues</a></li>
              </ul>
            </div>
            <div>
              <h3 className="footer-heading">Dialect 01</h3>
              <ul className="footer-list">
                <li><a href={hrefForPage('city')} onClick={(e) => navigate('city', e)}>Big O City 3D</a></li>
                <li><a href={hrefForPage('library')} onClick={(e) => navigate('library', e)}>Room Library</a></li>
                <li><a href="https://linearbits.com/learn/memory-language" target="_blank" rel="noreferrer noopener">Learn Reader</a></li>
              </ul>
            </div>
            <div>
              <h3 className="footer-heading">Open Specification</h3>
              <ul className="footer-list">
                <li><a href={hrefForPage('extend')} onClick={(e) => navigate('extend', e)}>Extend to any subject</a></li>
                <li><a href={repoUrl} target="_blank" rel="noreferrer noopener">GitHub source</a></li>
                <li><a href={`${repoUrl}/blob/main/LICENSE-MAP.md`} target="_blank" rel="noreferrer noopener">License map</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>Software: AGPL-3.0-or-later · Grammar & specs: CC BY-NC-SA 4.0 · Art: CC BY-NC-ND 4.0</span>
            <a href="https://linearbits.com" target="_blank" rel="noreferrer noopener">
              linearbits.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

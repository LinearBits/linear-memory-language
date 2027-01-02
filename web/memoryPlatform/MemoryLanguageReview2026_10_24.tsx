import { useCallback, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { apiUrl } from '@linearbits/shared/api/request';
import { countLabel } from '@/lib/utils/plural';
import { useAppRuntime } from '@/lib/runtime/RuntimeContext';
import { type GrammarSection, parseGrammarMarkdown } from '@/shell/memoryLanguageContentSeam';
import { GrammarBlocks } from '@memory/reader/GrammarBlocks';
import { MemoryLanguageAssetExplorer, type PhotoCatalog } from './MemoryLanguageAssetExplorer';
import './memoryLanguageReview2026_10_24.css';

type Version = { label: string; file: string; status: string; note: string };
type Entry = {
  id: string;
  title: string;
  kind: 'room' | 'cast';
  summary: string;
  spec?: string;
  versions: Version[];
};
type Manifest = {
  revision: string;
  documents: { title: string; file: string }[];
  gallery: Entry[];
};

const reviewPath = '/api/admin/memory-language/review-2026-10-24';
const reviewFile = (kind: 'manifest' | 'docs' | 'assets', name: string) =>
  apiUrl(`${reviewPath}/${kind}/${encodeURIComponent(name)}`);

function LoadError({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div role="alert" className="mlreview-error">
      <p>{message}</p>
      <button tabIndex={0} type="button" className="mlreview-reset" onClick={onRetry}>
        Try again
      </button>
    </div>
  );
}

function VersionGallery({ entry, onSpec }: { entry: Entry; onSpec: (name: string) => void }) {
  const [selected, setSelected] = useState(Math.max(0, entry.versions.length - 1));
  const current = entry.versions[selected] ?? entry.versions[0];
  if (!current) {
    return (
      <article className="mlreview-card">
        <div className="mlreview-card-heading">
          <div>
            <span className="mlreview-kicker">
              {entry.kind === 'room' ? 'Test room' : 'Character identity'}
            </span>
            <h3>{entry.title}</h3>
            <p>{entry.summary}</p>
          </div>
          <span className="mlreview-count">0 versions</span>
        </div>
        <p className="text-[12px] text-ink3">No review renders available yet for this entry.</p>
      </article>
    );
  }
  return (
    <article className="mlreview-card">
      <div className="mlreview-card-heading">
        <div>
          <span className="mlreview-kicker">
            {entry.kind === 'room' ? 'Test room' : 'Character identity'}
          </span>
          <h3>{entry.title}</h3>
          <p>{entry.summary}</p>
        </div>
        <span className="mlreview-count">{countLabel(entry.versions.length, 'version')}</span>
      </div>
      <figure className="mlreview-figure">
        <a
          href={reviewFile('assets', current.file)}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${entry.title}, ${current.label}`}
        >
          <img
            src={reviewFile('assets', current.file)}
            alt={`${entry.title}, ${current.label}. ${current.note}`}
            loading="lazy"
            decoding="async"
          />
        </a>
        <figcaption>
          <strong>
            {current.status} · {current.label}
          </strong>
          <span>{current.note}</span>
        </figcaption>
      </figure>
      <div className="mlreview-choices" role="group" aria-label={`${entry.title} versions`}>
        {entry.versions.map((version, index) => (
          <button
            tabIndex={0}
            key={version.file}
            type="button"
            aria-pressed={index === selected}
            onClick={() => setSelected(index)}
          >
            <img src={reviewFile('assets', version.file)} alt="" loading="lazy" decoding="async" />
            <span>{version.label}</span>
          </button>
        ))}
      </div>
      {entry.spec ? (
        <button
          tabIndex={0}
          type="button"
          className="mlreview-spec-link"
          onClick={() => onSpec(entry.spec!)}
        >
          Review room specification →
        </button>
      ) : null}
    </article>
  );
}

export function MemoryLanguageReview2026_10_24() {
  const runtime = useAppRuntime();
  const [section, setSection] = useState<'assets' | 'rooms' | 'cast' | 'rules'>('assets');
  const [selectedDocumentName, setSelectedDocumentName] = useState('');

  const manifestQuery = useQuery<Manifest>(
    {
      queryKey: ['memory-language-review', 'manifest'],
      queryFn: async ({ signal }) => {
        const response = await fetch(reviewFile('manifest', 'manifest-2026-10-24.json'), {
          credentials: 'include',
          signal,
        });
        if (!response.ok) throw new Error(`Review unavailable (${response.status})`);
        return (await response.json()) as Manifest;
      },
      staleTime: Infinity,
      retry: false,
    },
    runtime.queryClient,
  );

  const photoCatalogQuery = useQuery<PhotoCatalog>(
    {
      queryKey: ['memory-language-review', 'photo-catalog'],
      queryFn: async ({ signal }) => {
        const response = await fetch(reviewFile('manifest', 'photo-catalog.json'), {
          credentials: 'include',
          signal,
        });
        if (!response.ok) throw new Error(`Asset catalog unavailable (${response.status})`);
        return (await response.json()) as PhotoCatalog;
      },
      staleTime: Infinity,
      retry: false,
    },
    runtime.queryClient,
  );

  const manifest = manifestQuery.data ?? null;
  const photoCatalog = photoCatalogQuery.data ?? null;
  const documentName = selectedDocumentName || manifest?.documents[0]?.file || '';
  const error =
    manifestQuery.error instanceof Error
      ? manifestQuery.error.message
      : manifestQuery.isError
        ? 'Review unavailable'
        : photoCatalogQuery.error instanceof Error
          ? photoCatalogQuery.error.message
          : photoCatalogQuery.isError
            ? 'Asset catalog unavailable'
            : '';

  const documentQuery = useQuery<string>(
    {
      queryKey: ['memory-language-review', 'doc', documentName],
      queryFn: async ({ signal }) => {
        const response = await fetch(reviewFile('docs', documentName), {
          credentials: 'include',
          signal,
        });
        if (!response.ok) throw new Error(`Document unavailable (${response.status})`);
        return response.text();
      },
      enabled: section === 'rules' && Boolean(documentName),
      staleTime: Infinity,
      retry: false,
    },
    runtime.queryClient,
  );

  const source = documentQuery.data ?? '';
  const documentError =
    documentQuery.error instanceof Error
      ? documentQuery.error.message
      : documentQuery.isError
        ? 'Document unavailable'
        : '';

  const grammar = useMemo(
    () => parseGrammarMarkdown(source, { path: documentName }),
    [source, documentName],
  );
  const sectionGroups = useMemo(
    () =>
      grammar.sections.reduce<{ parent: GrammarSection; children: GrammarSection[] }[]>(
        (groups, section) => {
          if (section.level === 2 || groups.length === 0)
            groups.push({ parent: section, children: [] });
          else groups[groups.length - 1]!.children.push(section);
          return groups;
        },
        [],
      ),
    [grammar],
  );
  const jumpTo = useCallback((id: string) => {
    const target = document.getElementById(`mlreview-rule-${id}`);
    target?.closest('details')?.setAttribute('open', '');
    target?.scrollIntoView({ block: 'start' });
  }, []);
  const openSpec = useCallback((name: string) => {
    setSelectedDocumentName(name);
    setSection('rules');
  }, []);
  if (error)
    return (
      <div className="mlreview">
        <LoadError
          message={error}
          onRetry={() => {
            if (manifestQuery.isError) void manifestQuery.refetch();
            if (photoCatalogQuery.isError) void photoCatalogQuery.refetch();
          }}
        />
      </div>
    );
  if (!manifest || !photoCatalog)
    return (
      <div className="mlreview">
        <p className="mlreview-loading" aria-busy="true">
          Loading private Memory Language review…
        </p>
      </div>
    );

  return (
    <div className="mlreview">
      <header className="mlreview-hero">
        <div>
          <span className="mlreview-kicker">
            Private authoring review · {photoCatalog.revision}
          </span>
          <h2>Memory Language assets</h2>
          <p>
            Review the code-backed structure map, every existing picture, and all new photo options.
            Compare candidates before making any selection.
          </p>
        </div>
        <span className="mlreview-state">Admin review</span>
      </header>
      <nav className="mlreview-nav" aria-label="Review sections">
        {(
          [
            ['assets', 'Asset map'],
            ['rooms', 'Test rooms'],
            ['cast', 'Character gallery'],
            ['rules', 'Authoring rules'],
          ] as const
        ).map(([id, label]) => (
          <button
            tabIndex={0}
            key={id}
            type="button"
            aria-pressed={section === id}
            onClick={() => setSection(id)}
          >
            {label}
          </button>
        ))}
      </nav>
      {section === 'assets' ? <MemoryLanguageAssetExplorer catalog={photoCatalog} /> : null}
      {section === 'rooms' ? (
        <section id="mlreview-rooms" className="mlreview-section">
          <div className="mlreview-section-title">
            <span>02 / Two review passes</span>
            <h2>Three algorithm rooms</h2>
          </div>
          <div className="mlreview-gallery">
            {manifest.gallery
              .filter((entry) => entry.kind === 'room')
              .map((entry) => (
                <VersionGallery key={entry.id} entry={entry} onSpec={openSpec} />
              ))}
          </div>
        </section>
      ) : null}
      {section === 'cast' ? (
        <section id="mlreview-cast" className="mlreview-section">
          <div className="mlreview-section-title">
            <span>03 / Identity preserved</span>
            <h2>Original and tactile cast</h2>
          </div>
          <div className="mlreview-gallery mlreview-gallery--cast">
            {manifest.gallery
              .filter((entry) => entry.kind === 'cast')
              .map((entry) => (
                <VersionGallery key={entry.id} entry={entry} onSpec={openSpec} />
              ))}
          </div>
        </section>
      ) : null}
      {section === 'rules' ? (
        <section id="mlreview-documents" className="mlreview-section mlreview-documents">
          <div className="mlreview-section-title">
            <span>04 / Restricted source</span>
            <h2>Rules and specifications</h2>
          </div>
          <div className="mlreview-doc-picker" role="group" aria-label="Review documents">
            {manifest.documents.map((doc) => (
              <button
                tabIndex={0}
                key={doc.file}
                type="button"
                aria-pressed={documentName === doc.file}
                onClick={() => setSelectedDocumentName(doc.file)}
              >
                {doc.title}
              </button>
            ))}
          </div>
          <div className="mlreview-document">
            {documentError ? (
              <LoadError message={documentError} onRetry={() => void documentQuery.refetch()} />
            ) : !documentName ? (
              <p className="mlreview-no-results">No review documents available.</p>
            ) : documentQuery.isSuccess && !source.trim() ? (
              <p className="mlreview-no-results">This document is empty.</p>
            ) : source ? (
              <>
                <h3>{grammar.title}</h3>
                <GrammarBlocks blocks={grammar.intro} grammar={grammar} onJump={jumpTo} />
                {sectionGroups.map(({ parent, children }) => (
                  <details key={parent.id} id={`mlreview-rule-${parent.id}`}>
                    <summary>
                      {parent.number ? `${parent.number}. ` : ''}
                      {parent.title}
                    </summary>
                    <GrammarBlocks blocks={parent.blocks} grammar={grammar} onJump={jumpTo} />
                    {children.map((section) => (
                      <section key={section.id} id={`mlreview-rule-${section.id}`}>
                        <h4>
                          {section.number ? `${section.number}. ` : ''}
                          {section.title}
                        </h4>
                        <GrammarBlocks blocks={section.blocks} grammar={grammar} onJump={jumpTo} />
                      </section>
                    ))}
                  </details>
                ))}
              </>
            ) : (
              <p aria-busy="true">Loading source…</p>
            )}
          </div>
        </section>
      ) : null}
    </div>
  );
}

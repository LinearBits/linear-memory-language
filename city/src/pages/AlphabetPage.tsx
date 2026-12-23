import { useMemo, useState } from 'react';
import alphabetRaw from '../data/alphabet.json';
import alphabetDiorama from '../assets/showcase/alphabet-diorama.jpg';
import type { AlphabetEntry } from '../data/types';
import { IconCheck, IconCopy, IconSearch } from '../components/Icons';
import { Modal } from '../components/Modal';
import { MarkdownView } from '../components/MarkdownView';

const scenes = (alphabetRaw as { scenes: AlphabetEntry[] }).scenes;

export function AlphabetPage() {
  const [kind, setKind] = useState<'all' | 'numeral' | 'letter'>('all');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<AlphabetEntry | null>(null);
  const [copied, setCopied] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return scenes.filter((entry) => {
      if (kind !== 'all' && entry.kind !== kind) return false;
      if (!q) return true;
      return `${entry.letter} ${entry.object} ${entry.character} ${entry.address} ${entry.interaction}`
        .toLowerCase()
        .includes(q);
    });
  }, [kind, search]);

  const [copyError, setCopyError] = useState(false);

  async function copyPrompt(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopyError(false);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopyError(true);
      window.setTimeout(() => setCopyError(false), 2400);
    }
  }

  return (
    <div className="container">
      <header className="page-intro">
        <p className="page-kicker">36 stable pegs · Digits 0–9 & Letters A–Z</p>
        <h1 className="page-title">Memory Alphabet</h1>
        <p className="page-lead">
          The tactile phonetic-and-object cabinet of the Memory Language. Every peg owns a fixed
          room address, an unmistakable physical object, and a kinetic character interaction.
        </p>
      </header>

      <figure className="diorama-frame" style={{ maxWidth: '920px', margin: '0 auto 36px' }}>
        <img
          src={alphabetDiorama}
          alt="Specimen cabinet holding handcrafted miniature anchor, bell, snare drum, skeleton key, hourglass, guitar, quill, and trophy"
        />
        <figcaption className="diorama-caption">
          <strong>Classic Specimen Cabinet</strong>
          <span>Click any peg below to inspect its room address, reaction, and prompt</span>
        </figcaption>
      </figure>

      <div className="filter-bar">
        <div className="search-wrap">
          <IconSearch className="search-icon" width={16} height={16} />
          <input
            type="search"
            className="search-input"
            placeholder="Search by letter, object, or character…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search memory alphabet"
          />
        </div>
        <div className="seg-group" role="group" aria-label="Peg type">
          {(
            [
              ['all', `All (${scenes.length})`],
              ['numeral', `Digits 0–9 (${scenes.filter((s) => s.kind === 'numeral').length})`],
              ['letter', `Letters A–Z (${scenes.filter((s) => s.kind === 'letter').length})`],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              className="seg-btn"
              aria-pressed={kind === key}
              onClick={() => setKind(key)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <p className="results-meta">
        Showing {filtered.length} of {scenes.length} memory pegs
      </p>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <h3>No pegs match “{search}”</h3>
          <p>Try searching for an object like “anchor”, “drum”, or a cast name like “tya”.</p>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => {
              setSearch('');
              setKind('all');
            }}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="alphabet-grid">
          {filtered.map((entry) => (
            <button
              key={entry.id}
              type="button"
              className="peg-card"
              onClick={() => {
                setCopied(false);
                setSelected(entry);
              }}
            >
              <div className="peg-card-top">
                <span className="peg-glyph">{entry.letter}</span>
                <span className="pill">{entry.character}</span>
              </div>
              <h2 className="peg-object">{entry.object}</h2>
              <p className="peg-interaction">{entry.interaction}</p>
              <div className="peg-address">{entry.address}</div>
            </button>
          ))}
        </div>
      )}

      {selected && (
        <Modal
          title={`${selected.letter} — ${selected.object}`}
          subtitle={selected.id}
          wide
          onClose={() => setSelected(null)}
          footer={
            <>
              <span style={{ fontSize: '12.5px', color: 'var(--ink-muted)' }}>
                {selected.address} · Cast: {selected.character}
              </span>
              {selected.prompt && (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => copyPrompt(selected.prompt)}
                >
                  {copied ? <IconCheck width={15} height={15} /> : <IconCopy width={15} height={15} />}
                  {copied ? 'Prompt copied' : copyError ? 'Copy failed' : 'Copy prompt'}
                </button>
              )}
            </>
          }
        >
          <dl style={{ margin: '0 0 24px' }}>
            <div className="detail-kv">
              <dt>Fixed address</dt>
              <dd>{selected.address}</dd>
            </div>
            <div className="detail-kv">
              <dt>Performer</dt>
              <dd style={{ textTransform: 'capitalize' }}>{selected.character}</dd>
            </div>
            <div className="detail-kv">
              <dt>Physical action</dt>
              <dd>{selected.interaction}</dd>
            </div>
          </dl>
          {selected.prompt && (
            <div style={{ borderTop: '1px solid var(--rule)', paddingTop: '20px' }}>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '20px',
                  fontWeight: 500,
                  margin: '0 0 12px',
                }}
              >
                Canonical scene prompt
              </h3>
              <MarkdownView
                markdown={selected.prompt.replace(/^#\s+[^\n]+\n+/, '')}
              />
            </div>
          )}
        </Modal>
      )}
    </div>
  );
}

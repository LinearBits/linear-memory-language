import { useMemo, useState } from 'react';
import cuesRaw from '../data/cues.json';
import type { InferenceCue } from '../data/types';
import { IconSearch } from '../components/Icons';
import { Modal } from '../components/Modal';

const cues = (cuesRaw as { entries: InferenceCue[] }).entries;

export function CuesPage() {
  const [hops, setHops] = useState<'all' | '1' | '2'>('all');
  const [search, setSearch] = useState('');
  const [revealed, setRevealed] = useState<Record<string, 'hint' | 'full'>>({});
  const [selected, setSelected] = useState<InferenceCue | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return cues.filter((cue) => {
      if (hops !== 'all' && String(cue.hops) !== hops) return false;
      if (!q) return true;
      return `${cue.name} ${cue.meaning} ${cue.observation} ${cue.question} ${cue.inference} ${cue.code} ${cue.nearMiss}`
        .toLowerCase()
        .includes(q);
    });
  }, [hops, search]);

  function toggleReveal(id: string, next: 'hint' | 'full') {
    setRevealed((prev) => {
      if (prev[id] === next) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: next };
    });
  }

  return (
    <div className="container">
      <header className="page-intro">
        <p className="page-kicker">{cues.length} causal inference cues</p>
        <h1 className="page-title">Inference Cues</h1>
        <p className="page-lead">
          Read the physical observation, answer the question in your head, and reveal the hint,
          deduced rule, and near-miss trap. Each cue teaches one or two exact mental hops.
        </p>
      </header>

      <div className="filter-bar">
        <div className="search-wrap">
          <IconSearch className="search-icon" width={16} height={16} />
          <input
            type="search"
            className="search-input"
            placeholder="Search cues, observations, or traps…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search inference cues"
          />
        </div>
        <div className="seg-group" role="group" aria-label="Filter by reasoning hops">
          {(
            [
              ['all', `All (${cues.length})`],
              ['1', `1-hop (${cues.filter((c) => c.hops === 1).length})`],
              ['2', `2-hop (${cues.filter((c) => c.hops === 2).length})`],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              className="seg-btn"
              aria-pressed={hops === key}
              onClick={() => setHops(key)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <p className="results-meta" role="status">
        Showing {filtered.length} of {cues.length} causal cues
      </p>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <h3>{search.trim() ? `No cues match “${search.trim()}”` : 'No cues match these filters'}</h3>
          <p>Try searching for “wait”, “copy”, “shared”, or “order”.</p>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => {
              setSearch('');
              setHops('all');
            }}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="cues-grid">
          {filtered.map((cue) => {
            const state = revealed[cue.id];
            return (
              <article key={cue.id} className="cue-card">
                <div className="cue-top">
                  <h2 className="cue-name">{cue.name}</h2>
                  <span className="pill pill-brass mono">{cue.hops}-hop</span>
                </div>
                <p className="cue-obs">{cue.observation}</p>
                <p className="cue-question">
                  <strong style={{ color: 'var(--brass)', fontWeight: 600 }}>Ask: </strong>
                  {cue.question}
                </p>

                {state === 'hint' && (
                  <div className="cue-reveal-box" style={{ borderColor: 'var(--brass-border)', background: 'var(--brass-soft)' }}>
                    <strong style={{ color: 'var(--brass)' }}>Hint</strong>
                    <span>{cue.hint}</span>
                  </div>
                )}

                {state === 'full' && (
                  <div className="cue-reveal-box">
                    <div>
                      <strong style={{ color: 'var(--accent)' }}>Inference: </strong>
                      {cue.inference}
                    </div>
                    <div>
                      <strong style={{ color: 'var(--ink)' }}>Meaning: </strong>
                      {cue.meaning}
                    </div>
                    <div>
                      <strong style={{ color: 'var(--crimson)' }}>Not to be confused with: </strong>
                      {cue.nearMiss}
                    </div>
                  </div>
                )}

                <div className="cue-actions">
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    aria-expanded={state === 'hint'}
                    onClick={() => toggleReveal(cue.id, 'hint')}
                  >
                    {state === 'hint' ? 'Hide hint' : 'Hint'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    aria-expanded={state === 'full'}
                    onClick={() => toggleReveal(cue.id, 'full')}
                  >
                    {state === 'full' ? 'Hide answer' : 'Reveal rule'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setSelected(cue)}
                  >
                    Full spec
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {selected && (
        <Modal
          title={selected.name}
          subtitle={`${selected.hops}-hop causal inference · ${selected.id}`}
          wide
          onClose={() => setSelected(null)}
        >
          <dl style={{ margin: 0 }}>
            <div className="detail-kv">
              <dt>Observation</dt>
              <dd>{selected.observation}</dd>
            </div>
            <div className="detail-kv">
              <dt>Inference</dt>
              <dd>{selected.inference}</dd>
            </div>
            <div className="detail-kv">
              <dt>Meaning</dt>
              <dd>{selected.meaning}</dd>
            </div>
            <div className="detail-kv">
              <dt>Maps to code</dt>
              <dd>{selected.code}</dd>
            </div>
            <div className="detail-kv">
              <dt>When to use</dt>
              <dd>{selected.when}</dd>
            </div>
            <div className="detail-kv">
              <dt>Guardrail</dt>
              <dd>{selected.guard}</dd>
            </div>
            <div className="detail-kv">
              <dt>Element budget</dt>
              <dd>{selected.budget}</dd>
            </div>
            <div className="detail-kv">
              <dt>Near-miss trap</dt>
              <dd>
                <strong style={{ color: 'var(--crimson)' }}>{selected.nearMiss}</strong>
                {selected.nearMissRequires ? ` — requires ${selected.nearMissRequires}` : ''}
              </dd>
            </div>
            <div className="detail-kv">
              <dt>Render prompt</dt>
              <dd className="mono" style={{ fontSize: '12.5px', color: 'var(--ink)' }}>
                {selected.prompt}
              </dd>
            </div>
          </dl>
        </Modal>
      )}
    </div>
  );
}

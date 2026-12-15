import { useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { countLabel } from '@/lib/utils/plural';
import { apiUrl } from '@linearbits/shared/api/request';

type ReviewPhoto = {
  id: string;
  label: string;
  status: string;
  file?: string;
  url?: string;
  sourceSha256: string;
};

type ReviewAsset = {
  id: string;
  kind: string;
  category: string;
  title: string;
  meaning: string;
  assetIds?: string[];
  shapeIds?: string[];
  cueIds?: string[];
  operationIds?: string[];
  problemId?: string;
  approachId?: string;
  methodCount?: number;
  reviewStatus: string;
  photos: ReviewPhoto[];
};

type ReviewMethod = {
  problemId: string;
  title: string;
  course: string;
  approachId: string;
  approachLabel: string;
  language: string;
  shapeIds: string[];
  assetIds: string[];
  cueAssetIds: string[];
  candidateShapeIds: string[];
  candidateCueIds: string[];
  queryOperationIds: string[];
  pictureAssetId: string;
  pictureStatus: string;
  sourceSha256: string;
  sourceFile: string;
  codeTypes: Record<string, string[]>;
  mappingNote: string;
};

type ReviewApproach = {
  id: string;
  label: string;
  methodCount: number;
  problemCount: number;
  shapeIds: string[];
  assetIds: string[];
  exampleProblemId: string;
};

type ReviewType = {
  language: string;
  expression: string;
  syntaxFamily: string;
  methodCount: number;
  exampleProblemId: string;
  exampleApproachId: string;
};

export type PhotoCatalog = {
  schemaVersion: number;
  revision: string;
  scope: string;
  assets: ReviewAsset[];
  methods: ReviewMethod[];
  approaches: ReviewApproach[];
  typeExpressions: ReviewType[];
};

const reviewPath = '/api/admin/memory-language/review-2026-10-24';
const assetKinds = [
  ['working-shape', 'Data structures'],
  ['approach-cue', 'Approach cues'],
  ['query-operation', 'SQL operations'],
  ['vocabulary', 'Vocabulary assets'],
  ['problem', 'Primary pictures'],
  ['alternate-method', 'Alternate pictures'],
] as const;

function photoUrl(photo: ReviewPhoto): string {
  const raw = photo.url?.trim();
  if (!raw) {
    return apiUrl(`${reviewPath}/assets/${encodeURIComponent(photo.file ?? '')}`);
  }
  if (raw.startsWith('https://assets.linearbits.com/catalog/')) {
    return raw.slice('https://assets.linearbits.com'.length);
  }
  if (raw.startsWith('/')) {
    return raw;
  }
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === 'https:') return parsed.toString();
  } catch {
    // Fall through to safe inert href.
  }
  return '#';
}

function AssetCard({ asset }: { asset: ReviewAsset }) {
  const [selected, setSelected] = useState(() =>
    Math.max(
      0,
      asset.photos.findIndex((photo) => photo.status !== 'context'),
    ),
  );
  const current = asset.photos[selected];
  return (
    <article className="mlreview-asset-card" id={`mlreview-asset-${asset.id}`}>
      <div className="mlreview-asset-card-heading">
        <div>
          <span className="mlreview-kicker">{asset.category}</span>
          <h3>{asset.title}</h3>
        </div>
        <span className="mlreview-count">
          {asset.photos.length} photo{asset.photos.length === 1 ? '' : 's'}
        </span>
      </div>
      <p>{asset.meaning}</p>
      {current ? (
        <figure className="mlreview-figure">
          <a
            href={photoUrl(current)}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${asset.title}, ${current.label}`}
          >
            <img
              src={photoUrl(current)}
              alt={`${asset.title}: ${current.label}`}
              loading="lazy"
              decoding="async"
            />
          </a>
          <figcaption>
            <strong>{current.label}</strong>
            <span>{current.status}</span>
          </figcaption>
        </figure>
      ) : (
        <p className="mlreview-no-photo">No picture is indexed for this asset.</p>
      )}
      {asset.photos.length > 1 ? (
        <div className="mlreview-choices" aria-label={`${asset.title} photo options`}>
          {asset.photos.map((photo, index) => (
            <button
              key={`${photo.id}:${photo.sourceSha256}`}
              type="button"
              aria-pressed={index === selected}
              onClick={() => setSelected(index)}
            >
              <img src={photoUrl(photo)} alt="" loading="lazy" decoding="async" />
              <span>{photo.label}</span>
            </button>
          ))}
        </div>
      ) : null}
      <div className="mlreview-asset-meta">
        <span>{asset.reviewStatus}</span>
        {asset.shapeIds?.length ? <span>Shape: {asset.shapeIds.join(', ')}</span> : null}
        {asset.assetIds?.length ? <span>Assets: {asset.assetIds.join(', ')}</span> : null}
        {asset.problemId ? <span>Problem: {asset.problemId}</span> : null}
      </div>
    </article>
  );
}

function matches(query: string, values: (string | string[] | undefined)[]): boolean {
  if (!query) return true;
  const normalizedQuery = query.replace(/[-_]/g, ' ');
  return values.some((value) =>
    (Array.isArray(value) ? value.join(' ') : (value ?? ''))
      .toLowerCase()
      .replace(/[-_]/g, ' ')
      .includes(normalizedQuery),
  );
}

export function MemoryLanguageAssetExplorer({ catalog }: { catalog: PhotoCatalog }) {
  const [view, setView] = useState<'assets' | 'methods' | 'approaches' | 'types'>('assets');
  const [kind, setKind] = useState<string>('working-shape');
  const [search, setSearch] = useState('');
  const searchField = useRef<HTMLInputElement>(null);
  const [onlyChoices, setOnlyChoices] = useState(false);
  const [limit, setLimit] = useState(24);
  const query = search.trim().toLowerCase();
  const filteredAssets = useMemo(
    () =>
      catalog.assets.filter(
        (asset) =>
          (kind === 'all' || asset.kind === kind) &&
          (!onlyChoices ||
            asset.photos.some(
              (photo) => photo.status === 'candidate' || photo.status === 'repair candidate',
            )) &&
          matches(query, [
            asset.id,
            asset.title,
            asset.category,
            asset.meaning,
            asset.assetIds,
            asset.shapeIds,
            asset.problemId,
            asset.approachId,
          ]),
      ),
    [catalog.assets, kind, onlyChoices, query],
  );
  const [selectedAssetId, setSelectedAssetId] = useState('');
  const exact = query ? filteredAssets.find((asset) => asset.id.toLowerCase() === query) : null;
  const visibleAssets = exact
    ? [exact, ...filteredAssets.filter((asset) => asset !== exact)].slice(0, limit)
    : filteredAssets.slice(0, limit);
  const selectedAsset =
    visibleAssets.find((asset) => asset.id === selectedAssetId) ?? visibleAssets[0];

  const moveSelection = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    let next: number;
    switch (event.key) {
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = visibleAssets.length - 1;
        break;
      case 'ArrowUp':
      case 'ArrowLeft':
        next = index - 1;
        break;
      case 'ArrowDown':
      case 'ArrowRight':
        next = index + 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    const asset = visibleAssets[next];
    if (!asset) return;
    setSelectedAssetId(asset.id);
    event.currentTarget.parentElement
      ?.querySelectorAll<HTMLButtonElement>('.mlreview-asset-list-item')
      [next]?.focus();
  };

  const resetFilters = () => {
    searchField.current?.focus();
    setSearch('');
    if (view === 'assets') {
      setKind('all');
      setOnlyChoices(false);
      setSelectedAssetId('');
    }
    setLimit(24);
  };
  const filteredMethods = useMemo(
    () =>
      catalog.methods.filter((method) =>
        matches(query, [
          method.problemId,
          method.title,
          method.approachId,
          method.approachLabel,
          method.course,
          method.shapeIds,
          method.assetIds,
          method.cueAssetIds,
          method.candidateShapeIds,
          method.candidateCueIds,
          method.queryOperationIds,
        ]),
      ),
    [catalog.methods, query],
  );
  const filteredApproaches = useMemo(
    () =>
      catalog.approaches.filter((approach) =>
        matches(query, [approach.id, approach.label, approach.shapeIds, approach.assetIds]),
      ),
    [catalog.approaches, query],
  );
  const filteredTypes = useMemo(
    () =>
      catalog.typeExpressions.filter((type) =>
        matches(query, [type.language, type.expression, type.syntaxFamily, type.exampleProblemId]),
      ),
    [catalog.typeExpressions, query],
  );

  const showAsset = (assetId: string) => {
    const asset = catalog.assets.find((entry) => entry.id === assetId);
    if (!asset) return;
    setView('assets');
    setKind(asset.kind);
    setOnlyChoices(false);
    setSearch(asset.id);
    setSelectedAssetId(asset.id);
    setLimit(24);
    document.getElementById('mlreview-asset-explorer')?.scrollIntoView({ block: 'start' });
  };
  const changeView = (next: typeof view) => {
    setView(next);
    setSearch('');
    setLimit(24);
  };
  const choiceCount = catalog.assets.filter(
    (asset) =>
      ['working-shape', 'approach-cue', 'query-operation'].includes(asset.kind) &&
      asset.photos.filter((photo) => photo.status === 'candidate').length === 2,
  ).length;
  const repairCount = catalog.assets.filter((asset) =>
    asset.photos.some((photo) => photo.status === 'repair candidate'),
  ).length;
  const shapeCount = catalog.assets.filter((asset) => asset.kind === 'working-shape').length;

  return (
    <section id="mlreview-asset-explorer" className="mlreview-section mlreview-asset-explorer">
      <div className="mlreview-section-title">
        <span>01 / Static picture review</span>
        <h2>Memory Language asset map</h2>
      </div>
      <p className="mlreview-explorer-intro">
        Inspect each data structure, approach, asset, and picture together. Current selections stay
        marked; A/B and repair pictures remain choices for review.
      </p>
      <div className="mlreview-metrics">
        <span>
          <strong>{shapeCount}</strong> working shapes
        </span>
        <span>
          <strong>{choiceCount}</strong> A/B choices
        </span>
        <span>
          <strong>{repairCount}</strong> repair comparisons
        </span>
        <span>
          <strong>{catalog.methods.length}</strong> methods
        </span>
        <span>
          <strong>{catalog.typeExpressions.length}</strong> distinct code types
        </span>
      </div>
      <div className="mlreview-explorer-tabs" role="group" aria-label="Asset review views">
        {(
          [
            ['assets', 'Pictures'],
            ['methods', 'Method mapping'],
            ['approaches', 'Approaches'],
            ['types', 'Code types'],
          ] as const
        ).map(([id, label]) => (
          <button key={id} type="button" aria-pressed={view === id} onClick={() => changeView(id)}>
            {label}
          </button>
        ))}
      </div>
      <div className="mlreview-explorer-controls">
        <label>
          <span>Search {view}</span>
          <input
            ref={searchField}
            type="search"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              if (view === 'assets') setSelectedAssetId('');
              setLimit(24);
            }}
            placeholder="Name, ID, structure, or approach"
          />
        </label>
        {view === 'assets' ? (
          <>
            <label>
              <span>Asset family</span>
              <select
                value={kind}
                onChange={(event) => {
                  setKind(event.target.value);
                  setLimit(24);
                }}
              >
                <option value="all">All families</option>
                {assetKinds.map(([id, label]) => (
                  <option key={id} value={id}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
            <label className="mlreview-choice-toggle">
              <input
                type="checkbox"
                checked={onlyChoices}
                onChange={(event) => {
                  setOnlyChoices(event.target.checked);
                  setLimit(24);
                }}
              />
              Choices only
            </label>
          </>
        ) : null}
        {search || (view === 'assets' && (kind !== 'all' || onlyChoices)) ? (
          <button type="button" className="mlreview-reset" onClick={resetFilters}>
            Reset filters
          </button>
        ) : null}
      </div>

      {view === 'assets' ? (
        <>
          <p role="status" className="mlreview-result-count">
            {countLabel(filteredAssets.length, 'asset')}
          </p>
          {selectedAsset ? (
            <div className="mlreview-asset-browser">
              <div className="mlreview-asset-list" role="group" aria-label="Browse assets">
                {visibleAssets.map((asset, index) => {
                  const thumbnail =
                    asset.photos.find((photo) => photo.status !== 'context') ?? asset.photos[0];
                  return (
                    <button
                      key={asset.id}
                      type="button"
                      className="mlreview-asset-list-item"
                      aria-pressed={selectedAsset.id === asset.id}
                      aria-keyshortcuts="ArrowUp ArrowDown ArrowLeft ArrowRight Home End"
                      tabIndex={selectedAsset.id === asset.id ? 0 : -1}
                      onKeyDown={(event) => moveSelection(event, index)}
                      onClick={() => setSelectedAssetId(asset.id)}
                    >
                      {thumbnail ? (
                        <img src={photoUrl(thumbnail)} alt="" loading="lazy" decoding="async" />
                      ) : (
                        <span className="mlreview-asset-list-placeholder" aria-hidden>
                          ◌
                        </span>
                      )}
                      <span>
                        <strong>{asset.title}</strong>
                        <small>
                          {asset.category} · {countLabel(asset.photos.length, 'photo')}
                        </small>
                      </span>
                    </button>
                  );
                })}
                {limit < filteredAssets.length ? (
                  <button
                    className="mlreview-more"
                    type="button"
                    onClick={() => setLimit(limit + 24)}
                  >
                    Show more assets
                  </button>
                ) : null}
              </div>
              <AssetCard key={selectedAsset.id} asset={selectedAsset} />
            </div>
          ) : (
            <p className="mlreview-no-results">No assets match these filters.</p>
          )}
        </>
      ) : null}
      {view === 'methods' ? (
        <>
          <p className="mlreview-result-count" role="status">
            {filteredMethods.length} source-linked method mappings for review
          </p>
          <div className="mlreview-map-list">
            {filteredMethods.slice(0, limit).map((method) => (
              <article
                key={`${method.problemId}:${method.approachId}`}
                className="mlreview-map-row"
              >
                <div>
                  <span className="mlreview-kicker">
                    {method.course} · {method.language}
                  </span>
                  <h3>{method.title}</h3>
                  <p>{method.approachLabel}</p>
                </div>
                <div>
                  <strong>Data structures</strong>
                  <p>{method.shapeIds.join(', ') || 'Review required'}</p>
                  <strong>Approach / asset cues</strong>
                  <p>
                    {[
                      ...method.cueAssetIds,
                      ...method.candidateCueIds,
                      ...method.queryOperationIds,
                    ].join(', ') || '—'}
                  </p>
                </div>
                <div>
                  <strong>Visual assets</strong>
                  <p>{method.assetIds.join(', ') || 'No indexed asset'}</p>
                  <p>{method.pictureStatus}</p>
                  {method.pictureAssetId ? (
                    <button type="button" onClick={() => showAsset(method.pictureAssetId)}>
                      View picture →
                    </button>
                  ) : null}
                </div>
                <details>
                  <summary>Code evidence</summary>
                  <p>
                    {method.sourceFile} · {method.sourceSha256.slice(0, 12)}
                  </p>
                  {Object.entries(method.codeTypes)
                    .filter(([, values]) => values.length)
                    .map(([language, values]) => (
                      <p key={language}>
                        <strong>{language}:</strong> {values.join(', ')}
                      </p>
                    ))}
                  {method.mappingNote ? <p>{method.mappingNote}</p> : null}
                </details>
              </article>
            ))}
          </div>
          {limit < filteredMethods.length ? (
            <button className="mlreview-more" type="button" onClick={() => setLimit(limit + 24)}>
              Show more methods
            </button>
          ) : null}
        </>
      ) : null}
      {view === 'approaches' ? (
        <>
          <p className="mlreview-result-count" role="status">
            {filteredApproaches.length} distinct authored approach ID and label pairs
          </p>
          <div className="mlreview-compact-list">
            {filteredApproaches.slice(0, limit).map((approach) => (
              <article key={`${approach.id}:${approach.label}`}>
                <h3>{approach.label}</h3>
                <p>
                  {approach.id} · {countLabel(approach.methodCount, 'method')} ·{' '}
                  {countLabel(approach.problemCount, 'problem')}
                </p>
                <p>Structures: {approach.shapeIds.join(', ')}</p>
                <p>Assets: {approach.assetIds.join(', ') || 'Review required'}</p>
              </article>
            ))}
          </div>
          {limit < filteredApproaches.length ? (
            <button className="mlreview-more" type="button" onClick={() => setLimit(limit + 24)}>
              Show more approaches
            </button>
          ) : null}
        </>
      ) : null}
      {view === 'types' ? (
        <>
          <p className="mlreview-result-count" role="status">
            {filteredTypes.length} distinct declared type expressions
          </p>
          <div className="mlreview-compact-list">
            {filteredTypes.slice(0, limit).map((type) => (
              <article key={`${type.language}:${type.expression}`}>
                <h3>
                  <code>{type.expression}</code>
                </h3>
                <p>
                  {type.language} · {type.syntaxFamily} · {type.methodCount} methods
                </p>
                <p>
                  Example: {type.exampleProblemId} · {type.exampleApproachId}
                </p>
              </article>
            ))}
          </div>
          {limit < filteredTypes.length ? (
            <button className="mlreview-more" type="button" onClick={() => setLimit(limit + 24)}>
              Show more types
            </button>
          ) : null}
        </>
      ) : null}
    </section>
  );
}

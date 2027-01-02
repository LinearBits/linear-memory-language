import { useState } from 'react';
import { apiUrl } from '@linearbits/shared/api/request';

export type ReviewPhoto = {
  id: string;
  label: string;
  status: string;
  file?: string;
  url?: string;
  sourceSha256: string;
};

export type ReviewAsset = {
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

export type ReviewMethod = {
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

export type ReviewApproach = {
  id: string;
  label: string;
  methodCount: number;
  problemCount: number;
  shapeIds: string[];
  assetIds: string[];
  exampleProblemId: string;
};

export type ReviewType = {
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

export function photoUrl(photo: ReviewPhoto): string {
  const raw = photo.url?.trim();
  if (!raw) {
    const file = photo.file?.trim();
    if (!file) return '#';
    return apiUrl(`${reviewPath}/assets/${encodeURIComponent(file)}`);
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

export function AssetCard({ asset }: { asset: ReviewAsset }) {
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
        <div className="mlreview-choices" role="group" aria-label={`${asset.title} photo options`}>
          {asset.photos.map((photo, index) => (
            <button
              tabIndex={0}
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

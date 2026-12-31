/**
 * @vitest-environment happy-dom
 */
import { afterEach, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { apiUrl } from '@linearbits/shared/api/request';
import { MemoryLanguageReview2026_10_24 } from './MemoryLanguageReview2026_10_24';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it('loads the gallery and source through credentialed admin requests', async () => {
  const fetchMock = vi.fn(async (url: string, _options?: RequestInit) => {
    if (url.endsWith('/manifest/photo-catalog.json'))
      return new Response(
        JSON.stringify({
          schemaVersion: 1,
          revision: '2026-11-12',
          scope: '2D picture review',
          assets: [
            {
              id: 'shape:scalar-state',
              kind: 'working-shape',
              category: 'data structure',
              title: 'Scalar numeric state',
              meaning: 'A few registers change in place.',
              assetIds: ['chalk-pair'],
              shapeIds: ['scalar-state', 'shape:hash-map'],
              reviewStatus: 'two unselected picture candidates',
              photos: [
                {
                  id: 'a',
                  label: 'Option A',
                  status: 'candidate',
                  file: 'scalar-A.webp',
                  sourceSha256: 'a',
                },
                {
                  id: 'b',
                  label: 'Option B',
                  status: 'candidate',
                  file: 'scalar-B.webp',
                  sourceSha256: 'b',
                },
              ],
            },
            {
              id: 'shape:hash-map',
              kind: 'working-shape',
              category: 'data structure',
              title: 'Hash map',
              meaning: 'A labeled lookup cabinet.',
              reviewStatus: 'existing picture',
              photos: [
                {
                  id: 'current',
                  label: 'Current picture',
                  status: 'current',
                  file: 'hash-map.webp',
                  sourceSha256: 'c',
                },
              ],
            },
          ],
          methods: [
            {
              problemId: 'powx-n',
              title: 'Pow(x, n)',
              course: 'math',
              approachId: 'primary',
              approachLabel: 'Fast exponentiation',
              language: 'go',
              shapeIds: ['scalar-state', 'shape:hash-map'],
              assetIds: ['chalk-pair'],
              cueAssetIds: [],
              candidateShapeIds: ['scalar-state'],
              candidateCueIds: [],
              queryOperationIds: [],
              pictureAssetId: '',
              pictureStatus: 'reusable asset proposal',
              sourceSha256: 'abc123def456',
              sourceFile: 'solution.go',
              codeTypes: { go: ['int'], python: [], java: [], typescript: [] },
              mappingNote: '',
            },
          ],
          approaches: [
            {
              id: 'primary',
              label: 'Fast exponentiation',
              methodCount: 1,
              problemCount: 1,
              shapeIds: ['scalar-state', 'shape:hash-map'],
              assetIds: ['chalk-pair'],
              exampleProblemId: 'powx-n',
            },
          ],
          typeExpressions: [
            {
              language: 'go',
              expression: 'int',
              syntaxFamily: 'scalar',
              methodCount: 1,
              exampleProblemId: 'powx-n',
              exampleApproachId: 'primary',
            },
          ],
        }),
        { status: 200 },
      );
    if (url.endsWith('/manifest/manifest-2026-10-24.json'))
      return new Response(
        JSON.stringify({
          revision: '2026-10-24',
          documents: [{ title: 'Causal grammar', file: 'grammar-2026-10-24.md' }],
          gallery: [
            {
              id: 'two-sum-hash',
              title: 'Two Sum · hash map',
              kind: 'room',
              summary: 'A prior complement answers the arrival.',
              spec: 'grammar-2026-10-24.md',
              versions: [
                {
                  label: 'Earlier room',
                  file: 'two-sum-original-2026-10-24.webp',
                  status: 'Retained',
                  note: 'Original.',
                },
                {
                  label: 'V2',
                  file: 'two-sum-v2-2026-10-24.webp',
                  status: 'Review',
                  note: 'New variant.',
                },
              ],
            },
          ],
        }),
        { status: 200 },
      );
    return new Response('# Causal grammar\n\n## 0. Revision map\n\nPreserve the previous room.\n', {
      status: 200,
    });
  });
  vi.stubGlobal('fetch', fetchMock);
  render(<MemoryLanguageReview2026_10_24 />);
  expect((await screen.findAllByText('Scalar numeric state')).length).toBeGreaterThan(0);
  expect(fetchMock.mock.calls.some(([url]) => url.endsWith('/docs/grammar-2026-10-24.md'))).toBe(
    false,
  );
  const optionB = screen.getByRole('button', { name: 'Option B' });
  fireEvent.click(optionB);
  expect(optionB.getAttribute('aria-pressed')).toBe('true');
  const status = screen.getByRole('combobox', { name: 'Picture status' });
  fireEvent.change(status, { target: { value: 'missing' } });
  expect(screen.getByText('No assets match these filters.')).toBeTruthy();
  fireEvent.change(status, { target: { value: 'all' } });
  fireEvent.click(screen.getByRole('button', { name: 'Next asset' }));
  expect(screen.getByRole('heading', { name: 'Hash map' })).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: 'Previous asset' }));
  expect(screen.getByRole('heading', { name: 'Scalar numeric state' })).toBeTruthy();
  expect(
    document.querySelector('img[src*="/api/admin/memory-language/review-2026-10-24/assets/"]'),
  ).toBeTruthy();
  const first = screen.getByRole('button', { name: /Scalar numeric state.*photos/ });
  const hashMap = screen.getByRole('button', { name: /Hash map.*1 photo/ });
  fireEvent.keyDown(first, { key: 'ArrowDown' });
  expect(document.activeElement).toBe(hashMap);
  expect(hashMap.tabIndex).toBe(0);
  expect(first.tabIndex).toBe(-1);
  expect(screen.getByRole('heading', { name: 'Hash map' })).toBeTruthy();
  fireEvent.keyDown(hashMap, { key: 'Home' });
  expect(document.activeElement).toBe(first);
  const search = screen.getByRole('searchbox', { name: 'Search assets' });
  fireEvent.change(search, { target: { value: 'shape:hash-map' } });
  expect(hashMap.getAttribute('aria-pressed')).toBe('true');
  expect(first.tabIndex).toBe(-1);
  expect(screen.getByRole('heading', { name: 'Hash map' })).toBeTruthy();
  fireEvent.keyDown(hashMap, { key: 'ArrowRight' });
  expect(first.tabIndex).toBe(0);
  expect(screen.getByRole('heading', { name: 'Scalar numeric state' })).toBeTruthy();
  fireEvent.change(search, { target: { value: 'hash-map.webp' } });
  expect(screen.getByRole('heading', { name: 'Hash map' })).toBeTruthy();
  fireEvent.change(search, { target: { value: 'no-such-photo' } });
  expect(screen.getByText('No assets match these filters.')).toBeTruthy();
  expect(screen.queryByRole('group', { name: 'Browse assets' })).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: 'Reset filters' }));
  expect((search as HTMLInputElement).value).toBe('');
  expect(document.activeElement).toBe(search);
  fireEvent.click(screen.getByRole('button', { name: /Hash map.*1 photo/ }));
  expect(screen.getByRole('heading', { name: 'Hash map' })).toBeTruthy();
  expect(screen.queryByRole('heading', { name: 'Scalar numeric state' })).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: 'Method mapping' }));
  expect(screen.getByText('Fast exponentiation')).toBeTruthy();
  const methodSearch = screen.getByRole('searchbox', { name: 'Search methods' });
  fireEvent.change(methodSearch, { target: { value: 'go' } });
  expect(screen.getByText('Fast exponentiation')).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: 'Approaches' }));
  fireEvent.change(screen.getByRole('searchbox', { name: 'Search approaches' }), {
    target: { value: 'powx-n' },
  });
  expect(screen.getByText('Fast exponentiation')).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: 'Code types' }));
  fireEvent.change(screen.getByRole('searchbox', { name: 'Search types' }), {
    target: { value: 'primary' },
  });
  expect(screen.getByText('int')).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: 'Test rooms' }));
  expect(await screen.findByText('Two Sum · hash map')).toBeTruthy();
  const versions = screen.getAllByRole('button', { name: /Earlier room|V2/ });
  fireEvent.click(versions[0]!);
  expect(versions[0]!.getAttribute('aria-pressed')).toBe('true');
  fireEvent.click(screen.getByRole('button', { name: 'Authoring rules' }));
  expect(await screen.findByText('Preserve the previous room.')).toBeTruthy();
  for (const [, options] of fetchMock.mock.calls) {
    expect(options).toMatchObject({ credentials: 'include' });
  }
  expect(fetchMock.mock.calls.map(([url]) => url)).toContain(
    apiUrl('/api/admin/memory-language/review-2026-10-24/manifest/manifest-2026-10-24.json'),
  );
});

it('keeps the picture catalog available when a rules document fails', async () => {
  vi.stubGlobal(
    'fetch',
    vi.fn(async (url: string) => {
      if (url.endsWith('/manifest/photo-catalog.json'))
        return new Response(
          JSON.stringify({
            schemaVersion: 1,
            revision: 'review',
            scope: '2D',
            assets: [
              {
                id: 'shape:hash-map',
                kind: 'working-shape',
                category: 'structure',
                title: 'Hash map',
                meaning: 'A lookup table.',
                reviewStatus: 'candidate',
                photos: [],
              },
            ],
            methods: [],
            approaches: [],
            typeExpressions: [],
          }),
          { status: 200 },
        );
      if (url.endsWith('/manifest/manifest-2026-10-24.json'))
        return new Response(
          JSON.stringify({
            revision: 'review',
            documents: [{ title: 'Rules', file: 'rules.md' }],
            gallery: [],
          }),
          { status: 200 },
        );
      return new Response('', { status: 500 });
    }),
  );
  render(<MemoryLanguageReview2026_10_24 />);
  expect((await screen.findAllByText('Hash map')).length).toBeGreaterThan(0);
  fireEvent.click(screen.getByRole('button', { name: 'Authoring rules' }));
  expect((await screen.findByRole('alert')).textContent).toContain('500');
  fireEvent.click(screen.getByRole('button', { name: 'Asset map' }));
  expect(screen.getAllByText('Hash map').length).toBeGreaterThan(0);
});

it('shows an access error without rendering authoring source', async () => {
  vi.stubGlobal(
    'fetch',
    vi.fn(async () => new Response('', { status: 403 })),
  );
  render(<MemoryLanguageReview2026_10_24 />);
  await waitFor(() => expect(screen.getByRole('alert').textContent).toContain('403'));
  expect(screen.queryByText('Preserve the previous room.')).toBeNull();
});

it('can load again after the first try fails, and says when a search finds nothing', async () => {
  let down = true;
  vi.stubGlobal(
    'fetch',
    vi.fn(async (url: string) => {
      if (down) return new Response('', { status: 503 });
      return new Response(
        JSON.stringify(
          url.endsWith('/manifest/photo-catalog.json')
            ? {
                schemaVersion: 1,
                revision: 'review',
                scope: '2D',
                assets: [],
                methods: [],
                approaches: [],
                typeExpressions: [],
              }
            : { revision: 'review', documents: [], gallery: [] },
        ),
        { status: 200 },
      );
    }),
  );
  render(<MemoryLanguageReview2026_10_24 />);
  const retry = await screen.findByRole('button', { name: 'Try again' });
  expect(screen.getByRole('alert').textContent).toContain('503');
  down = false;
  fireEvent.click(retry);
  expect(await screen.findByRole('heading', { name: 'Memory Language assets' })).toBeTruthy();

  fireEvent.click(screen.getByRole('button', { name: 'Method mapping' }));
  expect(screen.getByText('No methods match this search.')).toBeTruthy();
});

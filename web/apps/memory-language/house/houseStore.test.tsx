// @vitest-environment happy-dom
import { act, renderHook } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { announceAccountStateCleared } from '@/lib/session/accountStateCleared';
import { createHouseStore } from './houseStore';

it('keeps snapshots stable across rerenders, access changes and cross-tab removal', () => {
  let raw: string | null = '["persisted"]';
  const storage = {
    readStorageText: () => raw,
    writeStorageText: vi.fn(),
    removeStorageValue: vi.fn(),
  };
  const model = createHouseStore<readonly string[]>(
    'rooms',
    [],
    (input) => (Array.isArray(input) ? input : []),
    storage,
  );
  model.write(['temporary'], false);
  const { result, rerender, unmount } = renderHook((save: boolean) => model.useSnapshot(save), {
    initialProps: true,
  });
  const saved = result.current;
  expect(saved).toEqual(['persisted']);
  rerender(false);
  expect(result.current).toEqual(['temporary']);
  rerender(true);
  expect(result.current).toBe(saved);
  raw = null;
  act(() => {
    window.dispatchEvent(new StorageEvent('storage', { key: 'rooms' }));
  });
  expect(result.current).toEqual([]);
  rerender(false);
  act(() => announceAccountStateCleared());
  expect(result.current).toEqual([]);
  expect(storage.writeStorageText).not.toHaveBeenCalled();
  unmount();
});

it('treats malformed or denied storage as empty without affecting temporary values', () => {
  const denied = () => {
    throw new Error('denied');
  };
  const storage = {
    readStorageText: vi.fn(() => '{broken'),
    removeStorageValue: denied,
    writeStorageText: denied,
  };
  const model = createHouseStore<string | null>('plan', null, (v) => String(v), storage);
  expect(model.read()).toBeNull();
  model.write('temporary', false);
  storage.readStorageText.mockImplementation(denied);
  model.write('saved', true);
  expect(model.read()).toBeNull();
  expect(model.read(false)).toBe('temporary');
});

import { assetsBaseUrl } from '@linearbits/shared/assets';

/** Static files Learn serves from its `web/public/erp-apps/big-o-city/`. */
const ASSET_ROOT = '/erp-apps/big-o-city';

export const ROOM_CATALOG_URL = `${ASSET_ROOT}/data/rooms.json`;
export const GRAMMAR_URL = `${ASSET_ROOT}/content/memory-language/grammar.md`;

/**
 * Room paintings are catalog assets (the source repo keeps the masters in Git
 * LFS). They load through the same catalog base as every other catalog asset:
 * the app's own `/catalog` proxy unless VITE_ASSETS_URL points elsewhere.
 */
export function paintingUrl(assetKey: string): string {
  return `${assetsBaseUrl()}/catalog/${assetKey.replace(/^\/+/, '')}`;
}

export const SOURCE_URL = 'https://github.com/LinearBits/linear-memory-language-oss/tree/main/city';

/** The app shell mounts the `big-o-city` module's pages here. */
const HOME = '/learn/memory/city';

export const LIBRARY_PATH = `${HOME}/rooms`;
export const GRAMMAR_PATH = `${HOME}/grammar`;

export function roomPath(id: string): string {
  return `${HOME}/rooms/${encodeURIComponent(id)}`;
}

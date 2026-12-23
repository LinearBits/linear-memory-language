import type { Item } from '@/shell/memoryLanguageContentSeam';
import { PLUGIN_META, type PluginMetaEntry } from '@/shell/memoryLanguageAccessSeam';

/**
 * Full plugin metadata (pattern, complexity) for a catalog item. The full
 * table stays off the boot graph; only the lazy Similar dialog reads it.
 */
let byId: Map<string, PluginMetaEntry> | null = null;

export function pluginMetaFor(
  item: Pick<Item, 'id' | 'pluginId'> | undefined,
): PluginMetaEntry | undefined {
  if (!item) return undefined;
  byId ??= new Map(PLUGIN_META.map((entry) => [entry.id, entry]));
  return byId.get(item.pluginId ?? '') ?? byId.get(item.id);
}

import { accountLocalKey } from '@/lib/persistence/moduleState';

/** For progress that only grows. Bookmark removals and last-visited choices have separate rules. */
export function mergeAccountProgress(
  accountId: string,
  key: string,
  remote: ReadonlySet<string>,
  readLocal: (accountId: string) => ReadonlySet<string>,
  limit = Infinity,
): boolean {
  if (!remote.size) return false;
  const local = readLocal(accountId);
  const merged = new Set(local);
  for (const id of remote) {
    if (merged.size >= limit) break;
    merged.add(id);
  }
  if (merged.size === local.size) return false;
  try {
    window.localStorage.setItem(accountLocalKey(key, accountId), JSON.stringify([...merged]));
    return true;
  } catch {
    return false;
  }
}

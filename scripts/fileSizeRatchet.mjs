export const MAX_PRODUCTION_FILE_LINES = 600;

/**
 * Grandfathered oversized production files in memory-language/web.
 * Shrink-only ratchet: existing entries may stay at or below their recorded
 * line counts while net-new >600 LOC files fail check-arch.mjs.
 */
export const FILE_SIZE_RATCHET = {};

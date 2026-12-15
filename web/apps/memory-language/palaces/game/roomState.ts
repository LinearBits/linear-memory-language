export const ROOM_TRANSITION_DURATION = 420;

export const getRoomTransitionDuration = (reducedMotion: boolean) =>
  reducedMotion ? 0 : ROOM_TRANSITION_DURATION;

export const parseCompletedSceneIds = (raw: string | null, validSceneIds: Iterable<string>) => {
  const valid = new Set(validSceneIds);
  try {
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return new Set(
      Array.isArray(parsed)
        ? parsed.filter(
            (sceneId): sceneId is string => typeof sceneId === 'string' && valid.has(sceneId),
          )
        : [],
    );
  } catch {
    return new Set<string>();
  }
};

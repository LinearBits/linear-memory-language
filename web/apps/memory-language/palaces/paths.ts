/** The app shell mounts the `palaces` module's pages here. */
export const PALACES_HOME = '/learn/memory/palaces';

export const palacePlayPath = (palaceId: string) =>
  `${PALACES_HOME}/play/${encodeURIComponent(palaceId)}`;

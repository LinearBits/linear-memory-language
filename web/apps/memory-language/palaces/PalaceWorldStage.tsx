import { useCallback, useEffect, type ReactNode } from 'react';
import { ArrowLeftIcon, CastleIcon, SearchXIcon } from 'lucide-react';
import { Btn, EmptyState } from '@linearbits/sdk/ui';
import { PanelBoundary } from '@memory/chrome/PanelBoundary';
import { LoadFailed } from '@memory/chrome/feedback';
import PalaceGame from './game/PalaceGame';
import { paletteStyle } from './library';
import { PALACES, type PalaceDefinition } from './palaces';
import { readPalaceProgress, rememberLastPalace } from './progress';
import './palaces.css';

export interface PalaceWorldCardMeta {
  readonly id: string;
  readonly kind: '2d';
  readonly name: string;
  readonly eyebrow: string;
  readonly tagline: string;
  readonly description: string;
  readonly roomCount: number;
  readonly sceneCount: number;
  readonly accent: string;
  readonly glow: string;
  readonly surface: string;
}

export const PALACE_WORLD_CARDS: readonly PalaceWorldCardMeta[] = PALACES.map((p) => ({
  id: p.id,
  kind: '2d' as const,
  name: p.name,
  eyebrow: p.eyebrow,
  tagline: p.tagline,
  description: p.description,
  roomCount: p.rooms.length,
  sceneCount: p.sceneCount,
  accent: p.palette.accent,
  glow: p.palette.glow,
  surface: p.palette.surface,
}));

export function readPalaceWorldSnapshot() {
  return readPalaceProgress(PALACES);
}

export interface PalaceWorldStageProps {
  readonly worldId: string;
  readonly onExit: () => void;
  readonly showStageHeader?: boolean | undefined;
  readonly exitAction?: ReactNode;
}

const CENTRED = 'flex flex-1 items-center justify-center p-8';
const FALLBACK = 'flex min-h-0 flex-1 overflow-y-auto p-8';

/** Router-free 2D walkable palace stage for `/learn/memory/worlds/:worldId`. */
export function PalaceWorldStage({
  worldId,
  onExit,
  showStageHeader = true,
  exitAction,
}: PalaceWorldStageProps) {
  const palace: PalaceDefinition | null =
    PALACES.find((candidate) => candidate.id === worldId) ?? null;

  useEffect(() => {
    if (palace) rememberLastPalace(palace.id);
  }, [palace]);

  const handleExit = useCallback(() => {
    onExit();
  }, [onExit]);

  const defaultExitAction = (
    <Btn
      icon={<ArrowLeftIcon aria-hidden="true" className="size-4 rtl:-scale-x-100" />}
      className="max-sm:min-h-[2.75rem] pointer-coarse:min-h-[2.75rem]"
      onClick={handleExit}
    >
      All Worlds
    </Btn>
  );

  if (!palace) {
    return (
      <div className={CENTRED}>
        <EmptyState
          icon={<SearchXIcon />}
          title="This palace does not exist"
          hint="Choose one of the worlds in the gallery."
          action={exitAction ?? defaultExitAction}
        />
      </div>
    );
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col" style={paletteStyle(palace)}>
      {showStageHeader ? (
        <header className="flex min-h-[2.75rem] shrink-0 flex-wrap items-center justify-between gap-2 border-b border-border-default bg-studio px-3 py-1.5">
          <div className="flex min-w-0 items-center gap-2">
            <Btn
              icon={<ArrowLeftIcon aria-hidden="true" className="size-4 rtl:-scale-x-100" />}
              className="shrink-0 whitespace-nowrap max-sm:min-h-[2.75rem] pointer-coarse:min-h-[2.75rem]"
              onClick={handleExit}
            >
              All Worlds
            </Btn>
            <span
              aria-hidden="true"
              className="grid size-7 shrink-0 place-items-center rounded-[var(--radius,6px)] border border-border-brand bg-accent-bg text-accent-text"
            >
              <CastleIcon className="size-4" />
            </span>
            <div className="min-w-0">
              <h2 className="truncate text-sm font-semibold text-text">{palace.name}</h2>
              <p className="truncate text-[12px] text-foreground-lighter">
                {palace.eyebrow} · {palace.rooms.length} rooms · {palace.sceneCount} scenes
              </p>
            </div>
          </div>
        </header>
      ) : null}

      <PanelBoundary
        what={palace.name}
        resetKeys={[palace.id]}
        focusOnCrash
        fallbackClassName={FALLBACK}
        fallback={(retry) => (
          <LoadFailed
            className="m-auto w-full max-w-md"
            title={`Could not show ${palace.name}.`}
            hint="Your remembered scenes are saved on this device."
            onRetry={retry}
            action={exitAction ?? defaultExitAction}
          />
        )}
      >
        <div className="erp-palaces erp-palaces--play">
          <PalaceGame
            key={palace.id}
            palace={palace}
            onExit={handleExit}
            showExit={!showStageHeader}
          />
        </div>
      </PanelBoundary>
    </div>
  );
}

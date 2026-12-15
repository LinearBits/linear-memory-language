import { cn } from '@linearbits/sdk/ui';

/** Scenes remembered of a palace, as a thin bar in the palace's own colours. */
export function PalaceProgressBar({
  done,
  total,
  label,
  onPanel = false,
}: {
  readonly done: number;
  readonly total: number;
  readonly label: string;
  /** Drawn on a page panel instead of the palace's dark surface. */
  readonly onPanel?: boolean;
}) {
  const now = Math.max(0, Math.min(done, total));
  const percent = total > 0 ? Math.round((now / total) * 100) : 0;
  return (
    <span
      className={cn('palaces-progress', onPanel && 'palaces-progress--on-panel')}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={now}
    >
      <span style={{ width: `${percent}%` }} />
    </span>
  );
}

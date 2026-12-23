export function ReaderWindowControls({
  panel,
  panelId,
  onMinimize,
  onClose,
}: Readonly<{
  panel: 'quiz' | 'code guide';
  panelId: string;
  onMinimize: () => void;
  onClose: () => void;
}>) {
  return (
    <div className="mlqd-window-controls">
      <button
        tabIndex={0}
        type="button"
        className="mlqd-close"
        aria-expanded
        aria-controls={panelId}
        aria-label={`Minimize the ${panel}`}
        onClick={onMinimize}
      >
        <span className="mlqd-minimize-mark" aria-hidden />
      </button>
      <button
        tabIndex={0}
        type="button"
        className="mlqd-close"
        data-mlqd-close={panel === 'quiz' || undefined}
        data-mlcg-close={panel === 'code guide' || undefined}
        aria-label={`Close the ${panel}`}
        onClick={onClose}
      >
        ×
      </button>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { XIcon } from 'lucide-react';
import { usePref } from '@memory/chrome/usePref';
import { GrammarDocumentView } from './GrammarDocumentView';
import '@memory/chrome/drawer.css';

export interface GrammarSpecDrawerProps {
  readonly open: boolean;
  readonly onClose: () => void;
}

export function GrammarSpecDrawer({ open, onClose }: GrammarSpecDrawerProps) {
  const [section, setSection] = useState('');
  const [contentsOpen, setContentsOpen] = usePref<boolean>('big-o-city.grammar.contents', true);
  const [subsections, setSubsections] = usePref<boolean>('big-o-city.grammar.subsections', true);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="mlbible-drawer-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="mlbible-drawer mlbible-drawer--wide"
        role="dialog"
        aria-modal="true"
        aria-label="Room Design Grammar"
      >
        <header className="mlbible-drawer__head">
          <div className="mlbible-drawer__title-group">
            <p className="mlbible-drawer__eyebrow">Specification · v3.1</p>
            <h2 className="mlbible-drawer__title">Memory Language &amp; Room Design Grammar</h2>
          </div>
          <div className="mlbible-drawer__actions">
            <button
              tabIndex={0}
              type="button"
              className="mlbible-drawer__close"
              aria-label="Close grammar spec drawer"
              onClick={onClose}
            >
              <XIcon aria-hidden="true" className="size-4" />
            </button>
          </div>
        </header>
        <div className="mlbible-drawer__body">
          <GrammarDocumentView
            section={section}
            onSectionChange={setSection}
            contentsOpen={contentsOpen}
            onToggleContents={() => setContentsOpen(!contentsOpen)}
            subsections={subsections}
            onSubsectionsChange={setSubsections}
          />
        </div>
      </div>
    </div>
  );
}

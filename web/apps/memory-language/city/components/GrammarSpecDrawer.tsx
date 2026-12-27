import { useState } from 'react';
import { ReaderDrawer } from '@memory/chrome/ReaderDrawer';
import { usePref } from '@memory/chrome/usePref';
import { GrammarDocumentView } from './GrammarDocumentView';

export interface GrammarSpecDrawerProps {
  readonly open: boolean;
  readonly onClose: () => void;
}

export function GrammarSpecDrawer({ open, onClose }: GrammarSpecDrawerProps) {
  const [section, setSection] = useState('');
  const [contentsOpen, setContentsOpen] = usePref<boolean>('big-o-city.grammar.contents', true);
  const [subsections, setSubsections] = usePref<boolean>('big-o-city.grammar.subsections', true);

  if (!open) return null;

  return (
    <ReaderDrawer
      wide
      label="Room Design Grammar"
      eyebrow="Specification · v2.19"
      title="Memory Language & Room Design Grammar"
      closeLabel="Close grammar spec drawer"
      onClose={onClose}
    >
      <GrammarDocumentView
        section={section}
        onSectionChange={setSection}
        contentsOpen={contentsOpen}
        onToggleContents={() => setContentsOpen(!contentsOpen)}
        subsections={subsections}
        onSubsectionsChange={setSubsections}
      />
    </ReaderDrawer>
  );
}

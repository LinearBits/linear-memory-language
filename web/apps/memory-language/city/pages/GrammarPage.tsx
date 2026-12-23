import { useState } from 'react';
import { BookOpenTextIcon } from 'lucide-react';
import { Page } from '@memory/chrome/Page';
import { usePref } from '@memory/chrome/usePref';
import { useQueryParam } from '@memory/chrome/useQueryParam';
import { GrammarDocumentView } from '../components/GrammarDocumentView';

/** `/learn/memory/city/grammar`: the Memory Language grammar with a contents rail (`?section=<slug>`). */
export default function GrammarPage() {
  const [section, setSection] = useQueryParam('section', '');
  const [contentsOpen, setContentsOpen] = usePref<boolean>('big-o-city.grammar.contents', true);
  const [subsections, setSubsections] = usePref<boolean>('big-o-city.grammar.subsections', true);
  const [showToolbar] = useState(true);

  return (
    <Page
      icon={BookOpenTextIcon}
      title="Memory Language grammar"
      description="The open standard every memory room follows."
      fill
    >
      <GrammarDocumentView
        section={section}
        onSectionChange={setSection}
        contentsOpen={contentsOpen}
        onToggleContents={() => setContentsOpen(!contentsOpen)}
        subsections={subsections}
        onSubsectionsChange={setSubsections}
        showToolbar={showToolbar}
      />
    </Page>
  );
}

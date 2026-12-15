import { useCallback, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Castle, SearchX } from 'lucide-react';
import { EmptyState } from '@linearbits/sdk/ui';
import { ButtonLink } from '@memory/chrome/controls';
import { LoadFailed } from '@memory/chrome/feedback';
import { Page } from '@memory/chrome/Page';
import { PanelBoundary } from '@memory/chrome/PanelBoundary';
import PalaceGame from '../game/PalaceGame';
import { PALACES } from '../palaces';
import { PALACES_HOME } from '../paths';
import { rememberLastPalace } from '../progress';
import '../palaces.css';

const CENTRED = 'flex flex-1 items-center justify-center p-8';
const FALLBACK = 'flex min-h-0 flex-1 overflow-y-auto p-8';

function GalleryLink() {
  return (
    <ButtonLink
      to={PALACES_HOME}
      icon={<ArrowLeft aria-hidden="true" className="rtl:-scale-x-100" />}
    >
      Palace gallery
    </ButtonLink>
  );
}

/** One palace, played on a canvas that fills the page body. */
export default function PlayPalacePage() {
  const { worldId } = useParams();
  const navigate = useNavigate();
  const palace = PALACES.find((candidate) => candidate.id === worldId) ?? null;

  useEffect(() => {
    if (palace) rememberLastPalace(palace.id);
  }, [palace]);

  const exit = useCallback(() => void navigate(PALACES_HOME), [navigate]);

  if (!palace) {
    return (
      <Page icon={Castle} eyebrow="Memory Palaces" title="Palace not found">
        <div className={CENTRED}>
          <EmptyState
            icon={<SearchX />}
            title="This palace does not exist"
            hint="Choose one of the worlds in the gallery."
            action={<GalleryLink />}
          />
        </div>
      </Page>
    );
  }

  return (
    <Page icon={Castle} eyebrow="Memory Palaces" title={palace.name} fill>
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
            action={<GalleryLink />}
          />
        )}
      >
        <div className="erp-palaces erp-palaces--play">
          <PalaceGame key={palace.id} palace={palace} onExit={exit} />
        </div>
      </PanelBoundary>
    </Page>
  );
}

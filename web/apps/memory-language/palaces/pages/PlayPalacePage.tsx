import { useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeftIcon, CastleIcon } from 'lucide-react';
import { ButtonLink } from '@memory/chrome/controls';
import { Page } from '@memory/chrome/Page';
import { PalaceWorldStage } from '../PalaceWorldStage';
import { PALACES } from '../palaces';
import { PALACES_HOME } from '../paths';

function GalleryLink() {
  return (
    <ButtonLink
      to={PALACES_HOME}
      icon={<ArrowLeftIcon aria-hidden="true" className="size-4 rtl:-scale-x-100" />}
    >
      Palace gallery
    </ButtonLink>
  );
}

/** One palace, played on a canvas that fills the page body. */
export default function PlayPalacePage() {
  const { worldId = '' } = useParams();
  const navigate = useNavigate();
  const palace = PALACES.find((candidate) => candidate.id === worldId) ?? null;

  const exit = useCallback(() => void navigate(PALACES_HOME), [navigate]);

  if (!palace) {
    return (
      <Page icon={CastleIcon} eyebrow="Memory Palaces" title="Palace not found">
        <PalaceWorldStage
          worldId={worldId}
          onExit={exit}
          showStageHeader={false}
          exitAction={<GalleryLink />}
        />
      </Page>
    );
  }

  return (
    <Page icon={CastleIcon} eyebrow="Memory Palaces" title={palace.name} fill>
      <PalaceWorldStage
        worldId={palace.id}
        onExit={exit}
        showStageHeader={false}
        exitAction={<GalleryLink />}
      />
    </Page>
  );
}

import { useMemo } from 'react';
import { CastleIcon, FootprintsIcon, LayoutGridIcon, ListIcon, Settings2Icon } from 'lucide-react';
import {
  ButtonLink,
  Menu,
  Switch,
  ViewToggle,
  type ViewToggleOption,
} from '@memory/chrome/controls';
import { Grid, Stack } from '@memory/chrome/layout';
import { Page } from '@memory/chrome/Page';
import { PanelBoundary } from '@memory/chrome/PanelBoundary';
import { Section } from '@memory/chrome/Section';
import { usePref } from '@memory/chrome/usePref';
import { FeaturedPalace } from '../components/FeaturedPalace';
import { PalaceCard } from '../components/PalaceCard';
import { PalaceGuide } from '../components/PalaceGuide';
import { PalaceList } from '../components/PalaceList';
import { usePalaceProgress } from '../hooks/usePalaceProgress';
import { libraryTotals } from '../library';
import { PALACES } from '../palaces';
import { palacePlayPath } from '../paths';
import '../palaces.css';
import '../portrait.css';
import '../library.css';

type LibraryView = 'gallery' | 'list';

const LIBRARY_VIEWS = ['gallery', 'list'] as const satisfies readonly LibraryView[];

const VIEW_OPTIONS: readonly ViewToggleOption<LibraryView>[] = [
  { value: 'gallery', label: 'Gallery', icon: LayoutGridIcon },
  { value: 'list', label: 'List', icon: ListIcon },
];

/** World picker: every palace, what this device remembers of it, and how to play. */
export default function PalacesPage() {
  const { lastPalaceId, remembered } = usePalaceProgress();
  const [view, setView] = usePref<LibraryView>('palaces.layout', 'gallery', LIBRARY_VIEWS);
  const [showFeatured, setShowFeatured] = usePref<boolean>('palaces.featured', true);
  const [showArt, setShowArt] = usePref<boolean>('palaces.art', true);

  const featured = PALACES.find((palace) => palace.id === lastPalaceId) ?? PALACES[0]!;
  const resuming = lastPalaceId !== null;
  const totals = useMemo(() => libraryTotals(PALACES, remembered), [remembered]);

  return (
    <Page
      icon={CastleIcon}
      title="Memory Palaces"
      description="Walk hand-built memory worlds room by room, and turn every difficult idea into a place your mind can find again."
      actions={
        <ButtonLink
          to={palacePlayPath(featured.id)}
          variant="primary"
          icon={<FootprintsIcon aria-hidden="true" className="size-3.5" />}
        >
          {resuming ? 'Continue journey' : 'Enter a palace'}
        </ButtonLink>
      }
    >
      <Stack className="erp-palaces">
        {showFeatured && (
          <PanelBoundary
            what="the featured journey"
            resetKeys={[featured.id, resuming, remembered]}
          >
            <FeaturedPalace
              palace={featured}
              resuming={resuming}
              remembered={remembered[featured.id] ?? 0}
              totals={totals}
            />
          </PanelBoundary>
        )}

        <Section
          title="Choose your world"
          description="Each palace has its own atmosphere, route, and visual anchors. Progress is saved on this device."
          count={PALACES.length}
          padded={view === 'gallery'}
          resetKeys={[view, remembered]}
          landmark
          actions={
            <>
              <ViewToggle
                label="Palace layout"
                options={VIEW_OPTIONS}
                value={view}
                onChange={setView}
              />
              <Menu
                label="Palace library preferences"
                icon={<Settings2Icon aria-hidden="true" className="size-3.5" />}
                text="Preferences"
              >
                <div className="w-72 max-w-[calc(100vw-2rem)] p-1.5">
                  <p className="mb-1.5 text-[12px] text-ink3">Saved on this device</p>
                  <div className="divide-y divide-edge rounded-[var(--radius)] border border-edge bg-panel2/30 [&>*]:px-2.5 [&>*]:py-2">
                    <Switch
                      label="Featured journey"
                      hint="The resume banner above your worlds"
                      checked={showFeatured}
                      onChange={setShowFeatured}
                    />
                    <Switch
                      label="Palace art"
                      hint={
                        view === 'gallery'
                          ? 'Façade drawings on each card'
                          : 'Shown in the gallery layout'
                      }
                      checked={showArt}
                      onChange={setShowArt}
                      disabled={view !== 'gallery'}
                    />
                  </div>
                </div>
              </Menu>
            </>
          }
        >
          {view === 'list' ? (
            <PalaceList
              palaces={PALACES}
              remembered={remembered}
              lastPalaceId={lastPalaceId}
              totals={totals}
            />
          ) : (
            <Grid as="ul" label="Palaces" min="17.5rem" fit>
              {PALACES.map((palace, index) => (
                <li key={palace.id} className="grid grid-cols-1">
                  <PalaceCard
                    palace={palace}
                    index={index}
                    remembered={remembered[palace.id] ?? 0}
                    isLast={palace.id === lastPalaceId}
                    showArt={showArt}
                  />
                </li>
              ))}
            </Grid>
          )}
        </Section>

        <PalaceGuide />
      </Stack>
    </Page>
  );
}

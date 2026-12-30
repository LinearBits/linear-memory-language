import { useMemo, useState } from 'react';
import { Btn, EmptyState, INPUT_CLS, cn } from '@linearbits/sdk/ui';
import { noMatchesEmpty } from '@memory/chrome/feedback';
import { sortRowsBy } from '@memory/chrome/format';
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
import { PALACES, type PalaceDefinition } from '../palaces';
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
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('');

  const last = PALACES.find((palace) => palace.id === lastPalaceId);
  const featured = last ?? PALACES[0]!;
  const resuming = Boolean(last);
  const totals = useMemo(() => libraryTotals(PALACES, remembered), [remembered]);
  const remaining = (palace: PalaceDefinition) => palace.sceneCount - (remembered[palace.id] ?? 0);
  const visible = sortRowsBy(
    PALACES.filter((palace) => {
      const done = remembered[palace.id] ?? 0;
      if (filter === 'new') return done === 0;
      if (filter === 'started') return done > 0 && remaining(palace) > 0;
      if (filter === 'complete') return remaining(palace) === 0;
      return true;
    }),
    sort,
    { remaining, name: (palace) => palace.name },
  );
  const reset = () => {
    setFilter('all');
    setSort('');
  };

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
          count={visible.length}
          padded={view === 'gallery'}
          resetKeys={[view, remembered, filter, sort]}
          landmark
          actions={
            <>
              <select
                aria-label="Palace progress"
                value={filter}
                onChange={(event) => setFilter(event.target.value)}
                className={cn(INPUT_CLS, 'w-auto')}
              >
                <option value="all">All worlds</option>
                <option value="new">Not started</option>
                <option value="started">In progress</option>
                <option value="complete">Finished worlds</option>
              </select>
              <select
                aria-label="Sort palaces"
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                className={cn(INPUT_CLS, 'w-auto')}
              >
                <option value="">World order</option>
                <option value="remaining">Fewest scenes left</option>
                <option value="name">Name, A to Z</option>
              </select>
              {(filter !== 'all' || sort) && (
                <Btn variant="ghost" onClick={reset}>
                  Reset
                </Btn>
              )}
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
          {visible.length === 0 ? (
            <EmptyState
              {...noMatchesEmpty({ title: 'No worlds match this progress', onClear: reset })}
            />
          ) : view === 'list' ? (
            <PalaceList
              palaces={visible}
              remembered={remembered}
              lastPalaceId={lastPalaceId}
              totals={filter === 'all' ? totals : libraryTotals(visible, remembered)}
              filtered={filter !== 'all'}
            />
          ) : (
            <Grid as="ul" label="Palaces" min="17.5rem" fit>
              {visible.map((palace) => (
                <li key={palace.id} className="grid grid-cols-1">
                  <PalaceCard
                    palace={palace}
                    index={PALACES.indexOf(palace)}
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

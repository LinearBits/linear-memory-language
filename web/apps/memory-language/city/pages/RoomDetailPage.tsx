import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate, useParams } from 'react-router-dom';
import { useAppRuntime } from '@/lib/runtime/RuntimeContext';
import {
  ArrowLeftIcon,
  BookmarkIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  Code2Icon,
  DoorOpenIcon,
  ExternalLinkIcon,
  ImagesIcon,
  LockIcon,
} from 'lucide-react';
import {
  Btn,
  Button,
  chromeText,
  cn,
  EmptyState,
  focusRing,
  Skeleton,
  SkeletonText,
} from '@linearbits/sdk/ui';
import { pagePath } from '@/lib/navigation/appRoute';
import { plural } from '@/lib/utils/plural';
import { ButtonLink } from '@memory/chrome/controls';
import { LoadFailed } from '@memory/chrome/feedback';
import { Grid, Stack } from '@memory/chrome/layout';
import { Page } from '@memory/chrome/Page';
import { Section, SplitView } from '@memory/chrome/Section';
import { useKeys } from '@memory/chrome/useKeys';
import { LIBRARY_PATH, paintingUrl, roomPath, SOURCE_URL } from '../paths';
import {
  humanize,
  loadRoomCatalog,
  loadRoomSpec,
  LockedRoom,
  MissingFile,
  type GalleryRoom,
  type RoomSpec,
} from '../lib/catalog';
import {
  readBookmarkedRooms,
  recordVisitedRoom,
  subscribeBigOCityCloudHydration,
  subscribeBigOCitySessionRefresh,
  toggleBookmarkedRoom,
} from '../lib/prefs';
import { AppLink, eyebrowClass, Fact, linkClass, OutLink } from '../components/parts';
import { RoomPainting } from '../components/RoomPainting';

type Load =
  | { readonly status: 'loading' }
  | { readonly status: 'missing' }
  | { readonly status: 'locked' }
  | { readonly status: 'error' }
  | {
      readonly status: 'ready';
      readonly room: GalleryRoom;
      readonly spec: RoomSpec;
      readonly previous: GalleryRoom | undefined;
      readonly next: GalleryRoom | undefined;
    };

function titleCase(value: string): string {
  return value.replace(
    /(^|\s)(\p{Ll})/gu,
    (_, space: string, letter: string) => space + letter.toUpperCase(),
  );
}

/** The inspector beside a room: its spec, then where to practise and explore it. */
function RoomSpecDetails({ room, spec }: { readonly room: GalleryRoom; readonly spec: RoomSpec }) {
  const studioProblemHref = `${pagePath('workspace')}?problem=${encodeURIComponent(room.id)}`;
  return (
    <>
      <Stack as="dl" tight className="p-3">
        {spec.turn && <Fact label="Scene">{spec.turn}</Fact>}
        <Fact label="Setting">{humanize(spec.setting ?? room.setting)}</Fact>
        <Fact label="Data">{spec.data}</Fact>
        {spec.trap && <Fact label="The trap">{spec.trap}</Fact>}
        {spec.climb?.complexity && <Fact label="Complexity">{spec.climb.complexity}</Fact>}
        {spec.tone?.register && <Fact label="Tone">{spec.tone.register}</Fact>}
      </Stack>
      <p
        className={cn(
          chromeText.sm,
          'flex flex-col items-start border-t border-border-default px-3 py-1.5',
        )}
      >
        <AppLink href={studioProblemHref} className={linkClass}>
          <Code2Icon aria-hidden="true" className="size-3.5" />
          Practice in Coding Studio
        </AppLink>
        <AppLink
          href={`${pagePath('learn-memory')}/rooms/${encodeURIComponent(room.id)}`}
          className={linkClass}
        >
          <DoorOpenIcon aria-hidden="true" className="size-3.5" />
          Open in Memory House
        </AppLink>
        <OutLink href={SOURCE_URL} className={linkClass}>
          <ExternalLinkIcon aria-hidden="true" className="size-3.5" />
          Big O City source
        </OutLink>
      </p>
    </>
  );
}

/** `/learn/memory/city/rooms/:slug`: one memory room's scene, meaning, and paintings; ← and → step rooms. */
export default function RoomDetailPage() {
  const runtime = useAppRuntime();
  const { slug = '' } = useParams();
  const navigate = useNavigate();
  const [attempt, setAttempt] = useState(0);
  const [bookmarked, setBookmarked] = useState<boolean>(() => readBookmarkedRooms().has(slug));

  useEffect(() => {
    setBookmarked(readBookmarkedRooms().has(slug));
    return subscribeBigOCityCloudHydration(() => {
      setBookmarked(readBookmarkedRooms().has(slug));
    });
  }, [slug]);

  useEffect(
    () =>
      subscribeBigOCitySessionRefresh(() => {
        setAttempt((value) => value + 1);
      }),
    [slug],
  );

  const detailQuery = useQuery<Load>(
    {
      queryKey: ['memory-language', 'room-detail', slug, attempt],
      queryFn: async ({ signal }) => {
        try {
          const rooms = await loadRoomCatalog(signal);
          const index = rooms.findIndex((room) => room.id === slug);
          const room = rooms[index];
          if (!room) throw new MissingFile(slug);
          const spec = await loadRoomSpec(slug, signal);
          return {
            status: 'ready',
            room,
            spec,
            previous: rooms[index - 1],
            next: rooms[index + 1],
          };
        } catch (error: unknown) {
          if (signal.aborted) throw error;
          if (error instanceof MissingFile) return { status: 'missing' };
          if (error instanceof LockedRoom) return { status: 'locked' };
          console.error('[big-o-city] room unavailable', error);
          return { status: 'error' };
        }
      },
      staleTime: Infinity,
      gcTime: 0,
      retry: false,
    },
    runtime.queryClient,
  );
  const load: Load = detailQuery.data ?? { status: 'loading' };

  const loadedRoomId = load.status === 'ready' ? load.room.id : null;
  const previousId = load.status === 'ready' ? load.previous?.id : undefined;
  const nextId = load.status === 'ready' ? load.next?.id : undefined;

  useKeys({
    ArrowLeft: previousId ? () => void navigate(roomPath(previousId)) : undefined,
    ArrowRight: nextId ? () => void navigate(roomPath(nextId)) : undefined,
  });

  useEffect(() => {
    if (loadedRoomId) {
      recordVisitedRoom(loadedRoomId);
    }
  }, [loadedRoomId]);

  if (load.status !== 'ready') {
    return (
      <Page
        icon={DoorOpenIcon}
        title="Memory room"
        actions={
          <ButtonLink
            to={LIBRARY_PATH}
            icon={<ArrowLeftIcon aria-hidden="true" className="size-4 rtl:-scale-x-100" />}
          >
            Room library
          </ButtonLink>
        }
      >
        {load.status === 'loading' ? (
          <Stack tight aria-busy="true" className="max-w-3xl">
            <Skeleton className="h-6 w-2/3" ariaLabel="Loading the room" />
            <SkeletonText lines={4} />
            <Skeleton className="aspect-video w-full max-w-md" />
          </Stack>
        ) : load.status === 'locked' ? (
          <EmptyState
            icon={<LockIcon />}
            title="This room opens with LinearBits Pro"
            hint="Memory room scenes beyond the free set are part of Pro. The library still lists every room."
            action={
              <Button
                asChild
                variant="primary"
                size="sm"
                className="shared-btn shared-btn--primary shared-btn--sm"
              >
                <a href="/pricing">See plans</a>
              </Button>
            }
          />
        ) : load.status === 'missing' ? (
          <EmptyState
            icon={<DoorOpenIcon />}
            title="This room is not in the library"
            hint="It may have been renamed. Search the library instead."
            action={<ButtonLink to={LIBRARY_PATH}>Open the room library</ButtonLink>}
          />
        ) : (
          <LoadFailed
            title="This room could not be loaded"
            error="Check your connection and try again."
            onRetry={() => setAttempt((n) => n + 1)}
          />
        )}
      </Page>
    );
  }

  const { room, spec, previous, next } = load;
  const paintingCount = room.imageKeys.length;
  return (
    <Page
      icon={DoorOpenIcon}
      title={titleCase(room.title)}
      description={`${room.pattern} · ${room.complexity} · ${humanize(room.courseId)}`}
      actions={
        <>
          <Btn
            aria-pressed={bookmarked}
            icon={
              <BookmarkIcon
                aria-hidden="true"
                className={cn('size-3.5', bookmarked && 'fill-current')}
              />
            }
            onClick={() => setBookmarked(toggleBookmarkedRoom(room.id))}
          >
            {bookmarked ? 'Bookmarked' : 'Bookmark'}
          </Btn>
          <ButtonLink
            to={LIBRARY_PATH}
            icon={<ArrowLeftIcon aria-hidden="true" className="size-4 rtl:-scale-x-100" />}
          >
            Room library
          </ButtonLink>
          {previous && (
            <ButtonLink
              to={roomPath(previous.id)}
              icon={<ChevronLeftIcon aria-hidden="true" className="size-4 rtl:-scale-x-100" />}
              title={`${titleCase(previous.title)} (←)`}
              aria-keyshortcuts="ArrowLeft"
            >
              <span className="sr-only">Previous room: </span>
              <span className="max-w-[10rem] truncate capitalize">{previous.title}</span>
            </ButtonLink>
          )}
          {next && (
            <ButtonLink
              to={roomPath(next.id)}
              icon={<ChevronRightIcon aria-hidden="true" className="size-4 rtl:-scale-x-100" />}
              title={`${titleCase(next.title)} (→)`}
              aria-keyshortcuts="ArrowRight"
            >
              <span className="sr-only">Next room: </span>
              <span className="max-w-[10rem] truncate capitalize">{next.title}</span>
            </ButtonLink>
          )}
        </>
      }
    >
      <SplitView
        inspectorTitle="Room spec"
        inspector={<RoomSpecDetails room={room} spec={spec} />}
        inspectorResetKeys={[room.id]}
        prefKey="big-o-city.room.spec"
      >
        <Stack>
          <article className="rounded-[var(--radius)] border border-[var(--eh-line)] bg-[var(--eh-soft)] p-3">
            <p className={eyebrowClass}>{humanize(spec.id ?? room.id)}</p>
            <h2 className={cn(chromeText.title, 'mt-1 max-w-[70ch] leading-snug text-ink')}>
              {spec.settingLine}
            </h2>
            <p className={cn(chromeText.sm, 'mt-3 max-w-[75ch] text-ink2')}>
              <b className="text-ink">The moment:</b> {spec.oddity}
            </p>
            {spec.probe?.means ? (
              <p className={cn(chromeText.sm, 'mt-2 max-w-[75ch] text-ink2')}>
                <b className="text-ink">What it means:</b> {spec.probe.means}
              </p>
            ) : null}
          </article>

          {paintingCount > 0 && (
            <Section
              title={plural(paintingCount, 'Room painting')}
              icon={ImagesIcon}
              count={paintingCount > 1 ? paintingCount : undefined}
              landmark
              padded
              resetKeys={[room.id]}
            >
              <Grid as="ul" min="16rem">
                {room.imageKeys.map((assetKey, index) => (
                  <li key={assetKey}>
                    <a
                      href={paintingUrl(assetKey)}
                      target="_blank"
                      rel="noreferrer"
                      className={cn(focusRing, 'block rounded-[var(--radius)]')}
                    >
                      <RoomPainting
                        keys={[assetKey]}
                        alt={`${humanize(spec.id)} room, painting ${index + 1}`}
                        className="aspect-video w-full rounded-[var(--radius)] bg-panel2 object-cover"
                      />
                    </a>
                  </li>
                ))}
              </Grid>
            </Section>
          )}
        </Stack>
      </SplitView>
    </Page>
  );
}

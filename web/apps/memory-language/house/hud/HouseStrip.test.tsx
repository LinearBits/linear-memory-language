/** @vitest-environment happy-dom */
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { TOUR_ANCHORS, tourAnchor } from '@/surfaces/learning/learn/tour';
import {
  buildMemoryRoomWalk,
  type MemoryRoomDoor,
  type MemoryRoomWalk,
} from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';
import { HouseStrip, type HouseStripProps } from './HouseStrip';
import type { WalkModePillProps } from './WalkModePill';

function door(itemId: string, title: string, ordinal: number): MemoryRoomDoor {
  return {
    itemId,
    pluginId: undefined,
    title,
    difficulty: 'Easy',
    courseId: 'arrays',
    courseTitle: 'Arrays',
    topicId: 'two-pointers',
    topicTitle: 'Two pointers',
    ordinal,
    roomKey: itemId,
  };
}

const TWO_SUM = door('two-sum', 'Two sum', 1);
const SORTED = door('two-sum-sorted', 'Two sum II (sorted)', 2);
const REVERSE = door('reverse-string', 'Reverse string', 3);
const HOUSE = buildMemoryRoomWalk([TWO_SUM, SORTED, REVERSE]);

const IDLE_PILL: WalkModePillProps = {
  scope: { kind: 'none' },
  scopeName: 'The whole house',
  scopeEmpty: false,
  scopeSuspended: false,
  onClearScope: () => {},
  dueScheduled: 0,
  dueCount: 0,
  dueMode: false,
  nextDueInDays: null,
  onToggleDue: () => {},
  plan: null,
  planning: false,
  onEndPlan: () => {},
};

function renderStrip(
  over: Partial<HouseStripProps> = {},
  { pagerWalk = HOUSE }: { pagerWalk?: MemoryRoomWalk } = {},
) {
  const props: HouseStripProps = {
    door: SORTED,
    pagerWalk,
    reviewing: false,
    planning: false,
    onStepDoor: vi.fn(),
    onGoHome: vi.fn(),
    pill: IDLE_PILL,
    houseOpen: false,
    onToggleHouse: vi.fn(),
    onOpenPalette: vi.fn(),
    ...over,
  };
  const view = render(<HouseStrip {...props} />);
  const strip = view.container.querySelector<HTMLElement>('header.mroom-page__house-strip')!;
  return { ...props, ...view, strip };
}

const pagerPos = () => document.querySelector<HTMLElement>('.mroom-page__pager-pos')!;

afterEach(cleanup);

describe('HouseStrip', () => {
  it('leaves the page h1 to the hub it sits in', () => {
    renderStrip({ inlineStrip: true });
    expect(screen.queryByRole('heading', { level: 1 })).toBeNull();
    expect(screen.getByRole('heading', { level: 2 }).textContent).toBe('Two sum II (sorted)');
    cleanup();
    renderStrip();
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Two sum II (sorted)');
  });

  it('holds the room title as the page h1 in the chrome caption', () => {
    const { strip } = renderStrip();
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading.textContent).toBe('Two sum II (sorted)');
    expect(strip.querySelector('.mroom-page__caption--chrome')?.contains(heading)).toBe(true);
  });

  it('asks for a Design problem and domain before revealing their names', () => {
    const onToggleIdentity = vi.fn();
    const designDoor: MemoryRoomDoor = {
      ...SORTED,
      courseId: 'prep-design',
      courseTitle: 'Design',
      topicTitle: 'Caching',
      previewCollections: ['design'],
      previewInferenceLabel: 'Design',
    };
    const view = renderStrip({
      door: designDoor,
      identityConcealed: true,
      onToggleIdentity,
    });
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('Which familiar task');
    expect(pagerPos().textContent).toBe('Design room');
    expect(view.strip.textContent).not.toContain('Caching');
    fireEvent.click(screen.getByRole('button', { name: 'Reveal Design problem and domain' }));
    expect(onToggleIdentity).toHaveBeenCalledOnce();
    view.rerender(<HouseStrip {...view} identityConcealed={false} />);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Two sum II (sorted)');
    expect(view.strip.textContent).toContain('Caching');
  });

  it.each([
    ['Arrays', 'arrays'],
    ['Dynamic Programming', 'dynamic-programming'],
  ] as const)('reveals the %s problem and domain together', (label, collection) => {
    const onToggleIdentity = vi.fn();
    const previewDoor: MemoryRoomDoor = {
      ...SORTED,
      previewCollections: [collection],
      previewInferenceLabel: label,
      previewDomain: collection === 'arrays' ? 'Two pointers' : '1-D DP',
    };
    const view = renderStrip({ door: previewDoor, identityConcealed: true, onToggleIdentity });
    expect(pagerPos().textContent).toBe(`${label} room`);
    expect(view.strip.textContent).not.toContain(previewDoor.previewDomain);
    fireEvent.click(screen.getByRole('button', { name: `Reveal ${label} problem and domain` }));
    expect(onToggleIdentity).toHaveBeenCalledOnce();
    view.rerender(<HouseStrip {...view} identityConcealed={false} />);
    expect(view.strip.textContent).toContain(previewDoor.previewDomain);
  });

  it('reads the address off the walk the arrows follow', () => {
    renderStrip();
    expect(pagerPos().textContent).toBe('Door 2 of 3');
    expect(pagerPos().getAttribute('data-kind')).toBe('here');
    expect(pagerPos().getAttribute('aria-live')).toBe('polite');
    expect(pagerPos().getAttribute('title')).toBe('Door 2 of 3: Two sum II (sorted)');

    cleanup();
    renderStrip({ reviewing: true }, { pagerWalk: buildMemoryRoomWalk([SORTED, REVERSE]) });
    expect(pagerPos().textContent).toBe('Due 1 of 2');

    cleanup();
    renderStrip({ planning: true }, { pagerWalk: buildMemoryRoomWalk([REVERSE, SORTED]) });
    expect(pagerPos().textContent).toBe('Tonight 2 of 2');
  });

  it('names a door the walk does not carry instead of guessing its number', () => {
    const elsewhere = buildMemoryRoomWalk([TWO_SUM, REVERSE]);

    renderStrip({ planning: true }, { pagerWalk: elsewhere });
    expect(pagerPos().getAttribute('data-kind')).toBe('away');
    expect(pagerPos().getAttribute('title')).toMatch(/Off tonight's walk/);
    expect(pagerPos().querySelector('.mroom-page__pager-wide')?.textContent).toBe(
      "Off tonight's walk · 2 planned",
    );
    expect(pagerPos().querySelector('.mroom-page__pager-tight')?.textContent).toBe('Off · 2');

    cleanup();
    renderStrip({}, { pagerWalk: elsewhere });
    expect(pagerPos().querySelector('.mroom-page__pager-wide')?.textContent).toBe(
      'Outside this slice · 2',
    );
    expect(pagerPos().querySelector('.mroom-page__pager-tight')?.textContent).toBe('Out · 2');

    cleanup();
    renderStrip({ reviewing: true }, { pagerWalk: elsewhere });
    expect(pagerPos().querySelector('.mroom-page__pager-wide')?.textContent).toBe('2 due today');
  });

  it('steps the pager and titles each arrow with the room it leads to', () => {
    const { onStepDoor } = renderStrip();
    const previous = screen.getByRole('button', { name: 'Previous room' });
    const next = screen.getByRole('button', { name: 'Next room' });
    expect(previous.getAttribute('title')).toBe('Two sum');
    expect(next.getAttribute('title')).toBe('Reverse string');
    fireEvent.click(next);
    expect(onStepDoor).toHaveBeenCalledWith(1);
    fireEvent.click(previous);
    expect(onStepDoor).toHaveBeenCalledWith(-1);
  });

  it('keeps Search and the House inside the strip, after the walk chips', () => {
    const { strip, onOpenPalette, onToggleHouse } = renderStrip({
      pill: { ...IDLE_PILL, dueScheduled: 2, dueCount: 1 },
    });

    const search = screen.getByRole('button', { name: 'Search the house' });
    const house = screen.getByRole('button', { name: 'House' });
    expect(strip.contains(search)).toBe(true);
    expect(strip.contains(house)).toBe(true);
    expect(search.textContent).toContain('Search');
    expect(search.querySelector('kbd')?.textContent).toBe('/');
    // Label in name: each spoken name starts with the word the button shows.
    for (const button of [search, house]) {
      const shown = button.querySelector('span')?.textContent;
      expect(shown && button.getAttribute('aria-label')?.startsWith(shown)).toBe(true);
    }

    const children = [...strip.children].map((child) => child.className);
    expect(children).toEqual([
      'mroom-page__home-walk',
      'mroom-page__controls',
      'mroom-page__hud-actions',
    ]);

    fireEvent.click(search);
    expect(onOpenPalette).toHaveBeenCalledTimes(1);
    fireEvent.click(house);
    expect(onToggleHouse).toHaveBeenCalledTimes(1);
  });

  it('makes the House button the restore target for the drawer and the sweep', () => {
    renderStrip({ houseOpen: true });
    const house = screen.getByRole('button', { name: 'House' });
    expect(house.hasAttribute('data-mroom-house-toggle')).toBe(true);
    expect(house.hasAttribute('data-blitz-toggle')).toBe(true);
    expect(house.getAttribute('aria-expanded')).toBe('true');
    expect(house.getAttribute('aria-controls')).toBe('mroom-house-panel');

    cleanup();
    renderStrip({ houseOpen: false });
    const closed = screen.getByRole('button', { name: 'House' });
    expect(closed.getAttribute('aria-expanded')).toBe('false');
    // Nothing to point at while the drawer is not mounted.
    expect(closed.hasAttribute('aria-controls')).toBe(false);
  });

  it('carries the walk and House tour anchors', () => {
    const { strip } = renderStrip();
    const walkAnchor = tourAnchor(TOUR_ANCHORS.roomsWalk)['data-tour'];
    const houseAnchor = tourAnchor(TOUR_ANCHORS.roomsHouse)['data-tour'];
    expect(strip.querySelector(`[data-tour="${walkAnchor}"]`)?.getAttribute('aria-label')).toBe(
      'Walk the house',
    );
    expect(strip.querySelector(`[data-tour="${houseAnchor}"]`)).toBe(
      screen.getByRole('button', { name: 'House' }),
    );
  });

  it('goes home from the wordmark', () => {
    const { onGoHome } = renderStrip();
    fireEvent.click(screen.getByRole('button', { name: 'Back to the Memory House' }));
    expect(onGoHome).toHaveBeenCalledTimes(1);
  });

  it('names a Practice set walk and its set in the folio', () => {
    const practice = buildMemoryRoomWalk([REVERSE, SORTED]);
    renderStrip({ practicing: true, practiceTitle: 'Graphs week' }, { pagerWalk: practice });
    expect(pagerPos().textContent).toBe('Practice 2 of 2');
    expect(pagerPos().getAttribute('title')).toBe(
      'Practice 2 of 2 in Graphs week: Two sum II (sorted)',
    );
    expect(pagerPos().hasAttribute('data-practice')).toBe(true);
  });
});

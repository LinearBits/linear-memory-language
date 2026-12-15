/**
 * @vitest-environment happy-dom
 */
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { AppHeaderProvider } from '@/shell/AppHeaderContext';
import { MEMORY_LANGUAGE_SHOWCASE } from '@/content/_generated/memoryLanguageShowcase';
import { pushAppUrl } from '@/lib/navigation/appRoute';
import { MemoryLanguagePage, readMemoryLanguageChapterId } from './MemoryLanguagePage';

vi.mock('@/hooks/useDocumentTitle', () => ({ usePageSeo: () => {} }));

const authState = vi.hoisted(() => ({
  value: null as null | {
    configured: boolean;
    loading: boolean;
    authUnavailable: boolean;
    isAnonymous: boolean;
    profile: { email: string } | null;
  },
}));
vi.mock('@/platform/session/authContext', () => ({ useAuthOptional: () => authState.value }));

const adminState = vi.hoisted(() => ({ isAdmin: false }));
vi.mock('@/lib/adminAccess', () => ({ canOpenAdminConsole: () => adminState.isAdmin }));

const enterLearn = vi.fn();
vi.mock('@/store/workspace', () => ({
  useWorkspaceNavigation: () => ({ enterLearn, enterPatternVerse: vi.fn() }),
}));

function renderGate() {
  return render(
    <AppHeaderProvider>
      <MemoryLanguagePage />
    </AppHeaderProvider>,
  );
}

beforeEach(() => {
  history.replaceState(null, '', '/learn/memory-language');
});

describe('MemoryLanguagePage gate', () => {
  it('rejects an internal path gap instead of opening the embedded chapter', () => {
    expect(readMemoryLanguageChapterId('/learn/memory-language//search-and-order')).toBeUndefined();
    history.replaceState(null, '', '/learn/memory-language//search-and-order');
    renderGate();
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeTruthy();
  });

  it('renders a chapter URL as a public, visible lesson page', async () => {
    history.replaceState(null, '', '/learn/memory-language/search-and-order');
    authState.value = null;
    adminState.isAdmin = false;
    renderGate();
    expect((await screen.findByRole('heading', { level: 1 })).textContent).toBe(
      'Tell the searches apart',
    );
    expect(screen.getAllByRole('img').length).toBeGreaterThan(0);
    expect(screen.getByRole('button', { name: /Start this chapter/ })).toBeTruthy();
  });

  it('closes the previous chapter quiz when in-app navigation changes chapters', async () => {
    history.replaceState(null, '', '/learn/memory-language/search-and-order');
    authState.value = null;
    adminState.isAdmin = false;
    renderGate();
    fireEvent.click(await screen.findByRole('button', { name: /Start this chapter/ }));
    expect(await screen.findByTestId('memory-language-quiz-dialog')).toBeTruthy();

    act(() => pushAppUrl('/learn/memory-language/motion-and-state'));

    expect(screen.queryByTestId('memory-language-quiz-dialog')).toBeNull();
    expect(screen.getByRole('button', { name: /Start this chapter/ })).toBeTruthy();
  });

  it('publishes every canonical inference scene on their own public chapter route', async () => {
    history.replaceState(null, '', '/learn/memory-language/read-between-the-clues');
    authState.value = null;
    adminState.isAdmin = false;
    renderGate();
    expect((await screen.findByRole('heading', { level: 1 })).textContent).toBe(
      'Read between the clues',
    );
    const images = screen.getAllByRole('img');
    expect(images).toHaveLength(MEMORY_LANGUAGE_SHOWCASE.inferences.length);
    for (const image of images) {
      expect((image as HTMLImageElement).style.aspectRatio).toBe(
        `${image.getAttribute('width')} / ${image.getAttribute('height')}`,
      );
    }
    expect(images.every((image) => image.getAttribute('src')?.includes('/cipher/inference/'))).toBe(
      true,
    );
    expect(screen.getByRole('button', { name: /Start this chapter/ })).toBeTruthy();
  });

  it('shows the public showcase to guests (no auth context at all)', async () => {
    authState.value = null;
    adminState.isAdmin = false;
    renderGate();
    expect(screen.getByTestId('memory-language-page').getAttribute('data-view')).toBe('showcase');
    expect(await screen.findByTestId('memory-language-showcase')).toBeTruthy();
    expect(screen.queryByTestId('memory-language-grammar')).toBeNull();
  });

  it('shows the public guide without the private review link to signed-in non-admins', () => {
    authState.value = {
      configured: true,
      loading: false,
      authUnavailable: false,
      isAnonymous: false,
      profile: { email: 'learner@example.com' },
    };
    adminState.isAdmin = false;
    renderGate();
    expect(screen.getByTestId('memory-language-page').getAttribute('data-view')).toBe('showcase');
    expect(screen.queryByRole('link', { name: /private Memory Language review/i })).toBeNull();
  });

  it('paints the public showcase while a configured auth provider is still loading', async () => {
    authState.value = {
      configured: true,
      loading: true,
      authUnavailable: false,
      isAnonymous: true,
      profile: null,
    };
    adminState.isAdmin = false;
    renderGate();
    expect(screen.getByTestId('memory-language-page').getAttribute('data-view')).toBe('showcase');
    expect(await screen.findByTestId('memory-language-showcase')).toBeTruthy();
  });

  it('holds the private review link while an admin identity is still settling', async () => {
    authState.value = {
      configured: true,
      loading: true,
      authUnavailable: false,
      isAnonymous: false,
      profile: { email: 'admin@example.com' },
    };
    adminState.isAdmin = true;
    renderGate();
    expect(await screen.findByTestId('memory-language-showcase')).toBeTruthy();
    expect(screen.queryByRole('link', { name: /private Memory Language review/i })).toBeNull();
  });

  it('links signed-in admins to the private review without loading grammar into the public page', async () => {
    authState.value = {
      configured: true,
      loading: false,
      authUnavailable: false,
      isAnonymous: false,
      profile: { email: 'admin@example.com' },
    };
    adminState.isAdmin = true;
    renderGate();
    const gate = screen.getByTestId('memory-language-page');
    expect(gate.getAttribute('data-view')).toBe('showcase');
    expect(await screen.findByTestId('memory-language-showcase')).toBeTruthy();
    expect(
      screen.getByRole('link', { name: /private Memory Language review/i }).getAttribute('href'),
    ).toBe('/admin/content?section=memory');
    expect(screen.queryByRole('tab', { name: /Complete guide/ })).toBeNull();
    expect(screen.queryByRole('heading', { name: 'The complete Memory Language' })).toBeNull();
    expect(screen.queryByTestId('memory-language-grammar')).toBeNull();
  });
});

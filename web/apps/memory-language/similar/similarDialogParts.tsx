import type { KeyboardEvent, RefObject } from 'react';
import {
  BookOpenTextIcon,
  CircleCheckIcon,
  CircleDashedIcon,
  Code2Icon,
  Columns2Icon,
  LayoutPanelLeftIcon,
  type LucideIcon,
} from 'lucide-react';
import { isEditableTarget } from '@/lib/utils/keyboard';
import type { CodeSplitControl } from '../house/CodeSplit';

export const MODE_ICON: Readonly<Record<'overview' | 'approach' | 'code' | 'rooms', LucideIcon>> = {
  overview: LayoutPanelLeftIcon,
  approach: BookOpenTextIcon,
  code: Code2Icon,
  rooms: Columns2Icon,
};

export const MODE_SHORT_LABEL: Readonly<
  Record<'overview' | 'approach' | 'code' | 'rooms', string>
> = {
  overview: 'Overview',
  approach: 'Approach',
  code: 'Code',
  rooms: 'Rooms',
};

export const RELATION_SHORT_LABEL: Readonly<
  Record<'echo' | 'technique' | 'pattern' | 'family' | 'curriculum', string>
> = {
  echo: 'Code',
  technique: 'Tech',
  pattern: 'Pattern',
  family: 'Family',
  curriculum: 'Path',
};

export const PROGRESS_ICON: Readonly<Record<'solved' | 'attempted' | 'todo', LucideIcon | null>> = {
  solved: CircleCheckIcon,
  attempted: CircleDashedIcon,
  todo: null,
};

export const SEARCH_THRESHOLD = 6;

export function ModeFallback() {
  return (
    <p className="psim-loading" role="status">
      Loading the comparison…
    </p>
  );
}

export function createSimilarDialogKeyHandler<TMode extends string>({
  modes,
  activeMode,
  showSearch,
  searchInputRef,
  codeControl,
  listRef,
  visibleIds,
  selectedId,
  selectedIndex,
  canOpenSelected,
  onSetMode,
  onSelectId,
  onOpenSelected,
}: Readonly<{
  modes: readonly TMode[];
  activeMode: TMode;
  showSearch: boolean;
  searchInputRef: RefObject<HTMLInputElement | null>;
  codeControl: RefObject<CodeSplitControl | null>;
  listRef: RefObject<HTMLOListElement | null>;
  visibleIds: readonly string[];
  selectedId: string | null;
  selectedIndex: number;
  canOpenSelected: boolean;
  onSetMode: (mode: TMode) => void;
  onSelectId: (id: string) => void;
  onOpenSelected: (id: string) => void;
}>) {
  const focusRow = (index: number) => {
    if (!visibleIds.length) return;
    const nextId = visibleIds[(index + visibleIds.length) % visibleIds.length];
    if (!nextId) return;
    onSelectId(nextId);
    listRef.current
      ?.querySelector<HTMLButtonElement>(`[data-item-id="${CSS.escape(nextId)}"]`)
      ?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    if (isEditableTarget(event.target) || event.nativeEvent.isComposing) return;
    if (event.key === '/' && showSearch) {
      searchInputRef.current?.focus();
      event.preventDefault();
      return;
    }
    const index = Number.parseInt(event.key, 10);
    if (index >= 1 && index <= modes.length) {
      onSetMode(modes[index - 1]!);
      event.preventDefault();
      return;
    }
    if ((event.key === 'o' || event.key === 'O') && selectedId && canOpenSelected) {
      onOpenSelected(selectedId);
      event.preventDefault();
      return;
    }
    if (
      (event.key === '[' || event.key === ']') &&
      codeControl.current?.step(event.key === ']' ? 1 : -1)
    ) {
      event.preventDefault();
      return;
    }
    const inList = event.target instanceof Element && listRef.current?.contains(event.target);
    if (!inList) return;
    if (event.key === 'ArrowDown' || event.key === 'j') {
      focusRow(selectedIndex + 1);
      event.preventDefault();
    } else if (event.key === 'ArrowUp' || event.key === 'k') {
      focusRow(selectedIndex - 1);
      event.preventDefault();
    } else if (event.key === 'Home') {
      focusRow(0);
      event.preventDefault();
    } else if (event.key === 'End') {
      focusRow(visibleIds.length - 1);
      event.preventDefault();
    }
  };

  const onTabsKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    const at = modes.indexOf(activeMode);
    const next = modes[(at + (event.key === 'ArrowRight' ? 1 : -1) + modes.length) % modes.length]!;
    onSetMode(next);
    event.currentTarget.querySelector<HTMLButtonElement>(`[data-mode="${next}"]`)?.focus();
    event.preventDefault();
    event.stopPropagation();
  };

  return { onKeyDown, onTabsKeyDown };
}

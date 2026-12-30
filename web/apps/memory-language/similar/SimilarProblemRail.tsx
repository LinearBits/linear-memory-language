import { Fragment, type ComponentType, type RefObject } from 'react';
import { BrainIcon, LockIcon, SearchIcon, XIcon } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { Btn, INPUT_CLS } from '@linearbits/sdk/ui';

type IconComponent = ComponentType<{ 'aria-hidden'?: boolean | 'true' | 'false' }>;

export type RailFilterEntry = Readonly<{
  relation: string;
  count: number;
  label: string;
  shortLabel: string;
  icon: IconComponent;
}>;

export type SimilarRailRowData = Readonly<{
  itemId: string;
  title: string;
  difficulty?: string | undefined;
  relation: string;
  relationLabel: string;
  relationIcon: IconComponent;
  progress: 'solved' | 'attempted' | 'todo';
  progressLabel: string;
  progressGlyph: IconComponent | null;
  locked: boolean;
  lockAriaSuffix: string;
  roomOpen: boolean;
  codeShare?: number | undefined;
}>;

export type SimilarRailGroupData = Readonly<{
  key: string;
  label: string;
  rows: readonly SimilarRailRowData[];
}>;

export function SimilarProblemRail({
  listRef,
  searchInputRef,
  totalCount,
  showSearch,
  search,
  onSearchChange,
  filters,
  activeFilter,
  onFilterChange,
  progressFilter,
  onProgressFilterChange,
  onReset,
  groups,
  selectedId,
  roomsEnabled,
  modesCount,
  onSelect,
  onOpen,
}: Readonly<{
  listRef: RefObject<HTMLOListElement | null>;
  searchInputRef: RefObject<HTMLInputElement | null>;
  totalCount: number;
  showSearch: boolean;
  search: string;
  onSearchChange: (value: string) => void;
  filters: readonly RailFilterEntry[];
  activeFilter: string | null;
  onFilterChange: (relation: string | null) => void;
  progressFilter: string;
  onProgressFilterChange: (value: string) => void;
  onReset: () => void;
  groups: readonly SimilarRailGroupData[];
  selectedId: string | null;
  roomsEnabled: boolean;
  modesCount: number;
  onSelect: (itemId: string) => void;
  onOpen: (itemId: string) => void;
}>) {
  let runningIndex = 0;

  return (
    <nav className="psim-rail" aria-label="Similar problems">
      {showSearch ? (
        <div className="psim-search">
          <SearchIcon className="psim-search__icon" aria-hidden="true" />
          <input
            ref={searchInputRef}
            type="search"
            value={search}
            placeholder={`Filter ${totalCount} problems…`}
            aria-label="Filter similar problems"
            aria-keyshortcuts="/"
            onChange={(event) => onSearchChange(event.target.value)}
          />
          {search ? (
            <button
              tabIndex={0}
              type="button"
              className="psim-search__clear"
              aria-label="Clear filter"
              onClick={() => {
                onSearchChange('');
                searchInputRef.current?.focus();
              }}
            >
              <XIcon aria-hidden="true" />
            </button>
          ) : (
            <kbd className="psim-search__kbd" aria-hidden="true">
              /
            </kbd>
          )}
        </div>
      ) : null}

      {filters.length > 1 ? (
        <div className="psim-filter" role="group" aria-label="Show">
          <button
            tabIndex={0}
            type="button"
            aria-pressed={activeFilter === null}
            onClick={() => onFilterChange(null)}
          >
            All <span className="psim-filter__count">{totalCount}</span>
          </button>
          {filters.map(({ relation, count, label, shortLabel, icon: Icon }, index) => (
            <Fragment key={relation}>
              {index > 0 ? <span className="psim-filter__split" aria-hidden="true" /> : null}
              <button
                tabIndex={0}
                type="button"
                aria-pressed={activeFilter === relation}
                title={label}
                onClick={() => onFilterChange(activeFilter === relation ? null : relation)}
              >
                <Icon aria-hidden="true" />
                <span className="psim-filter__short" aria-hidden="true">
                  {shortLabel}
                </span>
                <span className="sr-only">{label}</span>
                <span className="psim-filter__count">{count}</span>
              </button>
            </Fragment>
          ))}
        </div>
      ) : null}

      {totalCount > 0 && (
        <div className="flex items-center gap-1 px-2 pt-1">
          <select
            aria-label="Filter by progress or access"
            className={cn(INPUT_CLS, 'min-w-0 flex-1')}
            value={progressFilter}
            onChange={(event) => onProgressFilterChange(event.target.value)}
          >
            <option value="all">Any progress</option>
            <option value="todo">To do</option>
            <option value="attempted">Attempted</option>
            <option value="solved">Solved</option>
            <option value="open">Unlocked</option>
          </select>
          {(activeFilter || progressFilter !== 'all' || search) && (
            <Btn variant="ghost" onClick={onReset}>
              Reset filters
            </Btn>
          )}
        </div>
      )}
      <ol ref={listRef} className="psim-rail__list">
        {groups.length ? (
          groups.map((group) => (
            <li key={group.key} className="psim-rail__group">
              {groups.length > 1 ? <p className="psim-rail__group-label">{group.label}</p> : null}
              <ol className="psim-rail__group-list">
                {group.rows.map((row) => {
                  const Icon = row.relationIcon;
                  const ProgressIcon = row.progressGlyph;
                  const on = row.itemId === selectedId;
                  runningIndex += 1;
                  const num = String(runningIndex).padStart(2, '0');
                  const sharePct =
                    typeof row.codeShare === 'number' && row.codeShare > 0
                      ? Math.round(row.codeShare)
                      : null;

                  return (
                    <li key={row.itemId}>
                      <button
                        type="button"
                        className={cn('psim-row', on && 'psim-row--active')}
                        data-item-id={row.itemId}
                        data-progress={row.progress}
                        aria-current={on ? 'true' : undefined}
                        tabIndex={on ? 0 : -1}
                        onClick={() => onSelect(row.itemId)}
                        onDoubleClick={() => onOpen(row.itemId)}
                      >
                        <span className="psim-row__n" aria-hidden="true">
                          {row.progress === 'todo' || !ProgressIcon ? num : <ProgressIcon />}
                        </span>
                        <span className="psim-row__body">
                          <span className="psim-row__title">
                            {row.title}
                            {row.progress !== 'todo' ? (
                              <span className="sr-only">, {row.progressLabel}</span>
                            ) : null}
                            {row.lockAriaSuffix ? (
                              <span className="sr-only">{row.lockAriaSuffix}</span>
                            ) : null}
                          </span>
                          <span className="psim-row__meta">
                            <span className="psim-row__relation">
                              <Icon aria-hidden="true" />
                              {row.relationLabel}
                            </span>
                            {row.difficulty ? (
                              <span
                                className="psim-row__difficulty"
                                data-difficulty={row.difficulty}
                              >
                                {row.difficulty}
                              </span>
                            ) : null}
                          </span>
                          {sharePct !== null ? (
                            <span
                              className="psim-row__share"
                              aria-label={`${sharePct}% code match`}
                            >
                              <span className="psim-row__share-track" aria-hidden="true">
                                <span
                                  style={{ transform: `scaleX(${Math.min(1, sharePct / 100)})` }}
                                />
                              </span>
                              <span className="psim-row__share-val">{sharePct}%</span>
                            </span>
                          ) : null}
                        </span>
                        <span className="psim-row__marks">
                          {row.locked ? (
                            <span title="Locked">
                              <LockIcon aria-hidden="true" />
                            </span>
                          ) : roomsEnabled && row.roomOpen ? (
                            <span title="Has a memory room">
                              <BrainIcon aria-hidden="true" />
                              <span className="sr-only">, has a memory room</span>
                            </span>
                          ) : null}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </li>
          ))
        ) : totalCount > 0 ? (
          <li className="psim-rail__empty" role="status">
            {search.trim()
              ? `No problems match “${search.trim()}”.`
              : 'No problems match these filters.'}
          </li>
        ) : null}
      </ol>

      <p className="psim-rail__keys" aria-hidden="true">
        <kbd>↑</kbd>
        <kbd>↓</kbd> pick
        {showSearch ? (
          <>
            {' '}
            · <kbd>/</kbd> find
          </>
        ) : null}{' '}
        · <kbd>1</kbd>–<kbd>{modesCount}</kbd> mode · <kbd>O</kbd> open
      </p>
    </nav>
  );
}

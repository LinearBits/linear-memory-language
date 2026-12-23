import { useState } from 'react';
import { SearchIcon } from 'lucide-react';
import { canonicalItemId } from '@/lib/content/itemAliases';
import type { HouseIndexWing } from '@/surfaces/learning/learn/memory-rooms/houseIndex';

const EXPAND_FLOORS_BELOW = 48;

function floorStrength(
  doors: HouseIndexWing['floors'][number]['doors'],
  seen: ReadonlySet<string> | undefined,
): 'none' | 'low' | 'mid' | 'high' {
  if (!seen || !doors.length) return 'none';
  const held = doors.filter((door) => seen.has(canonicalItemId(door.itemId))).length;
  if (held === 0) return 'none';
  const ratio = held / doors.length;
  if (ratio < 0.4) return 'low';
  if (ratio < 0.75) return 'mid';
  return 'high';
}

export function HouseIndex({
  wings,
  total,
  seen,
  onOpen,
  onBrowse,
}: Readonly<{
  wings: readonly HouseIndexWing[];
  total: number;
  seen?: ReadonlySet<string>;
  onOpen: (itemId: string) => void;
  onBrowse: () => void;
}>) {
  const collapse = total >= EXPAND_FLOORS_BELOW;
  const [openFloors, setOpenFloors] = useState<ReadonlySet<string>>(() => new Set());

  if (!wings.length) {
    return <p className="mroom-foyer__empty-queue">No rooms in this walk yet.</p>;
  }

  const toggleFloor = (id: string) => {
    setOpenFloors((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="mroom-index">
      <div className="mroom-index__toolbar">
        <button tabIndex={0} type="button" className="mroom-index__search" onClick={onBrowse}>
          <SearchIcon aria-hidden="true" />
          <span>Search the house</span>
          <kbd aria-hidden="true">/</kbd>
        </button>
        <span className="mroom-foyer__note mroom-index__count">
          {total} {total === 1 ? 'room' : 'rooms'}
        </span>
      </div>
      <div className="mroom-index__cols">
        {wings.map((wing) => (
          <section key={wing.id} className="mroom-index__wing">
            <header className="mroom-index__head">
              <h3>{wing.title}</h3>
              <span className="mroom-foyer__note">
                {wing.floors.reduce((sum, floor) => sum + floor.doors.length, 0)}
              </span>
            </header>
            {wing.floors.map((floor) => {
              const expanded = !collapse || openFloors.has(floor.id);
              return (
                <div key={floor.id} className="mroom-index__floor">
                  <p className="mroom-index__floor-name">
                    <i
                      className="mroom-index__tick"
                      data-strength={floorStrength(floor.doors, seen)}
                      aria-hidden="true"
                    />
                    {collapse ? (
                      <button
                        tabIndex={0}
                        type="button"
                        className="mroom-index__floor-toggle"
                        aria-expanded={expanded}
                        onClick={() => toggleFloor(floor.id)}
                      >
                        {floor.title}
                      </button>
                    ) : (
                      floor.title
                    )}
                  </p>
                  {expanded ? (
                    <ul>
                      {floor.doors.map((door) => (
                        <li key={door.itemId}>
                          <button tabIndex={0} type="button" onClick={() => onOpen(door.itemId)}>
                            <span className="mroom-index__name">{door.title}</span>
                            <span className="mroom-index__num">{door.ordinal}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mroom-foyer__note">
                      {floor.doors.length} {floor.doors.length === 1 ? 'door' : 'doors'}
                    </p>
                  )}
                </div>
              );
            })}
          </section>
        ))}
      </div>
    </div>
  );
}

import { useId } from 'react';

export const binarySearchRoomIds = [
  'binary-search',
  'binary-search-recursive',
  'lc-4-median-of-two-sorted-arrays',
  'lc-410-split-array-largest-sum',
  'imp-46-search-in-rotated-sorted-array',
  'imp-47-maximum-length-of-ribbon-cut',
  'imp-48-find-smallest-letter-greater-than-target',
  'imp-50-find-right-interval',
  'imp-51-missing-number-in-arithmetic-progression',
  'imp-53-find-first-and-last-position-of-element-in-sorte',
  'imp-54-find-peak-element',
  'imp-66-longest-increasing-subsequence',
  'imp-79-partition-array-into-two-arrays-to-minimize-sum-',
  'prep-design-random-pick-with-weight',
  'prep-design-range-module',
  'prep-design-snapshot-array',
  'prep-hash-maps-find-x-to-make-array-sum-to-k',
  'prep-intervals-weighted-job-scheduler',
  'prep-math-square-root',
] as const;

const binarySearchRooms = new Set<string>(binarySearchRoomIds);

export function hasBinarySearchTray(sceneKey: string): boolean {
  const separator = sceneKey.indexOf(':');
  return separator > 0 && binarySearchRooms.has(sceneKey.slice(0, separator));
}

export function MemoryRoomBinarySearchTray() {
  const gradientId = useId().replaceAll(':', '');
  const positions = [24, 62, 100, 138, 176];

  return (
    <svg
      className="memory-room-binary-tray"
      viewBox="0 0 200 73"
      role="img"
      aria-label="A miniature jar shelf: frosted cold jars on the left, a brass midpoint caliper, and steaming hot jars on the right."
    >
      <defs>
        <linearGradient id={`${gradientId}-wood`} x2="0" y2="1">
          <stop stopColor="#58351e" />
          <stop offset="0.5" stopColor="#8b5c32" />
          <stop offset="1" stopColor="#422514" />
        </linearGradient>
        <linearGradient id={`${gradientId}-glass`} x2="1" y2="1">
          <stop stopColor="#f6e7bd" stopOpacity="0.9" />
          <stop offset="0.48" stopColor="#a86c38" stopOpacity="0.8" />
          <stop offset="1" stopColor="#f9df9e" stopOpacity="0.75" />
        </linearGradient>
      </defs>
      <rect
        x="2"
        y="52"
        width="196"
        height="18"
        rx="3"
        fill={`url(#${gradientId}-wood)`}
        stroke="#c39a61"
        strokeWidth="2"
      />
      <path d="M7 57h185M14 65h56m53 0h68" stroke="#d4a777" strokeOpacity="0.55" strokeWidth="1" />
      {positions.map((x, index) => (
        <g key={x}>
          {index >= 3 ? (
            <path
              d={`M${x - 4} 14c-5-4 5-5 0-10m8 10c-5-4 5-5 0-10`}
              fill="none"
              stroke="#fff3d8"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.9"
            />
          ) : null}
          <rect
            x={x - 11}
            y="21"
            width="22"
            height="34"
            rx="4"
            fill={`url(#${gradientId}-glass)`}
            stroke="#e8cb93"
            strokeWidth="2"
          />
          <rect
            x={x - 12}
            y="17"
            width="24"
            height="7"
            rx="2"
            fill="#96704c"
            stroke="#f0d5a4"
            strokeWidth="1.5"
          />
          <path d={`M${x - 7} 28h14M${x - 7} 48h14`} stroke="#fff7df" strokeOpacity="0.45" />
          {index <= 2 ? (
            <g fill="none" stroke="#f3fbff" strokeWidth="2" strokeLinecap="round">
              <path d={`M${x - 10} 35l6-6m-7 13l5-5m9-6l5-5m-5 20l6-6`} />
              <path d={`M${x - 9} 24h18`} strokeWidth="3" />
            </g>
          ) : null}
          {index >= 3 ? (
            <ellipse cx={x} cy="44" rx="8" ry="6" fill="#d66d2e" opacity="0.72" />
          ) : null}
        </g>
      ))}
      <path
        d="M100 5v45m-8-42h16M94 6l6 4 6-4"
        fill="none"
        stroke="#e4ba6c"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

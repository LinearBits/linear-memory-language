import './kin.css';
import { kinshipVerdict, type CompareRow } from './roomKinship';

/**
 * The comparison's nine axes as one shape: an axis the two rooms share sits on
 * the inner ring, an axis they differ on spikes out to the rim in its lane's
 * colour. A pair that is safe to walk past reads as a star; a collision reads
 * as a small, tight knot around the centre.
 *
 * Decorative by contract: the definition list under it carries every value and
 * the verdict, so the drawing is hidden from assistive tech.
 */

const WIDTH = 380;
const HEIGHT = 240;
const CX = WIDTH / 2;
const CY = HEIGHT / 2;
const RADIUS = 76;
const LABEL_RADIUS = 88;
const SAME_REACH = 0.35;

function polar(index: number, count: number, reach: number): Readonly<{ x: number; y: number }> {
  const angle = -Math.PI / 2 + (index * 2 * Math.PI) / count;
  return { x: CX + Math.cos(angle) * reach, y: CY + Math.sin(angle) * reach };
}

function anchorFor(x: number): 'start' | 'middle' | 'end' {
  if (Math.abs(x - CX) < 8) return 'middle';
  return x > CX ? 'start' : 'end';
}

function round(value: number): number {
  return Math.round(value * 10) / 10;
}

export function DifferenceRadar({ rows }: Readonly<{ rows: readonly CompareRow[] }>) {
  const count = rows.length;
  const { passes } = kinshipVerdict(rows);
  const points = rows.map((row, index) =>
    polar(index, count, (row.same ? SAME_REACH : 1) * RADIUS),
  );

  return (
    <svg
      className="mroom-radar"
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      aria-hidden="true"
      focusable="false"
      data-verdict={passes ? 'pass' : 'fail'}
    >
      <circle className="mroom-radar__ring" cx={CX} cy={CY} r={RADIUS} />
      <circle
        className="mroom-radar__ring mroom-radar__ring--mid"
        cx={CX}
        cy={CY}
        r={RADIUS * 0.68}
      />
      <circle
        className="mroom-radar__ring mroom-radar__ring--inner"
        cx={CX}
        cy={CY}
        r={RADIUS * SAME_REACH}
      />
      {rows.map((row, index) => {
        const rim = polar(index, count, RADIUS);
        return (
          <line
            key={row.axis}
            className="mroom-radar__spoke"
            data-axis={row.axis}
            data-same={row.same ? 'true' : 'false'}
            x1={CX}
            y1={CY}
            x2={round(rim.x)}
            y2={round(rim.y)}
          />
        );
      })}
      {count ? (
        <polygon
          className="mroom-radar__shape"
          points={points.map((point) => `${round(point.x)},${round(point.y)}`).join(' ')}
        />
      ) : null}
      {rows.map((row, index) => {
        const label = polar(index, count, LABEL_RADIUS);
        const point = points[index]!;
        return (
          <g
            key={row.axis}
            className="mroom-radar__axis"
            data-axis={row.axis}
            data-same={row.same ? 'true' : 'false'}
          >
            <circle
              className="mroom-radar__node"
              cx={round(point.x)}
              cy={round(point.y)}
              r={row.same ? 2.5 : 4}
            />
            <text
              className="mroom-radar__label"
              x={round(label.x)}
              y={round(label.y)}
              textAnchor={anchorFor(label.x)}
              dominantBaseline="middle"
            >
              {row.label}
            </text>
          </g>
        );
      })}
      <circle className="mroom-radar__hub" cx={CX} cy={CY} r={2} />
    </svg>
  );
}

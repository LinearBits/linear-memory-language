import { useEffect, useMemo, useState } from 'react';
import { CheckIcon, TriangleAlertIcon } from 'lucide-react';
import type { MemoryRoomPayload } from '@/lib/memory/roomSpec';
import { useMemoryRoomPayload } from '../../rooms/house';
import { useMemoryRoomScene } from '../../rooms/houseConsole';
import { useCipherArt } from '../signs/useCipherArt';
import type { SimilarRoomEntry } from '../SimilarRooms';
import {
  comparePayloads,
  CORPUS_AXES,
  kinshipVerdict,
  sharedSigns,
  type CompareRow,
  type KinshipVerdict,
  type SharedSign,
} from './roomKinship';

/**
 * What one solved-alike neighbour shares with this room in the memory
 * language, and whether §13 says the two will blur.
 *
 * One payload request per row, made only once the row is near the viewport and
 * the face is up; a row that scrolls away keeps what it learned. Locked rows
 * never mount this at all, so a room the viewer cannot open is never fetched or
 * judged.
 */

const MAX_CHIPS = 4;
const MAX_AXES = 3;

const KIND_LABEL: Readonly<Record<SharedSign['kind'], string>> = {
  setting: 'Setting',
  beacon: 'Beacon',
  owner: 'Owner',
  prop: 'Prop',
  modifier: 'Modifier',
  climb: 'Climb',
  register: 'Tone',
};

type Kinship = Readonly<{
  rows: readonly CompareRow[];
  verdict: KinshipVerdict;
  signs: readonly SharedSign[];
}>;

/** Latches true the first time `node` comes within 200px of its scroller. */
function useNearView(node: HTMLElement | null): boolean {
  const [near, setNear] = useState(() => typeof IntersectionObserver === 'undefined');
  useEffect(() => {
    if (near || !node || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setNear(true);
      },
      {
        root: node.parentElement?.closest('[data-mroom-scroller]') ?? null,
        rootMargin: '200px',
      },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [near, node]);
  return near;
}

function differingLabels(kinship: Kinship): string {
  const { rows, verdict } = kinship;
  const differing = rows.filter((row) => !row.same);
  // Rooms sharing an anchor are told apart by setting, kit and cast, so those
  // lead; anything else they differ on is supporting evidence.
  const ordered = verdict.sharesAnchor
    ? [
        ...differing.filter((row) => CORPUS_AXES.has(row.axis)),
        ...differing.filter((row) => !CORPUS_AXES.has(row.axis)),
      ]
    : differing;
  if (!ordered.length) return 'nothing';
  const named = ordered.slice(0, MAX_AXES).map((row) => row.label.toLowerCase());
  const rest = ordered.length - named.length;
  return rest ? `${named.join(', ')} +${rest}` : named.join(', ');
}

function KinChips({ signs, more }: Readonly<{ signs: readonly SharedSign[]; more: number }>) {
  const manifest = useCipherArt();
  // A manifest-listed tile that 404s shows the lane glyph instead of a broken image.
  const [failed, setFailed] = useState<ReadonlySet<string>>(() => new Set());
  return (
    <span className="mroom-kin__chips">
      {signs.map((sign) => {
        const listed = sign.artKey ? manifest?.[sign.artKey] : undefined;
        const art = listed && !failed.has(listed.tile) ? listed : undefined;
        return (
          <span
            key={`${sign.kind}:${sign.id}`}
            className="mroom-kin__sign"
            data-lane={sign.lane}
            data-kind={sign.kind}
            title={`${KIND_LABEL[sign.kind]}: ${sign.label}`}
          >
            {art ? (
              <img
                className="mroom-kin__art"
                src={art.tile}
                alt=""
                width={24}
                height={18}
                loading="lazy"
                decoding="async"
                onError={() => setFailed((held) => new Set(held).add(art.tile))}
              />
            ) : (
              <span className="mroom-kin__glyph" aria-hidden="true" />
            )}
            <span className="mroom-kin__sign-name">{sign.label}</span>
          </span>
        );
      })}
      {more ? <span className="mroom-kin__more">+{more}</span> : null}
    </span>
  );
}

/**
 * The visible half, split out so only this leaf follows the scene: the scene
 * context changes on every hover, and the payload above must not refetch or
 * re-judge for it. In recall it shows nothing, because a sign this room shares
 * with its neighbour is a sign of this room; the empty mount stays observed so
 * the row still settles its verdict for Remembered alike.
 */
function KinReadout({
  observe,
  kinship,
  reading,
}: Readonly<{
  observe: (node: HTMLDivElement | null) => void;
  kinship: Kinship | null;
  reading: boolean;
}>) {
  const { mode } = useMemoryRoomScene();
  const study = mode === 'study';

  if (!study || !kinship) {
    const pending = study && reading;
    return (
      <div ref={observe} className="mroom-kin__signs" data-state={pending ? 'reading' : 'idle'}>
        {pending ? <span className="mroom-kin__pending">Reading signs…</span> : null}
      </div>
    );
  }

  const { signs, verdict } = kinship;
  const shown = signs.slice(0, MAX_CHIPS);
  return (
    <div ref={observe} className="mroom-kin__signs" data-state="ready">
      <span className="mroom-kin__count">
        {signs.length === 0
          ? 'Shares no signs'
          : `Shares ${signs.length} ${signs.length === 1 ? 'sign' : 'signs'}`}
      </span>
      {shown.length ? <KinChips signs={shown} more={signs.length - shown.length} /> : null}
      <span className="mroom-kin__differs">· differs: {differingLabels(kinship)}</span>
      <span className="mroom-kin__verdict" data-pass={verdict.passes ? 'true' : 'false'}>
        {verdict.passes ? (
          <CheckIcon aria-hidden="true" />
        ) : (
          <TriangleAlertIcon aria-hidden="true" />
        )}
        {verdict.passes ? 'Distinct in memory' : 'May blur in memory'}
      </span>
    </div>
  );
}

export function KinSigns({
  entry,
  current,
  enabled,
  onVerdict,
}: Readonly<{
  entry: SimilarRoomEntry;
  current: MemoryRoomPayload | null;
  enabled: boolean;
  onVerdict: (itemId: string, verdict: KinshipVerdict | null) => void;
}>) {
  const { itemId, pluginId } = entry.door;
  const [node, setNode] = useState<HTMLDivElement | null>(null);
  const near = useNearView(node);

  // Once asked for, a neighbour stays loaded: hiding the face or scrolling the
  // row away must not throw the answer out and ask the server again.
  const [armed, setArmed] = useState(false);
  if (enabled && near && !armed) setArmed(true);

  const neighbour = useMemoryRoomPayload(itemId, pluginId, armed);

  const kinship = useMemo<Kinship | null>(() => {
    if (!current || !neighbour.payload) return null;
    const rows = comparePayloads(current, neighbour.payload);
    return { rows, verdict: kinshipVerdict(rows), signs: sharedSigns(current, neighbour.payload) };
  }, [current, neighbour.payload]);

  // A 4xx (or any failure) fails soft: no chips, and no verdict to report.
  const failed = armed && !neighbour.loading && !neighbour.payload && neighbour.error !== null;
  const settled = kinship ? kinship.verdict : failed ? null : undefined;

  useEffect(() => {
    if (settled === undefined) return;
    onVerdict(itemId, settled);
    // `current` is listed so a new open room re-reports even an unchanged answer.
  }, [current, itemId, onVerdict, settled]);

  useEffect(() => () => onVerdict(itemId, null), [itemId, onVerdict]);

  return (
    <KinReadout
      observe={setNode}
      kinship={kinship}
      reading={armed && !failed && (neighbour.loading || Boolean(neighbour.payload))}
    />
  );
}

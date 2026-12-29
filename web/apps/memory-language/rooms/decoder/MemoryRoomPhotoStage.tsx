import { useMemo, type CSSProperties, type ReactNode } from 'react';
import { BrainCircuitIcon, MapPinIcon } from 'lucide-react';
import { ContentMark } from '@/shell/memoryLanguageUiSeam';
import { hasBinarySearchTray, MemoryRoomBinarySearchTray } from './MemoryRoomBinarySearchTray';
import { useMemoryRoomFocusTargetMounted } from './MemoryRoomFocusTargets';
import { useMemoryRoomScene } from './MemoryRoomSceneProvider';
import './memory-room-decoder.css';

function sameFocus(
  focus: Readonly<{ hotspotId?: string; characterId?: string; factId?: string }> | null,
  hotspot: Readonly<{ id: string; characterId?: string; factId?: string }>,
): boolean {
  if (!focus) return false;
  // A pointed-at dot names itself. Matching the person or the fact as well
  // would light every other cue that person performs.
  if (focus.hotspotId) return focus.hotspotId === hotspot.id;
  if (focus.factId && hotspot.factId) return focus.factId === hotspot.factId;
  return Boolean(focus.characterId && focus.characterId === hotspot.characterId);
}

function sentence(text: string): string {
  const trimmed = text.trim();
  return /[.!?…]$/.test(trimmed) ? trimmed : `${trimmed}.`;
}

function hotspotAnnouncement(label?: string, detail?: string): string {
  const name = label?.trim() || 'Scene clue';
  const explanation = detail?.trim() ?? '';
  if (!explanation) return sentence(name);
  const repeatsName =
    explanation.slice(0, name.length).toLowerCase() === name.toLowerCase() &&
    /^[\s,.:;!?—–-]/.test(explanation.slice(name.length));
  return repeatsName ? sentence(explanation) : `${sentence(name)} ${sentence(explanation)}`;
}

export function MemoryRoomPhotoStage({
  children,
  label,
  presentation,
  className = '',
  imageWidth,
  imageHeight,
  tooltip = 'inline',
  overlay,
  cover,
}: Readonly<{
  children: ReactNode;
  label: string;
  presentation: 'compact' | 'expanded';
  className?: string;
  imageWidth?: number | null;
  imageHeight?: number | null;
  /**
   * `inline` draws the dot's own small tooltip, clipped to the plate. A host
   * with a richer popover (one that shows the code a cue infers) passes `none`
   * and renders its own in `overlay`, outside the clipping layer.
   */
  tooltip?: 'inline' | 'none';
  /** Rendered above the hotspot layer and outside its clipping box. */
  overlay?: ReactNode;
  /**
   * Optional host-supplied cover (such as while drilling confusable pairs
   * beside this stage). Conceals the painting and its hotspots so the open
   * room cannot give away which plate is which.
   */
  cover?: Readonly<{ title: string; detail: string }> | undefined;
}>) {
  const {
    spec,
    mode,
    recallSceneRevealed,
    activeFocus,
    pinnedFocus,
    visibleHotspots,
    previewFocus,
    pinFocus,
    domId,
  } = useMemoryRoomScene();
  const targetMounted = useMemoryRoomFocusTargetMounted();
  const factSlots = useMemo(
    () => new Map(spec?.facts.map((fact) => [fact.id, fact.slot]) ?? []),
    [spec],
  );
  const plateStyle =
    imageWidth && imageHeight
      ? ({ aspectRatio: `${imageWidth} / ${imageHeight}` } satisfies CSSProperties)
      : undefined;
  const recallConcealed = presentation === 'expanded' && mode === 'recall' && !recallSceneRevealed;
  const sceneConcealed = recallConcealed || Boolean(cover);
  const drawnHotspots =
    sceneConcealed || !spec || presentation !== 'expanded' || visibleHotspots.kind === 'none'
      ? []
      : visibleHotspots.kind === 'all'
        ? spec.hotspots
        : spec.hotspots.filter((hotspot) => hotspot.id === visibleHotspots.id);
  const ghost = visibleHotspots.kind === 'ghost';

  return (
    // A group, not a figure: the plate hosts wrap this stage in a figure of
    // their own, and two nested figures for one image is a double
    // announcement. Hosts without a caption still get the group's name.
    <div
      className={`memory-room-photo-stage ${className}`.trim()}
      role="group"
      aria-label={label}
      data-presentation={presentation}
      // The layer is CSS-hidden when this is false, so a ghost dot counts as
      // visible or it would never paint.
      data-clues-visible={drawnHotspots.length && presentation === 'expanded' ? 'true' : 'false'}
      data-ghost={ghost ? 'true' : 'false'}
      style={plateStyle}
    >
      <div className="memory-room-photo-stage__canvas">
        {sceneConcealed ? (
          <div className="memory-room-photo-stage__recall-cover" role="status">
            <BrainCircuitIcon aria-hidden="true" />
            <strong>{cover?.title ?? 'Rebuild the room from memory'}</strong>
            <span>
              {cover?.detail ??
                'Answer the four prompts, then reveal the scene key when you are ready.'}
            </span>
          </div>
        ) : (
          <>
            {children}
            {spec?.assetPath && hasBinarySearchTray(spec.key) ? (
              <MemoryRoomBinarySearchTray />
            ) : null}
            <ContentMark />
          </>
        )}
        {drawnHotspots.length ? (
          <div className="memory-room-photo-stage__hotspots" aria-label="Scene clues">
            {drawnHotspots.map((hotspot) => {
              // Numbered by read order across the WHOLE sentence, so a ghost dot
              // carries the same number it has when every dot is showing.
              const index = spec!.hotspots.indexOf(hotspot);
              const focus = {
                hotspotId: hotspot.id,
                ...(hotspot.characterId ? { characterId: hotspot.characterId } : {}),
                ...(hotspot.factId ? { factId: hotspot.factId } : {}),
              };
              const slot = hotspot.factId ? factSlots.get(hotspot.factId) : undefined;
              const active = sameFocus(activeFocus, hotspot);
              const pinned = sameFocus(pinnedFocus, hotspot);
              const controls = [
                // The host's cue popover names itself with this id; the
                // pinned dot must say what it opened — and the popover only
                // exists in study mode, so a recall-revealed pin claims
                // nothing.
                pinned && tooltip === 'none' && mode === 'study' ? domId('panel', 'cue') : '',
                // Its clue and cast cards only while a host has them mounted.
                ...[
                  hotspot.characterId ? domId('character', hotspot.characterId) : '',
                  hotspot.factId ? domId('fact', hotspot.factId) : '',
                ].filter(targetMounted),
              ]
                .filter(Boolean)
                .join(' ');
              const style = {
                '--memory-room-hotspot-x': `${hotspot.x}%`,
                '--memory-room-hotspot-y': `${hotspot.y}%`,
                '--memory-room-hotspot-index': index,
              } as CSSProperties;
              const announcement = hotspotAnnouncement(hotspot.label, hotspot.detail);

              return (
                <button
                  tabIndex={0}
                  type="button"
                  id={domId('hotspot', hotspot.id)}
                  key={hotspot.id}
                  className="memory-room-photo-stage__hotspot"
                  style={style}
                  data-active={active ? 'true' : 'false'}
                  data-pinned={pinned ? 'true' : 'false'}
                  data-edge={hotspot.x > 72 ? 'end' : hotspot.x < 28 ? 'start' : 'center'}
                  data-vertical={hotspot.y > 62 ? 'above' : 'below'}
                  data-placement={hotspot.placement ?? 'authored'}
                  data-standin={hotspot.standIn ? 'true' : 'false'}
                  data-ghost={ghost ? 'true' : 'false'}
                  data-mroom-slot={slot}
                  aria-label={
                    hotspot.placement === 'derived'
                      ? `${announcement} Position approximate.`
                      : hotspot.standIn
                        ? // Said out loud, because a dot that looks as solid as
                          // its neighbours but points at a stand-in is exactly
                          // the quiet wrongness the placement pass was for.
                          `${announcement} Not in this painting — pinned to the nearest stand-in.`
                        : announcement
                  }
                  aria-pressed={pinned}
                  aria-expanded={tooltip === 'none' && mode === 'study' ? pinned : undefined}
                  aria-controls={controls || undefined}
                  onPointerEnter={() => previewFocus(focus)}
                  onPointerLeave={() => previewFocus(null)}
                  onFocus={() => previewFocus(focus)}
                  onBlur={() => previewFocus(null)}
                  onClick={() => pinFocus(focus)}
                >
                  <span className="memory-room-photo-stage__dot" aria-hidden="true">
                    <MapPinIcon />
                    <small>{index + 1}</small>
                  </span>
                  {tooltip === 'inline' ? (
                    <span className="memory-room-photo-stage__tooltip" role="tooltip">
                      <strong>{hotspot.label}</strong>
                      <span>{hotspot.detail}</span>
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        ) : null}
      </div>
      {/* Outside the canvas on purpose: the canvas clips to the plate's rounded
          corners, and a host's popover needs to hang past the edge. */}
      {overlay}
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import { requireCatalogAssetUrl } from '@linearbits/shared/assets/catalog';
import { subscribeAppUrl } from '@/lib/navigation/appRoute';
import {
  CITY_SPOTLIGHT_PREVIEWS,
  MEMORY_LANGUAGE_PUBLIC_CAST_2026_10_24,
} from './memoryLanguagePublicCast2026_10_24';

const CODE_PILLARS = [
  {
    step: 'Pillar 1 · Foreground Container',
    title: 'Major data structure',
    subtitle: 'Embedded in the room’s physical appliance',
    image: '/assets/memory-language/cipher/setting/key-cabinet.webp',
    detail:
      'The furniture you step into is the container you allocate on line 1 — a brass key cabinet for a HashMap, a two-jaw rod rack for sorted Two Pointers, a 3-cubby tray for a Sliding Window, or a trophy shelf for a Min-Heap.',
    codeCue: 'seen := map[int]int{}  ·  l, r := 0, len(nums)-1',
  },
  {
    step: 'Pillar 2 · Midground Action',
    title: 'Core implementation idea',
    subtitle: 'Embedded as a natural physical inference',
    image: requireCatalogAssetUrl(
      'memory-room-previews/arrays-two-sum-sorted-depth-v8-rug-2026-10-29.png',
    ),
    detail:
      'Never draw the original problem’s cover story or paste code on a wall. Stage an everyday physical cause-and-effect where the loop update is obvious: the 15-unit right rod overshoots the 9-unit target with the shortest 2-unit left rod, so Leo slides only the right jaw inward.',
    codeCue: 'if sum > target { r-- } else if sum < target { l++ }',
  },
  {
    step: 'Pillar 3 · Background Guard',
    title: 'Boundary guard & return',
    subtitle: 'Embedded in the stop peg & output plate',
    image: '/assets/memory-language/cipher/inference/deadline-stop.webp',
    detail:
      'A physical stop latch, Mr. Null doorway, or numbered slot plate shows when the loop terminates and the exact shape of the return value — such as catching 1-based brass slot plates 1 and 2 rather than the rod lengths.',
    codeCue: 'if sum == target { return []int{l + 1, r + 1} }',
  },
] as const;

const EMBEDDED_INFERENCE_EXAMPLES = [
  {
    id: 'two-sum-unsorted',
    problem: 'Two Sum (Unsorted)',
    image: requireCatalogAssetUrl('memory-scenes/problems/arrays/two-sum.webp'),
    notOriginal: 'Abstract array indices [2, 7, 11, 15] and a nested pair scan.',
    embeddedInference:
      'Quest watches the stored 2 tag lift toward arriving 7 through his magnifying lens before 7 is hung; the output pouch shows indices [1,3].',
    dataStructure: 'seen := map[int]int{} // brass hook cabinet',
    coreIdea: 'if j, ok := seen[target-v]; ok { return []int{j, i} }',
    boundaryReturn: 'seen[v] = i // hang token only after lookup',
  },
  {
    id: 'two-sum-sorted',
    problem: 'Two Sum II (Sorted)',
    image: requireCatalogAssetUrl(
      'memory-room-previews/arrays-two-sum-sorted-depth-v8-rug-2026-10-29.png',
    ),
    notOriginal: '1-indexed sorted numbers described only as an array equations puzzle.',
    embeddedInference:
      'Ascending wooden rods (2, 7, 11, 15) stand between two brass jaws over a 9-unit channel. Because 2 + 15 overshoots the target, Leo slides only the right jaw inward until 2 and 7 fit.',
    dataStructure: 'l, r := 0, len(nums)-1 // opposing brass jaws',
    coreIdea: 'if sum > target { r-- } else if sum < target { l++ }',
    boundaryReturn: 'return []int{l + 1, r + 1} // 1-based brass slot plates',
  },
  {
    id: 'sliding-window-k',
    problem: 'Max Sum Subarray of Size K',
    image: requireCatalogAssetUrl(
      'memory-room-previews/arrays-max-sum-of-subarray-size-k-depth-v6-2026-10-28.png',
    ),
    notOriginal: 'Re-summing every contiguous length-k slice from scratch.',
    embeddedInference:
      'A rigid four-slot fruit tray slides one basket right along the counter: one outgoing basket leaves the left rim as one incoming basket enters the right rim.',
    dataStructure: 'windowSum := sum(nums[:k]); best := windowSum',
    coreIdea: 'windowSum += nums[i] - nums[i-k] // +incoming -outgoing',
    boundaryReturn: 'best = max(best, windowSum); return best',
  },
] as const;

export function CodePillarsBlueprint({
  onOpenCodeGuide,
  pillarsAnchorProps,
}: {
  readonly onOpenCodeGuide: () => void;
  readonly pillarsAnchorProps?: Record<string, string | undefined>;
}) {
  return (
    <section
      className="mlbible-pillars"
      aria-labelledby="memory-language-pillars-heading"
      data-testid="memory-language-code-pillars"
    >
      <div className="mlbible-pillars__head" {...pillarsAnchorProps}>
        <div className="mlbible-section-heading">
          <span className="mlbible-mini-label">How a room becomes code</span>
          <h2 id="memory-language-pillars-heading">
            Embed the code’s main pillars via scene inference — never the original cover story.
          </h2>
          <p>
            A Memory Room never illustrates the original problem wrapper or pastes code on a wall.
            Instead, it stages an everyday physical inference where the major data structure, the
            core state transition, and the return guard are built directly into the room.
          </p>
        </div>
        <button tabIndex={0} type="button" className="mlbible-secondary" onClick={onOpenCodeGuide}>
          Browse all 74 code ↔ picture mappings <span aria-hidden>→</span>
        </button>
      </div>

      <ul className="mlbible-pillars__grid" aria-label="The three code pillars">
        {CODE_PILLARS.map((pillar) => (
          <li key={pillar.title} className="mlbible-pillars__card">
            <div className="mlbible-pillars__media">
              <img src={pillar.image} alt="" loading="lazy" decoding="async" />
              <span>{pillar.step}</span>
            </div>
            <div className="mlbible-pillars__body">
              <h3>{pillar.title}</h3>
              <strong>{pillar.subtitle}</strong>
              <p>{pillar.detail}</p>
              <code>{pillar.codeCue}</code>
            </div>
          </li>
        ))}
      </ul>

      <div className="mlbible-pillars__examples-head">
        <span className="mlbible-mini-label">Not the original story → Nice physical inference</span>
        <h3>See how everyday scene inference makes the implementation effortless to recall</h3>
      </div>

      <ul className="mlbible-pillars__examples" aria-label="Embedded inference examples">
        {EMBEDDED_INFERENCE_EXAMPLES.map((example) => (
          <li key={example.id} className="mlbible-pillars__example">
            <img src={example.image} alt="" loading="lazy" decoding="async" />
            <div className="mlbible-pillars__example-body">
              <h4>{example.problem}</h4>
              <p className="mlbible-pillars__contrast is-not">
                <span>Not the original cover story:</span> {example.notOriginal}
              </p>
              <p className="mlbible-pillars__contrast is-inference">
                <span>Embedded scene inference:</span> {example.embeddedInference}
              </p>
              <dl className="mlbible-pillars__code-map">
                <div>
                  <dt>Data structure</dt>
                  <dd>
                    <code>{example.dataStructure}</code>
                  </dd>
                </div>
                <div>
                  <dt>Core idea</dt>
                  <dd>
                    <code>{example.coreIdea}</code>
                  </dd>
                </div>
                <div>
                  <dt>Guard &amp; return</dt>
                  <dd>
                    <code>{example.boundaryReturn}</code>
                  </dd>
                </div>
              </dl>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function CharacterCastGallery() {
  const heading = useRef<HTMLHeadingElement>(null);
  const [query, setQuery] = useState('');
  const [roomsOnly, setRoomsOnly] = useState(false);
  useEffect(() => {
    const jump = () => {
      if (window.location.hash !== '#cast') return;
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView?.({ block: 'start' });
    };
    jump();
    const unsubscribe = subscribeAppUrl(jump);
    window.addEventListener('hashchange', jump);
    return () => {
      unsubscribe();
      window.removeEventListener('hashchange', jump);
    };
  }, []);
  const search = query.trim().toLowerCase();
  const visible = MEMORY_LANGUAGE_PUBLIC_CAST_2026_10_24.filter(
    ({ name, role, district }) =>
      (!roomsOnly || district) &&
      [name, role, district?.title, district?.pattern].some((field) =>
        field?.toLowerCase().includes(search),
      ),
  );
  return (
    <section
      id="cast"
      className="mlbible-characters"
      aria-labelledby="memory-language-cast-heading"
    >
      <div className="mlbible-section-heading">
        <span className="mlbible-mini-label">Meet the city cast</span>
        <h2 id="memory-language-cast-heading" ref={heading} tabIndex={-1}>
          Familiar faces in every room.
        </h2>
        <p>Explorers, detectives, makers, and curious creatures give the city its personality.</p>
      </div>
      <div className="mlquiz-search-row">
        <label htmlFor="mlbible-cast-search">Find a character</label>
        <input
          id="mlbible-cast-search"
          type="search"
          placeholder="Name, role or pattern"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <button type="button" aria-pressed={roomsOnly} onClick={() => setRoomsOnly(!roomsOnly)}>
          With rooms
        </button>
        <span role="status">
          {visible.length} of {MEMORY_LANGUAGE_PUBLIC_CAST_2026_10_24.length}
        </span>
        {(search || roomsOnly) && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setRoomsOnly(false);
            }}
          >
            Reset cast filters
          </button>
        )}
      </div>
      <ul className="mlbible-characters__grid" aria-label="BigO City characters">
        {visible.map((character) => (
          <li key={character.name} className="mlbible-characters__card">
            <img src={character.image} alt="" loading="lazy" decoding="async" />
            <div>
              <h3>{character.name}</h3>
              <strong>{character.role}</strong>
              <p>{character.detail}</p>
              {character.district ? (
                <details className="mlbible-cast-room">
                  <summary>
                    {character.district.title} · {character.district.pattern}
                  </summary>
                  <div className="mlbible-cast-room__body">
                    <img
                      src={character.district.image}
                      alt={`${character.district.title} memory room preview`}
                      loading="lazy"
                      decoding="async"
                    />
                    <p>{character.district.clue}</p>
                  </div>
                </details>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
      <div className="mlbible-cast-spotlight" aria-label="Featured city districts">
        {CITY_SPOTLIGHT_PREVIEWS.map((spotlight) => (
          <article key={spotlight.title} className="mlbible-cast-spotlight__card">
            <img src={spotlight.image} alt={spotlight.title} loading="lazy" decoding="async" />
            <div>
              <span className="mlbible-mini-label">{spotlight.pattern}</span>
              <h3>{spotlight.title}</h3>
              <p>{spotlight.clue}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

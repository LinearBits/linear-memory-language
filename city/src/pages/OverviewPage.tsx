import { useState, type MouseEvent } from 'react';
import heroDiorama from '../assets/showcase/hero-diorama.jpg';
import paradoxDiorama from '../assets/showcase/paradox-diorama.jpg';
import alphabetDiorama from '../assets/showcase/alphabet-diorama.jpg';
import { IconArrowRight } from '../components/Icons';
import type { PageId } from '../data/types';
import { hrefForPage } from '../router';

interface OverviewPageProps {
  roomCount: number;
  paintingCount: number;
  onNavigate: (page: PageId, event?: MouseEvent<HTMLAnchorElement>) => void;
}

const INFERENCE_STEPS = [
  {
    num: 'Step 01',
    label: 'Visual paradox',
    heading: 'Something impossible stops the eye',
    body: 'Indoors on a dry oak bench, three glass cubes of still cobalt and emerald water hover a millimeter above dry felt beside a cast-iron rainwater trough. Ordinary scenes evaporate; physical contradictions stick for years.',
    note: 'A room earns its place only when its central event cannot be skimmed past.',
  },
  {
    num: 'Step 02',
    label: 'Constraint question',
    heading: 'Why does the world behave this way?',
    body: 'The viewer naturally asks what keeps the water suspended in separate cells instead of spilling across the bench. Every room poses one unmistakable question grounded in visible geometry, weight, tension, or distance.',
    note: 'Zero labels required: the constraint is carried by physical space and material state.',
  },
  {
    num: 'Step 03',
    label: 'Invariant rule',
    heading: 'Name the rule that resolves the scene',
    body: 'In a sliding window, trapped volume, or bounded queue, the rule explains what stays true at every step as elements enter, wait, or leave. State the principle once in plain human language.',
    note: 'A scene is never decoration; removing the rule must break the picture.',
  },
  {
    num: 'Step 04',
    label: 'Recover the concept',
    heading: 'Translate the scene back to knowledge',
    body: 'In Big O City, the room maps back to exact code and complexity. In Physics, Medicine, Languages, or History, the same four-step contract maps back to formulas, mechanisms, vocabulary, or causal timelines.',
    note: 'One grammar, infinite subjects — algorithms are simply Dialect 01.',
  },
] as const;

const LAYERS = [
  {
    index: '01 · Place',
    title: 'Architecture & Settings',
    body: '19 reusable physical rooms—from pantry walls and key cabinets to tiled floors and spiral towers—so structure is always recognizable before you read a word.',
  },
  {
    index: '02 · Cast',
    title: 'Owners & Performers',
    body: '4 technique-bound non-human owners fire only when their rule applies. 9 human performers carry emotion, posture, gaze, and reaction across every story.',
  },
  {
    index: '03 · Objects',
    title: 'Alphabet & Props',
    body: '36 physical memory pegs (0–9, A–Z), 32 beacons, and 43 mechanical props turn invisible ideas into heavy, tactile objects you can grasp and weigh.',
  },
  {
    index: '04 · Logic',
    title: 'Causal Inference',
    body: '26 multi-hop visual cues link observation directly to consequence, paired with explicit near-miss traps so you never confuse two related ideas.',
  },
] as const;

const DOMAINS = [
  {
    title: 'Algorithms & Systems',
    desc: 'Flagship dialect in Big O City: 16 architectural districts and 380 illustrated rooms.',
  },
  {
    title: 'Physics & Engineering',
    desc: 'Turn conservation laws, fields, and thermodynamic states into pressurized miniature rigs.',
  },
  {
    title: 'Medicine & Biology',
    desc: 'Stage pathways, feedback loops, and anatomy inside connected palace wings.',
  },
  {
    title: 'Languages & History',
    desc: 'Anchor roots, tenses, and turning points to the 36-peg cabinet and doorway routes.',
  },
] as const;

const PORTALS: { page: PageId; tag: string; title: string; desc: string; cta: string }[] = [
  {
    page: 'grammar',
    tag: '40 sections',
    title: 'The Grammar',
    desc: 'Read every rule topic by topic, from v3.1 Human Inference architecture to the complete v2.19 reference.',
    cta: 'Open grammar reader',
  },
  {
    page: 'alphabet',
    tag: '36 pegs',
    title: 'Memory Alphabet',
    desc: 'Explore 0–9 and A–Z as physical objects bound to rooms, characters, and vivid kinetic reactions.',
    cta: 'Browse the cabinet',
  },
  {
    page: 'cast',
    tag: '14 characters',
    title: 'The Cast',
    desc: 'Meet the owners, the free human cast, and Destiny—complete with silhouettes, prop kits, and facial recipes.',
    cta: 'Meet the cast',
  },
  {
    page: 'cues',
    tag: '26 puzzles',
    title: 'Inference Cues',
    desc: 'Practice reading visual evidence in 1–2 mental steps with progressive hint, rule, and near-miss reveals.',
    cta: 'Test your eye',
  },
  {
    page: 'city',
    tag: '16 districts',
    title: 'Big O City 3D',
    desc: 'Walk the interactive 3D architectural world of Dialect 01—where every district stages a core pattern.',
    cta: 'Enter the 3D city',
  },
  {
    page: 'library',
    tag: '380 rooms',
    title: 'Room Library',
    desc: 'Search all published algorithm rooms by topic, pattern, complexity, or physical setting.',
    cta: 'Search rooms',
  },
];

export function OverviewPage({ roomCount, paintingCount, onNavigate }: OverviewPageProps) {
  const [activeStep, setActiveStep] = useState(0);
  const step = INFERENCE_STEPS[activeStep];

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <p className="hero-eyebrow">
              <span className="hero-dot" aria-hidden="true" />
              Open specification · Human Inference v3.1
            </p>
            <h1 className="hero-title">A human language for turning ideas into rooms.</h1>
            <p className="hero-lead">
              The Memory Language replaces rote flashcards with handcrafted physical scenes. Put an
              idea inside a room, give its rule a physical consequence, and recall it by walking
              back through the door.
            </p>
            <div className="hero-actions">
              <a
                className="btn btn-primary"
                href={hrefForPage('grammar')}
                onClick={(e) => onNavigate('grammar', e)}
              >
                Read the grammar
                <IconArrowRight width={16} height={16} />
              </a>
              <a
                className="btn btn-secondary"
                href={hrefForPage('city')}
                onClick={(e) => onNavigate('city', e)}
              >
                Walk Big O City 3D
              </a>
            </div>
            <div className="hero-stats" aria-label="Language catalog summary">
              <div>
                <div className="hero-stat-val">40</div>
                <div className="hero-stat-label">Grammar sections</div>
              </div>
              <div>
                <div className="hero-stat-val">36</div>
                <div className="hero-stat-label">Alphabet pegs</div>
              </div>
              <div>
                <div className="hero-stat-val">14</div>
                <div className="hero-stat-label">Cast characters</div>
              </div>
              <div>
                <div className="hero-stat-val">{roomCount || 380}</div>
                <div className="hero-stat-label">Rooms · {paintingCount || 476} paintings</div>
              </div>
            </div>
          </div>

          <figure className="diorama-frame" style={{ margin: 0 }}>
            <img
              src={heroDiorama}
              alt="Three connected 1:12 handcrafted miniature walnut-and-brass Memory Palace rooms illuminated warmly against an obsidian-forest backdrop"
              loading="eager"
            />
            <figcaption className="diorama-caption">
              <strong>Palace Wing Cutaway</strong>
              <span>Study · Threshold · Workshop (1:12 tactile aesthetic)</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="home-section">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 className="section-title">How a room teaches</h2>
              <p className="section-sub">
                Every Memory Room follows a single causal contract. Walk through the four beats from
                visual surprise back to exact knowledge.
              </p>
            </div>
          </div>

          <div className="specimen-grid">
            <figure className="diorama-frame" style={{ margin: 0 }}>
              <img
                src={paradoxDiorama}
                alt="Handcrafted miniature workshop where three clear glass cubes of still blue and emerald water hover calmly above dry felt pads beside a cast-iron rainwater trough"
                loading="lazy"
              />
              <figcaption className="diorama-caption">
                <strong>Specimen · Invariant-Bound Strangeness</strong>
                <span>Zero text or symbols required</span>
              </figcaption>
            </figure>

            <div className="specimen-panel">
              <div className="specimen-steps" role="group" aria-label="Causal inference steps">
                {INFERENCE_STEPS.map((item, index) => (
                  <button
                    key={item.num}
                    type="button"
                    className="step-tab"
                    aria-pressed={activeStep === index}
                    onClick={() => setActiveStep(index)}
                  >
                    <span className="step-tab-num">{item.num}</span>
                    <span className="step-tab-label">{item.label}</span>
                  </button>
                ))}
              </div>

              <div className="specimen-readout" aria-live="polite">
                <h3>{step.heading}</h3>
                <p>{step.body}</p>
                <p style={{ color: 'var(--brass)', fontSize: '13px', marginTop: '4px' }}>
                  {step.note}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 className="section-title">Four layers of the language</h2>
              <p className="section-sub">
                Like any human language, meaning emerges from combining small, stable building
                blocks—never from memorizing isolated pictures.
              </p>
            </div>
          </div>

          <div className="layers-grid">
            {LAYERS.map((layer) => (
              <article key={layer.index} className="layer-card">
                <span className="layer-index">{layer.index}</span>
                <h3>{layer.title}</h3>
                <p>{layer.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="container feature-split">
          <div>
            <h2 className="section-title" style={{ marginBottom: '12px' }}>
              A concrete alphabet for abstract memory
            </h2>
            <p className="section-sub" style={{ marginBottom: '22px' }}>
              Before building whole districts, the Memory Alphabet anchors digits 0–9 and letters
              A–Z to vivid, high-weight miniature objects—anchor, bell, drum, key, hourglass, quill,
              trophy—each paired with a character action you can feel.
            </p>
            <a
              className="btn btn-secondary"
              href={hrefForPage('alphabet')}
              onClick={(e) => onNavigate('alphabet', e)}
            >
              Inspect all 36 pegs
              <IconArrowRight width={16} height={16} />
            </a>
          </div>

          <figure className="diorama-frame" style={{ margin: 0 }}>
            <img
              src={alphabetDiorama}
              alt="Dark walnut specimen cabinet holding eight handcrafted miniature objects in forest-green velvet cubbies: anchor, bell, drum, skeleton key, hourglass, acoustic guitar, quill in inkwell, and brass trophy"
              loading="lazy"
            />
            <figcaption className="diorama-caption">
              <strong>Specimen Cabinet · Memory Alphabet</strong>
              <span>A–Z and 0–9 physical anchors</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="home-section">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 className="section-title">Explore page by page</h2>
              <p className="section-sub">
                Every layer of the open specification lives here as an interactive reference.
              </p>
            </div>
          </div>

          <div className="portals-grid">
            {PORTALS.map((portal) => (
              <a
                key={portal.page}
                className="portal-card"
                href={hrefForPage(portal.page)}
                onClick={(e) => onNavigate(portal.page, e)}
              >
                <div>
                  <div className="portal-card-head">
                    <span className="pill pill-brass">{portal.tag}</span>
                  </div>
                  <h3>{portal.title}</h3>
                  <p>{portal.desc}</p>
                </div>
                <span className="portal-link-label">
                  {portal.cta}
                  <IconArrowRight width={15} height={15} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="container feature-split">
          <div>
            <h2 className="section-title" style={{ marginBottom: '12px' }}>
              Built to extend beyond algorithms
            </h2>
            <p className="section-sub" style={{ marginBottom: '22px' }}>
              Computer science and Big O City are only the first complete dialect. Fork the grammar
              for any domain where causal rules matter—each room keeps the exact same contract,
              emotional clarity, and retrieval loop.
            </p>
            <a
              className="btn btn-emerald"
              href={hrefForPage('extend')}
              onClick={(e) => onNavigate('extend', e)}
            >
              Read the extension blueprint
              <IconArrowRight width={16} height={16} />
            </a>
          </div>

          <div className="domain-chips">
            {DOMAINS.map((domain) => (
              <div key={domain.title} className="domain-chip">
                <strong>{domain.title}</strong>
                <span>{domain.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

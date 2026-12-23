import { useState } from 'react';
import assetsRaw from '../data/assets-summary.json';
import type { AssetSummary } from '../data/types';
import { IconArrowRight, IconCheck, IconCopy } from '../components/Icons';

const assets = assetsRaw as AssetSummary;

const SPEC_TEMPLATE = `{
  "schema": "memory-room/v3.1",
  "id": "domain-topic-slug",
  "domain": "physics",
  "palace_wing": "mechanics-foundry",
  "temporal_mode": "contrast-pair",
  "style_mode": "tactile-1-12-diorama",
  "setting": "workshop-bench",
  "cast": ["h", "ness"],
  "causal_inference": {
    "visual_paradox": "Describe the impossible physical event that stops the eye.",
    "constraint_question": "What single question does the scene force the viewer to ask?",
    "invariant_rule": "The plain-language rule that remains true at every step.",
    "code_or_concept_mapping": "Exact formula, mechanism, vocabulary, or code structure.",
    "counterfactual": "What physically breaks if the rule is violated?"
  },
  "data_staging": "Concrete props representing the exact values or entities.",
  "visible_motion": "One frozen kinetic moment.",
  "sensory_tells": ["Material weight or tension cue", "Lighting or sound cue"]
}`;

const BLUEPRINTS = [
  {
    domain: 'Physics & Engineering',
    wing: 'Mechanics Foundry & Pressure Hall',
    example:
      'Stage conservation of momentum as two brass carts on a dry walnut track whose spring gauges lock before impact—removing the spring breaks the balance.',
  },
  {
    domain: 'Medicine & Biology',
    wing: 'Apothecary Vault & Conservatory',
    example:
      'Turn enzyme kinetics and feedback loops into lock-and-key glass vessels where rising pressure physically closes the upstream brass valve.',
  },
  {
    domain: 'Languages & Linguistics',
    wing: 'Typesetter Hall & Alphabet Cabinet',
    example:
      'Anchor roots, conjugation rules, and idioms directly to the 36-peg cabinet so every sound shift triggers a vivid physical reaction in a named room.',
  },
  {
    domain: 'History, Law & Philosophy',
    wing: 'Archive Wing & Grand Threshold',
    example:
      'Use doorway sequences and two-moment photographs (aged-wait) to connect causes, treaties, and precedents along a single walkable corridor.',
  },
];

function JsonPreview({ source }: { source: string }) {
  return (
    <pre>
      <code>
        {source.split('\n').map((line, i) => {
          const match = line.match(/^(\s*)("[^"]+")(: )(.*)$/);
          if (!match) {
            return (
              <span key={i}>
                {line}
                {'\n'}
              </span>
            );
          }
          const [, indent, key, colon, value] = match;
          const isStr = /^".*",?$/.test(value);
          return (
            <span key={i}>
              {indent}
              <span className="tok-key">{key}</span>
              <span className="tok-punc">{colon}</span>
              <span className={isStr ? 'tok-str' : undefined}>{value}</span>
              {'\n'}
            </span>
          );
        })}
      </code>
    </pre>
  );
}

export function ExtendPage() {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  async function copyTemplate() {
    try {
      await navigator.clipboard.writeText(SPEC_TEMPLATE);
      setCopyError(false);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopyError(true);
      window.setTimeout(() => setCopyError(false), 2400);
    }
  }

  return (
    <div className="container">
      <header className="page-intro">
        <p className="page-kicker">Open grammar · Any subject</p>
        <h1 className="page-title">Extend the Language</h1>
        <p className="page-lead">
          The Memory Language is designed as an open, reusable grammar. Keep the four-step causal
          contract and tactile miniature aesthetic, swap in your own Palace Wing and props, and
          create a lasting dialect for any subject you teach or study.
        </p>
      </header>

      <section style={{ marginBottom: '48px' }}>
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '28px',
            fontWeight: 500,
            margin: '0 0 8px',
          }}
        >
          Dialects beyond algorithms
        </h2>
        <p style={{ color: 'var(--ink-muted)', margin: '0 0 22px', maxWidth: '64ch' }}>
          Big O City proves the grammar works at scale across 380 rooms. Here is how the exact same
          grammar adapts to other disciplines:
        </p>
        <div className="extend-grid">
          {BLUEPRINTS.map((bp) => (
            <article key={bp.domain} className="extend-card">
              <span className="pill pill-brass" style={{ alignSelf: 'flex-start' }}>
                {bp.wing}
              </span>
              <h3>{bp.domain}</h3>
              <p>{bp.example}</p>
            </article>
          ))}
        </div>
      </section>

      <section style={{ marginBottom: '48px' }}>
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '28px',
            fontWeight: 500,
            margin: '0 0 8px',
          }}
        >
          Minimal room spec (v3.1 contract)
        </h2>
        <p style={{ color: 'var(--ink-muted)', margin: '0 0 18px', maxWidth: '64ch' }}>
          Every new room—whether for an article, a lesson, a lecture, or a video episode—starts
          with this single declarative contract before any image is ever rendered.
        </p>

        <div className="code-card">
          <div className="code-card-head">
            <span>room-spec.example.json</span>
            <button type="button" className="btn btn-secondary btn-sm" onClick={copyTemplate}>
              {copied ? <IconCheck width={14} height={14} /> : <IconCopy width={14} height={14} />}
              {copied ? 'Copied' : copyError ? 'Copy failed' : 'Copy template'}
            </button>
          </div>
          <JsonPreview source={SPEC_TEMPLATE} />
        </div>
      </section>

      <section style={{ marginBottom: '48px' }}>
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '28px',
            fontWeight: 500,
            margin: '0 0 8px',
          }}
        >
          Reusable settings lexicon ({assets.counts.settings})
        </h2>
        <p style={{ color: 'var(--ink-muted)', margin: '0 0 20px', maxWidth: '64ch' }}>
          Start with an established physical setting so returning learners recognize the structure
          before noticing the new twist.
        </p>
        <div className="lexicon-table">
          {assets.settings.map((setting) => (
            <div key={setting.id} className="lexicon-item">
              <strong>{setting.name}</strong>
              <span>{setting.structure}</span>
            </div>
          ))}
          <a
            href="./?page=grammar&section=07-5-settings-lexicon"
            className="lexicon-item"
            style={{
              textDecoration: 'none',
              borderColor: 'var(--brass-border)',
              background: 'var(--brass-soft)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '10px',
            }}
          >
            <div>
              <strong style={{ color: 'var(--brass)' }}>Full Settings Lexicon</strong>
              <span>Open Section 5 in the Grammar</span>
            </div>
            <IconArrowRight width={16} height={16} style={{ color: 'var(--brass)', flexShrink: 0 }} />
          </a>
        </div>
      </section>

      <section>
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '28px',
            fontWeight: 500,
            margin: '0 0 12px',
          }}
        >
          Open licenses & governance
        </h2>
        <div className="code-card" style={{ marginBottom: 0 }}>
          <div style={{ padding: '6px 22px' }}>
            <dl style={{ margin: 0 }}>
              <div className="detail-kv">
                <dt>Software & UI</dt>
                <dd>
                  AGPL-3.0-or-later with attribution terms in <code>NOTICE</code>. Commercial
                  hosting is permitted under those terms.
                </dd>
              </div>
              <div className="detail-kv">
                <dt>Grammar & specs</dt>
                <dd>
                  CC BY-NC-SA 4.0 — share, adapt, and extend for non-commercial learning and new
                  dialects with attribution.
                </dd>
              </div>
              <div className="detail-kv">
                <dt>Master artwork</dt>
                <dd>
                  CC BY-NC-ND 4.0 — mirror or display with attribution. Create fresh original art
                  for commercial forks or request a separate license.
                </dd>
              </div>
              <div className="detail-kv">
                <dt>Source & contributions</dt>
                <dd>
                  Read <code>CONTRIBUTING.md</code> and <code>LICENSE-MAP.md</code> in{' '}
                  <a
                    href="https://github.com/LinearBits/linear-memory-language"
                    target="_blank"
                    rel="noreferrer noopener"
                    style={{ color: 'var(--accent)' }}
                  >
                    LinearBits/linear-memory-language
                  </a>
                  .
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </div>
  );
}

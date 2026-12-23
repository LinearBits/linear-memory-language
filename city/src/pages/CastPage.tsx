import { useState } from 'react';
import castRaw from '../data/cast.json';
import badger512 from '../assets/cast/badger-512.webp';
import type { CastMember } from '../data/types';
import { IconCheck, IconCopy } from '../components/Icons';
import { Modal } from '../components/Modal';
import { InlineMarkdown, stripMarkdownText } from '../components/MarkdownView';

const cast = (castRaw as CastMember[]).map((member) =>
  member.id === 'badger' ? { ...member, portrait: badger512 } : member,
);

const GROUPS: {
  key: CastMember['roleGroup'];
  title: string;
  desc: string;
  badgeClass: string;
  badgeLabel: string;
  gridClass: string;
}[] = [
  {
    key: 'owner',
    title: 'Owners (Non-human)',
    desc: 'Binding characters: when a room uses their technique, that owner must appear. One glance identifies the core paradigm.',
    badgeClass: 'pill pill-emerald',
    badgeLabel: 'Owner',
    gridClass: 'cast-grid cast-grid--owners',
  },
  {
    key: 'trap',
    title: 'The Trap Devil',
    desc: 'Appears only with the optional Trap Door (§8b) to stage the seductive wrong turn that learners must resist.',
    badgeClass: 'pill pill-crimson',
    badgeLabel: 'Trap',
    gridClass: 'cast-grid cast-grid--trap',
  },
  {
    key: 'free-cast',
    title: 'Free Cast (Human)',
    desc: 'Nine recurring performers who own no fixed algorithm. Cast them for physical fit, contrast, and unforgettable facial emotion.',
    badgeClass: 'pill pill-brass',
    badgeLabel: 'Free cast',
    gridClass: 'cast-grid cast-grid--free',
  },
];

function initials(name: string): string {
  return name
    .replace(/[^a-zA-Z\s]/g, '')
    .trim()
    .split(/\s+/)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export function CastPage() {
  const [selected, setSelected] = useState<CastMember | null>(null);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  async function copyText(text: string) {
    try {
      await navigator.clipboard.writeText(text);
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
        <p className="page-kicker">{cast.length} recurring performers</p>
        <h1 className="page-title">The Cast</h1>
        <p className="page-lead">
          Human memory sticks to faces, posture, and physical effort. The cast splits cleanly
          between binding technique owners and human actors whose reactions turn logic into drama.
        </p>
      </header>

      {GROUPS.map((group) => {
        const members = cast.filter((c) => c.roleGroup === group.key);
        if (members.length === 0) return null;
        return (
          <section key={group.key} className="cast-group">
            <div className="cast-group-head">
              <h2>{group.title}</h2>
              <p>{group.desc}</p>
            </div>
            <div className={group.gridClass}>
              {members.map((member) => {
                const rawSummary = member.recognize || member.owns || '';
                const summary = stripMarkdownText(rawSummary);
                const isTrap = group.key === 'trap';
                return (
                  <button
                    key={member.id}
                    type="button"
                    className={`cast-card${isTrap ? ' cast-card--spotlight' : ''}`}
                    onClick={() => {
                      setCopied(false);
                      setSelected(member);
                    }}
                  >
                    <div className="cast-portrait">
                      {member.portrait ? (
                        <img src={member.portrait} alt={`${member.name} portrait`} loading="lazy" />
                      ) : (
                        <div className="cast-monogram" aria-hidden="true">
                          {initials(member.name)}
                        </div>
                      )}
                    </div>
                    <div className="cast-body">
                      <div className="cast-name-row">
                        <h3 className="cast-name">{member.name}</h3>
                        <span className={group.badgeClass}>{group.badgeLabel}</span>
                      </div>
                      {summary && <p className="cast-summary">{summary}</p>}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}

      {selected && (
        <Modal
          title={selected.name}
          subtitle={selected.role}
          wide
          onClose={() => setSelected(null)}
          footer={
            <>
              <span className="mono" style={{ fontSize: '12px', color: 'var(--ink-dim)' }}>
                id: {selected.id}
              </span>
              {selected.pasteBlock && (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => copyText(selected.pasteBlock)}
                >
                  {copied ? <IconCheck width={15} height={15} /> : <IconCopy width={15} height={15} />}
                  {copied
                    ? 'Paste block copied'
                    : copyError
                      ? 'Copy failed'
                      : 'Copy verbatim paste block'}
                </button>
              )}
            </>
          }
        >
          <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', marginBottom: '20px' }}>
            {selected.portrait && (
              <img
                src={selected.portrait}
                alt={`${selected.name} character portrait`}
                style={{
                  width: '180px',
                  height: '180px',
                  borderRadius: '14px',
                  objectFit: 'cover',
                  objectPosition: 'center 20%',
                  border: '1px solid var(--rule-strong)',
                  flexShrink: 0,
                }}
              />
            )}
            <div style={{ flex: '1 1 300px', minWidth: 0 }}>
              <dl style={{ margin: 0 }}>
                {selected.owns && (
                  <div className="detail-kv">
                    <dt>Owns</dt>
                    <dd><InlineMarkdown text={selected.owns} /></dd>
                  </div>
                )}
                {selected.recognize && (
                  <div className="detail-kv">
                    <dt>At a glance</dt>
                    <dd><InlineMarkdown text={selected.recognize.replace(/\s*\([^)]*§\d[^)]*\)/g, '')} /></dd>
                  </div>
                )}
                {selected.propKit && (
                  <div className="detail-kv">
                    <dt>Prop kit</dt>
                    <dd><InlineMarkdown text={selected.propKit} /></dd>
                  </div>
                )}
              </dl>
            </div>
          </div>

          <dl style={{ margin: 0 }}>
            {selected.signatureVerb && (
              <div className="detail-kv">
                <dt>Signature verb</dt>
                <dd><InlineMarkdown text={selected.signatureVerb} /></dd>
              </div>
            )}
            {selected.studentInfers && (
              <div className="detail-kv">
                <dt>Learner infers</dt>
                <dd><InlineMarkdown text={selected.studentInfers} /></dd>
              </div>
            )}
            {selected.workingFace && (
              <div className="detail-kv">
                <dt>Working face</dt>
                <dd><InlineMarkdown text={selected.workingFace} /></dd>
              </div>
            )}
            {selected.reactionFace && (
              <div className="detail-kv">
                <dt>Reaction face</dt>
                <dd><InlineMarkdown text={selected.reactionFace} /></dd>
              </div>
            )}
            {selected.pasteBlock && (
              <div className="detail-kv">
                <dt>Canon paste block</dt>
                <dd className="mono" style={{ fontSize: '12.5px', color: 'var(--ink)' }}>
                  {selected.pasteBlock}
                </dd>
              </div>
            )}
          </dl>
        </Modal>
      )}
    </div>
  );
}

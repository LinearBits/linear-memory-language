import { useEffect, useState } from 'react';
import { EyeIcon, EyeOffIcon } from 'lucide-react';
import { APPLIANCES, type ApplianceSpec } from '@/lib/memory/memoryDioramaCatalog';
import './memoryDiorama.css';

function ApplianceCard({ appliance }: { readonly appliance: ApplianceSpec }) {
  const [open, setOpen] = useState(false);

  return (
    <article
      id={`appliance-${appliance.id}`}
      tabIndex={-1}
      className="mldio-appliance-card"
      data-testid={`appliance-card-${appliance.id}`}
    >
      <div className="mldio-appliance-card__media">
        <img
          src={appliance.image}
          alt={`${appliance.name} miniature diorama for ${appliance.structure}`}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="mldio-appliance-card__body">
        <span className="mldio-appliance-card__struct">{appliance.structure}</span>
        <h3 className="mldio-appliance-card__name">{appliance.name}</h3>
        <p className="mldio-appliance-card__story">{appliance.slapstick}</p>
        <p className="mldio-appliance-card__prompt">{appliance.triggerQuestion}</p>
        {open ? (
          <pre className="mldio-code">
            <code>{appliance.codeSkeleton}</code>
          </pre>
        ) : null}
        <button
          tabIndex={0}
          type="button"
          className="mldio-reveal-btn is-ghost"
          style={{ marginTop: 'auto' }}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <>
              <EyeOffIcon size={13} aria-hidden="true" />
              <span>Hide whiteboard code</span>
            </>
          ) : (
            <>
              <EyeIcon size={13} aria-hidden="true" />
              <span>Test &amp; reveal code</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}

/**
 * Interactive tactile shelf showcasing the 12 canonical v3.1 Data Structure
 * Appliances—each rendered as a 1:12 handcrafted miniature diorama with a
 * self-test question and collapsible whiteboard skeleton.
 */
export function ApplianceShelf() {
  useEffect(() => {
    const focusAppliance = () => {
      const id = window.location.hash.slice(1);
      if (!id.startsWith('appliance-')) return;
      const card = document.getElementById(id);
      card?.focus({ preventScroll: true });
      card?.scrollIntoView?.({ block: 'start' });
    };
    const frame = requestAnimationFrame(focusAppliance);
    window.addEventListener('hashchange', focusAppliance);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('hashchange', focusAppliance);
    };
  }, []);
  return (
    <section
      className="mldio-section"
      aria-labelledby="appliances-shelf-heading"
      data-testid="appliances-shelf"
    >
      <div className="mldio-head">
        <div>
          <span className="mldio-kicker">Mechanical Mnemonics · 12 Canonical Appliances</span>
          <h2 id="appliances-shelf-heading" className="mldio-title">
            The 12 data structure appliances
          </h2>
          <p className="mldio-sub">
            Memorize the physical contraption once, then recall its exact loop and boundary check
            under interview pressure without rote syntax drills.
          </p>
        </div>
      </div>

      <div className="mldio-appliance-grid">
        {APPLIANCES.map((appliance) => (
          <ApplianceCard key={appliance.id} appliance={appliance} />
        ))}
      </div>
    </section>
  );
}

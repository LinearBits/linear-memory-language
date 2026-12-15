import { Waypoints } from 'lucide-react';
import './memory-room-decoder.css';

/** A room spec's `causal_inference` block, as the decoder types carry it. */
type CausalInference = Readonly<{
  visual_paradox: string;
  constraint_question: string;
  invariant_rule: string;
  code_mapping: string;
  counterfactual?: Readonly<{ scenario: string; consequence: string }>;
}>;

const LINKS = [
  ['visual_paradox', 'Visual paradox'],
  ['constraint_question', 'Constraint question'],
  ['invariant_rule', 'Invariant rule'],
  ['code_mapping', 'Code mapping'],
] as const;

/**
 * The v3.1 causal-inference chain (Grammar v3.1 §1): the impossible detail,
 * the "why?" it forces, the invariant that answers it, and the code line that
 * enforces it. Rooms without a v3.1 spec render nothing.
 */
export function MemoryRoomCausalChain({
  chain,
  headingId,
}: Readonly<{ chain: CausalInference | undefined; headingId?: string }>) {
  if (!chain) return null;
  return (
    <section className="memory-room-causal-chain" aria-labelledby={headingId}>
      <p className="memory-room-causal-chain__heading" id={headingId}>
        <Waypoints aria-hidden="true" /> Why the room works
      </p>
      <ol className="memory-room-causal-chain__links">
        {LINKS.map(([field, label]) => (
          <li key={field} data-link={field}>
            <small>{label}</small>
            {field === 'code_mapping' ? <code>{chain[field]}</code> : <span>{chain[field]}</span>}
          </li>
        ))}
      </ol>
      {chain.counterfactual ? (
        <p className="memory-room-causal-chain__counterfactual">
          <small>What if</small> {chain.counterfactual.scenario} {chain.counterfactual.consequence}
        </p>
      ) : null}
    </section>
  );
}

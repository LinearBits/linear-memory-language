import { WaypointsIcon } from 'lucide-react';
import './memory-room-decoder.css';

/** A room spec's `causal_inference` block, as the decoder types carry it. */
type CausalInference = Readonly<{
  visual_paradox: string;
  constraint_question: string;
  invariant_rule: string;
  code_mapping: string;
  counterfactual?: Readonly<{ scenario: string; consequence: string }>;
}>;

type WorkedTrace = Readonly<{
  input: string;
  three_stages: readonly string[];
}>;

type ExtraInference = Readonly<{
  id: string;
  question: string;
  visual_cue: string;
  rule: string;
  bug_prevented: string;
}>;

type EdgeCaseProbe = Readonly<{
  case: string;
  trace: string;
  lesson: string;
}>;

type RecallProbeItem = Readonly<{
  q: string;
  a: string;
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
 * enforces it, plus optional Deep Recall probes when present on the spec.
 */
export function causalChainProps(
  spec: Readonly<{
    causal_inference?: CausalInference;
    worked_trace?: WorkedTrace;
    extra_inferences?: readonly ExtraInference[];
    edge_case_probes?: readonly EdgeCaseProbe[];
    recall_probe?: readonly RecallProbeItem[];
  }>,
) {
  return {
    chain: spec.causal_inference,
    workedTrace: spec.worked_trace,
    extraInferences: spec.extra_inferences,
    edgeCaseProbes: spec.edge_case_probes,
    recallProbe: spec.recall_probe,
  };
}

export function MemoryRoomCausalChain({
  chain,
  headingId,
  workedTrace,
  extraInferences,
  edgeCaseProbes,
  recallProbe,
}: Readonly<{
  chain: CausalInference | undefined;
  headingId?: string | undefined;
  workedTrace?: WorkedTrace | undefined;
  extraInferences?: readonly ExtraInference[] | undefined;
  edgeCaseProbes?: readonly EdgeCaseProbe[] | undefined;
  recallProbe?: readonly RecallProbeItem[] | undefined;
}>) {
  if (!chain) return null;
  return (
    <section className="memory-room-causal-chain" aria-labelledby={headingId}>
      <p className="memory-room-causal-chain__heading" id={headingId}>
        <WaypointsIcon aria-hidden="true" /> Why the room works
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
      {workedTrace ? (
        <details className="memory-room-deep-recall">
          <summary>Worked trace ({workedTrace.input})</summary>
          <div className="memory-room-deep-recall__body">
            {workedTrace.three_stages.map((stage, index) => (
              <p key={index} className="memory-room-deep-recall__item">
                <strong>Step {index + 1}</strong> <span>{stage}</span>
              </p>
            ))}
          </div>
        </details>
      ) : null}
      {extraInferences?.length ? (
        <details className="memory-room-deep-recall">
          <summary>Deep recall inferences ({extraInferences.length})</summary>
          <dl className="memory-room-deep-recall__body">
            {extraInferences.map((item) => (
              <div key={item.id} className="memory-room-deep-recall__card">
                <dt>{item.question}</dt>
                <dd>
                  <p>
                    <strong>Cue</strong> {item.visual_cue}
                  </p>
                  <p>
                    <strong>Rule</strong> {item.rule}
                  </p>
                  <p>
                    <strong>Prevents</strong> {item.bug_prevented}
                  </p>
                </dd>
              </div>
            ))}
          </dl>
        </details>
      ) : null}
      {edgeCaseProbes?.length ? (
        <details className="memory-room-deep-recall">
          <summary>Edge-case probes ({edgeCaseProbes.length})</summary>
          <div className="memory-room-deep-recall__body">
            {edgeCaseProbes.map((probe) => (
              <div key={probe.case} className="memory-room-deep-recall__card">
                <strong>{probe.case}</strong>
                <p>{probe.trace}</p>
                <p>
                  <em>{probe.lesson}</em>
                </p>
              </div>
            ))}
          </div>
        </details>
      ) : null}
      {recallProbe?.length ? (
        <details className="memory-room-deep-recall">
          <summary>Active recall quiz ({recallProbe.length})</summary>
          <div className="memory-room-deep-recall__body">
            {recallProbe.map((item) => (
              <details key={item.q} className="memory-room-deep-recall__quiz">
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </details>
      ) : null}
    </section>
  );
}

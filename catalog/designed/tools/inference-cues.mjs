import { HUMAN_IDS, performers } from './lib.mjs';

export const CARRIER_DOG = 'cache-carrier-dog';
const fields = new Set(['id', 'evidence', 'consequence', 'participants']);
export const INFERENCE_HUMAN_LIMITS = {
  'aged-wait': { minimum: 1, maximum: 1 },
  'cache-carrier': { minimum: 1, maximum: 2 },
  'shared-result': { minimum: 2, maximum: 3 },
  'lazy-work': { minimum: 2, maximum: 3 },
  'shared-handle': { minimum: 2, maximum: 3 },
  'undo-checkpoint': { minimum: 1, maximum: 3 },
  'stale-answer': { minimum: 1, maximum: 3 },
  'circular-wait': { minimum: 2, maximum: 3 },
  'producer-backpressure': { minimum: 2, maximum: 3 },
  'idempotent-press': { minimum: 1, maximum: 3 },
  'independent-copy': { minimum: 1, maximum: 3 },
  'consumed-token': { minimum: 1, maximum: 3 },
  'pigeonhole-overflow': { minimum: 3, maximum: 3 },
  'signature-collision': { minimum: 1, maximum: 3 },
  'local-recompute': { minimum: 1, maximum: 3 },
  'dangling-handle': { minimum: 1, maximum: 3 },
  'saturated-bound': { minimum: 1, maximum: 3 },
  'partial-batch': { minimum: 1, maximum: 3 },
  'overlap-correction': { minimum: 1, maximum: 3 },
  'conserved-transfer': { minimum: 1, maximum: 3 },
  'all-results-join': { minimum: 1, maximum: 3 },
  'exclusive-access': { minimum: 2, maximum: 3 },
  'order-matters': { minimum: 1, maximum: 3 },
  'fallback-tool': { minimum: 1, maximum: 3 },
  'deadline-stop': { minimum: 1, maximum: 3 },
  'propagation-lag': { minimum: 2, maximum: 3 },
};

export function inferenceParticipants(spec) {
  return Array.isArray(spec.inferences)
    ? spec.inferences.flatMap((cue) => Array.isArray(cue?.participants) ? cue.participants : [])
    : [];
}

export function existingRoomHumans(spec) {
  return new Set([
    ...roomParts(spec).flatMap((part) => performers(part.performer)),
    spec.witness?.human,
  ].filter(Boolean));
}

function roomParts(spec) {
  const anchors = Array.isArray(spec.anchor?.pair) ? spec.anchor.pair : [spec.anchor];
  return [...anchors, ...(spec.support ?? [])].filter(Boolean);
}

export function inferenceCharacterCount(spec) {
  return new Set(inferenceParticipants(spec).filter((participant) => participant === CARRIER_DOG)).size;
}

export function validateRoomInferences(spec, registry) {
  const findings = [];
  const flag = (rule, detail) => findings.push({ rule, detail });
  if (spec.inferences === undefined) return findings;
  if (!Array.isArray(spec.inferences)) {
    flag('inference-shape', 'inferences must be an array');
    return findings;
  }
  if (spec.inferences.length > 1) flag('inference-count', 'at most one inference cue is allowed per room');
  const byId = new Map((registry ?? []).map((cue) => [cue.id, cue]));
  for (const cue of spec.inferences) {
    if (!cue || typeof cue !== 'object' || Array.isArray(cue)) {
      flag('inference-shape', 'each inference must be an object');
      continue;
    }
    if (!byId.has(cue.id)) flag('inference-id', `unknown inference cue "${cue.id}"`);
    for (const key of Object.keys(cue)) {
      if (!fields.has(key)) flag('inference-field', `unknown inference field "${key}"`);
    }
    for (const key of ['evidence', 'consequence']) {
      if (typeof cue[key] !== 'string' || !cue[key].trim()) flag('inference-proof', `${cue.id}: ${key} must be nonempty`);
    }
    if (!Array.isArray(cue.participants) || !cue.participants.length) {
      flag('inference-participants', `${cue.id}: participants must name the humans involved`);
      continue;
    }
    if (new Set(cue.participants).size !== cue.participants.length) {
      flag('inference-participants', `${cue.id}: duplicate participants imply duplicate live bodies`);
    }
    for (const participant of cue.participants) {
      if (participant === CARRIER_DOG) {
        if (cue.id !== 'cache-carrier') flag('inference-animal', 'the carrier dog is allowed only for cache-carrier');
      } else if (!HUMAN_IDS.has(participant)) {
        flag('inference-participants', `${cue.id}: "${participant}" is not a canonical human participant`);
      } else if (!(spec.cast ?? []).includes(participant)) {
        flag('inference-cast', `${cue.id}: participant "${participant}" must be listed in cast`);
      }
    }
    const humanCount = new Set(cue.participants.filter((participant) => HUMAN_IDS.has(participant))).size;
    const limits = Object.hasOwn(INFERENCE_HUMAN_LIMITS, cue.id) ? INFERENCE_HUMAN_LIMITS[cue.id] : undefined;
    if (!limits) {
      flag('inference-participants', `${cue.id}: canonical human participant limits are missing`);
    } else if (humanCount < limits.minimum || humanCount > limits.maximum) {
      flag('inference-participants', `${cue.id}: requires ${limits.minimum}–${limits.maximum} human participants`);
    }
    if (cue.id === 'cache-carrier' && !cue.participants.includes(CARRIER_DOG)) {
      flag('inference-animal', 'cache-carrier requires its dog to be explicitly counted');
    }
    if (cue.id === 'aged-wait') {
      if (humanCount !== 1) flag('inference-participants', 'aged-wait compares exactly one live human to their photograph');
      const minionPerformers = roomParts(spec)
        .filter((part) => ['minions', 'minion-basket'].includes(part?.beacon))
        .flatMap((part) => performers(part.performer));
      if (cue.participants.some((participant) => minionPerformers.includes(participant))) {
        flag('inference-collision', 'aged-wait cannot change the age of a minion or its copied performer');
      }
    }
  }
  if (spec.inferences.length) {
    const humans = new Set([
      ...existingRoomHumans(spec),
      ...(spec.cast ?? []),
      ...inferenceParticipants(spec).filter((participant) => HUMAN_IDS.has(participant)),
    ]);
    const owners = roomParts(spec).filter((part) => part.owner).length;
    const characters = humans.size + owners + inferenceCharacterCount(spec);
    if (characters > 3) flag('inference-density', `${characters} live characters: inference cues cannot use the fourth-character overflow`);
    const photograph = spec.inferences.some((cue) => cue?.id === 'aged-wait') ? 1 : 0;
    // Separate proof props still require the author's density ledger beyond declared DATA groups.
    const dataGroups = Array.isArray(spec.data) ? Math.max(1, spec.data.length) : 1;
    const minimumElements = characters + dataGroups + 1 + 1 + 1 + photograph + (spec.trap ? 1 : 0) + (spec.null_marker ? 1 : 0);
    if (minimumElements > 7) flag('inference-elements', `at least ${minimumElements} elements including characters, ${dataGroups} DATA group(s), oddity, rug, runtime channel and comparison photo; cap is seven`);
  }
  return findings;
}

export function buildInferenceBlock(spec, registry, characterLook) {
  const findings = validateRoomInferences(spec, registry);
  if (findings.length) throw new Error(findings.map((finding) => `${finding.rule}: ${finding.detail}`).join('\n'));
  const cue = spec.inferences?.[0];
  if (!cue) return { text: '', extraBodies: 0 };
  const rule = registry.find((entry) => entry.id === cue.id);
  if (typeof rule.guard !== 'string' || !rule.guard.trim()) throw new Error(`${cue.id}: canonical collision guard is missing`);
  const existing = existingRoomHumans(spec);
  const extraHumans = cue.participants.filter((participant) => HUMAN_IDS.has(participant) && !existing.has(participant));
  const looks = extraHumans.map((human) => {
    const look = characterLook(human);
    if (!look) throw new Error(`${cue.id}: missing canonical look for ${human}`);
    return `${look} Mouth closed, head and torso turned toward the working object.`;
  });
  const dog = cue.participants.includes(CARRIER_DOG);
  if (dog) looks.push('Uncostumed golden floppy-eared dog with a shallow fitted tray.');
  const text = `[INFERENCE:${cue.id}] ${[...looks, cue.evidence.trim(), cue.consequence.trim(), rule.guard.trim()].join(' ')}`;
  const count = text.trim().split(/\s+/).length;
  if (count > 80) throw new Error(`${cue.id}: inference block is ${count} words (cap 80); shorten the authored evidence or remove the optional cue, never truncate its proof`);
  return { text, extraBodies: extraHumans.length + (dog ? 1 : 0) };
}

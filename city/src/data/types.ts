export type PageId =
  | 'overview'
  | 'grammar'
  | 'alphabet'
  | 'cast'
  | 'cues'
  | 'city'
  | 'library'
  | 'extend';

export interface AlphabetEntry {
  id: string;
  letter: string;
  kind: 'numeral' | 'letter';
  object: string;
  character: string;
  address: string;
  interaction: string;
  prompt: string;
}

export interface CastMember {
  id: string;
  name: string;
  role: string;
  roleGroup: 'owner' | 'trap' | 'free-cast';
  portrait: string | null;
  owns: string;
  recognize: string;
  signatureVerb: string;
  propKit: string;
  studentInfers: string;
  castingNotes: string;
  pasteBlock: string;
  workingFace: string;
  reactionFace: string;
  bodyMarkdown: string;
}

export interface InferenceCue {
  id: string;
  name: string;
  meaning: string;
  observation: string;
  inference: string;
  hops: number;
  code: string;
  when: string;
  guard: string;
  budget: string;
  question: string;
  hint: string;
  nearMiss: string;
  nearMissRequires: string;
  prompt: string;
  characterReferences: string[];
}

export interface GrammarTocEntry {
  id: string;
  num: string;
  title: string;
  fullTitle: string;
  group: string;
  summary: string;
  bytes: number;
  edition: 'v3' | 'v2';
}

export interface GrammarSectionData extends Omit<GrammarTocEntry, 'edition'> {
  markdown: string;
}

export interface AssetSummary {
  version: string;
  counts: {
    settings: number;
    beacons: number;
    props: number;
    musicSignatures: number;
    channels: number;
    characters: number;
    inferenceCues: number;
  };
  settings: { id: string; name: string; structure: string }[];
  beacons: { id: string; name: string; family: string; meaning: string }[];
}

export interface RoomSpec {
  id: string;
  title?: string;
  settingLine: string;
  data: string;
  oddity: string;
  probe: { means: string; ask?: string };
  images: { assetKey: string; roomId: string; role: string }[];
}

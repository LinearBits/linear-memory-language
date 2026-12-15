import type { LockHold } from '@/surfaces/commerce/billing/cards/ContentLockChip';
import { MEMORY_HOUSE_PROMISE } from '@/lib/seo/site';

export type FoyerStatement = Readonly<{
  kicker: string;
  title: string;
  emphasis: string | null;
  lead: string;
}>;

export type FoyerCopyInput = Readonly<{
  due: number;
  shaky: number;
  fresh: number;
  openDoors: number;
  houseTotal: number;
  lastTitle: string | null;
  guest: boolean;
  /** Signed in, and billing has not answered yet. */
  planHold?: LockHold;
  /** Signed in, the plan is known, and none of the house is open to them. */
  signedInClosed?: boolean;
  /**
   * What a token price opens, e.g. "2 tokens open a problem and its room".
   * Omitted while nothing is priced (migration 270 retired learning prices).
   */
  opensRoom?: string | undefined;
}>;

/** Every room is free to walk; Free keeps choices and study in the browser, Pro on the account. */
export const ROOMS_FREE_LINE =
  'Every room is free to walk. Your room choices and study are saved in this browser; Pro saves them to your account.';

function roomAccess(opensRoom: string | undefined): string {
  return opensRoom ? `${opensRoom}. Pro uses no tokens.` : ROOMS_FREE_LINE;
}

function rooms(count: number, noun = 'room'): string {
  return count === 1 ? `1 ${noun}` : `${count} ${noun}s`;
}

function are(count: number): string {
  return count === 1 ? 'is' : 'are';
}

/** Sentences with the empty ones dropped, so an omitted clause leaves no stray space. */
function lines(...parts: readonly string[]): string {
  return parts.filter(Boolean).join(' ');
}

/**
 * Direction A: the page opens with a sentence, not a dashboard.
 * Counts are the only variables; the grammar stays editorial.
 */
export function foyerStatement(input: FoyerCopyInput): FoyerStatement {
  // The kicker above the title already counts the house; the lead adds a
  // number only when it says something the kicker does not.
  const house =
    input.openDoors > 0 && input.openDoors < input.houseTotal
      ? `You can walk ${rooms(input.openDoors)} of ${input.houseTotal}.`
      : input.houseTotal > 0
        ? ''
        : 'The catalog is still arriving.';

  if (input.planHold === 'pending' || input.planHold === 'unconfirmed') {
    return {
      kicker: 'Memory House',
      title: 'Every algorithm lives in a room.',
      emphasis: 'room',
      lead:
        input.planHold === 'pending'
          ? 'Checking your plan…'
          : 'We could not confirm your plan just now. Nothing was charged.',
    };
  }

  if (input.signedInClosed) {
    return {
      kicker: 'Memory House',
      title: 'Every algorithm lives in a room.',
      emphasis: 'room',
      lead: lines('Walk the painting, then say it back.', roomAccess(input.opensRoom), house),
    };
  }

  if (input.guest) {
    return {
      kicker: 'Memory House',
      title: 'Every algorithm lives in a room.',
      emphasis: 'room',
      lead:
        input.openDoors > 0
          ? lines('Walk the painting, then say it back.', MEMORY_HOUSE_PROMISE, house)
          : lines(
              'Walk the painting, then say it back.',
              input.opensRoom ? 'Sign in free to walk a room.' : '',
              roomAccess(input.opensRoom),
              house,
            ),
    };
  }

  if (input.due > 0) {
    return {
      kicker: 'Memory House',
      title: `${rooms(input.due)} went quiet while you were away.`,
      emphasis: 'quiet',
      lead: input.shaky
        ? lines(
            `${rooms(input.shaky)} more ${are(input.shaky)} shaky. Tonight’s walk takes the due rooms first.`,
            house,
          )
        : lines('Tonight’s walk takes them first, in house order.', house),
    };
  }

  if (input.shaky > 0) {
    return {
      kicker: 'Memory House',
      title: `${rooms(input.shaky)} ${are(input.shaky)} shaky tonight.`,
      emphasis: 'shaky',
      lead: lines('The drills found these wanting. Walk them before they fade.', house),
    };
  }

  if (input.lastTitle) {
    return {
      kicker: 'Memory House',
      title: 'The house is still.',
      emphasis: 'still',
      lead: lines(
        `Continue ${input.lastTitle}, or start a new walk.`,
        input.fresh ? `${rooms(input.fresh)} you have not opened yet.` : '',
        house,
      ),
    };
  }

  return {
    kicker: 'Memory House',
    title: 'Walk a room. Then say it back.',
    emphasis: 'say it back',
    lead: lines(
      input.fresh > 0
        ? `${rooms(input.fresh)} waiting. Walk each one, then name its objects with the painting gone.`
        : 'Nothing is due and nothing is shaky. Walk any room again, or search the house.',
      house,
    ),
  };
}

export function foyerTitleParts(
  statement: FoyerStatement,
): readonly [string, string | null, string] {
  if (!statement.emphasis) return [statement.title, null, ''];
  const at = statement.title.indexOf(statement.emphasis);
  if (at < 0) return [statement.title, null, ''];
  return [
    statement.title.slice(0, at),
    statement.emphasis,
    statement.title.slice(at + statement.emphasis.length),
  ];
}

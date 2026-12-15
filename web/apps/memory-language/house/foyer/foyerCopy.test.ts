import { describe, expect, it } from 'vitest';
import { MEMORY_HOUSE_PROMISE } from '@/lib/seo/site';
import { ROOMS_FREE_LINE, foyerStatement, foyerTitleParts } from './foyerCopy';

describe('foyerStatement', () => {
  it('agrees the verb with a single shaky room', () => {
    const base = { fresh: 0, openDoors: 24, houseTotal: 381, lastTitle: null, guest: false };
    expect(foyerStatement({ ...base, due: 0, shaky: 1 }).title).toBe('1 room is shaky tonight.');
    expect(foyerStatement({ ...base, due: 0, shaky: 2 }).title).toBe('2 rooms are shaky tonight.');
    expect(foyerStatement({ ...base, due: 3, shaky: 1 }).lead).toMatch(/^1 room more is shaky\./);
  });

  it('names due rooms first', () => {
    const statement = foyerStatement({
      due: 9,
      shaky: 2,
      fresh: 0,
      openDoors: 24,
      houseTotal: 381,
      lastTitle: 'Two Sum',
      guest: false,
    });
    expect(statement.title).toBe('9 rooms went quiet while you were away.');
    expect(statement.emphasis).toBe('quiet');
    expect(foyerTitleParts(statement)).toEqual(['9 rooms went ', 'quiet', ' while you were away.']);
  });

  it('names the last room only when Continue is actually available', () => {
    const statement = foyerStatement({
      due: 0,
      shaky: 0,
      fresh: 4,
      openDoors: 24,
      houseTotal: 381,
      lastTitle: 'Two Sum',
      guest: false,
    });
    expect(statement.title).toBe('The house is still.');
    expect(statement.emphasis).toBe('still');
    expect(statement.lead).toMatch(/Continue Two Sum/);
  });

  it('tells a guest rooms are free to walk while nothing is priced', () => {
    const statement = foyerStatement({
      due: 0,
      shaky: 0,
      fresh: 10,
      openDoors: 0,
      houseTotal: 381,
      lastTitle: null,
      guest: true,
    });
    expect(statement.title).toContain('lives in a room');
    expect(statement.emphasis).toBe('room');
    expect(statement.lead).toContain(ROOMS_FREE_LINE);
    expect(statement.lead).not.toMatch(/token/i);
    expect(statement.lead).not.toMatch(/Ten rooms need no account/);
    expect(statement.lead).not.toMatch(/Pro opens the whole house/);
  });

  it('tells a walkable guest the taste window is already theirs', () => {
    const statement = foyerStatement({
      due: 0,
      shaky: 0,
      fresh: 10,
      openDoors: 10,
      houseTotal: 381,
      lastTitle: null,
      guest: true,
    });
    expect(statement.lead).toContain(MEMORY_HOUSE_PROMISE);
    expect(statement.lead).toMatch(/You can walk 10 rooms of 381/);
  });

  it('does not price a token while a signed-in plan is still unread', () => {
    const statement = foyerStatement({
      due: 0,
      shaky: 0,
      fresh: 0,
      openDoors: 0,
      houseTotal: 381,
      lastTitle: null,
      guest: false,
      planHold: 'pending',
    });
    expect(statement.lead).toBe('Checking your plan…');
    expect(statement.lead).not.toMatch(/token|Sign in/i);
  });

  it('names no token for a signed-in account while nothing is priced', () => {
    const statement = foyerStatement({
      due: 0,
      shaky: 0,
      fresh: 0,
      openDoors: 0,
      houseTotal: 381,
      lastTitle: null,
      guest: false,
      signedInClosed: true,
    });
    expect(statement.lead).toContain(ROOMS_FREE_LINE);
    expect(statement.lead).not.toMatch(/token|Sign in free/i);
  });

  it('uses the server price when a signed-in account is shut out', () => {
    const statement = foyerStatement({
      due: 0,
      shaky: 0,
      fresh: 0,
      openDoors: 0,
      houseTotal: 381,
      lastTitle: null,
      guest: false,
      signedInClosed: true,
      opensRoom: '4 tokens open a problem and its room',
    });
    expect(statement.lead).toContain('4 tokens open a problem and its room. Pro uses no tokens.');
    expect(statement.lead).not.toContain(ROOMS_FREE_LINE);
  });

  it('asks a guest to sign in before quoting a server price', () => {
    const statement = foyerStatement({
      due: 0,
      shaky: 0,
      fresh: 0,
      openDoors: 0,
      houseTotal: 381,
      lastTitle: null,
      guest: true,
      opensRoom: '1 token opens a problem and its room',
    });
    expect(statement.lead).toMatch(
      /Sign in free to walk a room\. 1 token opens a problem and its room\. Pro uses no tokens\./,
    );
  });

  it('leaves the house count to the kicker unless the lead narrows it', () => {
    const base = { due: 0, shaky: 0, lastTitle: null, guest: false } as const;
    const whole = foyerStatement({ ...base, fresh: 10, openDoors: 381, houseTotal: 381 });
    expect(whole.lead).toBe(
      '10 rooms waiting. Walk each one, then name its objects with the painting gone.',
    );
    expect(whole.lead).not.toMatch(/in the house|catalog is reference/);

    const part = foyerStatement({ ...base, fresh: 10, openDoors: 24, houseTotal: 381 });
    expect(part.lead).toMatch(/You can walk 24 rooms of 381\.$/);

    const settled = foyerStatement({ ...base, fresh: 0, openDoors: 381, houseTotal: 381 });
    expect(settled.lead).toBe(
      'Nothing is due and nothing is shaky. Walk any room again, or search the house.',
    );
  });
});

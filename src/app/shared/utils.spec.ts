import { LEAGUE_OPTIONS, leagueDisplayName } from './utils';

describe('leagueDisplayName', () => {
  it('returns the public name of renamed leagues, whatever the case', () => {
    expect(leagueDisplayName('ACT')).toBe('EUSKOLABEL');
    expect(leagueDisplayName('arc1')).toBe('KAE-1');
    expect(leagueDisplayName('ARC2')).toBe('KAE-2');
  });

  it('returns other league codes uppercased', () => {
    expect(leagueDisplayName('euskotren')).toBe('EUSKOTREN');
    expect(leagueDisplayName('txapelketak')).toBe('TXAPELKETAK');
  });

  it('returns an empty string when there is no league', () => {
    expect(leagueDisplayName(undefined)).toBe('');
  });
});

describe('LEAGUE_OPTIONS', () => {
  it('pairs each API code with its public name, in display order', () => {
    expect(LEAGUE_OPTIONS).toEqual([
      { code: 'ACT', label: 'EUSKOLABEL' },
      { code: 'ARC1', label: 'KAE-1' },
      { code: 'ARC2', label: 'KAE-2' },
      { code: 'EUSKOTREN', label: 'EUSKOTREN' },
      { code: 'ETE', label: 'ETE' },
    ]);
  });
});

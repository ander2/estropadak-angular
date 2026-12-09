export function sanitizeYear(year: string) {
    if (!year) {
        return undefined;
    }
    const _year = parseInt(year, 10);
    if (_year > 2008 && _year < 2030) {
        return String(year);
    } else {
        return undefined;
    }
}

export function sanitizeLeague(league: string) {
    if (!league) {
        return undefined;
    }
    league = league.toUpperCase();
    const _leagues = ['ACT', 'ARC1', 'ARC2', 'EUSKOTREN', 'ETE'];
    if (_leagues.indexOf(league) > -1) {
        return league;
    } else {
        return undefined;
    }
};

export function sanitizeChart(chart: string) {
    if (!chart) {
        return undefined;
    }
    const _charts = ['general_rank', 'points_per_race', 'points_total',
                     'tpoints_per_race', 'tpoints_total', 'trank',
                     'ages', 'tages', 'incorporations', 'cumulative'];
    if (_charts.indexOf(chart) > -1) {
        return chart;
    } else {
        return undefined;
    }
}

/** Public names for leagues whose name differs from their API code. */
const LEAGUE_DISPLAY_NAMES: Record<string, string> = {
    ACT: 'EUSKOLABEL',
    ARC1: 'KAE-1',
    ARC2: 'KAE-2',
};

export interface LeagueOption {
    code: string;   // league code used by the API and in URLs, e.g. 'ARC1'
    label: string;  // name shown to users, e.g. 'KAE-1'
}

/** Returns the public name of a league code, e.g. 'arc1' -> 'KAE-1'. Other codes are returned uppercased. */
export function leagueDisplayName(league?: string): string {
    const code = (league ?? '').toUpperCase();
    return LEAGUE_DISPLAY_NAMES[code] ?? code;
}

/** Leagues offered in the league switchers, in display order. */
export const LEAGUE_OPTIONS: LeagueOption[] = ['ACT', 'ARC1', 'ARC2', 'EUSKOTREN', 'ETE']
    .map((code) => ({ code, label: leagueDisplayName(code) }));

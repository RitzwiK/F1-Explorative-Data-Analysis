// 2026 Formula 1 standings — official, after Round 7 (Barcelona-Catalunya).
// Source: formula1.com/en/results/2026/drivers and /team
// These reflect the live current season, separate from the historical EDA dataset.

export interface Standing2026 {
  pos: number;
  name: string;
  code?: string;
  team: string;
  nationality?: string;
  points: number;
}

export const SEASON_2026_ROUND = 7;
export const SEASON_2026_NEXT = 'Austria · Round 8';

// Upcoming 2026 races after Round 7 (Barcelona). Source: formula1.com/en/racing/2026
export interface RaceEvent {
  round: number;
  name: string;
  circuit: string;
  country: string;
  dates: string;
  start: string; // ISO date of race day (Sunday)
  flag: string;
}

export const upcomingRaces2026: RaceEvent[] = [
  { round: 8, name: 'Austrian Grand Prix', circuit: 'Red Bull Ring', country: 'Austria', dates: '26 — 28 JUN', start: '2026-06-28', flag: '🇦🇹' },
  { round: 9, name: 'British Grand Prix', circuit: 'Silverstone', country: 'Great Britain', dates: '03 — 05 JUL', start: '2026-07-05', flag: '🇬🇧' },
  { round: 10, name: 'Belgian Grand Prix', circuit: 'Spa-Francorchamps', country: 'Belgium', dates: '17 — 19 JUL', start: '2026-07-19', flag: '🇧🇪' },
];

export const TEAM_COLORS_2026: Record<string, string> = {
  Mercedes: '#27F4D2',
  Ferrari: '#E8002D',
  McLaren: '#FF8000',
  'Red Bull Racing': '#3671C6',
  Alpine: '#0093CC',
  'Racing Bulls': '#6C98FF',
  'Haas F1 Team': '#B6BABD',
  Williams: '#64C4FF',
  Audi: '#00D74C',
  'Aston Martin': '#229971',
  Cadillac: '#C8A45C',
};

export const driverStandings2026: Standing2026[] = [
  { pos: 1, name: 'Kimi Antonelli', code: 'ANT', team: 'Mercedes', nationality: 'ITA', points: 156 },
  { pos: 2, name: 'Lewis Hamilton', code: 'HAM', team: 'Ferrari', nationality: 'GBR', points: 115 },
  { pos: 3, name: 'George Russell', code: 'RUS', team: 'Mercedes', nationality: 'GBR', points: 106 },
  { pos: 4, name: 'Charles Leclerc', code: 'LEC', team: 'Ferrari', nationality: 'MON', points: 75 },
  { pos: 5, name: 'Lando Norris', code: 'NOR', team: 'McLaren', nationality: 'GBR', points: 73 },
  { pos: 6, name: 'Oscar Piastri', code: 'PIA', team: 'McLaren', nationality: 'AUS', points: 68 },
  { pos: 7, name: 'Max Verstappen', code: 'VER', team: 'Red Bull Racing', nationality: 'NED', points: 55 },
  { pos: 8, name: 'Pierre Gasly', code: 'GAS', team: 'Alpine', nationality: 'FRA', points: 41 },
  { pos: 9, name: 'Isack Hadjar', code: 'HAD', team: 'Red Bull Racing', nationality: 'FRA', points: 34 },
  { pos: 10, name: 'Liam Lawson', code: 'LAW', team: 'Racing Bulls', nationality: 'NZL', points: 28 },
  { pos: 11, name: 'Oliver Bearman', code: 'BEA', team: 'Haas F1 Team', nationality: 'GBR', points: 18 },
  { pos: 12, name: 'Franco Colapinto', code: 'COL', team: 'Alpine', nationality: 'ARG', points: 16 },
  { pos: 13, name: 'Arvid Lindblad', code: 'LIN', team: 'Racing Bulls', nationality: 'GBR', points: 13 },
  { pos: 14, name: 'Carlos Sainz', code: 'SAI', team: 'Williams', nationality: 'ESP', points: 6 },
  { pos: 15, name: 'Alexander Albon', code: 'ALB', team: 'Williams', nationality: 'THA', points: 5 },
  { pos: 16, name: 'Esteban Ocon', code: 'OCO', team: 'Haas F1 Team', nationality: 'FRA', points: 3 },
  { pos: 17, name: 'Gabriel Bortoleto', code: 'BOR', team: 'Audi', nationality: 'BRA', points: 2 },
  { pos: 18, name: 'Fernando Alonso', code: 'ALO', team: 'Aston Martin', nationality: 'ESP', points: 1 },
  { pos: 19, name: 'Nico Hulkenberg', code: 'HUL', team: 'Audi', nationality: 'GER', points: 0 },
  { pos: 20, name: 'Valtteri Bottas', code: 'BOT', team: 'Cadillac', nationality: 'FIN', points: 0 },
  { pos: 21, name: 'Sergio Perez', code: 'PER', team: 'Cadillac', nationality: 'MEX', points: 0 },
  { pos: 22, name: 'Lance Stroll', code: 'STR', team: 'Aston Martin', nationality: 'CAN', points: 0 },
];

export const constructorStandings2026: Standing2026[] = [
  { pos: 1, name: 'Mercedes', team: 'Mercedes', points: 262 },
  { pos: 2, name: 'Ferrari', team: 'Ferrari', points: 190 },
  { pos: 3, name: 'McLaren', team: 'McLaren', points: 141 },
  { pos: 4, name: 'Red Bull Racing', team: 'Red Bull Racing', points: 89 },
  { pos: 5, name: 'Alpine', team: 'Alpine', points: 57 },
  { pos: 6, name: 'Racing Bulls', team: 'Racing Bulls', points: 41 },
  { pos: 7, name: 'Haas F1 Team', team: 'Haas F1 Team', points: 21 },
  { pos: 8, name: 'Williams', team: 'Williams', points: 11 },
  { pos: 9, name: 'Audi', team: 'Audi', points: 2 },
  { pos: 10, name: 'Aston Martin', team: 'Aston Martin', points: 1 },
  { pos: 11, name: 'Cadillac', team: 'Cadillac', points: 0 },
];

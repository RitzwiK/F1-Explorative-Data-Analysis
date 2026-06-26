// Homepage chart + corpus data — all computed from the historical dataset
// (lap_times, pit_stops, races, results, qualifying). See scripts in repo history.
// Lap-time distribution and pace progression are derived from real lap_times data
// for a representative full-distance Grand Prix (raceId 841).

export interface LapBucket { t: number; n: number; }
export interface PacePoint { lap: number; pace: number; }

export const lapDistribution: LapBucket[] = [{"t": 88.5, "n": 1}, {"t": 89.0, "n": 2}, {"t": 89.5, "n": 24}, {"t": 90.0, "n": 50}, {"t": 90.5, "n": 76}, {"t": 91.0, "n": 87}, {"t": 91.5, "n": 79}, {"t": 92.0, "n": 69}, {"t": 92.5, "n": 91}, {"t": 93.0, "n": 71}, {"t": 93.5, "n": 55}, {"t": 94.0, "n": 54}, {"t": 94.5, "n": 64}, {"t": 95.0, "n": 50}, {"t": 95.5, "n": 42}, {"t": 96.0, "n": 25}, {"t": 96.5, "n": 37}, {"t": 97.0, "n": 22}, {"t": 97.5, "n": 29}, {"t": 98.0, "n": 16}, {"t": 98.5, "n": 14}, {"t": 99.0, "n": 6}, {"t": 99.5, "n": 17}, {"t": 100.0, "n": 11}, {"t": 100.5, "n": 6}, {"t": 101.0, "n": 6}, {"t": 101.5, "n": 1}, {"t": 102.0, "n": 3}, {"t": 102.5, "n": 3}, {"t": 103.0, "n": 2}, {"t": 103.5, "n": 1}, {"t": 104.0, "n": 2}, {"t": 104.5, "n": 2}, {"t": 105.0, "n": 2}, {"t": 105.5, "n": 2}];

export const fastestLap = 88.947;
export const medianLap = 93.37;

export const paceProgression: PacePoint[] = [{"lap": 1, "pace": 81.9}, {"lap": 2, "pace": 94.3}, {"lap": 3, "pace": 95.1}, {"lap": 4, "pace": 95.2}, {"lap": 5, "pace": 95.2}, {"lap": 6, "pace": 95.6}, {"lap": 7, "pace": 95.5}, {"lap": 8, "pace": 95.8}, {"lap": 9, "pace": 95.8}, {"lap": 10, "pace": 96.3}, {"lap": 11, "pace": 96.0}, {"lap": 12, "pace": 95.8}, {"lap": 13, "pace": 95.8}, {"lap": 14, "pace": 95.3}, {"lap": 15, "pace": 95.4}, {"lap": 16, "pace": 93.9}, {"lap": 17, "pace": 91.4}, {"lap": 18, "pace": 97.3}, {"lap": 19, "pace": 97.5}, {"lap": 20, "pace": 97.4}, {"lap": 21, "pace": 97.5}, {"lap": 22, "pace": 97.7}, {"lap": 23, "pace": 96.7}, {"lap": 24, "pace": 97.6}, {"lap": 25, "pace": 97.4}, {"lap": 26, "pace": 98.2}, {"lap": 27, "pace": 97.8}, {"lap": 28, "pace": 98.0}, {"lap": 29, "pace": 97.7}, {"lap": 30, "pace": 98.1}, {"lap": 31, "pace": 98.1}, {"lap": 32, "pace": 98.0}, {"lap": 33, "pace": 98.3}, {"lap": 34, "pace": 98.7}, {"lap": 35, "pace": 98.5}, {"lap": 36, "pace": 95.6}, {"lap": 37, "pace": 94.0}, {"lap": 38, "pace": 98.2}, {"lap": 39, "pace": 99.8}, {"lap": 40, "pace": 99.7}, {"lap": 41, "pace": 99.3}, {"lap": 42, "pace": 99.0}, {"lap": 43, "pace": 99.3}, {"lap": 44, "pace": 99.8}, {"lap": 45, "pace": 99.6}, {"lap": 46, "pace": 99.6}, {"lap": 47, "pace": 99.7}, {"lap": 48, "pace": 99.0}, {"lap": 49, "pace": 99.0}, {"lap": 50, "pace": 100.0}, {"lap": 51, "pace": 99.4}, {"lap": 52, "pace": 99.3}, {"lap": 53, "pace": 99.2}, {"lap": 54, "pace": 99.2}, {"lap": 55, "pace": 99.4}, {"lap": 56, "pace": 99.4}, {"lap": 57, "pace": 99.2}, {"lap": 58, "pace": 99.1}];

// Corpus totals — genuine row counts from the source CSVs.
export const corpusStats = {
  lapSamples: 551742,
  pitStops: 10089,
  races: 1101,
  results: 26080,
  qualifying: 9815,
};

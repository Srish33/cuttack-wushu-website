import type { Achievement } from '../types/content';

export interface MedalStats {
  gold: number;
  silver: number;
  bronze: number;
  total: number;
}

export function calculateMedalStats(records: readonly Achievement[]): MedalStats {
  const stats: MedalStats = { gold: 0, silver: 0, bronze: 0, total: 0 };
  for (const record of records) {
    if (record.medal) stats[record.medal] += 1;
  }
  stats.total = stats.gold + stats.silver + stats.bronze;
  return stats;
}

import type { Achievement } from '../types/content';
import { fetchJson, fetchJsonOrNull } from './apiClient';

export async function listAchievements(): Promise<Achievement[]> {
  return fetchJson<Achievement[]>('/achievements');
}

export async function getAchievementBySlug(slug: string): Promise<Achievement | null> {
  return fetchJsonOrNull<Achievement>(`/achievements/${encodeURIComponent(slug)}`);
}

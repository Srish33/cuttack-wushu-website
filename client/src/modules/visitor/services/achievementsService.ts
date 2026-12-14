import { visitorContent } from '../data/visitorData';
import type { Achievement } from '../types/content';

export async function listAchievements(): Promise<Achievement[]> {
  await Promise.resolve();
  return visitorContent.achievements;
}

export async function getAchievementBySlug(slug: string): Promise<Achievement | null> {
  await Promise.resolve();
  return visitorContent.achievements.find((item) => item.slug === slug) ?? null;
}

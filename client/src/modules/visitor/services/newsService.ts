import { visitorContent } from '../data/visitorData';
import type { NewsArticle, OfficialAnnouncement } from '../types/content';

export async function listNews(): Promise<NewsArticle[]> {
  await Promise.resolve();
  return visitorContent.news;
}

export async function getNewsArticleBySlug(slug: string): Promise<NewsArticle | null> {
  await Promise.resolve();
  return visitorContent.news.find((item) => item.slug === slug) ?? null;
}

export async function listAnnouncements(): Promise<OfficialAnnouncement[]> {
  await Promise.resolve();
  return visitorContent.announcements;
}

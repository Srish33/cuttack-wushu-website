import type { NewsArticle, OfficialAnnouncement } from '../types/content';
import { fetchJson, fetchJsonOrNull } from './apiClient';

export async function listNews(): Promise<NewsArticle[]> {
  return fetchJson<NewsArticle[]>('/news');
}

export async function getNewsArticleBySlug(slug: string): Promise<NewsArticle | null> {
  return fetchJsonOrNull<NewsArticle>(`/news/${encodeURIComponent(slug)}`);
}

export async function listAnnouncements(): Promise<OfficialAnnouncement[]> {
  return fetchJson<OfficialAnnouncement[]>('/announcements');
}

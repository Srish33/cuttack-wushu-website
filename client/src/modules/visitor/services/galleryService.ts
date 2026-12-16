import type { PhotoAlbum, VideoItem } from '../types/content';
import { fetchJson, fetchJsonOrNull } from './apiClient';

export async function listAlbums(): Promise<PhotoAlbum[]> {
  return fetchJson<PhotoAlbum[]>('/gallery/albums');
}

export async function getAlbumBySlug(slug: string): Promise<PhotoAlbum | null> {
  return fetchJsonOrNull<PhotoAlbum>(`/gallery/albums/${encodeURIComponent(slug)}`);
}

export async function listVideos(): Promise<VideoItem[]> {
  return fetchJson<VideoItem[]>('/gallery/videos');
}

export async function getVideoBySlug(slug: string): Promise<VideoItem | null> {
  return fetchJsonOrNull<VideoItem>(`/gallery/videos/${encodeURIComponent(slug)}`);
}

import { visitorContent } from '../data/visitorData';
import type { PhotoAlbum, VideoItem } from '../types/content';

export async function listAlbums(): Promise<PhotoAlbum[]> {
  await Promise.resolve();
  return visitorContent.albums;
}

export async function getAlbumBySlug(slug: string): Promise<PhotoAlbum | null> {
  await Promise.resolve();
  return visitorContent.albums.find((item) => item.slug === slug) ?? null;
}

export async function listVideos(): Promise<VideoItem[]> {
  await Promise.resolve();
  return visitorContent.videos;
}

export async function getVideoBySlug(slug: string): Promise<VideoItem | null> {
  await Promise.resolve();
  return visitorContent.videos.find((item) => item.slug === slug) ?? null;
}

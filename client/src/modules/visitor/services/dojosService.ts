import { visitorContent } from '../data/visitorData';
import type { Dojo } from '../types/content';

export async function listDojos(): Promise<Dojo[]> {
  await Promise.resolve();
  return visitorContent.dojos;
}

export async function getDojoBySlug(slug: string): Promise<Dojo | null> {
  await Promise.resolve();
  return visitorContent.dojos.find((dojo) => dojo.slug === slug) ?? null;
}

import { visitorContent } from '../data/visitorData';
import { dojoEnquiryContent } from '../data/dojoEnquiryContent';
import type { Dojo } from '../types/content';
import type { DojoEnquiryContent, DojoEnquiryValues } from '../types/dojoEnquiry';

export async function listDojos(): Promise<Dojo[]> {
  await Promise.resolve();
  return visitorContent.dojos;
}

export async function getDojoBySlug(slug: string): Promise<Dojo | null> {
  await Promise.resolve();
  return visitorContent.dojos.find((dojo) => dojo.slug === slug) ?? null;
}

export async function getDojoEnquiryContent(): Promise<DojoEnquiryContent> {
  await Promise.resolve();
  return dojoEnquiryContent;
}

<export async function submitDojoEnquiry(
  values: DojoEnquiryValues,
  fallbackMessage: string,
): Promise<void> {
  await Promise.resolve();
  void values;
  void fallbackMessage;
}

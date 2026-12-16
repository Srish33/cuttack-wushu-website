import type { Dojo } from '../types/content';
import type { DojoEnquiryContent, DojoEnquiryValues } from '../types/dojoEnquiry';
import { fetchJson, fetchJsonOrNull, postJson } from './apiClient';

export async function listDojos(): Promise<Dojo[]> {
  return fetchJson<Dojo[]>('/dojos');
}

export async function getDojoBySlug(slug: string): Promise<Dojo | null> {
  return fetchJsonOrNull<Dojo>(`/dojos/${encodeURIComponent(slug)}`);
}

export async function getDojoEnquiryContent(): Promise<DojoEnquiryContent> {
  return fetchJson<DojoEnquiryContent>('/content/dojoEnquiry');
}

export async function submitDojoEnquiry(values: DojoEnquiryValues): Promise<void> {
  await postJson('/dojo-enquiries', values, 'Unable to send your message. Please try again later.');
}

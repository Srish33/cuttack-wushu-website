import type { FaqItem } from '../types/content';
import { fetchJson, postJson } from './apiClient';

export async function listFaqs(): Promise<FaqItem[]> {
  return fetchJson<FaqItem[]>('/faqs');
}

export async function submitVisitorQuestion(values: {
  name: string;
  email: string;
  question: string;
}): Promise<void> {
  await postJson(
    '/faqs/questions',
    values,
    'Unable to submit your question. Please try again later.',
  );
}

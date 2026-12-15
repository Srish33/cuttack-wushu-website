import { visitorContent } from '../data/visitorData';
import type { FaqItem } from '../types/content';

export async function listFaqs(): Promise<FaqItem[]> {
  await Promise.resolve();
  return visitorContent.faqs;
}

export async function submitVisitorQuestion(values: {
  name: string;
  email: string;
  question: string;
}): Promise<void> {
  await Promise.resolve();
  void values;
  throw new Error('Unable to submit your question. Please try again later.');
}

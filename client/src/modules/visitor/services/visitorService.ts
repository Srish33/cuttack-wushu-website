import { visitorContent } from '../data/visitorData';
import type { VisitorContent } from '../types/content';

async function load<T>(value: T): Promise<T> {
  await Promise.resolve();
  return value;
}

export const getVisitorContent = () => load<VisitorContent>(visitorContent);

export async function submitEnquiry(_payload: {
  name: string;
  email: string;
  message: string;
}): Promise<never> {
  throw new Error('Enquiry submission is not connected yet. Please use verified contact details.');
}

export async function submitVisitorQuestion(_payload: {
  name: string;
  email: string;
  question: string;
}): Promise<never> {
  throw new Error('Question submission is not connected yet. Please use verified contact details.');
}

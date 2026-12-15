import { visitorContent } from '../data/visitorData';
import type { AboutContent, ContactContent, GalleryContent, HomeContent } from '../types/content';

export async function getHomeContent(): Promise<HomeContent> {
  await Promise.resolve();
  return visitorContent.home;
}

export async function getAboutContent(): Promise<AboutContent> {
  await Promise.resolve();
  return visitorContent.about;
}

export async function getContactContent(): Promise<ContactContent> {
  await Promise.resolve();
  return visitorContent.contact;
}

export async function getGalleryContent(): Promise<GalleryContent> {
  await Promise.resolve();
  return visitorContent.gallery;
}

export async function submitEnquiry(values: {
  name: string;
  email: string;
  phone?: string;
  message: string;
}): Promise<void> {
  await Promise.resolve();
  void values;
  throw new Error('Unable to submit your enquiry. Please try again later.');
}

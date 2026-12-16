import type {
  AboutContent,
  ContactContent,
  GalleryContent,
  HomeContent,
  PageIntroContent,
} from '../types/content';
import type {
  AchievementsPageContent,
  DetailPageIntros,
  DojosPageContent,
  EventsPageContent,
  NewsPageContent,
} from '../types/pageContent';
import type { FooterContent, SiteIdentityContent } from '../types/siteIdentity';
import { fetchJson, postJson } from './apiClient';

export async function getHomeContent(): Promise<HomeContent> {
  return fetchJson<HomeContent>('/content/home');
}

export async function getAboutContent(): Promise<AboutContent> {
  return fetchJson<AboutContent>('/content/about');
}

export async function getContactContent(): Promise<ContactContent> {
  return fetchJson<ContactContent>('/content/contact');
}

export async function getGalleryContent(): Promise<GalleryContent> {
  return fetchJson<GalleryContent>('/content/gallery');
}

export async function getDojosContent(): Promise<DojosPageContent> {
  return fetchJson<DojosPageContent>('/content/dojosPage');
}

export async function getAchievementsContent(): Promise<AchievementsPageContent> {
  return fetchJson<AchievementsPageContent>('/content/achievementsPage');
}

export async function getNewsContent(): Promise<NewsPageContent> {
  return fetchJson<NewsPageContent>('/content/newsPage');
}

export async function getEventsContent(): Promise<EventsPageContent> {
  return fetchJson<EventsPageContent>('/content/eventsPage');
}

export async function getFaqsIntro(): Promise<PageIntroContent> {
  return fetchJson<PageIntroContent>('/content/faqsIntro');
}

export async function getDetailIntros(): Promise<DetailPageIntros> {
  return fetchJson<DetailPageIntros>('/content/detailIntros');
}

export async function getSiteIdentityContent(): Promise<SiteIdentityContent> {
  return fetchJson<SiteIdentityContent>('/content/siteIdentity');
}

export async function getFooterContent(): Promise<FooterContent> {
  return fetchJson<FooterContent>('/content/footer');
}

export async function submitEnquiry(values: {
  name: string;
  email: string;
  phone?: string;
  message: string;
  topic?: string;
  trainingCentre?: string;
}): Promise<void> {
  await postJson('/enquiries', values, 'Unable to submit your enquiry. Please try again later.');
}

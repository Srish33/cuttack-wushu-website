import { achievementsContent } from '../data/achievementsPageContent';
import { detailIntros, faqsIntro } from '../data/detailContent';
import { dojosContent } from '../data/dojosPageContent';
import { eventsContent } from '../data/eventsPageContent';
import { footerContent } from '../data/footerContent';
import { newsContent } from '../data/newsPageContent';
import { siteIdentityContent } from '../data/siteIdentityContent';
import { visitorContent } from '../data/visitorData';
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

export async function getDojosContent(): Promise<DojosPageContent> {
  await Promise.resolve();
  return dojosContent;
}

export async function getAchievementsContent(): Promise<AchievementsPageContent> {
  await Promise.resolve();
  return achievementsContent;
}

export async function getNewsContent(): Promise<NewsPageContent> {
  await Promise.resolve();
  return newsContent;
}

export async function getEventsContent(): Promise<EventsPageContent> {
  await Promise.resolve();
  return eventsContent;
}

export async function getFaqsIntro(): Promise<PageIntroContent> {
  await Promise.resolve();
  return faqsIntro;
}

export async function getDetailIntros(): Promise<DetailPageIntros> {
  await Promise.resolve();
  return detailIntros;
}

export async function getSiteIdentityContent(): Promise<SiteIdentityContent> {
  await Promise.resolve();
  return siteIdentityContent;
}

export async function getFooterContent(): Promise<FooterContent> {
  await Promise.resolve();
  return footerContent;
}

export async function submitEnquiry(values: {
  name: string;
  email: string;
  phone?: string;
  message: string;
  topic?: string;
  trainingCentre?: string;
}): Promise<void> {
  await Promise.resolve();
  void values;
  throw new Error('Unable to submit your enquiry. Please try again later.');
}

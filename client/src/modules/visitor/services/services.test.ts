import { describe, expect, it } from 'vitest';
import { getAchievementBySlug, listAchievements } from './achievementsService';
import { getDojoBySlug, listDojos } from './dojosService';
import { getEventBySlug, getEventSubEvent, listEvents } from './eventsService';
import { listFaqs, submitVisitorQuestion } from './faqsService';
import { getAlbumBySlug, getVideoBySlug, listAlbums, listVideos } from './galleryService';
import { getNewsArticleBySlug, listAnnouncements, listNews } from './newsService';
import {
  getAboutContent,
  getContactContent,
  getFooterContent,
  getGalleryContent,
  getHomeContent,
  getSiteIdentityContent,
  submitEnquiry,
} from './siteContentService';

describe('visitor services', () => {
  it('lists dojos and finds a dojo by slug', async () => {
    const dojos = await listDojos();
    expect(dojos.map((dojo) => dojo.slug)).toContain('pumas-cuttack');
    expect((await getDojoBySlug('pumas-cuttack'))?.name).toBe('Pumas Cuttack');
    expect(await getDojoBySlug('unknown-dojo')).toBeNull();
  });

  it('lists achievements and finds a record by slug', async () => {
    const achievements = await listAchievements();
    expect(achievements.length).toBeGreaterThan(0);
    expect((await getAchievementBySlug('19th-sub-junior-national-2019'))?.year).toBe('2019');
    expect(await getAchievementBySlug('unknown-record')).toBeNull();
  });

  it('lists news and finds an article by slug', async () => {
    const news = await listNews();
    expect(news.map((item) => item.slug)).toContain('32nd-odisha-state-championship');
    expect((await getNewsArticleBySlug('32nd-odisha-state-championship'))?.category).toBe(
      'Championship',
    );
    expect(await getNewsArticleBySlug('unknown-article')).toBeNull();
  });

  it('lists placeholder sample events and returns null for unknown events and sub-events', async () => {
    const events = await listEvents();
    expect(events.map((event) => event.slug)).toContain('illustrative-state-wushu-championship');
    expect(events.every((event) => event.placeholder)).toBe(true);
    expect(await getEventBySlug('unknown-event')).toBeNull();
    expect(await getEventSubEvent('unknown-event', 'unknown-sub-event')).toBeNull();
  });

  it('lists official announcements with reference numbers', async () => {
    const announcements = await listAnnouncements();
    expect(announcements.map((item) => item.referenceNo)).toEqual([
      'CDWA/2026/ADV-001',
      'CDWA/2026/ADV-002',
      'CDWA/2026/ADV-003',
      'CDWA/2026/ADV-004',
    ]);
  });

  it('lists albums and videos and finds each by slug', async () => {
    const albums = await listAlbums();
    expect(albums[0]?.slug).toBe('championship-moments');
    expect(albums[0]?.photos).toHaveLength(6);
    expect((await getAlbumBySlug('championship-moments'))?.title).toBe('Championship Moments');
    expect(await getAlbumBySlug('unknown-album')).toBeNull();
    expect((await listVideos()).map((video) => video.slug)).toContain('wushu-highlights');
    expect((await getVideoBySlug('wushu-highlights'))?.title).toBe('Wushu Highlights');
    expect(await getVideoBySlug('unknown-video')).toBeNull();
  });

  it('lists FAQs and rejects an unconnected question submission', async () => {
    expect(await listFaqs()).toHaveLength(5);
    await expect(
      submitVisitorQuestion({
        name: 'Visitor',
        email: 'visitor@example.com',
        question: 'I would like to know more.',
      }),
    ).rejects.toThrow('Unable to submit your question. Please try again later.');
  });

  it('returns each site-content area and rejects an unconnected enquiry', async () => {
    expect((await getHomeContent()).hero.title).toBe('Discipline in motion');
    expect((await getAboutContent()).intro.title).toBe('About Us');
    expect((await getContactContent()).secretary.phoneLabel).toBe('+91 90000 00006');
    expect((await getGalleryContent()).intro.title).toBe('Gallery');
    const identity = await getSiteIdentityContent();
    expect(identity.logo.src).toBe('/assets/images/logo/cdwa-crest-logo.webp');
    expect(identity.logo.width).toBe(96);
    expect(identity.associationName).toBe('Cuttack District Wushu Association');
    expect(identity.shortName).toBe('CDWA');
    const footer = await getFooterContent();
    expect(footer.exploreHeading).toBe('Explore');
    expect(footer.exploreLinks.map((link) => link.href)).toContain('/about');
    expect(footer.contactHeading).toBe('Get in touch');
    expect(footer.contactLinkHref).toBe('/contact');
    expect(footer.socialHeading).toBe('Social media');
    expect(footer.socialLinks.map((link) => link.label)).toEqual([
      'Instagram',
      'Facebook',
      'X',
      'YouTube',
    ]);
    await expect(
      submitEnquiry({
        name: 'Visitor',
        email: 'visitor@example.com',
        message: 'I would like to know more.',
      }),
    ).rejects.toThrow('Unable to submit your enquiry. Please try again later.');
  });
});

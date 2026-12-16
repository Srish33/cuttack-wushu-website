import { dojoEnquiryContent } from '../data/dojoEnquiryContent';
import { footerContent } from '../data/footerContent';
import { siteIdentityContent } from '../data/siteIdentityContent';
import { achievementsContent } from '../data/achievementsPageContent';
import { detailIntros, faqsIntro } from '../data/detailContent';
import { dojosContent } from '../data/dojosPageContent';
import { eventsContent } from '../data/eventsPageContent';
import { newsContent } from '../data/newsPageContent';
import { visitorContent } from '../data/visitorData';
import { calculateMedalStats } from '../utils/medalStats';

const CONTENT_BY_KEY: Record<string, unknown> = {
  home: visitorContent.home,
  about: visitorContent.about,
  contact: visitorContent.contact,
  gallery: visitorContent.gallery,
  dojosPage: dojosContent,
  achievementsPage: achievementsContent,
  newsPage: newsContent,
  eventsPage: eventsContent,
  faqsIntro,
  detailIntros,
  dojoEnquiry: dojoEnquiryContent,
  siteIdentity: siteIdentityContent,
  footer: footerContent,
};

function jsonResponse(payload: unknown, status = 200): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function notFound(message: string): Response {
  return jsonResponse({ error: { code: 'NOT_FOUND', message } }, 404);
}

/**
 * Test-only fetch stub mirroring the /api/v1 contract from the bundled
 * datasets, so component/service tests exercise the real service layer
 * without a running backend. Registered globally in src/test/setup.ts.
 */
export async function fixtureFetch(input: RequestInfo | URL): Promise<Response> {
  const rawUrl = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
  const { pathname } = new URL(rawUrl, 'http://localhost');
  const segments = pathname.split('/').filter(Boolean);
  const apiIndex = segments.indexOf('v1');
  const parts = apiIndex >= 0 ? segments.slice(apiIndex + 1) : segments;

  if (parts[0] === 'content') {
    const content = CONTENT_BY_KEY[parts[1] ?? ''];
    return content === undefined ? notFound('Content not found') : jsonResponse(content);
  }
  if (parts[0] === 'dojos') {
    const dojo = visitorContent.dojos.find((item) => item.slug === parts[1]);
    return parts[1]
      ? dojo
        ? jsonResponse(dojo)
        : notFound('Dojo not found')
      : jsonResponse(visitorContent.dojos);
  }
  if (parts[0] === 'achievements') {
    if (parts[1] === 'stats') return jsonResponse(calculateMedalStats(visitorContent.achievements));
    const achievement = visitorContent.achievements.find((item) => item.slug === parts[1]);
    return parts[1]
      ? achievement
        ? jsonResponse(achievement)
        : notFound('Achievement not found')
      : jsonResponse(visitorContent.achievements);
  }
  if (parts[0] === 'news') {
    const article = visitorContent.news.find((item) => item.slug === parts[1]);
    return parts[1]
      ? article
        ? jsonResponse(article)
        : notFound('News article not found')
      : jsonResponse(visitorContent.news);
  }
  if (parts[0] === 'announcements') return jsonResponse(visitorContent.announcements);
  if (parts[0] === 'events') {
    const event = visitorContent.events.find((item) => item.slug === parts[1]);
    if (!parts[1]) return jsonResponse(visitorContent.events);
    if (!event) return notFound('Event not found');
    if (parts[2] === 'sub-events') {
      const subEvent = event.subEvents.find((item) => item.slug === parts[3]);
      return subEvent ? jsonResponse({ event, subEvent }) : notFound('Sub-event not found');
    }
    return jsonResponse(event);
  }
  if (parts[0] === 'gallery' && parts[1] === 'albums') {
    const album = visitorContent.albums.find((item) => item.slug === parts[2]);
    return parts[2]
      ? album
        ? jsonResponse(album)
        : notFound('Album not found')
      : jsonResponse(visitorContent.albums);
  }
  if (parts[0] === 'gallery' && parts[1] === 'videos') {
    const video = visitorContent.videos.find((item) => item.slug === parts[2]);
    return parts[2]
      ? video
        ? jsonResponse(video)
        : notFound('Video not found')
      : jsonResponse(visitorContent.videos);
  }
  if (parts[0] === 'faqs' && parts[1] === undefined) return jsonResponse(visitorContent.faqs);
  if (
    parts[0] === 'enquiries' ||
    (parts[0] === 'faqs' && parts[1] === 'questions') ||
    parts[0] === 'dojo-enquiries'
  ) {
    return jsonResponse({}, 201);
  }
  return notFound('Route not found');
}

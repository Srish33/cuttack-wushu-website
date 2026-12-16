import { env } from '../../config/env.js';
import { connectDB, disconnectDB } from '../connection/connectDB.js';
import { upsertAchievement } from '../repositories/achievementRepository.js';
import { upsertDojo } from '../repositories/dojoRepository.js';
import { upsertEvent } from '../repositories/eventRepository.js';
import { upsertFaq } from '../repositories/faqRepository.js';
import { upsertAlbum, upsertVideo } from '../repositories/galleryRepository.js';
import { upsertAnnouncement, upsertNewsArticle } from '../repositories/newsRepository.js';
import { upsertPageContent } from '../repositories/pageContentRepository.js';
import seedData from './seed-data.json' with { type: 'json' };

type SeedRecord = Record<string, unknown>;

interface SeedData {
  contents: Record<string, unknown>;
  dojos: SeedRecord[];
  achievements: SeedRecord[];
  news: SeedRecord[];
  announcements: SeedRecord[];
  events: SeedRecord[];
  albums: SeedRecord[];
  videos: SeedRecord[];
  faqs: SeedRecord[];
}

const data = seedData as unknown as SeedData;

/**
 * Idempotent seed: every record is upserted by its natural key (slug /
 * referenceNo / content key / topic+question), so re-running never duplicates
 * rows. Visitor submissions (enquiries, questions) are intentionally not seeded.
 */
export async function seedDatabase(): Promise<void> {
  for (const [key, content] of Object.entries(data.contents)) {
    await upsertPageContent(key, content);
  }
  for (const record of data.dojos) await upsertDojo(record as SeedRecord & { slug: string });
  for (const record of data.achievements)
    await upsertAchievement(record as SeedRecord & { slug: string });
  for (const record of data.news) await upsertNewsArticle(record as SeedRecord & { slug: string });
  for (const record of data.announcements)
    await upsertAnnouncement(record as SeedRecord & { referenceNo: string });
  for (const record of data.events) await upsertEvent(record as SeedRecord & { slug: string });
  for (const record of data.albums) await upsertAlbum(record as SeedRecord & { slug: string });
  for (const record of data.videos) await upsertVideo(record as SeedRecord & { slug: string });
  for (const record of data.faqs)
    await upsertFaq(record as SeedRecord & { topic: string; question: string });

  console.log(
    `Seed complete: ${Object.keys(data.contents).length} content docs, ` +
      `${data.dojos.length} dojos, ${data.achievements.length} achievements, ` +
      `${data.news.length} news, ${data.announcements.length} announcements, ` +
      `${data.events.length} events, ${data.albums.length} albums, ` +
      `${data.videos.length} videos, ${data.faqs.length} faqs.`,
  );
}

const isMainModule = process.argv[1]?.endsWith('seed.ts') || process.argv[1]?.endsWith('seed.js');
if (isMainModule) {
  try {
    await connectDB(env.MONGODB_URI, env.DNS_SERVERS);
    await seedDatabase();
  } catch (error) {
    console.error('Seed failed:', error instanceof Error ? error.message : error);
    process.exitCode = 1;
  } finally {
    await disconnectDB();
  }
}

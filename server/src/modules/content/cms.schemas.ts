import { z } from 'zod';

const text = (max: number) => z.string().trim().max(max).optional();

export const cmsRecordSchema = z
  .object({
    slug: z.string().trim().min(1).max(200).optional(),
    name: text(200),
    title: text(200),
    heading: text(120),
    description: text(5000),
    summary: text(3000),
    image: text(500),
    location: text(200),
    address: text(300),
    mapQuery: text(500),
    disciplineFocus: z.enum(['Taolu', 'Sanda', 'Both']).optional(),
    scheduleStatus: text(200),
    phone: z.string().trim().max(20).optional(),
    email: z.union([z.literal(''), z.string().trim().email().max(254)]).optional(),
    year: z.string().trim().max(20).optional(),
    discipline: z.enum(['Taolu', 'Sanda', 'Unspecified']).optional(),
    medal: z.enum(['gold', 'silver', 'bronze']).nullable().optional(),
    date: text(30),
    category: text(100),
    venue: text(200),
    dateLabel: text(100),
    dateISO: z.string().trim().max(30).optional(),
  })
  .passthrough();
